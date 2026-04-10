// ─── DATA STORE ───────────────────────────────────────────────
const ADMIN = { email: 'admin@medicare.com', pass: 'admin123' };

const COLORS = [
  { bg: '#1a3a6e', fg: '#4f8ef7' }, { bg: '#0d3d25', fg: '#22c97a' },
  { bg: '#3d2a0a', fg: '#f5a623' }, { bg: '#3d1616', fg: '#f25757' },
  { bg: '#2e1f5e', fg: '#a78bfa' }, { bg: '#0d3330', fg: '#2dd4bf' },
  { bg: '#1f2a1a', fg: '#86efac' }, { bg: '#2a1a2e', fg: '#e879f9' }
];
const ci = i => COLORS[i % COLORS.length];

let patients = [
  { id: 'PT-001', name: 'Rohit Verma', age: 52, blood: 'B+', email: 'rohit@email.com', phone: '+91 98765 00001', condition: 'Hypertension', last: '28 Mar 2026', status: 'Active', vitals: { bp: '138/88', pulse: '76', spo2: '98%', temp: '98.4°F' }, allergies: 'Penicillin', meds: 'Amlodipine 5mg, Losartan 50mg', notes: 'BP trending down. Review in 4 weeks.', init: 'RV' },
  { id: 'PT-002', name: 'Sunita Pillai', age: 45, blood: 'A+', email: 'sunita@email.com', phone: '+91 98765 00002', condition: 'Arrhythmia', last: '1 Apr 2026', status: 'Active', vitals: { bp: '122/78', pulse: '92', spo2: '97%', temp: '98.1°F' }, allergies: 'None', meds: 'Metoprolol 25mg', notes: 'Holter results normal.', init: 'SP' },
  { id: 'PT-003', name: 'Arun Nair', age: 61, blood: 'O+', email: 'arun@email.com', phone: '+91 98765 00003', condition: 'Heart Failure', last: '3 Apr 2026', status: 'Critical', vitals: { bp: '145/95', pulse: '88', spo2: '95%', temp: '99.1°F' }, allergies: 'Sulfa drugs', meds: 'Furosemide 40mg', notes: 'Mild edema. Consider increasing diuretic.', init: 'AN' },
  { id: 'PT-004', name: 'Meena Krishnan', age: 38, blood: 'AB+', email: 'meena@email.com', phone: '+91 98765 00004', condition: 'MVP', last: '29 Mar 2026', status: 'Stable', vitals: { bp: '118/74', pulse: '68', spo2: '99%', temp: '98.2°F' }, allergies: 'Aspirin', meds: 'Propranolol 10mg', notes: 'Annual echo scheduled.', init: 'MK' },
  { id: 'PT-005', name: 'Deepak Joshi', age: 55, blood: 'B+', email: 'deepak@email.com', phone: '+91 98765 00005', condition: 'CAD', last: '2 Apr 2026', status: 'Active', vitals: { bp: '130/82', pulse: '72', spo2: '98%', temp: '98.6°F' }, allergies: 'Iodine', meds: 'Clopidogrel 75mg, Atorvastatin 40mg', notes: 'Post-stent 6-month review. Good progress.', init: 'DJ' },
  { id: 'PT-006', name: 'Lakshmi Rao', age: 67, blood: 'A+', email: 'lakshmi@email.com', phone: '+91 98765 00006', condition: 'AF', last: '31 Mar 2026', status: 'Active', vitals: { bp: '126/80', pulse: '84', spo2: '97%', temp: '98.0°F' }, allergies: 'None', meds: 'Warfarin 5mg', notes: 'INR stable at 2.4.', init: 'LR' },
  { id: 'PT-007', name: 'Vikram Menon', age: 43, blood: 'O+', email: 'vikram@email.com', phone: '+91 98765 00007', condition: 'Palpitations', last: '4 Apr 2026', status: 'Stable', vitals: { bp: '120/76', pulse: '80', spo2: '99%', temp: '98.3°F' }, allergies: 'Latex', meds: 'Magnesium supplement', notes: 'Stress-induced. Lifestyle modification.', init: 'VM' },
  { id: 'PT-008', name: 'Pooja Sharma', age: 29, blood: 'B+', email: 'pooja@email.com', phone: '+91 98765 00008', condition: 'SVT', last: '5 Apr 2026', status: 'Active', vitals: { bp: '116/72', pulse: '78', spo2: '99%', temp: '98.1°F' }, allergies: 'None', meds: 'Verapamil 40mg', notes: 'Second episode this month.', init: 'PS' },
];

let doctors = [
  { id: 'DR-001', name: 'Dr. Ananya Sharma', spec: 'Cardiologist', hosp: 'Apollo Hospital', exp: '15 yrs', rating: 4.9, fee: 800, status: 'Active', slots: ['09:00', '10:00', '14:00', '15:00'], init: 'AS', appointments: 12 },
  { id: 'DR-002', name: 'Dr. Rajesh Kumar', spec: 'Neurologist', hosp: 'AIIMS Delhi', exp: '20 yrs', rating: 4.8, fee: 1200, status: 'Active', slots: ['09:00', '11:00', '14:00'], init: 'RK', appointments: 8 },
  { id: 'DR-003', name: 'Dr. Priya Nair', spec: 'Dermatologist', hosp: 'Fortis Hospital', exp: '8 yrs', rating: 4.7, fee: 600, status: 'Active', slots: ['10:00', '12:00', '16:00'], init: 'PN', appointments: 15 },
  { id: 'DR-004', name: 'Dr. Suresh Mehta', spec: 'Orthopedic', hosp: 'Manipal Hospital', exp: '18 yrs', rating: 4.9, fee: 1000, status: 'Active', slots: ['09:30', '11:00', '15:00'], init: 'SM', appointments: 10 },
  { id: 'DR-005', name: 'Dr. Kavitha Reddy', spec: 'Pediatrician', hosp: 'Rainbow Hospital', exp: '12 yrs', rating: 4.8, fee: 500, status: 'On Leave', slots: [], init: 'KR', appointments: 0 },
  { id: 'DR-006', name: 'Dr. Amit Verma', spec: 'Psychiatrist', hosp: 'Nimhans', exp: '10 yrs', rating: 4.6, fee: 900, status: 'Active', slots: ['14:00', '15:00', '16:00'], init: 'AV', appointments: 6 },
];

let appointments = [
  { id: 'APT-001', patient: 'Rohit Verma', pid: 'PT-001', doctor: 'Dr. Ananya Sharma', did: 'DR-001', date: '5 Apr 2026', time: '09:00', type: 'In-person', reason: 'BP Follow-up', status: 'Confirmed', fee: 800 },
  { id: 'APT-002', patient: 'Sunita Pillai', pid: 'PT-002', doctor: 'Dr. Ananya Sharma', did: 'DR-001', date: '5 Apr 2026', time: '10:00', type: 'In-person', reason: 'Arrhythmia Review', status: 'Confirmed', fee: 800 },
  { id: 'APT-003', patient: 'Arun Nair', pid: 'PT-003', doctor: 'Dr. Rajesh Kumar', did: 'DR-002', date: '5 Apr 2026', time: '11:00', type: 'In-person', reason: 'Heart Failure Check', status: 'Pending', fee: 1200 },
  { id: 'APT-004', patient: 'Meena Krishnan', pid: 'PT-004', doctor: 'Dr. Priya Nair', did: 'DR-003', date: '6 Apr 2026', time: '10:00', type: 'Video call', reason: 'Skin Checkup', status: 'Confirmed', fee: 600 },
  { id: 'APT-005', patient: 'Deepak Joshi', pid: 'PT-005', doctor: 'Dr. Suresh Mehta', did: 'DR-004', date: '6 Apr 2026', time: '09:30', type: 'In-person', reason: 'Knee Pain', status: 'Pending', fee: 1000 },
  { id: 'APT-006', patient: 'Lakshmi Rao', pid: 'PT-006', doctor: 'Dr. Ananya Sharma', did: 'DR-001', date: '7 Apr 2026', time: '14:00', type: 'In-person', reason: 'INR Review', status: 'Confirmed', fee: 800 },
  { id: 'APT-007', patient: 'Pooja Sharma', pid: 'PT-008', doctor: 'Dr. Amit Verma', did: 'DR-006', date: '7 Apr 2026', time: '15:00', type: 'Phone', reason: 'Mental Health Follow-up', status: 'Cancelled', fee: 900 },
  { id: 'APT-008', patient: 'Vikram Menon', pid: 'PT-007', doctor: 'Dr. Priya Nair', did: 'DR-003', date: '8 Apr 2026', time: '16:00', type: 'In-person', reason: 'Skin Rash', status: 'Confirmed', fee: 600 },
];

let orders = [
  { id: 'ORD-3001', patient: 'Rohit Verma', pid: 'PT-001', type: 'Medicine', items: [{ name: 'Amlodipine 5mg', qty: 2, price: 89 }, { name: 'Vitamin D3', qty: 1, price: 149 }], total: 327, status: 'Delivered', date: '28 Mar 2026', address: '12 Baner Rd, Pune' },
  { id: 'ORD-3002', patient: 'Sunita Pillai', pid: 'PT-002', type: 'Lab', items: [{ name: 'Full Body Checkup', qty: 1, price: 1999 }], total: 1999, status: 'Processing', date: '1 Apr 2026', address: '45 Koregaon Pk, Pune' },
  { id: 'ORD-3003', patient: 'Arun Nair', pid: 'PT-003', type: 'Medicine', items: [{ name: 'Furosemide 40mg', qty: 3, price: 59 }], total: 177, status: 'Pending', date: '3 Apr 2026', address: '7 Kalyani Ngr, Pune' },
  { id: 'ORD-3004', patient: 'Meena Krishnan', pid: 'PT-004', type: 'Medicine', items: [{ name: 'Propranolol 10mg', qty: 1, price: 45 }, { name: 'Omega-3', qty: 2, price: 349 }], total: 743, status: 'Shipped', date: '4 Apr 2026', address: '23 Viman Ngr, Pune' },
  { id: 'ORD-3005', patient: 'Deepak Joshi', pid: 'PT-005', type: 'Lab', items: [{ name: 'Cardiac Panel', qty: 1, price: 1299 }], total: 1299, status: 'Delivered', date: '2 Apr 2026', address: '8 FC Rd, Pune' },
  { id: 'ORD-3006', patient: 'Lakshmi Rao', pid: 'PT-006', type: 'Medicine', items: [{ name: 'Warfarin 5mg', qty: 2, price: 39 }, { name: 'Aspirin 75mg', qty: 1, price: 39 }], total: 117, status: 'Pending', date: '5 Apr 2026', address: '55 MG Rd, Pune' },
];

const activity = [
  { dot: 'green', text: 'New patient <strong>Pooja Sharma</strong> registered', time: '2m ago' },
  { dot: 'blue', text: 'Order <strong>ORD-3006</strong> placed by Lakshmi Rao', time: '14m ago' },
  { dot: 'amber', text: 'Appointment <strong>APT-007</strong> cancelled by patient', time: '31m ago' },
  { dot: 'red', text: 'Patient <strong>Arun Nair</strong> marked Critical', time: '1h ago' },
  { dot: 'purple', text: 'Dr. Kavitha Reddy set to <strong>On Leave</strong>', time: '2h ago' },
  { dot: 'blue', text: 'Order <strong>ORD-3004</strong> status updated to Shipped', time: '3h ago' },
  { dot: 'green', text: 'Appointment <strong>APT-006</strong> confirmed', time: '4h ago' },
];

// ─── STATE ───────────────────────────────────────────────────
let selectedPatient = null;
let currentModal = null;

// ─── UTILS ───────────────────────────────────────────────────
function toast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = 'toast show' + (type ? ' ' + type : '');
  setTimeout(() => t.className = 'toast', 2800);
}
function go(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function showPanel(id, el) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sb-item').forEach(i => i.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  el.classList.add('active');
  document.getElementById('tb-title').textContent = el.querySelector('span') ? el.querySelector('span').textContent : id;
  renderPanel(id);
}
function renderPanel(id) {
  if (id === 'dashboard') renderDashboard();
  else if (id === 'patients') renderPatients();
  else if (id === 'appointments') renderAppointments();
  else if (id === 'orders') renderOrders();
  else if (id === 'doctors') renderDoctors();
  else if (id === 'cart') renderCart();
  else if (id === 'settings') renderSettings();
}
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function pillStatus(s) {
  const map = { Active: 'pill-green', Confirmed: 'pill-green', Delivered: 'pill-green', Stable: 'pill-teal', Shipped: 'pill-blue', Processing: 'pill-blue', Pending: 'pill-amber', Critical: 'pill-red', Cancelled: 'pill-red', 'On Leave': 'pill-amber' };
  return `<span class="pill ${map[s] || 'pill-neutral'}">${s}</span>`;
}
function orderFlow(s) {
  const steps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const idx = steps.indexOf(s);
  return steps.map((st, i) => `<span class="sf-step ${i < idx ? 'done' : i === idx ? 'active pill-blue' : ''}">${st}</span>${i < steps.length - 1 ? '<span class="sf-arrow">›</span>' : ''}`).join('');
}

// ─── AUTH ─────────────────────────────────────────────────────
function doAdminLogin() {
  const e = document.getElementById('admin-email').value;
  const p = document.getElementById('admin-pass').value;
  if (e === ADMIN.email && p === ADMIN.pass) {
    go('s-app'); renderDashboard();
  } else {
    toast('Invalid credentials', 'error');
  }
}
function doLogout() { go('s-login'); toast('Signed out successfully'); }

// ─── DASHBOARD ───────────────────────────────────────────────
function renderDashboard() {
  document.getElementById('stat-patients').textContent = patients.length;
  document.getElementById('stat-appointments').textContent = appointments.length;
  document.getElementById('stat-orders').textContent = orders.length;
  document.getElementById('stat-revenue').textContent = '₹' + orders.reduce((a, o) => a + o.total, 0).toLocaleString();
  document.getElementById('stat-critical').textContent = patients.filter(p => p.status === 'Critical').length;
  document.getElementById('stat-pending').textContent = appointments.filter(a => a.status === 'Pending').length;

  // Recent activity
  document.getElementById('activity-feed').innerHTML = activity.map(a =>
    `<div class="activity-item"><div class="act-dot ${a.dot}"></div><div class="act-text">${a.text}</div><div class="act-time">${a.time}</div></div>`
  ).join('');

  // Recent orders
  document.getElementById('dash-orders').innerHTML = orders.slice(0, 5).map(o =>
    `<div class="cart-row">
      <div class="cart-icon" style="background:${o.type === 'Lab' ? 'var(--accent2)' : 'var(--green2)'};">${o.type === 'Lab' ? '🔬' : '💊'}</div>
      <div style="flex:1;"><div class="cart-name">${o.id} · ${o.patient}</div><div class="cart-sub">${o.items.map(i => i.name).join(', ')}</div></div>
      ${pillStatus(o.status)}
      <div class="cart-price">₹${o.total}</div>
    </div>`
  ).join('');

  // Upcoming appointments
  document.getElementById('dash-appts').innerHTML = appointments.filter(a => a.status !== 'Cancelled').slice(0, 5).map((a, i) => {
    const c = ci(i);
    return `<div class="cart-row">
      <div class="mini-av" style="background:${c.bg};color:${c.fg};">${a.patient.split(' ').map(w => w[0]).join('')}</div>
      <div style="flex:1;"><div class="cart-name">${a.patient}</div><div class="cart-sub">${a.doctor} · ${a.date} ${a.time}</div></div>
      ${pillStatus(a.status)}
    </div>`;
  }).join('');
}

// ─── PATIENTS ────────────────────────────────────────────────
let ptFilter = '';
function renderPatients(filter) {
  if (filter !== undefined) ptFilter = filter;
  const list = patients.filter(p =>
    p.name.toLowerCase().includes(ptFilter.toLowerCase()) ||
    p.id.toLowerCase().includes(ptFilter.toLowerCase()) ||
    p.condition.toLowerCase().includes(ptFilter.toLowerCase())
  );
  document.getElementById('pt-count').textContent = list.length + ' patients';
  document.getElementById('pt-tbody').innerHTML = list.map((p, i) => {
    const c = ci(i);
    return `<tr onclick="selectPatient('${p.id}')">
      <td><div class="cell-name"><div class="mini-av" style="background:${c.bg};color:${c.fg};">${p.init}</div><div><div>${p.name}</div><div class="mono" style="color:var(--text3);font-size:.68rem;">${p.id}</div></div></div></td>
      <td>${p.age}</td>
      <td><span class="pill pill-neutral mono">${p.blood}</span></td>
      <td>${p.condition}</td>
      <td style="color:var(--text2);">${p.last}</td>
      <td>${pillStatus(p.status)}</td>
      <td><div class="row-actions">
        <button class="icon-btn success" onclick="event.stopPropagation();editPatient('${p.id}')" title="Edit">
          <svg viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
        </button>
        <button class="icon-btn danger" onclick="event.stopPropagation();deletePatient('${p.id}')" title="Delete">
          <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
        </button>
      </div></td>
    </tr>`;
  }).join('');
  if (selectedPatient) selectPatient(selectedPatient.id);
}

function selectPatient(id) {
  const p = patients.find(x => x.id === id);
  if (!p) return;
  selectedPatient = p;
  const i = patients.indexOf(p);
  const c = ci(i);
  document.querySelectorAll('#pt-tbody tr').forEach(r => r.classList.remove('selected'));
  document.getElementById('pt-detail').style.display = 'block';
  document.getElementById('pt-placeholder').style.display = 'none';
  document.getElementById('pt-detail').innerHTML = `
    <div class="dp-header">
      <div class="dp-av" style="background:${c.bg};color:${c.fg};">${p.init}</div>
      <div style="flex:1;">
        <div class="dp-name">${p.name}</div>
        <div class="dp-meta">${p.id} · ${p.age}y · ${p.blood}</div>
      </div>
      ${pillStatus(p.status)}
    </div>
    <div class="dp-section">
      <div class="dp-sec-title">Vitals</div>
      <div class="vitals-row">
        <div class="vital-cell"><div class="vital-lbl">Blood Pressure</div><div class="vital-val">${p.vitals.bp} mmHg</div></div>
        <div class="vital-cell"><div class="vital-lbl">Pulse</div><div class="vital-val">${p.vitals.pulse} bpm</div></div>
        <div class="vital-cell"><div class="vital-lbl">SpO₂</div><div class="vital-val">${p.vitals.spo2}</div></div>
        <div class="vital-cell"><div class="vital-lbl">Temp</div><div class="vital-val">${p.vitals.temp}</div></div>
      </div>
    </div>
    <div class="dp-section">
      <div class="dp-sec-title">Clinical Info</div>
      <div class="dp-row"><span class="dp-key">Condition</span><span class="dp-val">${p.condition}</span></div>
      <div class="dp-row"><span class="dp-key">Allergies</span><span class="dp-val" style="color:var(--red);">${p.allergies}</span></div>
      <div class="dp-row"><span class="dp-key">Email</span><span class="dp-val" style="color:var(--accent);">${p.email}</span></div>
      <div class="dp-row"><span class="dp-key">Phone</span><span class="dp-val">${p.phone}</span></div>
      <div class="dp-row"><span class="dp-key">Last Visit</span><span class="dp-val">${p.last}</span></div>
    </div>
    <div class="dp-section">
      <div class="dp-sec-title">Current Medications</div>
      <div style="font-size:.8rem;color:var(--text2);line-height:1.6;">${p.meds}</div>
    </div>
    <div class="dp-section">
      <div class="dp-sec-title">Doctor Notes</div>
      <textarea id="pt-notes" style="width:100%;background:var(--bg3);border:1px solid var(--border2);border-radius:9px;padding:.6rem .9rem;color:var(--text);font-family:'Instrument Sans',sans-serif;font-size:.8rem;outline:none;resize:vertical;min-height:60px;">${p.notes}</textarea>
    </div>
    <div class="dp-actions">
      <div class="dp-act" onclick="openEditAppt('${p.id}')">+ Appointment</div>
      <div class="dp-act" onclick="toast('Order created for ${p.name}','success')">+ Order</div>
      <div class="dp-act primary" onclick="saveNotes('${p.id}')">Save Notes</div>
    </div>`;
}

function saveNotes(id) {
  const p = patients.find(x => x.id === id);
  if (p) { p.notes = document.getElementById('pt-notes').value; toast('Notes saved for ' + p.name, 'success'); }
}

function addPatient() {
  document.getElementById('m-pt-id').value = 'PT-00' + (patients.length + 1);
  openModal('modal-patient');
}
function editPatient(id) {
  const p = patients.find(x => x.id === id);
  if (!p) return;
  document.getElementById('m-pt-id').value = p.id;
  document.getElementById('m-pt-name').value = p.name;
  document.getElementById('m-pt-age').value = p.age;
  document.getElementById('m-pt-blood').value = p.blood;
  document.getElementById('m-pt-email').value = p.email;
  document.getElementById('m-pt-phone').value = p.phone;
  document.getElementById('m-pt-cond').value = p.condition;
  document.getElementById('m-pt-status').value = p.status;
  document.getElementById('m-pt-meds').value = p.meds;
  openModal('modal-patient');
}
function savePatient() {
  const id = document.getElementById('m-pt-id').value;
  const existing = patients.find(p => p.id === id);
  const data = {
    id, name: document.getElementById('m-pt-name').value,
    age: +document.getElementById('m-pt-age').value,
    blood: document.getElementById('m-pt-blood').value,
    email: document.getElementById('m-pt-email').value,
    phone: document.getElementById('m-pt-phone').value,
    condition: document.getElementById('m-pt-cond').value,
    status: document.getElementById('m-pt-status').value,
    meds: document.getElementById('m-pt-meds').value,
    last: '5 Apr 2026', vitals: existing?.vitals || { bp: '-', pulse: '-', spo2: '-', temp: '-' },
    allergies: existing?.allergies || 'None', notes: existing?.notes || '',
    init: document.getElementById('m-pt-name').value.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  };
  if (existing) Object.assign(existing, data);
  else patients.push(data);
  closeModal('modal-patient'); renderPatients(); toast((existing ? 'Updated' : 'Added') + ': ' + data.name, 'success');
}
function deletePatient(id) {
  if (!confirm('Delete patient ' + id + '?')) return;
  patients = patients.filter(p => p.id !== id);
  if (selectedPatient?.id === id) { selectedPatient = null; document.getElementById('pt-detail').style.display = 'none'; document.getElementById('pt-placeholder').style.display = 'block'; }
  renderPatients(); toast('Patient deleted', 'error');
}

// ─── APPOINTMENTS ────────────────────────────────────────────
let aptFilter = '';
function renderAppointments(filter) {
  if (filter !== undefined) aptFilter = filter;
  const list = appointments.filter(a =>
    a.patient.toLowerCase().includes(aptFilter.toLowerCase()) ||
    a.doctor.toLowerCase().includes(aptFilter.toLowerCase()) ||
    a.id.toLowerCase().includes(aptFilter.toLowerCase())
  );
  document.getElementById('apt-count').textContent = list.length + ' appointments';
  document.getElementById('apt-tbody').innerHTML = list.map((a, i) => {
    const c = ci(i);
    return `<tr>
      <td><span class="mono">${a.id}</span></td>
      <td><div class="cell-name"><div class="mini-av" style="background:${c.bg};color:${c.fg};">${a.patient.split(' ').map(w => w[0]).join('')}</div>${a.patient}</div></td>
      <td>${a.doctor}</td>
      <td>${a.date}</td>
      <td class="mono">${a.time}</td>
      <td>${a.type}</td>
      <td>${a.reason}</td>
      <td>${pillStatus(a.status)}</td>
      <td class="mono">₹${a.fee}</td>
      <td><div class="row-actions">
        <button class="appt-status-btn asb-confirm" onclick="changeApptStatus('${a.id}','Confirmed')">✓</button>
        <button class="appt-status-btn asb-cancel" onclick="changeApptStatus('${a.id}','Cancelled')">✕</button>
        <button class="icon-btn danger" onclick="deleteAppt('${a.id}')">
          <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
        </button>
      </div></td>
    </tr>`;
  }).join('');
}
function changeApptStatus(id, status) {
  const a = appointments.find(x => x.id === id);
  if (a) { a.status = status; renderAppointments(); toast('Appointment ' + id + ' ' + status.toLowerCase(), status === 'Confirmed' ? 'success' : 'error'); }
}
function deleteAppt(id) {
  appointments = appointments.filter(a => a.id !== id);
  renderAppointments(); toast('Appointment removed', 'error');
}
function openEditAppt(pid) {
  const p = patients.find(x => x.id === pid);
  if (p) document.getElementById('m-apt-patient').value = p.name;
  document.getElementById('m-apt-id').value = 'APT-' + String(appointments.length + 1).padStart(3, '0');
  openModal('modal-appt');
}
function saveAppt() {
  const id = document.getElementById('m-apt-id').value;
  const a = {
    id, patient: document.getElementById('m-apt-patient').value,
    pid: 'PT-000', doctor: document.getElementById('m-apt-doctor').value,
    did: 'DR-000', date: document.getElementById('m-apt-date').value,
    time: document.getElementById('m-apt-time').value,
    type: document.getElementById('m-apt-type').value,
    reason: document.getElementById('m-apt-reason').value,
    status: 'Pending', fee: +document.getElementById('m-apt-fee').value || 500
  };
  appointments.unshift(a);
  closeModal('modal-appt'); renderAppointments(); toast('Appointment created: ' + id, 'success');
}

// ─── ORDERS ─────────────────────────────────────────────────
let ordFilter = '';
function renderOrders(filter) {
  if (filter !== undefined) ordFilter = filter;
  const list = orders.filter(o =>
    o.patient.toLowerCase().includes(ordFilter.toLowerCase()) ||
    o.id.toLowerCase().includes(ordFilter.toLowerCase()) ||
    o.type.toLowerCase().includes(ordFilter.toLowerCase())
  );
  document.getElementById('ord-count').textContent = list.length + ' orders';
  document.getElementById('ord-tbody').innerHTML = list.map((o, i) => {
    const c = ci(i);
    return `<tr onclick="selectOrder('${o.id}')" id="ord-row-${o.id}">
      <td><span class="mono">${o.id}</span></td>
      <td><div class="cell-name"><div class="mini-av" style="background:${c.bg};color:${c.fg};">${o.patient.split(' ').map(w => w[0]).join('')}</div>${o.patient}</div></td>
      <td>${pillStatus(o.type === 'Lab' ? 'Processing' : 'Active').replace('Processing', o.type).replace('Active', o.type)}<span class="pill pill-neutral">${o.type}</span></td>
      <td>${o.items.length} item${o.items.length > 1 ? 's' : ''}</td>
      <td class="mono" style="color:var(--accent);">₹${o.total}</td>
      <td>${pillStatus(o.status)}</td>
      <td style="color:var(--text2);">${o.date}</td>
      <td><div class="row-actions">
        <button class="icon-btn success" onclick="event.stopPropagation();cycleOrderStatus('${o.id}')" title="Next Status">
          <svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>
        </button>
        <button class="icon-btn danger" onclick="event.stopPropagation();deleteOrder('${o.id}')" title="Delete">
          <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
        </button>
      </div></td>
    </tr>`;
  }).join('');
}
function selectOrder(id) {
  const o = orders.find(x => x.id === id);
  if (!o) return;
  document.getElementById('ord-detail').style.display = 'block';
  document.getElementById('ord-placeholder').style.display = 'none';
  document.getElementById('ord-detail').innerHTML = `
    <div style="margin-bottom:.75rem;"><div class="dp-name">${o.id}</div><div class="dp-meta">${o.patient} · ${o.date}</div></div>
    <div class="dp-row"><span class="dp-key">Type</span><span class="dp-val">${o.type}</span></div>
    <div class="dp-row"><span class="dp-key">Delivery Address</span><span class="dp-val" style="max-width:160px;text-align:right;">${o.address}</span></div>
    <div style="margin:.75rem 0 .4rem;font-size:.68rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--text3);">Items</div>
    ${o.items.map(it => `<div class="cart-row"><div style="flex:1;"><div class="cart-name">${it.name}</div><div class="cart-sub">Qty: ${it.qty}</div></div><div class="cart-price">₹${it.price * it.qty}</div></div>`).join('')}
    <div style="border-top:1px solid var(--border);margin-top:.5rem;padding-top:.75rem;display:flex;justify-content:space-between;font-size:.85rem;font-weight:700;">
      <span>Total</span><span style="color:var(--accent);font-family:'JetBrains Mono',monospace;">₹${o.total}</span>
    </div>
    <div style="margin-top:.75rem;">${orderFlow(o.status)}</div>
    <div class="dp-actions" style="margin-top:.75rem;">
      <div class="dp-act" onclick="cycleOrderStatus('${o.id}')">Update Status</div>
      <div class="dp-act danger" style="color:var(--red);" onclick="deleteOrder('${o.id}')">Cancel Order</div>
    </div>`;
}
function cycleOrderStatus(id) {
  const cycle = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const o = orders.find(x => x.id === id);
  if (!o) return;
  const idx = cycle.indexOf(o.status);
  o.status = cycle[(idx + 1) % cycle.length];
  renderOrders(); if (document.getElementById('ord-detail').style.display !== 'none') selectOrder(id);
  toast(id + ' → ' + o.status, 'success');
}
function deleteOrder(id) {
  orders = orders.filter(o => o.id !== id);
  renderOrders(); document.getElementById('ord-detail').style.display = 'none'; document.getElementById('ord-placeholder').style.display = 'block';
  toast('Order deleted', 'error');
}

// ─── DOCTORS ─────────────────────────────────────────────────
let drFilter = '';
function renderDoctors(filter) {
  if (filter !== undefined) drFilter = filter;
  const list = doctors.filter(d =>
    d.name.toLowerCase().includes(drFilter.toLowerCase()) ||
    d.spec.toLowerCase().includes(drFilter.toLowerCase())
  );
  document.getElementById('dr-count').textContent = list.length + ' doctors';
  document.getElementById('dr-tbody').innerHTML = list.map((d, i) => {
    const c = ci(i);
    return `<tr>
      <td><div class="cell-name"><div class="mini-av" style="background:${c.bg};color:${c.fg};">${d.init}</div><div><div>${d.name}</div><div style="font-size:.68rem;color:var(--text3);">${d.id}</div></div></div></td>
      <td>${d.spec}</td>
      <td>${d.hosp}</td>
      <td>${d.exp}</td>
      <td><span style="color:var(--amber);">★</span> ${d.rating}</td>
      <td class="mono">₹${d.fee}</td>
      <td>${d.appointments}</td>
      <td>${pillStatus(d.status)}</td>
      <td><div class="row-actions">
        <button class="icon-btn success" onclick="editDoctor('${d.id}')" title="Edit">
          <svg viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
        </button>
        <button class="icon-btn danger" onclick="deleteDoctor('${d.id}')" title="Remove">
          <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
        </button>
      </div></td>
    </tr>`;
  }).join('');
}
function editDoctor(id) {
  const d = doctors.find(x => x.id === id);
  if (!d) return;
  document.getElementById('m-dr-id').value = d.id;
  document.getElementById('m-dr-name').value = d.name;
  document.getElementById('m-dr-spec').value = d.spec;
  document.getElementById('m-dr-hosp').value = d.hosp;
  document.getElementById('m-dr-fee').value = d.fee;
  document.getElementById('m-dr-status').value = d.status;
  openModal('modal-doctor');
}
function addDoctor() {
  document.getElementById('m-dr-id').value = 'DR-' + String(doctors.length + 1).padStart(3, '0');
  openModal('modal-doctor');
}
function saveDoctor() {
  const id = document.getElementById('m-dr-id').value;
  const existing = doctors.find(d => d.id === id);
  const name = document.getElementById('m-dr-name').value;
  const data = {
    id, name, spec: document.getElementById('m-dr-spec').value,
    hosp: document.getElementById('m-dr-hosp').value,
    fee: +document.getElementById('m-dr-fee').value,
    status: document.getElementById('m-dr-status').value,
    exp: existing?.exp || '0 yrs', rating: existing?.rating || 4.5,
    init: name.split(' ').filter(w => !w.startsWith('Dr')).map(w => w[0]).join('').slice(0, 2).toUpperCase(),
    appointments: existing?.appointments || 0, slots: existing?.slots || []
  };
  if (existing) Object.assign(existing, data);
  else doctors.push(data);
  closeModal('modal-doctor'); renderDoctors(); toast((existing ? 'Updated' : 'Added') + ': ' + data.name, 'success');
}
function deleteDoctor(id) {
  doctors = doctors.filter(d => d.id !== id);
  renderDoctors(); toast('Doctor removed', 'error');
}

// ─── CART (Patient Cart View) ─────────────────────────────────
function renderCart() {
  const allItems = [];
  orders.forEach(o => o.items.forEach(it => allItems.push({ ...it, patient: o.patient, oid: o.id, type: o.type })));
  document.getElementById('cart-total-count').textContent = allItems.length + ' items across ' + orders.length + ' orders';
  document.getElementById('cart-revenue').textContent = '₹' + orders.reduce((a, o) => a + o.total, 0).toLocaleString();

  // Group by patient
  const byPatient = {};
  orders.forEach(o => {
    if (!byPatient[o.patient]) byPatient[o.patient] = [];
    byPatient[o.patient].push(o);
  });

  document.getElementById('cart-list').innerHTML = Object.entries(byPatient).map(([name, ords], pi) => {
    const c = ci(pi);
    const total = ords.reduce((a, o) => a + o.total, 0);
    return `<div class="card" style="margin-bottom:1rem;">
      <div class="card-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="mini-av" style="background:${c.bg};color:${c.fg};">${name.split(' ').map(w => w[0]).join('')}</div>
          <div><div style="font-weight:600;">${name}</div><div style="font-size:.72rem;color:var(--text2);">${ords.length} order(s)</div></div>
        </div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:.9rem;color:var(--accent);">₹${total.toLocaleString()}</div>
      </div>
      ${ords.map(o => `
        <div style="border-top:1px solid var(--border);padding:.75rem 0;">
          <div style="display:flex;justify-content:space-between;margin-bottom:.5rem;">
            <span class="mono" style="font-size:.75rem;">${o.id}</span>
            ${pillStatus(o.status)}
          </div>
          ${o.items.map(it => `<div class="cart-row"><div style="font-size:.7rem;background:var(--bg3);width:26px;height:26px;border-radius:6px;display:flex;align-items:center;justify-content:center;">${o.type === 'Lab' ? '🔬' : '💊'}</div><div style="flex:1;"><div class="cart-name">${it.name}</div><div class="cart-sub">Qty: ${it.qty} × ₹${it.price}</div></div><div class="cart-price">₹${it.qty * it.price}</div></div>`).join('')}
          <div style="display:flex;gap:.5rem;margin-top:.5rem;">
            <button onclick="cycleOrderStatus('${o.id}')" style="font-size:.72rem;padding:.25rem .65rem;border-radius:6px;border:1px solid var(--border2);background:var(--bg3);color:var(--text);cursor:pointer;">Update Status ↻</button>
            <button onclick="deleteOrder('${o.id}')" style="font-size:.72rem;padding:.25rem .65rem;border-radius:6px;border:1px solid var(--red2);background:var(--red2);color:var(--red);cursor:pointer;">Remove</button>
          </div>
        </div>`).join('')}
    </div>`;
  }).join('');
}

// ─── SETTINGS ────────────────────────────────────────────────
function renderSettings() { /* Static - rendered in HTML */ }

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('s-login').classList.contains('active')) doAdminLogin();
});
