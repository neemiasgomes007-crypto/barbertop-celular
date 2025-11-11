// AOS init
if (window.AOS) AOS.init({ duration: 900, once: true });

// elements
const loader = document.getElementById('loader');
const loginModal = document.getElementById('loginModal');
const bookingModal = document.getElementById('bookingModal');
const closeBookingModal = document.getElementById('closeBookingModal');
const site = document.getElementById('site');
const loginEnter = document.getElementById('loginEnter');
const loginDemo = document.getElementById('loginDemo');
const toggleThemeBtn = document.getElementById('toggleTheme');
const themeIcon = document.getElementById('themeIcon');
const fidelidadeCountEl = document.getElementById('fidelidadeCount');
const heroBg = document.getElementById('heroBg'); 

// MENU MOBILE ELEMENTS (NOVOS)
const toggleMenuMobile = document.getElementById('toggleMenuMobile');
const mobileMenu = document.getElementById('mobileMenu');
const openLoginMobile = document.getElementById('openLoginMobile');

// show loader then login
function showLoginAfterLoad(){
  loader.style.opacity = '0';
  setTimeout(()=> loader.style.display = 'none', 600);
}
window.addEventListener('load', ()=> setTimeout(showLoginAfterLoad, 700));

// particles (login + hero)
if (window.particlesJS) {
  particlesJS("particles-login", {
    "particles": {"number":{"value":60},"color":{"value":"#FFD700"},"shape":{"type":"circle"},"opacity":{"value":0.45},"size":{"value":3},"line_linked":{"enable":false},"move":{"speed":1.2}}
  });
  particlesJS("particles-hero", {
    "particles": {"number":{"value":40},"color":{"value":"#FFD700"},"opacity":{"value":0.25},"size":{"value":2.2},"line_linked":{"enable":false},"move":{"speed":0.6}}
  });
}

// open site from login
function openSiteFromLogin(){
  loginModal.classList.remove('modal-visible');
  loginModal.style.opacity = 0;
  setTimeout(() => {
    loginModal.style.display = 'none';
    site.classList.remove('hidden');
    if (window.AOS) AOS.refresh();
  }, 650);
}
loginEnter.addEventListener('click', openSiteFromLogin);
loginDemo.addEventListener('click', openSiteFromLogin);
document.querySelectorAll('#loginModal input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') openSiteFromLogin(); }));

// smooth nav links (funciona para desktop e mobile)
document.querySelectorAll('.nav a, .mobile-nav a').forEach(a=>{
  a.addEventListener('click', e=>{
    // Se for um link do menu mobile, ele já fecha pelo evento 'data-close-menu'
    e.preventDefault();
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
  });
});
document.getElementById('openServices')?.addEventListener('click', ()=> document.querySelector('#servicos').scrollIntoView({behavior:'smooth'}));

// theme toggle (APRIMORADO)
const root = document.documentElement;
const savedTheme = localStorage.getItem('bv_theme') || 'dark';
function applyTheme(t){
  if(t === 'light'){
    root.style.setProperty('--bg','#f7f7f8');
    root.style.setProperty('--panel','#ffffff');
    root.style.setProperty('--muted','#444');
    document.body.style.color = '#111';
    themeIcon.className = 'fa-solid fa-sun';
    if (heroBg) heroBg.style.filter = 'brightness(.8)';
  } else {
    root.style.setProperty('--bg','#0e0e0e');
    root.style.setProperty('--panel','#121212');
    root.style.setProperty('--muted','#b8b8b8');
    document.body.style.color = '#fff';
    themeIcon.className = 'fa-solid fa-moon';
    if (heroBg) heroBg.style.filter = 'brightness(.3)';
  }
  localStorage.setItem('bv_theme', t);
}
applyTheme(savedTheme);
toggleThemeBtn?.addEventListener('click', ()=> applyTheme(localStorage.getItem('bv_theme') === 'light' ? 'dark' : 'light'));

// fidelidade counter
let fidelidade = Number(localStorage.getItem('bv_fidelidade') || 0);
function updateFidelidadeUI(){ fidelidadeCountEl.textContent = fidelidade; }
updateFidelidadeUI();
document.querySelectorAll('.fidelidade-add').forEach(b=>{
  b.addEventListener('click', ()=>{
    fidelidade += 1;
    localStorage.setItem('bv_fidelidade', fidelidade);
    updateFidelidadeUI();
    b.textContent = 'Adicionado ✓';
    setTimeout(()=> b.textContent = 'Adicionar corte (fidelidade)', 1300);
  });
});

// LÓGICA DO MENU MOBILE (NOVO)
// Abre/Fecha o menu
toggleMenuMobile.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden-mobile-menu');
    document.body.classList.toggle('no-scroll', !mobileMenu.classList.contains('hidden-mobile-menu'));
});

// Fecha o menu ao clicar em um link
document.querySelectorAll('.mobile-nav a[data-close-menu]').forEach(a => {
    a.addEventListener('click', () => {
        mobileMenu.classList.add('hidden-mobile-menu');
        document.body.classList.remove('no-scroll');
    });
});

// Faz o login funcionar a partir do menu mobile
openLoginMobile.addEventListener('click', () => {
    mobileMenu.classList.add('hidden-mobile-menu');
    document.body.classList.remove('no-scroll');
    openSiteFromLogin(); // Redireciona para o login
});


// FUNÇÕES DO MODAL DE AGENDAMENTO DETALHADO
const modalServiceName = document.getElementById('modalServiceName');
const modalServiceInput = document.getElementById('modalServiceInput');

// 1. Abre o modal de agendamento com o serviço correto
document.querySelectorAll('.card-actions .btn-gold').forEach(btn => {
    btn.addEventListener('click', () => {
        const serviceKey = btn.getAttribute('data-service');
        let serviceName = '';
        if (serviceKey === 'corte') serviceName = 'Corte Masculino';
        else if (serviceKey === 'barba') serviceName = 'Design de Barba';
        else if (serviceKey === 'tratamento') serviceName = 'Tratamento Capilar';

        modalServiceName.textContent = serviceName;
        modalServiceInput.value = serviceName;
        bookingModal.classList.remove('hidden-modal');
    });
});

// 2. Fecha o modal de agendamento
closeBookingModal.addEventListener('click', () => {
    bookingModal.classList.add('hidden-modal');
});

// 3. Fechar modal ao clicar fora
bookingModal.addEventListener('click', (e) => {
    if (e.target.id === 'bookingModal') {
        bookingModal.classList.add('hidden-modal');
    }
});

// 4. Submissão do Formulário Rápido (Contatos)
document.getElementById('bookingForm')?.addEventListener('submit', e=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const name = fd.get('name'), service = fd.get('service'), phone = '5540028922';
  const text = encodeURIComponent(`Olá! Agendamento Rápido: Meu nome é ${name}. Quero agendar: ${service}.`);
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
});

// 5. Submissão do Formulário Detalhado do Modal (WhatsApp com informações completas)
document.getElementById('detailedBookingForm')?.addEventListener('submit', e=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const name = fd.get('name');
  const service = fd.get('service');
  const date = fd.get('date');
  const time = fd.get('time');
  const notes = fd.get('notes');
  const whatsappPhone = '5540028922';

  const text = encodeURIComponent(
    `💈 NOVO AGENDAMENTO DETALHADO 💈\n\n` +
    `Cliente: ${name}\n` +
    `Serviço: ${service}\n` +
    `Data/Hora: ${date} às ${time}\n` +
    `Telefone: ${fd.get('phone')}\n` +
    `Observações: ${notes || 'Nenhuma'}`
  );
  window.open(`https://wa.me/${whatsappPhone}?text=${text}`, '_blank');

  // Fecha e limpa o formulário
  bookingModal.classList.add('hidden-modal');
  e.target.reset();
});

// header scroll effect
const header = document.querySelector('.main-header');
window.addEventListener('scroll', ()=> header.classList.toggle('scrolled', window.scrollY > 80));

// set year
document.getElementById('year').textContent = new Date().getFullYear();

// subtle hero scale loop (cinematic)
setInterval(()=> {
  if(!heroBg) return;
  const s = 1 + Math.sin(Date.now()/40000) * 0.015;
  heroBg.style.transform = `scale(${s})`;
}, 1800);