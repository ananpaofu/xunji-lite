const screens = {
  home: {
    image: 'assets/v3-home.png?v=1',
    kicker: 'DEVICE LINK',
    title: '设备联动',
    desc: '把地图、定位和物品导航放在一起。打开首页，就能确认重要物品最后出现的位置。',
    points: ['设备状态一目了然', '地图与物品导航', '快速进入呼唤功能']
  },
  sound: {
    image: 'assets/v3-sound.png?v=1',
    kicker: 'VOICE CALL',
    title: '声音呼唤',
    desc: '输入物品名、一键呼唤或使用语音呼唤。找不到时，让物品用声音回应你。',
    points: ['输入物品名称', '一键呼唤与语音呼唤', '自定义呼叫词']
  },
  me: {
    image: 'assets/v3-me.png?v=1',
    kicker: 'SETTINGS',
    title: '设置中心',
    desc: '把界面设置、通知中心、账号安全和使用指南集中起来，去掉与找回无关的内容。',
    points: ['界面与通知设置', '账号安全', '使用指南']
  }
};

const appScreen = document.getElementById('appScreen');
const appKicker = document.getElementById('appKicker');
const appTitle = document.getElementById('appTitle');
const appDesc = document.getElementById('appDesc');
const appPoints = document.getElementById('appPoints');
const tabs = [...document.querySelectorAll('.app-tab')];

function setScreen(key){
  const data = screens[key];
  if (!data || !appScreen) return;
  appScreen.src = data.image;
  appScreen.alt = `寻迹 App ${data.title}界面`;
  appKicker.textContent = data.kicker;
  appTitle.textContent = data.title;
  appDesc.textContent = data.desc;
  appPoints.innerHTML = data.points.map((p)=> `<li>${p}</li>`).join('');
  tabs.forEach((tab)=>{
    const on = tab.dataset.screen === key;
    tab.classList.toggle('active', on);
    tab.setAttribute('aria-selected', String(on));
  });
}

tabs.forEach((tab)=> tab.addEventListener('click', ()=> setScreen(tab.dataset.screen)));

const observer = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    if (entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach((el)=> observer.observe(el));
