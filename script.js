const screens = {
  zh: {
    home: {
      image: 'assets/v3-home-cn.png?v=14',
      kicker: 'DEVICE LINK',
      title: '设备联动',
      desc: '把地图、定位和物品导航放在一起。打开首页，就能确认重要物品最后出现的位置。',
      points: ['设备状态一目了然', '地图与物品导航', '快速进入呼唤功能']
    },
    sound: {
      image: 'assets/v3-sound-cn.png?v=14',
      kicker: 'VOICE CALL',
      title: '声音呼唤',
      desc: '输入物品名、一键呼唤或使用语音呼唤。找不到时，让物品用声音回应你。',
      points: ['输入物品名称', '一键呼唤与语音呼唤', '自定义呼叫词']
    },
    me: {
      image: 'assets/v3-me-cn.png?v=14',
      kicker: 'SETTINGS',
      title: '设置中心',
      desc: '把界面设置、通知中心、账号安全和使用指南集中起来，去掉与找回无关的内容。',
      points: ['界面与通知设置', '账号安全', '使用指南']
    }
  },
  en: {
    home: {
      image: 'assets/v3-home-en.png?v=14',
      kicker: 'DEVICE LINK',
      title: 'Device link',
      desc: 'Map, location and item navigation in one place. Open the home screen and see where an important item last appeared.',
      points: ['Device status at a glance', 'Map and item navigation', 'Quick access to calling']
    },
    sound: {
      image: 'assets/v3-sound-en.png?v=14',
      kicker: 'VOICE CALL',
      title: 'Voice call',
      desc: 'Enter an item name, tap to call or use voice. When something is missing, let it answer back.',
      points: ['Enter an item name', 'Tap or voice call', 'Custom call words']
    },
    me: {
      image: 'assets/v3-me-en.png?v=14',
      kicker: 'SETTINGS',
      title: 'Settings',
      desc: 'Interface settings, notifications, account security and the guide are grouped together, with storage-only noise removed.',
      points: ['Interface and notifications', 'Account security', 'User guide']
    }
  }
};

let currentLang = 'zh';
let currentScreen = 'home';
const params = new URLSearchParams(location.search);
const slidesMode = params.get('slides') === '1';
if (slidesMode){
  document.documentElement.classList.add('slides');
  window.scrollTo(0, 0);
}

const appScreen = document.getElementById('appScreen');
const appKicker = document.getElementById('appKicker');
const appTitle = document.getElementById('appTitle');
const appDesc = document.getElementById('appDesc');
const appPoints = document.getElementById('appPoints');
const tabs = [...document.querySelectorAll('.app-tab')];
const modeToggle = document.getElementById('modeToggle');

const promoVideoBtn = document.getElementById('promoVideoBtn');
const videoModal = document.getElementById('videoModal');
const videoModalClose = document.getElementById('videoModalClose');
const promoVideo = document.getElementById('promoVideo');

function openVideoModal(){
  if (!videoModal) return;
  videoModal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (promoVideo){
    promoVideo.currentTime = 0;
    const play = promoVideo.play();
    if (play && typeof play.catch === 'function') play.catch(()=>{});
  }
}
function closeVideoModal(){
  if (!videoModal) return;
  videoModal.hidden = true;
  document.body.style.overflow = '';
  if (promoVideo) promoVideo.pause();
}
if (promoVideoBtn) promoVideoBtn.addEventListener('click', openVideoModal);
if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
if (videoModal) videoModal.addEventListener('click', (e)=>{ if (e.target === videoModal) closeVideoModal(); });
document.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closeVideoModal(); });

function setScreen(key){
  const data = screens[currentLang][key];
  if (!data) return;
  currentScreen = key;
  if (appScreen){
    appScreen.src = data.image;
    appScreen.alt = `${data.title} · XUNJI`;
  }
  appKicker.textContent = data.kicker;
  appTitle.textContent = data.title;
  appDesc.textContent = data.desc;
  appPoints.innerHTML = data.points.map((point)=> `<li>${point}</li>`).join('');
  tabs.forEach((tab)=>{
    const on = tab.dataset.screen === key;
    tab.classList.toggle('active', on);
    tab.setAttribute('aria-selected', String(on));
  });
}

function setLang(lang){
  currentLang = lang === 'en' ? 'en' : 'zh';
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-en][data-zh]').forEach((el)=>{
    const value = currentLang === 'zh' ? el.dataset.zh : el.dataset.en;
    if (value === undefined) return;
    if (el.tagName === 'H1'){
      el.innerHTML = currentLang === 'zh'
        ? '<span class="hero-line">用一种开心的方式，</span><span class="hero-line hero-line-accent">找到重要和常用的东西。</span>'
        : '<span class="hero-line">A happier way</span><span class="hero-line hero-line-accent">to find what matters.</span>';
    } else if (el.tagName === 'H2' && el.closest('.closing')){
      el.innerHTML = currentLang === 'zh'
        ? '不是又一项整理任务，<br>而是一句轻轻的回应。'
        : 'Not another chore.<br>Just a gentle answer.';
    } else {
      el.textContent = value.replace(/\s+/g, ' ').trim();
    }
  });
  document.querySelectorAll('.lang-btn').forEach((btn)=> btn.classList.toggle('active', btn.dataset.lang === currentLang));
  if (modeToggle) modeToggle.textContent = slidesMode
    ? (currentLang === 'zh' ? '自由滑动' : 'Free scroll')
    : (currentLang === 'zh' ? '演示版' : 'Slides');
  setScreen(currentScreen);
  try { localStorage.setItem('xunji-lite-lang', currentLang); } catch (e) {}
}

document.querySelectorAll('.lang-btn').forEach((btn)=> btn.addEventListener('click', ()=> setLang(btn.dataset.lang)));
tabs.forEach((tab)=> tab.addEventListener('click', ()=> setScreen(tab.dataset.screen)));

let savedLang = null;
try { savedLang = localStorage.getItem('xunji-lite-lang'); } catch (e) {}
setLang(savedLang === 'en' ? 'en' : 'zh');

if (modeToggle){
  modeToggle.addEventListener('click', ()=>{
    const url = new URL(location.href);
    if (slidesMode) url.searchParams.delete('slides');
    else url.searchParams.set('slides', '1');
    location.href = url.toString();
  });
}

const observer = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    if (entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach((el)=> observer.observe(el));

document.querySelectorAll('.btn,.header-btn,.header-cta,.app-tab,.progress button,.back-top,.slide-nav button').forEach((btn)=>{
  btn.addEventListener('click', (e)=>{
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top = (e.clientY - rect.top) + 'px';
    btn.appendChild(ripple);
    setTimeout(()=> ripple.remove(), 650);
  });
});

const scrollProgress = document.getElementById('scrollProgress');
const backTop = document.getElementById('backTop');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const sections = [...document.querySelectorAll('main > section')];

function updateScrollUI(){
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  scrollProgress.style.width = Math.min(100, (scrollY / max) * 100) + '%';
  backTop.classList.toggle('show', scrollY > 600);
  const marker = scrollY + 120;
  let active = sections[0];
  sections.forEach((section)=>{ if (section.offsetTop <= marker) active = section; });
  navLinks.forEach((link)=> link.classList.toggle('active', link.getAttribute('href') === '#' + active.id));
  if (slidesMode){
    const idx = Math.max(0, sections.indexOf(active));
    const indicator = document.getElementById('slideIndicator');
    if (indicator) indicator.textContent = String(idx + 1).padStart(2,'0') + ' / ' + String(sections.length).padStart(2,'0');
  }
}
window.addEventListener('scroll', updateScrollUI, {passive:true});
window.addEventListener('resize', updateScrollUI);
updateScrollUI();

backTop.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

function goToSlide(index){
  const next = Math.max(0, Math.min(sections.length - 1, index));
  const section = sections[next];
  if (!section) return;
  window.scrollTo({top:Math.max(0, section.offsetTop - 72), behavior:'smooth'});
}

if (slidesMode){
  let slideBusy = false;
  const move = (step)=>{
    if (slideBusy) return;
    const marker = scrollY + 120;
    let idx = 0;
    sections.forEach((section, i)=>{ if (section.offsetTop <= marker) idx = i; });
    goToSlide(idx + step);
    slideBusy = true;
    setTimeout(()=>{ slideBusy = false; }, 720);
  };
  window.addEventListener('wheel', (e)=>{
    if (Math.abs(e.deltaY) < 8) return;
    e.preventDefault();
    move(e.deltaY > 0 ? 1 : -1);
  }, {passive:false});
  let touchY = null;
  window.addEventListener('touchstart', (e)=>{ touchY = e.touches[0].clientY; }, {passive:true});
  window.addEventListener('touchend', (e)=>{
    if (touchY === null) return;
    const delta = touchY - e.changedTouches[0].clientY;
    if (Math.abs(delta) > 40) move(delta > 0 ? 1 : -1);
    touchY = null;
  }, {passive:true});
  window.addEventListener('keydown', (e)=>{
    if (['ArrowDown','PageDown',' '].includes(e.key)){ e.preventDefault(); move(1); }
    if (['ArrowUp','PageUp'].includes(e.key)){ e.preventDefault(); move(-1); }
  });
  document.getElementById('slidePrev').addEventListener('click', ()=> move(-1));
  document.getElementById('slideNext').addEventListener('click', ()=> move(1));
  document.querySelectorAll('a[href^="#"]').forEach((link)=>{
    link.addEventListener('click', (e)=>{
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      goToSlide(sections.indexOf(target));
    });
  });
}
