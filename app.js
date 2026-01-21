// Booking
const appointmentForm = document.getElementById("appointmentForm");
if(appointmentForm){
  appointmentForm.addEventListener("submit", e=>{
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    if(!name||!email||!date||!time) return alert("اكمل كل البيانات");

    let appointments = JSON.parse(localStorage.getItem("appointments"))||[];
    appointments.push({name,email,date,time,status:"Pending"});
    localStorage.setItem("appointments",JSON.stringify(appointments));
    alert("تم حجز الموعد ✅");
    appointmentForm.reset();
  });
}

// Register
function register(){
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  if(!name||!email||!password) return alert("املأ كل الحقول");
  if(localStorage.getItem(email)) return alert("هذا البريد مسجل بالفعل!");
  localStorage.setItem(email,JSON.stringify({name,password}));
  alert("تم إنشاء الحساب ✅");
  window.location.href="login.html";
}

// Login
function login(){
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  if(email==="admin@admin.com" && password==="admin") return window.location.href="admin.html";
  const user = JSON.parse(localStorage.getItem(email));
  if(!user || user.password!==password) return alert("خطأ في البيانات");
  alert("تم تسجيل الدخول ✅");
  window.location.href="dashboard.html";
}

// Toggle Password
function togglePassword(id, el){
  const input = document.getElementById(id);
  input.type = input.type==="password"?"text":"password";
  el.textContent = el.textContent==="👁️"?"🙈":"👁️";
}

// Dashboard
const tableBody = document.querySelector("#appointmentsTable tbody");
if(tableBody){
  const appointments = JSON.parse(localStorage.getItem("appointments"))||[];
  appointments.forEach(a=>{
    const tr = document.createElement("tr");
    tr.innerHTML=`<td>${a.name}</td><td>${a.date}</td><td>${a.time}</td><td>${a.status||"Pending"}</td>`;
    tableBody.appendChild(tr);
  });
}

// Admin Panel
const adminTable = document.querySelector("#adminTable tbody");
const filterUser = document.getElementById("filterUser");
const filterDate = document.getElementById("filterDate");
const filterStatus = document.getElementById("filterStatus");

function loadAdminTable(){
  if(!adminTable) return;
  adminTable.innerHTML="";
  let appointments = JSON.parse(localStorage.getItem("appointments"))||[];
  const userFilter = filterUser?filterUser.value:"";
  const dateFilter = filterDate?filterDate.value:"";
  const statusFilter = filterStatus?filterStatus.value:"";

  appointments.filter(a=>
    (!userFilter || a.name.includes(userFilter)) &&
    (!dateFilter || a.date===dateFilter) &&
    (!statusFilter || a.status===statusFilter)
  ).forEach((a,i)=>{
    const tr = document.createElement("tr");
    tr.innerHTML=`<td>${a.name}</td><td>${a.date}</td><td>${a.time}</td><td>${a.status}</td>
      <td>
        <button onclick="updateStatus(${i},'Accepted')">Accept</button>
        <button onclick="updateStatus(${i},'Rejected')">Reject</button>
      </td>`;
    adminTable.appendChild(tr);
  });
}

function updateStatus(index,status){
  let appointments = JSON.parse(localStorage.getItem("appointments"))||[];
  appointments[index].status=status;
  localStorage.setItem("appointments",JSON.stringify(appointments));
  alert(`تم ${status}`);
  loadAdminTable();
}

if(filterUser) filterUser.addEventListener("input",loadAdminTable);
if(filterDate) filterDate.addEventListener("change",loadAdminTable);
if(filterStatus) filterStatus.addEventListener("change",loadAdminTable);

loadAdminTable();
