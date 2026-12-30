'use strict';
const STORAGE_KEY = 'cr7kos-data-penghuni-v1';
const TOTAL_KAMAR = 12;
const TARIF = { Hemat: 650000, Nyaman: 900000, Lega: 1250000 };
const DATA_AWAL = [
  {id:1,nama:'Aulia Rahman',kamar:'A01',tipe:'Hemat',telepon:'081234567801',lunas:true},
  {id:2,nama:'Siti Nabila',kamar:'A02',tipe:'Hemat',telepon:'081234567802',lunas:false},
  {id:3,nama:'Fajar Maulana',kamar:'B01',tipe:'Nyaman',telepon:'081234567803',lunas:true},
  {id:4,nama:'Dewi Anggraini',kamar:'B02',tipe:'Nyaman',telepon:'081234567804',lunas:true},
  {id:5,nama:'Rizky Pratama',kamar:'B03',tipe:'Nyaman',telepon:'081234567805',lunas:true},
  {id:6,nama:'Nadia Putri',kamar:'B04',tipe:'Nyaman',telepon:'081234567806',lunas:false},
  {id:7,nama:'Andi Saputra',kamar:'C01',tipe:'Lega',telepon:'081234567807',lunas:true},
  {id:8,nama:'Rani Amelia',kamar:'C02',tipe:'Lega',telepon:'081234567808',lunas:false}
];
function ambilData(){
  try { const raw=localStorage.getItem(STORAGE_KEY); if(raw){const parsed=JSON.parse(raw);if(Array.isArray(parsed))return parsed;} } catch(error){console.warn('Data lokal tidak dapat dibaca; memakai data awal.',error);}
  return DATA_AWAL.map(item=>({...item}));
}
let residents=ambilData();
function simpanData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(residents));}
function rupiah(value){return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value);}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function hitung(){
  const rekap=Object.keys(TARIF).map(tipe=>{
    const items=residents.filter(item=>item.tipe===tipe);
    const tagihan=items.reduce((sum,item)=>sum+TARIF[tipe],0);
    const diterima=items.filter(item=>item.lunas).reduce((sum,item)=>sum+TARIF[tipe],0);
    return {tipe,terisi:items.length,lunas:items.filter(item=>item.lunas).length,tarif:TARIF[tipe],diterima,sisa:tagihan-diterima,tagihan};
  });
  return {rekap,totalTagihan:rekap.reduce((s,r)=>s+r.tagihan,0),diterima:rekap.reduce((s,r)=>s+r.diterima,0),sisa:rekap.reduce((s,r)=>s+r.sisa,0),terisi:residents.length};
}
function ringkasan(){
  const hasil=hitung();
  const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
  set('totalKamar',TOTAL_KAMAR);set('kamarTerisi',hasil.terisi);set('kamarKosong',Math.max(0,TOTAL_KAMAR-hasil.terisi));set('nilai',rupiah(hasil.totalTagihan));set('diterima',rupiah(hasil.diterima));set('sisa',rupiah(hasil.sisa));
}
function tampilkanLaporan(){
  const target=document.getElementById('rekap');if(!target)return;
  const {rekap}=hitung();
  target.innerHTML=rekap.map(row=>`<tr><th scope="row">${row.tipe}</th><td>${row.terisi}</td><td>${row.lunas}</td><td>${rupiah(row.tarif)}</td><td>${rupiah(row.diterima)}</td><td>${rupiah(row.sisa)}</td></tr>`).join('');
  ringkasan();
}
function renderRows(){
  const target=document.querySelector('#residentRows');if(!target)return;
  const query=(document.querySelector('#searchInput')?.value||'').trim().toLowerCase();
  const filter=document.querySelector('#statusFilter')?.value||'Semua';
  const filtered=residents.filter(item=>(item.nama.toLowerCase().includes(query)||item.kamar.toLowerCase().includes(query))&&(filter==='Semua'||(filter==='Lunas'?item.lunas:!item.lunas)));
  target.innerHTML=filtered.map(item=>`<tr><td>${item.id}</td><td>${escapeHtml(item.nama)}</td><td>${escapeHtml(item.kamar)}</td><td>${escapeHtml(item.tipe)}</td><td>${escapeHtml(item.telepon)}</td><td><span class="badge ${item.lunas?'text-bg-success':'text-bg-warning'}">${item.lunas?'Lunas':'Belum lunas'}</span></td><td><button class="btn btn-sm btn-outline-secondary me-1" type="button" data-toggle-payment="${item.id}">${item.lunas?'Batalkan lunas':'Tandai lunas'}</button><button class="btn btn-sm btn-outline-danger" type="button" data-delete="${item.id}">Hapus</button></td></tr>`).join('')||'<tr><td colspan="7" class="text-center text-muted">Data tidak ditemukan</td></tr>';
  const count=document.querySelector('#totalResidents');if(count)count.textContent=filtered.length;
  ringkasan();
}
function showToast(message='Data berhasil diperbarui.'){
  const toastEl=document.querySelector('#liveToast');if(!toastEl)return;
  const body=toastEl.querySelector('.toast-body');if(body)body.textContent=message;
  if(window.bootstrap?.Toast)bootstrap.Toast.getOrCreateInstance(toastEl).show();
}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelector('#searchInput')?.addEventListener('input',renderRows);
  document.querySelector('#statusFilter')?.addEventListener('change',renderRows);
  document.querySelector('#residentRows')?.addEventListener('click',event=>{
    const del=event.target.closest('[data-delete]');const pay=event.target.closest('[data-toggle-payment]');
    if(del){residents=residents.filter(item=>item.id!==Number(del.dataset.delete));simpanData();renderRows();tampilkanLaporan();showToast('Data penghuni dihapus.');}
    if(pay){const item=residents.find(row=>row.id===Number(pay.dataset.togglePayment));if(item){item.lunas=!item.lunas;simpanData();renderRows();tampilkanLaporan();showToast('Status pembayaran diperbarui.');}}
  });
  document.querySelector('#residentForm')?.addEventListener('submit',event=>{
    event.preventDefault();const nama=document.querySelector('#residentName').value.trim();const kamar=document.querySelector('#residentRoom').value.trim().toUpperCase();const tipe=document.querySelector('#residentType').value;const telepon=document.querySelector('#residentPhone').value.trim();
    if(!nama||!kamar||!tipe||!telepon)return;
    if(residents.some(item=>item.kamar===kamar)){alert('Nomor kamar sudah terisi.');return;}
    const tipeKamar=(kamar.startsWith('A')&&Number(kamar.slice(1))>=1&&Number(kamar.slice(1))<=3)?'Hemat':(kamar.startsWith('B')&&Number(kamar.slice(1))>=1&&Number(kamar.slice(1))<=5)?'Nyaman':(kamar.startsWith('C')&&Number(kamar.slice(1))>=1&&Number(kamar.slice(1))<=4)?'Lega':null;
    if(!tipeKamar||tipeKamar!==tipe){alert('Nomor kamar tidak sesuai tipe. A01–A03 Hemat, B01–B05 Nyaman, C01–C04 Lega.');return;}
    residents.push({id:Math.max(0,...residents.map(item=>item.id))+1,nama,kamar,tipe,telepon,lunas:false});simpanData();renderRows();tampilkanLaporan();
    if(window.bootstrap?.Modal)bootstrap.Modal.getOrCreateInstance(document.querySelector('#addModal')).hide();event.target.reset();showToast('Penghuni baru berhasil ditambahkan.');
  });
  ringkasan();renderRows();tampilkanLaporan();
});
