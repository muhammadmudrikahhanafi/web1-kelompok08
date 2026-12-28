document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('#contactForm');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const n=document.querySelector('#nama').value.trim();const box=document.querySelector('#formNotice');box.textContent=`Terima kasih, ${n}. Pesan kamu berhasil dicatat (simulasi).`;box.style.display='block';form.reset();});}
 const year=document.querySelectorAll('[data-year]');year.forEach(el=>el.textContent=new Date().getFullYear());
});
