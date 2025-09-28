// script.js — menu + theme toggle + smooth scroll
document.addEventListener('DOMContentLoaded', function(){
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Mobile menu toggle
  menuToggle.addEventListener('click', ()=>{
    if(mainNav.style.display === 'flex') mainNav.style.display = 'none';
    else mainNav.style.display = 'flex';
  });

  // Theme toggle (Dark <-> Light)
  const stored = localStorage.getItem('theme');
  if(stored === 'light') body.classList.remove('theme-dark'), body.classList.add('theme-light'), themeToggle.textContent = 'Dark';
  else body.classList.remove('theme-light'), body.classList.add('theme-dark'), themeToggle.textContent = 'Light';

  themeToggle.addEventListener('click', ()=>{
    if(body.classList.contains('theme-dark')){
      body.classList.remove('theme-dark'); body.classList.add('theme-light'); themeToggle.textContent = 'Dark'; localStorage.setItem('theme','light');
    } else {
      body.classList.remove('theme-light'); body.classList.add('theme-dark'); themeToggle.textContent = 'Light'; localStorage.setItem('theme','dark');
    }
  });

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
    });
  });
});