const translations = {
 ru:{viewPhoto:'Смотреть фото',skip:'Перейти к содержанию',menu:'Меню',place:'Атмосфера',about:'О нас',contact:'Контакты',book:'Забронировать стол',cuisine:'КАВКАЗСКАЯ КУХНЯ · ТАЛЛИНН',hero1:'Вкус огня.',hero2:'Тепло Кавказа.',heroDesc:'Мясо с живых углей, хачапури из печи и вечера, которые хочется продлить. Приходите голодными. Уходите своими.',seeMenu:'Посмотреть меню',liveFire:'НА ЖИВОМ<br>ОГНЕ',toShare:'СОБРАТЬСЯ ЗА ОДНИМ СТОЛОМ',platter:'Ассорти на двоих',heroNote:'Хорошая еда. Щедрый стол. Ваши люди.',discover:'ОТКРОЙТЕ ДЛЯ СЕБЯ ',strip1:'Мясо на углях',strip2:'Кавказское гостеприимство',strip3:'Два зала и терраса',strip4:'Каждый день с 11:00',menuEye:'НАША КУХНЯ',menuTitle1:'Сначала -',menuTitle2:'предвкушение.',menuDesc:'От первого кусочка хачапури до последнего глотка чая. Откройте для себя вкусы Кавказа.',fullMenu:'Всё меню',grill:'На углях',starters:'Закуски',salads:'Салаты',dough:'Из печи',desserts:'Десерты',drinks:'Напитки',allergy:'Если у вас есть аллергия, пожалуйста, сообщите официанту.',moreDishes:'Посмотреть все блюда раздела',moreDishesHint:'Полный список блюд и цен в этом разделе',placeEye:'МЕСТО ДЛЯ ВАШИХ ВЕЧЕРОВ',placeTitle1:'Два зала.',placeTitle2:'Летняя терраса.',placeDesc:'Есть места, куда приходят поесть. И есть те, где за ужином незаметно проходит целый вечер.',placeDesc2:'Мягкий свет, два уютных зала и стол, за которым поместятся все ваши. А в тёплые дни - зелёная терраса под открытым небом.',room:'Два зала',terrace:'Летняя терраса',parking:'Парковка у ресторана',chooseTable:'Выбрать свой стол',interiorCaption:'OSMAN GRILL / ОСНОВНОЙ ЗАЛ',aboutEye:'ХАРАКТЕР OSMAN GRILL',aboutTitle1:'Всё начинается с огня.',aboutTitle2:'И делается от души.',coal:'Живой огонь',coalDesc:'Уголь, жар и внимание к каждому шампуру. Тот самый аромат, ради которого хочется вернуться.',food:'Кавказский характер',foodDesc:'Шашлык, долма, хачапури и ароматный плов. Знакомые рецепты, в которых главное - вкус.',table:'Щедрый стол',tableDesc:'Берите блюдо на всех, делитесь самым вкусным и никуда не спешите. У нас так принято.',invitationEye:'ДЛЯ УЖИНА НЕ НУЖЕН ПОВОД',invite1:'Просто соберите',invite2:'своих.',inviteDesc:'О еде и тёплом приёме позаботимся мы.',contactEye:'ЖДЁМ В ГОСТИ',contactTitle:'Приходите',contactTitle2:'в гости.',callNote:'Позвоните - поможем выбрать столик<br>для вашего вечера.',address:'АДРЕС',hours:'ЧАСЫ РАБОТЫ',sunThu:'Вс - Чт',friSat:'Пт - Сб',directions:'Построить маршрут',instagramNote:'Немного нашей атмосферы',footerNote:'Вкус огня.<br>Тепло Кавказа.',backTop:'Наверх ',search:'Найти блюдо…',allCategories:'Все разделы',nothing:'Ничего не нашли. Попробуйте другое название.',close:'Закрыть',openNav:'Открыть навигацию',closeNav:'Закрыть навигацию',openPhoto:'Посмотреть фотографию целиком',openNow:'Сейчас открыто',closedNow:'Сейчас закрыто · ждём с 11:00',menuError:'Не удалось загрузить меню. Откройте меню ресторана',menuLink:'Открыть меню ',title:'Osman Grill - вкус огня, тепло Кавказа'},
 en:{viewPhoto:'View photo',skip:'Skip to content',menu:'Menu',place:'The place',about:'Our story',contact:'Contact',book:'Reserve a table',cuisine:'CAUCASIAN CUISINE · TALLINN',hero1:'A taste of fire.',hero2:'A warmer welcome.',heroDesc:'Meat from the coals, khachapuri from the oven, and evenings worth lingering over. Arrive hungry. Leave feeling at home.',seeMenu:'Explore the menu',liveFire:'COOKED OVER<br>LIVE COALS',toShare:'BETTER AROUND ONE TABLE',platter:'A platter for two',heroNote:'Good food. A generous table. Your people.',discover:'DISCOVER OSMAN GRILL ',strip1:'Meat from the coals',strip2:'Caucasian hospitality',strip3:'Two rooms & a terrace',strip4:'Every day from 11:00',menuEye:'OUR KITCHEN',menuTitle1:'A little',menuTitle2:'anticipation.',menuDesc:'From the first bite of khachapuri to the last sip of tea. Discover the flavours of the Caucasus.',fullMenu:'The full menu',grill:'From the grill',starters:'Starters',salads:'Salads',dough:'From the oven',desserts:'Desserts',drinks:'Drinks',allergy:'Please let your waiter know about any food allergies.',moreDishes:'View all dishes in this category',moreDishesHint:'The complete list of dishes and prices',placeEye:'MAKE AN EVENING OF IT',placeTitle1:'Two dining rooms.',placeTitle2:'A summer terrace.',placeDesc:'Some places are for a quick bite. Others are where dinner turns into a whole evening.',placeDesc2:'Soft lighting, two welcoming rooms and a table with room for everyone. On warmer days, settle into our green outdoor terrace.',room:'Two dining rooms',terrace:'Summer terrace',parking:'Parking by the restaurant',chooseTable:'Find your table',interiorCaption:'OSMAN GRILL / MAIN DINING ROOM',aboutEye:'THE SOUL OF OSMAN GRILL',aboutTitle1:'It all starts with fire.',aboutTitle2:'And comes from the heart.',coal:'Live fire',coalDesc:'Coal, heat, and care for every skewer. That unmistakable aroma that brings you back.',food:'Caucasian roots',foodDesc:'Shashlik, dolma, khachapuri and fragrant plov. Familiar recipes that put flavour first.',table:'A generous table',tableDesc:'Order something to share, pass around your favourites and take your time. That is how we do it.',invitationEye:'GOOD COMPANY IS REASON ENOUGH',invite1:'Bring your',invite2:'favourite people.',inviteDesc:'We will take care of the food and the welcome.',contactEye:'COME ON OVER',contactTitle:'Come on',contactTitle2:'over.',callNote:'Give us a call - we will help you find<br>the right table for your evening.',address:'ADDRESS',hours:'OPENING HOURS',sunThu:'Sun - Thu',friSat:'Fri - Sat',directions:'Get directions',instagramNote:'A glimpse of life here',footerNote:'A taste of fire.<br>A warmer welcome.',backTop:'Back to top ',search:'Find a dish…',allCategories:'All categories',nothing:'No dishes found. Try a different name.',close:'Close',openNav:'Open navigation',closeNav:'Close navigation',openPhoto:'View full photograph',openNow:'Open now',closedNow:'Closed now · open from 11:00',menuError:'The menu could not load. View the restaurant menu',menuLink:'View the menu ',title:'Osman Grill - a taste of fire, a warmer welcome'},
 et:{viewPhoto:'Vaata fotot',skip:'Liigu sisu juurde',menu:'Menüü',place:'Atmosfäär',about:'Meist',contact:'Kontakt',book:'Broneeri laud',cuisine:'KAUKAASIA KÖÖK · TALLINN',hero1:'Elava tule maitse.',hero2:'Kaukaasia soojus.',heroDesc:'Liha sütelt, hatšapuri ahjust ja õhtud, mida tahaks pikendada. Tule näljasena. Lahku omainimesena.',seeMenu:'Vaata menüüd',liveFire:'ELAVATEL<br>SÜTEL',toShare:'KOOS ÜHE LAUA TAGA',platter:'Assortii kahele',heroNote:'Hea toit. Rikkalik laud. Sinu inimesed.',discover:'AVASTA OSMAN GRILL ',strip1:'Liha sütel',strip2:'Kaukaasia külalislahkus',strip3:'Kaks saali ja terrass',strip4:'Iga päev alates 11:00',menuEye:'MEIE KÖÖK',menuTitle1:'Kõigepealt -',menuTitle2:'maitseootus.',menuDesc:'Esimesest hatšapuriampsust viimase teesõõmuni. Avasta Kaukaasia maitsed.',fullMenu:'Kogu menüü',grill:'Grillilt',starters:'Suupisted',salads:'Salatid',dough:'Ahjust',desserts:'Magustoidud',drinks:'Joogid',allergy:'Palun teavita teenindajat oma toiduallergiatest.',moreDishes:'Vaata kõiki selle jaotise roogi',moreDishesHint:'Kõik selle jaotise road ja hinnad',placeEye:'KOHT SINU ÕHTUTELE',placeTitle1:'Kaks saali.',placeTitle2:'Suveterrass.',placeDesc:'Mõnda kohta tullakse sööma. Teises möödub õhtusöögi kõrval märkamatult terve õhtu.',placeDesc2:'Pehme valgus, kaks hubast saali ja laud kõigile sinu inimestele. Soojadel päevadel ootab roheline terrass vabas õhus.',room:'Kaks saali',terrace:'Suveterrass',parking:'Parkimine restorani juures',chooseTable:'Vali oma laud',interiorCaption:'OSMAN GRILL / SUUR SAAL',aboutEye:'OSMAN GRILLI HING',aboutTitle1:'Kõik algab tulest.',aboutTitle2:'Ja valmib südamega.',coal:'Elav tuli',coalDesc:'Süsi, kuumus ja tähelepanu igale vardale. See eriline aroom, mis kutsub ikka tagasi.',food:'Kaukaasia iseloom',foodDesc:'Šašlõkk, dolma, hatšapuri ja aromaatne pilaff. Tuttavad retseptid, kus esikohal on maitse.',table:'Rikkalik laud',tableDesc:'Telli midagi jagamiseks, paku kaaslastele parimat ja võta aega. Meil on nii kombeks.',invitationEye:'ÕHTUSÖÖGIKS POLE PÕHJUST VAJA',invite1:'Kutsu kokku',invite2:'oma inimesed.',inviteDesc:'Toidu ja sooja vastuvõtu eest hoolitseme meie.',contactEye:'OOTAME KÜLLA',contactTitle:'Ootame sind',contactTitle2:'külla.',callNote:'Helista - aitame leida sobiva laua<br>sinu õhtuks.',address:'AADRESS',hours:'LAHTIOLEKUAJAD',sunThu:'P - N',friSat:'R - L',directions:'Juhised kohale',instagramNote:'Veidi meie atmosfääri',footerNote:'Elava tule maitse.<br>Kaukaasia soojus.',backTop:'Üles ',search:'Leia roog…',allCategories:'Kõik jaotised',nothing:'Ühtegi rooga ei leitud. Proovi teist nimetust.',close:'Sulge',openNav:'Ava navigatsioon',closeNav:'Sulge navigatsioon',openPhoto:'Vaata tervet fotot',openNow:'Praegu avatud',closedNow:'Praegu suletud · avame kell 11:00',menuError:'Menüü laadimine ebaõnnestus. Vaata restorani menüüd',menuLink:'Vaata menüüd ',title:'Osman Grill - elava tule maitse, Kaukaasia soojus'}
};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const escapeHtml = s => String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang = 'ru';
try { const saved = new URLSearchParams(location.search).get('lang') || localStorage.getItem('osman-language'); if(translations[saved]) lang=saved; } catch {}
let categories = [], selected = 'shashlik', catalogCategory = 'all', requestId = 0;
const cache = {};
const t = key => translations[lang][key] || translations.ru[key] || key;
const asset = path => path ? `assets/${path.split('/').pop()}` : '';
const menuDialog = $('#menu-dialog');
const search = $('#menu-search');

async function setLanguage(next, updateUrl=false) {
 lang=next;
 const request = ++requestId;
 document.documentElement.lang=lang;
 document.title=t('title');
 $$('[data-t]').forEach(el => el.innerHTML=t(el.dataset.t));
 $$('[data-lang]').forEach(el=>{ const active=el.dataset.lang===lang; el.classList.toggle('active',active); el.setAttribute('aria-pressed',String(active)); });
 $$('[data-close]').forEach(el=>el.setAttribute('aria-label',t('close')));
 $('.nav-toggle').setAttribute('aria-label',t($('.nav-toggle').getAttribute('aria-expanded')==='true'?'closeNav':'openNav'));
 $('#expand-photo').setAttribute('aria-label',t('openPhoto'));
 search.placeholder=t('search');search.setAttribute('aria-label',t('search'));
 $('#menu-select').setAttribute('aria-label',t('menu'));
 $('.menu-tabs').setAttribute('aria-label',t('menu'));
 $('.hero-food>img').alt=t('platter');
 $('.place-photo>img').alt=t('interiorCaption');
 $('#photo-dialog>img').alt=t('interiorCaption');
 $('.invitation-bread').alt=lang==='ru'?'Аджарский хачапури Osman Grill':lang==='et'?'Osman Grilli Adžaaria hatšapuri':'Osman Grill Adjarian khachapuri';
 $('.invitation-platter').alt=lang==='ru'?'Ассорти шашлыков Osman Grill на троих':lang==='et'?'Osman Grilli šašlõki assortii kolmele':'Osman Grill mixed grill platter for three';
 $('.invitation-salad').alt=lang==='ru'?'Овощной салат Osman Grill':lang==='et'?'Osman Grilli köögiviljasalat':'Osman Grill vegetable salad';
 try { localStorage.setItem('osman-language',lang); } catch {}
 if(updateUrl){const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState({},'',url);}
 updateHours();
 try {
  const data=cache[lang] || await fetch(`menu-${lang}.json`).then(r=>{if(!r.ok)throw new Error('Menu unavailable');return r.json();});
  if(request!==requestId)return;
  categories=cache[lang]=data;
  renderFeatured();renderCatalogNav();renderCatalog();
 } catch {if(request!==requestId)return;$('#featured-menu').innerHTML=`<p class="no-results">${t('menuError')} <a href="https://osmangrill.ee/${lang}#menu" target="_blank" rel="noopener">${t('menuLink')}</a></p>`;}
}

function featuredItems(){
 const items=categories.find(c=>c.id===selected)?.items || [];
 if(selected==='shashlik')return [items[5],items[6],items[1],items[0]].filter(Boolean);
 if(selected==='starters')return [items[9],items[10],items[3],items[12]].filter(Boolean);
 if(selected==='desserts')return [items[2],items[5],items[6],items[9]].filter(Boolean);
 if(selected==='soft-drinks')return [items[7],items[14],items[1],items[13]].filter(Boolean);
 return items.slice(0,4);
}

function renderFeatured(){
 const items=featuredItems();
 $('#category-count').textContent=categories.find(c=>c.id===selected)?.items.length || '';
 $('#featured-menu').innerHTML=items.map((item,i)=>`<button class="dish-card" data-featured="${i}" aria-label="${escapeHtml(item.name)}, ${escapeHtml(item.price)}"><span class="dish-image">${item.image?`<img src="${asset(item.image)}" width="480" height="480" alt="${escapeHtml(item.name)}" loading="lazy">`:`<span class="dish-placeholder" aria-hidden="true">${selected==='soft-drinks'?'◉':'✳'}</span>`}</span><span class="dish-meta"><h3>${escapeHtml(item.name)}</h3><span class="price">${escapeHtml(item.price)}</span></span><span class="dish-note">${escapeHtml([item.portion,item.description].filter(Boolean).join(' · '))}</span></button>`).join('');
 $$('[data-featured]').forEach(b=>b.addEventListener('click',()=>openDish(items[Number(b.dataset.featured)])));
}

function activateTab(tab,focus=false){
 selected=tab.dataset.category;
 $$('.menu-tabs [role=tab]').forEach(b=>{const active=b===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
 $('#featured-menu').setAttribute('aria-labelledby',tab.id);
 renderFeatured();
 if(focus){tab.focus();tab.scrollIntoView({block:'nearest',inline:'nearest'});}
}
$$('.menu-tabs [role=tab]').forEach((b,i)=>{
 b.id=`category-tab-${i}`;b.tabIndex=i===0?0:-1;b.setAttribute('aria-controls','featured-menu');
 b.addEventListener('click',()=>activateTab(b));
 b.addEventListener('keydown',e=>{
  const tabs=$$('.menu-tabs [role=tab]');let index=i;
  if(e.key==='ArrowRight')index=(i+1)%tabs.length;
  else if(e.key==='ArrowLeft')index=(i-1+tabs.length)%tabs.length;
  else if(e.key==='Home')index=0;
  else if(e.key==='End')index=tabs.length-1;
  else return;
  e.preventDefault();activateTab(tabs[index],true);
 });
});
$('#featured-menu').setAttribute('aria-labelledby','category-tab-0');

function renderCatalogNav(){
 const entries=[{id:'all',title:t('allCategories')},...categories];
 $('#catalog-nav').innerHTML=entries.map(c=>`<button data-catalog="${c.id}" class="${c.id===catalogCategory?'active':''}" aria-pressed="${c.id===catalogCategory}">${escapeHtml(c.title)}</button>`).join('');
 $('#menu-select').innerHTML=entries.map(c=>`<option value="${c.id}">${escapeHtml(c.title)}</option>`).join('');
 $('#menu-select').value=catalogCategory;
 $$('[data-catalog]').forEach(b=>b.addEventListener('click',()=>selectCatalog(b.dataset.catalog)));
}
function selectCatalog(id){catalogCategory=id;search.value='';renderCatalogNav();renderCatalog();$('#catalog-items').scrollTop=0;}
function renderCatalog(){
 const q=search.value.trim().toLocaleLowerCase(lang);
 let html='';let count=0;
 categories.forEach(c=>{
  if(!q && catalogCategory!=='all' && catalogCategory!==c.id)return;
  const matches=c.items.map((item,i)=>({item,i})).filter(({item})=>!q || `${item.name} ${item.description} ${c.title}`.toLocaleLowerCase(lang).includes(q));
  if(!matches.length)return;
  count+=matches.length;
  html+=`<h3>${escapeHtml(c.title)}</h3>`+matches.map(({item,i})=>`<button class="catalog-item" data-dish="${c.id}:${i}">${item.image?`<img src="${asset(item.image)}" width="75" height="65" alt="" loading="lazy">`:''}<div><h4>${escapeHtml(item.name)}</h4><p>${escapeHtml([item.portion,item.description,...item.tags].filter(Boolean).join(' · '))}</p></div><span>${escapeHtml(item.price)}</span></button>`).join('');
 });
 $('#catalog-items').innerHTML=count?html:`<p class="no-results">${t('nothing')}</p>`;
 $$('[data-dish]').forEach(b=>b.addEventListener('click',()=>{const [id,index]=b.dataset.dish.split(':');openDish(categories.find(c=>c.id===id).items[Number(index)]);}));
}
function openCatalog(id='all'){
 catalogCategory=id;search.value='';renderCatalogNav();renderCatalog();
 if(!menuDialog.open)menuDialog.showModal();
 $('#catalog-items').scrollTop=0;
}
$('#full-menu').addEventListener('click',()=>openCatalog());
$('#category-more').addEventListener('click',()=>openCatalog(selected));
search.addEventListener('input',()=>{renderCatalog();$('#catalog-items').scrollTop=0;});
$('#menu-select').addEventListener('change',e=>selectCatalog(e.target.value));

function openDish(item){
 $('#dish-content').innerHTML=`${item.image?`<img src="${asset(item.image)}" width="480" height="480" alt="${escapeHtml(item.name)}">`:''}<h2 id="dish-title">${escapeHtml(item.name)}</h2><p class="dish-price">${escapeHtml(item.price)}</p>${item.portion?`<p class="dish-portion">${escapeHtml(item.portion)}</p>`:''}${item.description?`<p class="dish-description">${escapeHtml(item.description)}</p>`:''}${item.tags.length?`<p class="dish-description">${item.tags.map(escapeHtml).join(' · ')}</p>`:''}`;
 $('#dish-dialog').showModal();
}
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.close).close()));
$$('dialog').forEach(d=>{
 d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});
 d.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();d.close();}},true);
});
$('#expand-photo').addEventListener('click',()=>$('#photo-dialog').showModal());

function closeNav(){ $('.mobile-nav').hidden=true;$('.nav-toggle').setAttribute('aria-expanded','false');$('.nav-toggle').setAttribute('aria-label',t('openNav')); }
$('.nav-toggle').addEventListener('click',()=>{const open=$('.mobile-nav').hidden;$('.mobile-nav').hidden=!open;$('.nav-toggle').setAttribute('aria-expanded',String(open));$('.nav-toggle').setAttribute('aria-label',t(open?'closeNav':'openNav'));});
$$('.mobile-nav a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav();});
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang,true)));

function updateHours(){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Tallinn',weekday:'short',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
 const day=parts.find(p=>p.type==='weekday').value;
 const hour=Number(parts.find(p=>p.type==='hour').value);
 const open=hour>=11 || (hour<2 && ['Sat','Sun'].includes(day));
 $('#open-state').textContent=t(open?'openNow':'closedNow');
}
setInterval(updateHours,60000);
setLanguage(lang);
