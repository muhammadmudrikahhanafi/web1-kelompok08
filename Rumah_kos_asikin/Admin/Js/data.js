const initialResidents=[
 {id:1,nama:"Aulia Rahman",kamar:"A-01",telepon:"081234567801",status:"Aktif"},
 {id:2,nama:"Siti Nabila",kamar:"A-02",telepon:"081234567802",status:"Aktif"},
 {id:3,nama:"Fajar Maulana",kamar:"B-01",telepon:"081234567803",status:"Menunggu"},
 {id:4,nama:"Dewi Anggraini",kamar:"B-02",telepon:"081234567804",status:"Aktif"},
 {id:5,nama:"Rizky Pratama",kamar:"C-01",telepon:"081234567805",status:"Nonaktif"}
];
let residents=[...initialResidents];
const tbody=document.querySelector("#residentRows");
function renderRows(){
 const q=(document.querySelector("#searchInput")?.value||"").toLowerCase();
 const f=document.querySelector("#statusFilter")?.value||"Semua";
 const rows=residents.filter(r=>(r.nama.toLowerCase().includes(q)||r.kamar.toLowerCase().includes(q))&&(f==="Semua"||r.status===f));
 tbody.innerHTML=rows.map(r=>`<tr><td>${r.id}</td><td>${escapeHtml(r.nama)}</td><td>${escapeHtml(r.kamar)}</td><td>${escapeHtml(r.telepon)}</td><td><span class="badge text-bg-${r.status==="Aktif"?"success":r.status==="Menunggu"?"warning":"secondary"}">${r.status}</span></td><td><button class="btn btn-sm btn-outline-danger" onclick="deleteResident(${r.id})">Hapus</button></td></tr>`).join("")||'<tr><td colspan="6" class="text-center text-muted">Data tidak ditemukan</td></tr>';
 document.querySelector("#totalResidents").textContent=residents.length;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function deleteResident(id){residents=residents.filter(r=>r.id!==id);renderRows();bootstrap.Toast.getOrCreateInstance(document.querySelector("#liveToast")).show();}
document.querySelector("#searchInput").addEventListener("input",renderRows);
document.querySelector("#statusFilter").addEventListener("change",renderRows);
document.querySelector("#residentForm").addEventListener("submit",e=>{
 e.preventDefault();const nama=document.querySelector("#residentName").value.trim(),kamar=document.querySelector("#residentRoom").value.trim(),telepon=document.querySelector("#residentPhone").value.trim();
 if(!nama||!kamar||!telepon)return;
 residents.push({id:Math.max(0,...residents.map(r=>r.id))+1,nama,kamar,telepon,status:"Menunggu"});
 renderRows();bootstrap.Modal.getOrCreateInstance(document.querySelector("#addModal")).hide();e.target.reset();
 bootstrap.Toast.getOrCreateInstance(document.querySelector("#liveToast")).show();
});
renderRows();
