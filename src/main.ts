import './style.css';
const themeButton = document.querySelector<HTMLButtonElement>('.theme-toggle');
const syncTheme = () => {
 const dark = document.documentElement.dataset.theme === 'dark';
 themeButton?.setAttribute('aria-pressed', String(dark));
 themeButton?.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
 const label = themeButton?.querySelector('.theme-label'); if(label) label.textContent=dark?'Светлая':'Тёмная';
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#141923':'#f5f7fb');
};
syncTheme();
themeButton?.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme',theme)}catch{}syncTheme()});
const updateProgress=()=>{const el=document.querySelector<HTMLElement>('.reading-progress');const total=document.documentElement.scrollHeight-innerHeight;if(el)el.style.transform=`scaleX(${total>0?scrollY/total:0})`};
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
const button=document.querySelector<HTMLButtonElement>('#verify');
button?.addEventListener('click',()=>{const done=button.dataset.done==='true';document.querySelector('#matched')!.textContent=done?'2':'3';document.querySelector('#issues')!.textContent=done?'1':'0';document.querySelector('#row-state')!.innerHTML=done?'<span class="warn">Проверить цену</span>':'<span class="ok">Цена сверена</span>';document.querySelector('#demo-status')!.textContent=done?'В примере одна цена требует проверки.':'В примере все три позиции сверены. Внешних записей нет.';button.textContent=done?'Сверить цену':'Повторить пример';button.dataset.done=String(!done)});
