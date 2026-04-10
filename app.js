const labPackages=[
  {name:"Basic Health Checkup",tests:"CBC, Blood Sugar, Lipid Profile, Urine",price:499,old:999,tag:"Essential",icon:"🩸"},
  {name:"Diabetes Care Pack",tests:"HbA1c, Fasting Glucose, PPBS, Kidney",price:799,old:1499,tag:"Popular",icon:"💉"},
  {name:"Heart Health Package",tests:"ECG, Lipid, CRP, Troponin, Echo",price:1299,old:2499,tag:"Cardiac",icon:"❤️"},
  {name:"Full Body Checkup",tests:"80+ parameters including Thyroid, Liver, Kidney",price:1999,old:3999,tag:"Popular",icon:"🔬"},
  {name:"Women's Wellness",tests:"Hormones, Bone Density, Pap Smear, CBC",price:1499,old:2799,tag:"Women",icon:"🌸"},
  {name:"Senior Citizen Pack",tests:"Vitamins, Bone, Kidney, Heart, Diabetes",price:2499,old:4999,tag:"Senior",icon:"👴"},
];
const medicines=[
  {name:"Amoxicillin 500mg",cat:"Antibiotics",price:89,icon:"💊",stock:"in"},
  {name:"Vitamin D3 60K",cat:"Vitamins",price:149,icon:"🌟",stock:"in"},
  {name:"Paracetamol 650mg",cat:"Pain Relief",price:29,icon:"🔴",stock:"in"},
  {name:"Metformin 500mg",cat:"Diabetes",price:59,icon:"🔵",stock:"in"},
  {name:"Azithromycin 500mg",cat:"Antibiotics",price:129,icon:"💊",stock:"low"},
  {name:"Omega-3 Fish Oil",cat:"Vitamins",price:349,icon:"🐟",stock:"in"},
  {name:"Ibuprofen 400mg",cat:"Pain Relief",price:45,icon:"🟠",stock:"in"},
  {name:"Glipizide 5mg",cat:"Diabetes",price:79,icon:"💙",stock:"low"},
  {name:"Aspirin 75mg",cat:"Cardiac",price:39,icon:"❤️",stock:"in"},
  {name:"Atorvastatin 10mg",cat:"Cardiac",price:119,icon:"💜",stock:"in"},
  {name:"Vitamin B12 1500mcg",cat:"Vitamins",price:199,icon:"⭐",stock:"in"},
  {name:"Cetirizine 10mg",cat:"Pain Relief",price:35,icon:"🟡",stock:"in"},
];
const doctors=[
  {name:"Dr. Ananya Sharma",spec:"Cardiologist",hosp:"Apollo Hospital",exp:"15 yrs",rating:"4.9",fee:"₹800",slots:["10:00","11:30","3:00","4:30"],init:"AS"},
  {name:"Dr. Rajesh Kumar",spec:"Neurologist",hosp:"AIIMS Delhi",exp:"20 yrs",rating:"4.8",fee:"₹1200",slots:["9:00","10:30","2:00"],init:"RK"},
  {name:"Dr. Priya Nair",spec:"Dermatologist",hosp:"Fortis Hospital",exp:"8 yrs",rating:"4.7",fee:"₹600",slots:["11:00","12:00","5:00","6:00"],init:"PN"},
  {name:"Dr. Suresh Mehta",spec:"Orthopedic Surgeon",hosp:"Manipal Hospital",exp:"18 yrs",rating:"4.9",fee:"₹1000",slots:["9:30","11:00","4:00"],init:"SM"},
  {name:"Dr. Kavitha Reddy",spec:"Pediatrician",hosp:"Rainbow Hospital",exp:"12 yrs",rating:"4.8",fee:"₹500",slots:["10:00","1:00","3:30","5:00"],init:"KR"},
  {name:"Dr. Amit Verma",spec:"Psychiatrist",hosp:"Nimhans",exp:"10 yrs",rating:"4.6",fee:"₹900",slots:["2:00","3:00","4:00","5:00"],init:"AV"},
];
const articles=[
  {tag:"Nutrition",title:"10 Superfoods That Boost Your Immunity Naturally",desc:"Discover science-backed foods that strengthen your body's natural defenses against disease.",date:"Apr 3, 2026",read:"5 min",icon:"🥗",bg:"#e8f5f2"},
  {tag:"Heart Health",title:"Understanding Cholesterol: What Your Numbers Mean",desc:"Learn how to interpret your lipid panel results and what steps to take for a healthier heart.",date:"Apr 1, 2026",read:"7 min",icon:"❤️",bg:"#fef2f2"},
  {tag:"Diabetes",title:"Managing Blood Sugar: A Complete Guide for Type 2 Diabetics",desc:"Practical tips on diet, exercise, and medication to keep your blood glucose in a healthy range.",date:"Mar 29, 2026",read:"10 min",icon:"🩸",bg:"#fef9c3"},
  {tag:"Mental Health",title:"5 Evidence-Based Techniques to Reduce Daily Stress",desc:"Clinical psychologists share proven methods for managing stress in today's fast-paced world.",date:"Mar 27, 2026",read:"6 min",icon:"🧠",bg:"#ede9fe"},
  {tag:"Fitness",title:"The Best Exercises for People Over 50",desc:"Safe, effective workout routines tailored for middle-aged adults to maintain strength and mobility.",date:"Mar 25, 2026",read:"8 min",icon:"🏃",bg:"#e0f2fe"},
  {tag:"Sleep",title:"Why Quality Sleep Is Your Most Powerful Health Tool",desc:"Research reveals how 7-9 hours of quality sleep dramatically improves every system in your body.",date:"Mar 22, 2026",read:"5 min",icon:"😴",bg:"#f0fdf4"},
];

let cart=[];
let orders=[
  {id:"ORD-2024",type:"lab",icon:"🔬",cl:"lab",name:"Full Body Checkup",date:"Mar 28, 2026",status:"done",amt:"₹1,999"},
  {id:"ORD-2023",type:"med",icon:"💊",cl:"med",name:"Paracetamol, Vitamin D3 (x2)",date:"Mar 25, 2026",status:"prog",amt:"₹327"},
  {id:"ORD-2022",type:"appt",icon:"🩺",cl:"appt",name:"Dr. Ananya Sharma — Apr 5, 2026",date:"Upcoming",status:"pend",amt:"₹800"},
];

function go(scr){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById(scr).classList.add('active');}
function navTo(tab){
  document.querySelectorAll('[id^="tab-"]').forEach(t=>t.style.display='none');
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('tab-'+tab).style.display='block';
  const ni=document.getElementById('nav-'+tab);
  if(ni)ni.classList.add('active');
  if(tab==='orders')renderOrders();
}
function doLogin(){showToast('Welcome back, John Doe!');go('s-app');renderAll();}
function doRegister(){showToast('Account created! Please sign in.');go('s-login');}
function doLogout(){cart=[];go('s-login');showToast('You have been signed out.');}
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800);}
function updateCartCount(){document.getElementById('cart-count').textContent=cart.reduce((a,c)=>a+c.qty,0);}

function renderAll(){renderLab();renderMeds();renderDoctors();renderArticles();renderOrders();}

function renderLab(){
  const g=document.getElementById('pkg-grid');
  g.innerHTML=labPackages.map((p,i)=>`
    <div class="pkg-card">
      <div class="pkg-tag${p.tag==='Popular'?' pop':''}">${p.tag}</div>
      <div style="font-size:2rem;margin-bottom:.5rem;">${p.icon}</div>
      <div class="pkg-name">${p.name}</div>
      <div class="pkg-tests">${p.tests}</div>
      <div class="pkg-price">₹${p.price}<span>₹${p.old}</span></div>
      <button class="btn-add" id="lab-btn-${i}" onclick="addToCart({name:'${p.name}',type:'Lab',price:${p.price}},this)">Add to Cart</button>
    </div>`).join('');
}

let allMeds=[...medicines];
function renderMeds(list){
  const ms=list||allMeds;
  document.getElementById('med-grid').innerHTML=ms.map((m,i)=>`
    <div class="med-card">
      <div class="med-img">${m.icon}</div>
      <div class="med-name">${m.name}</div>
      <div class="med-cat">${m.cat}</div>
      <div class="${m.stock==='in'?'in-stock':'low-stock'} stock-badge">${m.stock==='in'?'In Stock':'Low Stock'}</div>
      <div class="med-price">₹${m.price}</div>
      <button class="btn-add" onclick="addToCart({name:'${m.name}',type:'Medicine',price:${m.price}},this)">Add to Cart</button>
    </div>`).join('');
}
function filterMeds(q){renderMeds(allMeds.filter(m=>m.name.toLowerCase().includes(q.toLowerCase())||m.cat.toLowerCase().includes(q.toLowerCase())));}
function filterCat(el,cat){document.querySelectorAll('.fpill').forEach(p=>p.classList.remove('active'));el.classList.add('active');renderMeds(cat==='All'?allMeds:allMeds.filter(m=>m.cat===cat));}

function renderDoctors(){
  document.getElementById('doc-grid').innerHTML=doctors.map(d=>`
    <div class="doc-card">
      <div class="doc-top">
        <div class="doc-avatar">${d.init}</div>
        <div><div class="doc-name">${d.name}</div><div class="doc-spec">${d.spec}</div><div class="doc-hosp">${d.hosp}</div></div>
      </div>
      <div class="doc-stats">
        <div class="doc-stat">⭐ <strong>${d.rating}</strong></div>
        <div class="doc-stat">🎓 <strong>${d.exp}</strong></div>
        <div class="doc-stat">💳 <strong>${d.fee}</strong></div>
      </div>
      <div style="font-size:.75rem;color:var(--muted);margin-bottom:.4rem;font-weight:500;">Available slots</div>
      <div class="slots">${d.slots.map(s=>`<div class="slot" onclick="selSlot(this)">${s} AM</div>`).join('')}</div>
      <button class="btn-book" onclick="bookAppt('${d.name}',this)">Book Appointment</button>
    </div>`).join('');
}
function selSlot(el){el.closest('.doc-card').querySelectorAll('.slot').forEach(s=>s.classList.remove('sel'));el.classList.add('sel');}
function bookAppt(name,btn){
  const fee=btn.closest('.doc-card').querySelector('.doc-stat strong:last-child')?.textContent||'₹800';
  orders.unshift({id:'ORD-'+Math.floor(Math.random()*9000+1000),type:'appt',icon:'🩺',cl:'appt',name:name+' — Upcoming',date:'Booked now',status:'pend',amt:fee});
  showToast('Appointment booked with '+name+'!');
  btn.textContent='Booked ✓';btn.style.background='var(--brand2)';btn.style.color='var(--brand3)';
}

function renderArticles(){
  document.getElementById('art-grid').innerHTML=articles.map(a=>`
    <div class="art-card">
      <div class="art-img" style="background:${a.bg};">${a.icon}</div>
      <div class="art-body">
        <div class="art-tag">${a.tag}</div>
        <div class="art-title">${a.title}</div>
        <div class="art-desc">${a.desc}</div>
        <div class="art-meta"><span>📅 ${a.date}</span><span>⏱ ${a.read} read</span></div>
      </div>
    </div>`).join('');
}

function addToCart(item,btn){
  const ex=cart.find(c=>c.name===item.name);
  if(ex){ex.qty++;}else{cart.push({...item,qty:1});}
  btn.textContent='Added ✓';btn.classList.add('added');
  setTimeout(()=>{btn.textContent='Add to Cart';btn.classList.remove('added');},1500);
  updateCartCount();showToast(item.name+' added to cart!');
}

function renderOrders(){
  const wrap=document.getElementById('cart-items-wrap');
  const sum=document.getElementById('cart-summary');
  if(!cart.length){wrap.innerHTML='<div style="text-align:center;padding:2rem;color:var(--muted);">🛒 Your cart is empty</div>';sum.innerHTML='';
    document.getElementById('place-order-btn').style.display='none';return;}
  document.getElementById('place-order-btn').style.display='block';
  wrap.innerHTML=cart.map((c,i)=>`
    <div class="cart-item">
      <div class="ci-info"><div class="ci-name">${c.name}</div><div class="ci-sub">${c.type}</div></div>
      <div class="ci-qty">
        <div class="qty-btn" onclick="changeQty(${i},-1)">−</div>
        <span>${c.qty}</span>
        <div class="qty-btn" onclick="changeQty(${i},1)">+</div>
      </div>
      <div class="ci-price">₹${c.price*c.qty}</div>
    </div>`).join('');
  const sub=cart.reduce((a,c)=>a+c.price*c.qty,0);
  const del=49;const tax=Math.round(sub*.05);const tot=sub+del+tax;
  sum.innerHTML=`
    <div style="margin-top:1rem;padding-top:.75rem;border-top:.5px solid var(--border);">
      <div class="summary-row"><span>Subtotal</span><span>₹${sub}</span></div>
      <div class="summary-row"><span>Delivery</span><span>₹${del}</span></div>
      <div class="summary-row"><span>GST (5%)</span><span>₹${tax}</span></div>
      <div class="summary-row total"><span>Total</span><span>₹${tot}</span></div>
    </div>`;
  const oh=document.getElementById('order-history');
  const statMap={done:'status-done',prog:'status-prog',pend:'status-pend'};
  const statLabel={done:'Completed',prog:'In Progress',pend:'Pending'};
  oh.innerHTML=orders.map(o=>`
    <div class="order-row">
      <div class="order-icon ${o.cl}">${o.icon}</div>
      <div class="order-info"><div class="order-id">${o.id}</div><div class="order-det">${o.name} · ${o.date}</div></div>
      <div class="order-status ${statMap[o.status]}">${statLabel[o.status]}</div>
      <div class="order-amt">${o.amt}</div>
    </div>`).join('');
}
function changeQty(i,d){
  cart[i].qty+=d;
  if(cart[i].qty<=0)cart.splice(i,1);
  updateCartCount();renderOrders();
}
function placeOrder(){
  if(!cart.length)return;
  const tot=cart.reduce((a,c)=>a+c.price*c.qty,0)+49+Math.round(cart.reduce((a,c)=>a+c.price*c.qty,0)*.05);
  orders.unshift({id:'ORD-'+Math.floor(Math.random()*9000+1000),type:'med',icon:'📦',cl:'med',name:cart.map(c=>c.name).join(', '),date:'Just now',status:'prog',amt:'₹'+tot});
  cart=[];updateCartCount();renderOrders();showToast('Order placed successfully! Estimated delivery: 2-3 days');
}
