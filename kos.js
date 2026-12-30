'use strict';
document.addEventListener('DOMContentLoaded',()=>{
  const themeButton=document.querySelector('#themeToggle');
  const saved=localStorage.getItem('cr7kos-theme');
  if(saved==='dark')document.body.classList.add('theme-dark');
  themeButton?.addEventListener('click',()=>{
    document.body.classList.toggle('theme-dark');
    localStorage.setItem('cr7kos-theme',document.body.classList.contains('theme-dark')?'dark':'light');
  });
  document.querySelector('#notificationButton')?.addEventListener('click',()=>{
    const notice=document.querySelector('#adminNotice');
    if(notice){notice.hidden=!notice.hidden;}
  });
  document.querySelector('#cetak')?.addEventListener('click',()=>window.print());
});
