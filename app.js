const W="250724875721";let P=[["Infinix Smart 8","Phones",175000,"infinix-smart-8.jpg","Quality smartphone"],
["Infinix Hot 70","Phones",165000,"infinix-hot-70.jpg","Quality smartphone"],
["TECNO Pop 9","Phones",135000,"tecno-pop-9.jpg","Quality smartphone"],
["TECNO Pop 10","Phones",150000,"tecno-pop-10.jpg","Quality smartphone"],
["TECNO Pop 20","Phones",185000,"Tecno pop 20.jpeg","Quality smartphone"],
["TECNO Spark 30C","Phones",200000,"tecno-spark-30c.jpg","Quality smartphone"],
["TECNO Spark 30 Pro","Phones",195000,"tecno-spark-30-pro.jpg","Quality smartphone"],
["TECNO Spark 30 5G","Phones",210000,"tecno-spark-30-5g.jpg","Quality smartphone"],
["TECNO Spark Go 1","Phones",95000,"tecno-spark-go-1.jpg","Quality smartphone"],
["TECNO Spark Go 1S","Phones",85000,"tecno-spark-go-1s.jpg","Quality smartphone"],["Smart TV","TVs",350000,"Smart-full-hd-tv.webp","Modern smart television"],["Hair Clipper","Hair Clipper",30000,"hair-clipper.jpg","Reliable clipper"],["Emergency Solar","Emergency Solar",85000,"emergency-solar.jpg","Solar emergency lighting"],["Electric Cooker","Electric Cookers",60000,"Electric-cooker.jpg","Convenient electric cooker"],["Blender","Blenders",45000,"blender.jpg","Home blender"],["Bluetooth Speaker","Electronics",15000,"Bluetooth-speaker.jpeg","Portable speaker"],["Power Bank","Electronics",20000,"Power-Bank.jpg","Portable backup power"],["LED Bulb","Electronics",9000,"Smart-bulbs.jpg","Energy-saving lighting"],["Electric Kettle","Electronics",30000,"Electric-kettles.jpg","Fast hot-water kettle"]].map((x,i)=>({id:i+1,name:x[0],cat:x[1],price:x[2],icon:x[3],desc:x[4]}));let cart=JSON.parse(localStorage.getItem("bhm_cart")||"[]");const money=n=>new Intl.NumberFormat("en-RW").format(n)+" RWF";function save(){localStorage.setItem("bhm_cart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.reduce((a,x)=>a+x.q,0)}function setCat(c){document.getElementById("cat").value=c;document.getElementById("products").scrollIntoView();render()}function render(){let q=document.getElementById("search").value.toLowerCase(),c=document.getElementById("cat").value;let a=P.filter(p=>(c==="All"||p.cat===c)&&(p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q)));document.getElementById("grid").innerHTML=a.map(p=>`<article class="card"><div class="photo">${p.icon.includes(".")?'<img src="'+p.icon+'" alt="'+p.name+'">':p.icon}</div><div class="cat">${p.cat}</div><h3>${p.name}</h3><div class="desc">${p.desc}</div><div class="price">${money(p.price)}</div><button class="primary" onclick="add(${p.id})">Add to cart</button></div></article>`).join("")}function add(id){let x=cart.find(x=>x.id===id);x?x.q++:cart.push({id,q:1});save();openCart()}function change(id,d){let x=cart.find(x=>x.id===id);x.q+=d;if(x.q<1)cart=cart.filter(y=>y.id!==id);save();showCart()}function showCart(){let e=document.getElementById("items"),t=0;e.innerHTML=cart.length?cart.map(x=>{let p=P.find(p=>p.id===x.id);t+=p.price*x.q;return`<div class="cartrow"><div><b>${p.name}</b><br><small>${money(p.price)} × ${x.q}</small></div><div class="qty"><button onclick="change(${p.id},-1)">−</button> ${x.q} <button onclick="change(${p.id},1)">+</button></div></div>`}).join(""):"<p>Your cart is empty.</p>";document.getElementById("total").textContent=money(t)}function openCart(){showCart();document.getElementById("cartModal").hidden=false}function closeCart(){document.getElementById("cartModal").hidden=true}function checkout(){if(!cart.length)return;closeCart();document.getElementById("checkoutModal").hidden=false}function closeCheckout(){document.getElementById("checkoutModal").hidden=true}document.getElementById("form").onsubmit=e=>{e.preventDefault();let n=document.getElementById("name").value,ph=document.getElementById("phone").value,a=document.getElementById("address").value,pay=document.getElementById("payment").value,note=document.getElementById("note").value,t=0,lines=cart.map(x=>{let p=P.find(p=>p.id===x.id);t+=p.price*x.q;return`• ${p.name} x${x.q} = ${money(p.price*x.q)}`}).join("\n");let msg=`*NEW ORDER - BAHMA*\n\nCustomer: ${n}\nPhone: ${ph}\nAddress: ${a}\nPayment: ${pay}\n\n*Products:*\n${lines}\n\n*Product total: ${money(t)}*\nDelivery fee: To be confirmed${note?"\nNote: "+note:""}\n\nPlease confirm availability and delivery.`;window.open(`https://wa.me/${W}?text=${encodeURIComponent(msg)}`,"_blank");cart=[];save();closeCheckout()};render();save();(async()=>{
try{
const {initializeApp}=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
const {getFirestore,collection,getDocs}=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

const firebaseConfig={
apiKey:"AIzaSyDnNMlyiMLVVyiJhtGR_QsaaPi8iF6ESSQ",
authDomain:"bahma-global-market.firebaseapp.com",
projectId:"bahma-global-market",
storageBucket:"bahma-global-market.firebasestorage.app",
messagingSenderId:"1009741761617",
appId:"1:1009741761617:web:9949fc263431586f5afc70"
};

const app=initializeApp(firebaseConfig);
const db=getFirestore(app);

const snapshot=await getDocs(collection(db,"products"));

const items=snapshot.docs.map(doc=>{
const d=doc.data();
const old=P.find(p=>p.name.toLowerCase()===(d.name||doc.id).toLowerCase());

return {
id:old?old.id:"fb-"+doc.id,
name:d.name||doc.id,
cat:d.category||"Electronics",
price:Number(d.price)||0,
icon:d.image||"",
desc:d.description||""
};
});

items.forEach(item=>{
const index=P.findIndex(p=>p.name.toLowerCase()===item.name.toLowerCase());
if(index>=0) P[index]=item;
else P.push(item);
});

render();
console.log("BAHMA Firebase connected!");

}catch(error){
console.error("Firebase error:",error);
}
})();
