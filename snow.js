'use strict';
const backend='https://lovi-snezhok-27.o-sintsova.workers.dev';
const $ = id => document.getElementById(id);
const smallMotion = matchMedia('(prefers-reduced-motion: reduce)');
const peek=new URLSearchParams(location.search).get('preview');
const trial=['1','99','149'].includes(peek);
function assign(){
 if(trial)return peek==='149'?'149':'99';
 let bucket;
 try{bucket=localStorage.getItem('snow27:price')}catch{}
 if(bucket==='99'||bucket==='149')return bucket;
 bucket=Math.random()<.5?'99':'149';
 try{localStorage.setItem('snow27:price',bucket)}catch{}
 return bucket;
}
const price=assign();
$('amount').textContent=price+'\u00a0₽';
$('agree').textContent='Да, за '+price+'\u00a0₽';
const sent=new Set(),pending=new Set();
function recorded(key){
 if(trial)return sent.has(key);
 try{return sent.has(key)||localStorage.getItem('snow27:'+key)==='1'}catch{return sent.has(key)}
}
async function count(event,key=event){
 if(recorded(key)||pending.has(key))return false;
 pending.add(key);
 try{
  if(!trial){
   const slot=event!=='visits'&&storyOf(card)?'/'+(card.i-firstStory):'';
   const res=await fetch(backend+'/api/pulse/'+price+'/'+event+slot,{method:'POST',credentials:'omit',mode:'cors',referrerPolicy:'no-referrer',redirect:'error',keepalive:true,signal:AbortSignal.timeout(9000)});
   if(res.status!==204)return false;
   try{localStorage.setItem('snow27:'+key,'1')}catch{}
  }
  sent.add(key);return true;
 }catch{return false}finally{pending.delete(key)}
}
function thanks(){
 $('poll').hidden=true;$('thanks').hidden=false;
 $('thanks').textContent=trial?'Пробный просмотр. Ответ не записан.':'Спасибо за ответ! Открытка остаётся бесплатной.';
}
const buttons=Array.from($('votes').querySelectorAll('button'));
for(const button of buttons)button.onclick=async()=>{
 if(recorded('answer'))return thanks();
 if(pending.has('answer'))return;
 count('shown');buttons.forEach(el=>el.disabled=true);
 const saved=await count(button.dataset.answer,'answer');
 if(saved||recorded('answer'))thanks();
 else{
  buttons.forEach(el=>el.disabled=false);$('thanks').hidden=false;
  $('thanks').textContent='Ответ не сохранился. Можно попробовать ещё раз или вернуться к указу.';
 }
};
if(recorded('answer'))thanks();
function visiblePoll(){
 if(!$('sheet').open||$('sample').hidden||document.hidden||$('poll').hidden)return;
 const box=$('amount').getBoundingClientRect(),area=$('sheet').getBoundingClientRect();
 if(box.height&&box.top>=Math.max(0,area.top)&&box.bottom<=Math.min(innerHeight,area.bottom))count('shown');
}
$('sheet').addEventListener('scroll',visiblePoll,{passive:true});
document.addEventListener('visibilitychange',visiblePoll);
window.addEventListener('resize',visiblePoll);

$('film').addEventListener('playing',()=>count('played'));
const wishes = [
 ['Десять дней на море','Чемодан взять. Рабочий чат оставить дома. Даже если он будет плакать.'],
 ['Завтрак в постель','Крошки в постели тоже входят в зону ответственности исполнителя.'],
 ['День без «А где у нас…»','Всем, кто что-нибудь потерял, Дед Мороз дарит способность искать.'],
 ['Свидание под снегом','Снег за мной. Термос, мандарины и фраза «Я уже у подъезда» — за тобой.'],
 ['Три законных «не хочу»','Без объяснения причин. Остаток можно перенести на февраль.'],
 ['Билет в маленькое путешествие','До соседнего города тоже считается. До соседнего магазина — нет.'],
 ['Воскресенье до обеда','Завтрак в два часа дня считать ранним. Шторы не открывать.'],
 ['Вечер без кастрюль','На вопрос «А что на ужин?» полагается один правильный ответ. «Всё уже в пути».'],
 ['Чай, выпитый горячим','Пока чашка не опустеет, все срочные вопросы внезапно становятся несрочными.'],
 ['Целый день без решений','Даже фильм выбираешь ты. Да, это самая трудная часть указа.'],
 ['Поход на каток','За руки держаться разрешаю. За бортик тоже. Особенно на поворотах.'],
 ['Ужин при свечах','Отключение электричества за организацию романтического вечера не засчитываю.'],
 ['Торт без повода','Повод прилагается. Этот указ.'],
 ['Прогулка под огнями','Телефоны достать один раз. Чтобы сфотографировать, как нам хорошо без телефонов.'],
 ['Выходной от уборки','За фразу «Ты только покажи, где у нас тряпка» назначаю ещё один выходной.'],
 ['Вечер старых фотографий','Самую смешную можно показать только после клятвы не делать из неё стикер.'],
 ['Живую встречу','Фразу «Надо как-нибудь увидеться» заменить на конкретные день и час.'],
 ['Плед и два часа тишины','Котам вход разрешён. Людям — только с чаем.'],
 ['Первый кусок торта','Уголок с самой большой розочкой. Розочку пополам не делить.'],
 ['Поездку за город','Если в сугроб провалились оба, сначала помочь. Потом смеяться. Или одновременно.']
,
 ["Денежный перевод любви","Переведи жене «Я тебя люблю» на карту. Сумму подбери так, чтобы было понятно, что очень."],
 ["Премию за терпение","За выдержку в течение года. Размер премии определи сам, вспомнив своё поведение."],
 ["Деньги на всякую ерунду","Что считать ерундой и сколько она стоит, решает получательница."],
 ["Тринадцатую зарплату","За работу мамой, поваром, психологом и семейным диспетчером. Отпускные начислить отдельно."],
 ["Возврат с процентами","Всё, что жена за год сэкономила со словами «Да ладно, обойдусь», вернуть ей. С процентами."],
 ["Выходные без лимита","Покупки оплатить. Допрос с пристрастием по каждому чеку отменить."],
 ["Исполнение желания по СБП","Банк на выбор. Сумма от души. Душу прошу не мельчить."],
 ["Кофе с круассаном","Я уж обрадовался, какое скромное желание. Перевернул листок. В Париже."],
 ["Выходные вдвоём","Я в курсе, сколько вас в семье. Считать я умею. Билета два."],
 ["Смену обстановки","Переставлять диван запрещаю. Доставай загранпаспорта."],
 ["Море в январе","Она хочет туда, где плюс тридцать. Прибавлять отопление в квартире бесполезно."],
 ["Отдых «Всё включено»","Проверь, входит ли в стоимость фраза «Я уже договорился, с кем останутся дети»."],
 ["Огоньки Шанхая","Я предложил ей посмотреть на ёлочную гирлянду. Она прислала фотографию Шанхая. Дальше ты."],
 ["Романтическое путешествие","На следующую фотографию отеля ответь «Когда летим?». Сердечко ты уже ставил в прошлом году."],
 ["Поездку в Италию","Пиццу на дом не предлагать. Эту лазейку я предусмотрел."],
 ["Оплаченную корзину на Wildberries","Всё, что она отложила на потом. Потом наступило."],
 ["Новую шубу","Я уточнил. Селёдку можешь убрать."],
 ["Ювелирное украшение","Спросил у неё размер. Говорит, два карата."],
 ["Новый телефон","Довод «Старый ещё работает» отклоняю. Я тоже ещё работаю. А мне уже несколько сотен лет."],
 ["Волшебное «Бери оба»","Произнести, пока жена выбирает между двумя платьями. Уверенно. На ценники не смотреть."],
 ["Новую сумочку","К имеющимся туфлям ничего не подходит. Я проверил. Вместе с ней."],
 ["Шопинг без чувства вины","На вопрос «Может, не надо?» отвечать исключительно «Надо, конечно!»"],
 ["Маленький блестящий подарок","Бриллианты подойдут. Ключи от новой машины тоже принимаются."],
 ["Свидание с мужем","Место выбираешь ты. Столик бронируешь ты. Вопрос «Ну а ты куда хочешь?» сегодня задаю только я."],
 ["День абсолютной правоты","Жена права с момента пробуждения. Апелляции принимаются завтра."],
 ["Три «Я же говорила»","Использовать в любое время. Исполнитель обязан вздохнуть и признать очевидное."],
 ["Букет без повода","Нет, ты ничего не натворил. Просто купи цветы. Пусть удивится."],
 ["Исполнение любого желания","Да, любого. Я тоже считаю, что погорячился. Но печать уже поставил."],
 ["Годовой абонемент на «Я сам»","Действует без предварительного напоминания. И без второго. И без семнадцатого."],
 ["Подарок мечты","Подсказки были весь год. В фотографиях, ссылках и разговорах. Начинай вспоминать."]
];
const firstSpecial=20;
const notes=[
 "Любимый, я тут просто в снежки играла…",
 "Пересылаю по принадлежности.",
 "Прошу ознакомиться и принять к исполнению.",
 "Я три раза перечитала. Всё правильно.",
 "Срок исполнения уточняй у меня.",
 "Я бы могла поймать другой снежок. Но зачем обижать пожилого человека?"
];
const stories=[
 [
  "sea",
  "Анталья в мае",
  "В мае ты выйдешь в халате на балкон отеля у пляжа Коньяалты. Внизу шумит море. На столике два кофе.",
  "Бери два билета в Анталью. И да, второй билет твой. А ты думал, я с ней полечу?",
  "Турция  ·  май"
 ],
 [
  "paris",
  "Завтрак в Париже",
  "В сентябре ты скажешь «Мне как обычно». И в кафе на Монмартре принесут два кофе и тёплые круассаны.",
  "Организуй завтрак на двоих. Адрес уточняю. Франция, Париж, Монмартр.",
  "Франция  ·  сентябрь"
 ],
 [
  "bonus",
  "27 000 ₽ на глупости",
  "На телефон придёт перевод с пометкой «На то самое, что ты три раза положила в корзину и три раза убрала».",
  "Переведи 27 000 ₽. Отчёт о расходах приму в виде счастливой улыбки.",
  "Премия  ·  2027"
 ],
 [
  "earrings",
  "Серьги с бриллиантами",
  "В марте ты найдёшь в кармане пальто бархатную коробочку. И на всякий случай проверишь второй карман.",
  "Спрячь в кармане коробочку с серьгами. Во второй положи записку «Я тоже тебя люблю».",
  "Ювелирный отдел  ·  март"
 ],
 [
  "spa",
  "Два дня в спа",
  "Ты будешь лежать в тёплом бассейне под открытым небом. Пойдёт снег. А телефон так и останется в номере.",
  "Забронируй на двоих отель с тёплым бассейном. И сам найди, где лежат плавки.",
  "Выходные  ·  две ночи"
 ],
 [
  "dresses",
  "Оба платья",
  "В примерочной ты отправишь две фотографии с вопросом «Какое?». Ответ придёт одним словом. «Оба».",
  "Когда придут две фотографии, напиши «Оба». И сразу оплати, пока не пришла третья.",
  "Шопинг  ·  два из двух"
 ],
 [
  "shanghai",
  "Вечер в Шанхае",
  "В октябре вы вдвоём будете смотреть, как зажигаются огни на другом берегу Хуанпу. И даже забудете сделать селфи.",
  "Купи два билета в Шанхай. Гирлянду я уже повесил на весь город.",
  "Китай  ·  октябрь"
 ],
 [
  "morning",
  "Утро до полудня",
  "В воскресенье ты проснёшься от запаха кофе. На часах 11:47. И за всё утро никто не спросит, где у нас хлеб.",
  "Принеси в постель кофе и сырники к 11:47. Хлеб там же, где вчера.",
  "Воскресенье  ·  11:47"
 ]
];
const messages=["В мае на балконе отеля у пляжа Коньяалты будут ждать два кофе. А с балкона будет видно море.", "В сентябре в маленьком кафе на Монмартре подадут два кофе и тёплые круассаны.", "На карту придёт перевод с пометкой «На то самое, что уже трижды исчезало из корзины».", "В марте в кармане пальто обнаружится бархатная коробочка. А во втором кармане ещё кое-что.", "Два дня вдвоём в отеле. Сверху падает снег, в бассейне тёплая вода. Телефон забыт в номере.", "Из примерочной улетят две фотографии с вопросом «Какое?». Ответ придёт одним словом.", "В октябре на набережной Вайтань зажгутся огни. Любоваться ими суждено вдвоём.", "Утром в воскресенье в спальне запахнет кофе. На часах 11:47. И за всё утро ни одного «А где у нас…?»"];
const firstStory=wishes.length;
for(const [,title,line] of stories)wishes.push([title,line]);
const storyOf=c=>c&&stories[c.i-firstStory];
const isSpecial=c=>c.i>=firstSpecial;
let card, received, catching=false, noticeTimer, session=0, picFile;
const base = location.origin + location.pathname;
const valid = name => Array.from(name).length<=24 &&
  (name==='' || /^\p{L}+(?:[ '\u2019-]\p{L}+)*$/u.test(name));
function nameFrom(el) {
  const name=el.value.normalize('NFC').trim().replace(/\s+/g,' ');
  if(valid(name))return name;
  el.setCustomValidity('Напиши имя буквами, без цифр и знаков. Можно оставить поле пустым.');
  el.reportValidity();
  return null;
}
for(const field of [$('nominee'),$('owner'),$('helper')])
 field.oninput=()=>field.setCustomValidity('');
function notify(str) {
  clearTimeout(noticeTimer);
  $('toast').textContent=str;
  noticeTimer=setTimeout(()=>$('toast').textContent='',3200);
}
// s1 keeps the original addresses. s2 carries only the chosen preset ids and optional names in the fragment.
function decode(s) {
  if(s.length>540 || !/^#s[123]\//.test(s))return null;
  try {
    const p=s.slice(4).split('/'),v2=s.startsWith('#s2/'),v3=s.startsWith('#s3/');
    if(p.length!==(v2?5:v3?4:3)||!/^(0|[1-9]\d?)$/.test(p[0]))return null;
    const i=+p[0], a=decodeURIComponent(p[1]), b=decodeURIComponent(p[2]);
    if(i>=wishes.length||!valid(a)||!valid(b))return null;
    if(v3)return i>=firstStory&&/^[01]$/.test(p[3])&&!(b&&p[3]==='1')?{i,a,b,husband:p[3]==='1'}:null;
    if(i>=firstStory)return null;
    if(!v2)return i<firstSpecial?{i,a,b}:null;
    if(i<firstSpecial||!/^\d$/.test(p[3])||+p[3]>notes.length||!/^([01])$/.test(p[4])||(p[4]==='1'&&b))return null;
    return {i,a,b,ps:+p[3],husband:p[4]==='1'};
  }catch{return null}
}
function exactLink() {
  if(storyOf(card))return base+'#s3/'+card.i+'/'+encodeURIComponent(card.a)+'/'+encodeURIComponent(card.b)+'/'+(card.husband?1:0);
  const special=isSpecial(card);
  return base+(special?'#s2/':'#s1/')+card.i+'/'+encodeURIComponent(card.a)+'/'+encodeURIComponent(card.b)+
    (special?'/'+(card.ps||0)+'/'+(card.husband?1:0):'');
}
const fortuneKey='snow27:fortune';
let memory;
function known() {
  let key;
  try {key=localStorage.getItem(fortuneKey)}catch{}
  const i=stories.findIndex(t=>t[0]===key);
  return i<0?memory:i;
}
function mine(){
  const slot=known()??Math.floor(Math.random()*stories.length);
  memory=slot;
  try{localStorage.setItem(fortuneKey,stories[slot][0])}catch{}
  return {i:firstStory+slot,a:'',b:'',husband:false};
}
function init(){
  session++;catching=false;card=null;received=decode(location.hash);
  $('sheet').close();$('stage').className='';
  $('result').hidden=$('magic').hidden=true;$('intro').hidden=false;
  $('nominee').value='';
  const saved=known()!==undefined;
  $('question').textContent=received?'Тебе прилетел снежок!':saved?'Твоё предсказание на 2027 год':'Что ждёт меня в 2027 году?';
  $('lead').textContent=received?'Дед Мороз оставил тебе личное поручение.':saved?'Свиток уже выбран. Можно снова открыть его и отправить открытку.':'Дед Мороз спрятал в снежке одно предсказание. Только для тебя.';
  $('catch').textContent=received?'Открыть снежок':saved?'Открыть свой свиток':'Поймать снежок';
  $('orb').setAttribute('aria-label',$('catch').textContent);
  if(location.hash&&!received&&!['#more','#girls'].includes(location.hash))notify('Этот снежок растаял. Можно открыть свой.');
  window.scrollTo(0,0);
}
function render(c,choice=false,face=false){
  card=c;picFile=null;
  const incoming=received===c,special=isSpecial(c),s=storyOf(c);
  if(!choice&&!incoming)count('cards');
  $('intro').hidden=$('magic').hidden=true;$('result').hidden=false;
  $('stage').className='open'+(choice?' choosing':'')+(special?' special':'')+(s?' fortune':'')+(face?' face':choice?' reverse':'');
  $('appoint').hidden=!choice||face;
  $('turnOver').hidden=!face;
  $('husband').hidden=!choice||!special;
  $('nominee').placeholder='Или впиши имя';
  $('hand').hidden=!c.ps;$('hand').textContent=c.ps?'P. S. '+notes[c.ps-1]:'';
  if(choice){$('nominee').value=c.b;$('nominee').setCustomValidity('')}
  $('number').textContent=choice?(face?'Твоё предсказание  ·  2027':'На обороте свитка'):'Указ № '+String(101+c.i)+' · 2027';
  $('lucky').textContent=s?(choice?'':(c.a?'Снежок пойман · '+c.a:incoming?'Вот что выпало…':'Мне выпало…')):(c.a||(incoming?'Автор снежка':'Я'))+(c.a||incoming?' получает':' получаю');
  $('wish').textContent=choice&&!face?'Поручение Деда Мороза':wishes[c.i][0];
  $('quip').textContent=choice&&!face?s[3]:s&&!choice?messages[c.i-firstStory]:wishes[c.i][1];
  $('task').hidden=!s||choice;$('task').textContent=s?s[3]:'';
  $('who').textContent=choice?'':(c.b||(c.husband?'Любимый муж':incoming?'Ты!':'Тот, кто поймает снежок'));
  $('modify').lastChild.textContent=c.a||c.b?'Изменить имена':'Вписать имена';
  for(const id of ['throw','extras','change','private','trailer'])$(id).hidden=choice||incoming;
  $('reply').hidden=!incoming;
  $('reply').textContent=known()===undefined?'Поймать свой снежок':'Моё предсказание';
  $('throw').querySelector('span').textContent=c.husband?'Отправить мужу':'Отправить открытку';
  $('trailer').querySelector('strong').textContent='Пусть Дед Мороз скажет сам';
  $('trailer').querySelector('.talk span').textContent='Смотреть пример с именем';
  $('status').lastChild.textContent='Для статуса';
  $('back').hidden=!received||incoming;
  void $('paper').offsetWidth;
  $('stage').classList.add('show');
  $('paper').focus({preventScroll:true});
  window.scrollTo(0,0);
  if(!choice||face)burst(innerWidth/2,Math.min(innerHeight*.36,330));
}
function magic(id,finish){
 const pen=$('globe').getContext('2d'),start=performance.now(),pi=Math.PI;
 function disk(x,y,r,c){pen.beginPath();pen.arc(x,y,r,0,pi*2);pen.fillStyle=c;pen.fill()}
 function draw(now){
  if(session!==id||!catching)return;
  const t=Math.min(1,(now-start)/2730);
  if(t>=1||smallMotion.matches)return finish();
  const end=Math.min(1,Math.max(0,(t-.69)/.26)), spin=1-(1-Math.min(t/.82,1))**2.25;
  pen.setTransform(1,0,0,1,300,300);pen.clearRect(-300,-300,600,600);
  const orb=pen.createRadialGradient(-55,-81,62,0,0,260);
  ['#1b587d','#205076','#0c344e','#a6f1ff'].forEach((c,i)=>orb.addColorStop([0,.6,.93,1][i],c));
  pen.save();pen.shadowColor='#abe7ff';pen.shadowBlur=30;disk(0,0,258,orb);pen.restore();
  for(let i=0;i<125;i++){
   const a=i*1.95+spin*pi*3*(1+i%3*.17),r=24+(i*61)%219;
   disk(Math.cos(a)*r,Math.sin(a)*r,(i%5)*.81+1,i%4?'#ecf8ffb0':'#ffe6a3');
  }
  const set=Array.from({length:8},(_,k)=>{
    const a=pi*2*(k/8+spin*2);return {k,d:Math.cos(a),x:Math.sin(a)*169,y:Math.cos(a)*105-30}
  }).sort((a,b)=>a.d-b.d);
  for(const {k,d,x,y} of set){
   pen.save();
   const z=(.69+d*.27)*(k?1-end:1+1.66*end);
   pen.globalAlpha=k?1-end:1;pen.translate(x,y*(k?1:1-end));pen.rotate(-.27+x*.0016+.16*end);pen.scale(z,z);
   const p=pen.createLinearGradient(0,-28,0,28);
   ['#a86131','#ffedb2','#fff7db','#d7a45c','#8c4c22'].forEach((c,n)=>p.addColorStop(n/4,c));
   pen.shadowColor='#001a30';pen.shadowBlur=11;pen.fillStyle=p;pen.beginPath();pen.roundRect(-70,-26,140,52,10);pen.fill();pen.shadowBlur=0;
   pen.fillStyle='#ab2225';pen.fillRect(-6,-26,12,52);
   disk(0,4,18,'#841932');disk(0,3,15,'#cb2733');pen.fillStyle='#ffde89';pen.textAlign='center';pen.font='bold 23px Georgia';pen.fillText('✦',0,10);
   pen.restore();
  }
  pen.beginPath();pen.arc(0,0,237,3.8,4.52);pen.strokeStyle='#ffffffb0';pen.lineCap='round';pen.lineWidth=7;pen.stroke();
  if(t>.72)$('incantation').textContent='Вот он. Твой!';
  requestAnimationFrame(draw);
 }
 $('magic').hidden=false;$('intro').hidden=$('result').hidden=true;
 $('stage').className='turning';$('incantation').textContent='Дед Мороз выбирает свиток…';
 requestAnimationFrame(draw);setTimeout(finish,3020);
}
function start(own=false) {
 if(catching)return;
 document.activeElement?.blur();catching=true;
 const id=++session,sentCard=!own&&received,saved=known()!==undefined;
 const reveal=sentCard||mine();
 const finish=()=>{
  if(session!==id||!catching)return;
  catching=false;
  if(sentCard)render(sentCard);else render(reveal,true,true);
 };
 if(saved||sentCard||smallMotion.matches)return finish();
 window.scrollTo(0,0);magic(id,finish);
}
$('flip').onclick=()=>render(card,true);
$('appoint').onsubmit=e=>{
 e.preventDefault();
 const b=nameFrom($('nominee'));if(!b)return;
 $('nominee').blur();render({...card,b,husband:false});
};
$('husband').onclick=()=>render({...card,b:'',husband:true});
$('anyone').onclick=()=>render({...card,b:'',husband:false});
$('begin').onsubmit=e=>{e.preventDefault();start()};
$('orb').onclick=()=>start();
$('reply').onclick=()=>start(true);
$('back').onclick=()=>render(received);
function show(id,title) {
  for(const x of ['editform','fallback','story','sample'])$(x).hidden=x!==id;
  $('modalName').textContent=title;
  $('sheet').showModal();$('sheet').scrollTop=0;
}
$('close').onclick=$('return').onclick=()=>$('sheet').close();
$('sheet').addEventListener('close',()=>$('film').pause());
$('trailer').onclick=()=>{
  const film=$('film'),story=storyOf(card);
  $('dedication').textContent=card.b|| (card.husband?'Любимый муж':'Тому, кто поймал снежок');
  $('failedFilm').hidden=true;
  const filename='story-'+story[0]+'.mp4';
  film.onerror=()=>{
    if(film.src===backend+'/'+filename){
      film.src=filename;film.play().catch(()=>{});
    }else $('failedFilm').hidden=false;
  };
  film.src=backend+'/'+filename;
  film.setAttribute('aria-label','Дед Мороз. '+story[1]);
  show('sample','Дед Мороз на связи');
  count('opened');requestAnimationFrame(visiblePoll);
  film.currentTime=0;
  film.play().catch(()=>{});
};
$('modify').onclick=()=>{
  $('owner').value=card.a;$('helper').value=card.b;
  for(const x of ['owner','helper'])$(x).setCustomValidity('');
  $('helper').placeholder=card.husband?'Любимый муж':'Тот, кто поймает снежок';
  show('editform','Имена на открытке');
};
$('editform').onsubmit=e=>{
  e.preventDefault();
  const a=nameFrom($('owner'));if(a===null)return;
  const b=nameFrom($('helper'));if(b===null)return;
  $('sheet').close();
  render({...card,a,b,...(isSpecial(card)?{husband:!b&&card.husband}:{})});
};
function linkPreview() {
  $('url').value=$('exact').checked?exactLink():base;
  $('envelope').textContent=$('exact').checked?
   'Мне выпало предсказание на 2027 год. И там для тебя кое-что на обороте ❄️':
   'Вот где я играю в снежки с Дедом Морозом ❄️ Здесь можно сделать свою открытку без регистрации.';
  $('tip').textContent='';
  $('withLink').hidden=!navigator.share;
}
$('copy').onclick=()=>{
  $('exact').checked=false;linkPreview();show('fallback','Ссылка на игру');
};
$('exact').onchange=linkPreview;
$('url').onclick=()=>$('url').select();
$('copyAgain').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('url').value);
    $('tip').textContent='Ссылка скопирована';
  }catch{
    $('url').focus();$('url').select();$('url').setSelectionRange(0,$('url').value.length);
    $('tip').textContent='Удерживай выделенный адрес и выбери «Скопировать».';
  }
};
$('withLink').onclick=async()=>{
  try{await navigator.share({text:$('envelope').textContent,url:$('url').value})}
  catch(e){if(e.name!=='AbortError')$('tip').textContent='Скопируй ссылку и вставь её в сообщение.'}
};
// Рисуем отдельную открытку с полным текстом. Никаких ссылок и метаданных участника.
function makePicture(mode) {
  const cn=document.createElement('canvas');cn.width=1080;cn.height=1920;
  const g=cn.getContext('2d');g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#061f30';g.fillRect(0,0,1080,1920);
  const art=$('moroz');
  if(art.naturalWidth)g.drawImage(art,0,0,1080,1080);
  const grad=g.createLinearGradient(0,515,0,1070);
  grad.addColorStop(0,'#061f3000');grad.addColorStop(1,'#061f30');g.fillStyle=grad;g.fillRect(0,515,1080,575);
  const ink='#332318',red='#9b1d27',gold='#ffd995',cream='#fff4d9';
  function line(text,y,font,col,width=850) {
    g.font=font;g.fillStyle=col;g.fillText(text,540,y,width);
  }
  g.shadowColor='#031728';g.shadowBlur=21;g.shadowOffsetY=6;
  const fortune=storyOf(card),extra=!!fortune||!!card.ps;
  g.translate(0,extra?-160:-95);
  line('Лови снежок!',658,'bold 100px Georgia, serif','#fff8e9',960);
  g.shadowBlur=0;g.shadowOffsetY=0;
  g.fillStyle=cream;g.fillRect(62,747,956,extra?1021:861);
  g.strokeStyle='#c39855';g.lineWidth=3;g.strokeRect(80,765,920,extra?985:825);g.lineWidth=1;g.strokeRect(88,773,904,extra?969:809);
  line('✦   '+$('number').textContent.toUpperCase()+'   ✦',842,'bold 33px Arial, sans-serif','#754625');
  line($('lucky').textContent,935,'italic 52px Georgia, serif',ink);
  function block(text,cy,size,weight,family,col,height,maxWidth) {
    let parts;
    do{
      g.font=weight+' '+size+'px '+family;
      parts=[''];
      for(const word of text.split(' ')){
        const n=parts.length-1, val=(parts[n]+' '+word).trim();
        if(g.measureText(val).width>maxWidth&&parts[n])parts.push(word);
        else parts[n]=val;
      }
      if(parts.length*size*1.14<=height||size<30)break;
      size-=2;
    }while(true);
    parts.forEach((s,i)=>line(s,cy+(i-(parts.length-1)/2)*size*1.14,g.font,col,maxWidth));
  }
  block(wishes[card.i][0].replace('₽','руб.'),1064,78,'bold','Georgia, serif',red,185,842);
  block((fortune?messages[card.i-firstStory]:wishes[card.i][1]),1248,40,'normal','Arial, sans-serif',ink,165,818);
  line('За исполнение отвечает',1382,'37px Arial, sans-serif','#734d39');
  line($('who').textContent,1449,'bold 50px Georgia, serif',ink,830);
  line('Дед Мороз',1532,'italic 48px Georgia, serif',red);
  g.save();g.translate(884,1532);g.rotate(-0.2);
  for(const [r,color] of [[63,'#7a0e20'],[59,'#cb2733'],[51,'#ffb471'],[48,'#a51723']]){
    g.fillStyle=color;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();
  }
  g.lineWidth=4;g.lineCap='round';g.strokeStyle=gold;
  for(let i=0;i<6;i++) {
    g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-36);
    g.moveTo(-10,-25);g.lineTo(0,-16);g.lineTo(10,-25);g.stroke();
  }
  g.restore();
  if(fortune){
    g.fillStyle='#be9558';g.fillRect(197,1615,686,2);
    block(fortune[3].replace('₽','руб.'),1701,39,'italic','Georgia, serif','#183e5c',154,849);g.translate(0,160);
  }else if(extra){
    g.fillStyle='#be9558';g.fillRect(197,1615,686,2);
    block('P. S. '+notes[card.ps-1],1679,44,'italic','Georgia, serif','#183e5c',116,842);
    g.translate(0,160);
  }
  line(mode==='chat'?'Твой ход!':'Хочешь снежок?',fortune?1699:1705,'bold 62px Georgia, serif',gold);
  line(mode==='chat'?'Указ к исполнению примешь?':'Ответь мне снежинкой  ❄',1784,'47px Arial, sans-serif','#fff8ee');
  return cn;
}
let pictureUrl='';
function preview(mode) {
  if(mode==='status')count('status');
  const story=mode==='status';
  $('story').querySelector('p').textContent=story?
   'Сохрани картинку и выбери её в статусе. Кто захочет сыграть, пришлёт тебе снежинку.':
   'Можно отправить как обычное фото. Весь указ на картинке, отвечать можно прямо в чате.';
  show('story',story?'Для статуса':card.husband?'Снежок для мужа':'Твой снежок');
  $('sendStory').hidden=true;$('picture').hidden=true;
  $('postcard').hidden=true;
  if(pictureUrl)URL.revokeObjectURL(pictureUrl);
  picFile=null;
  const which=++session;
  function paint() {
    if(which!==session)return;
    makePicture(mode).toBlob(blob=>{
      if(which!==session)return;
      if(!blob){$('story').querySelector('p').textContent='Не удалось создать картинку. Сделай снимок экрана с указом.';return}
      pictureUrl=URL.createObjectURL(blob);
      $('postcard').src=pictureUrl;$('postcard').hidden=false;
      $('picture').hidden=false;
      if(typeof File==='function') {
        picFile=new File([blob],'snezhok.jpg',{type:'image/jpeg'});
        try{$('sendStory').hidden=!navigator.canShare?.({files:[picFile]})}catch{}
      }
    },'image/jpeg',.91);
  }
  if($('moroz').complete)paint();
  else $('moroz').decode().catch(()=>{}).then(paint);
}
$('throw').onclick=()=>preview(card.reply||isSpecial(card)?'chat':'status');
$('status').onclick=()=>preview(card.reply||isSpecial(card)?'status':'chat');
$('sendStory').onclick=async()=>{
  try{await navigator.share({files:[picFile]})}
  catch(e){if(e.name!=='AbortError')$('story').querySelector('p').textContent='Зажми картинку, сохрани её и выбери из «Фото».'}
};
$('picture').onclick=()=>{
  const a=document.createElement('a');a.href=pictureUrl;a.download='snezhok.jpg';
  document.body.append(a);a.click();a.remove();
  $('story').querySelector('p').textContent='Если картинка попала в «Файлы», открой её и выбери «Поделиться» → «Сохранить изображение». Или зажми картинку здесь.';
};
count('visits');
window.addEventListener('hashchange',init);
init();

// Снежок, тихий снег и разлетающиеся кристаллы.
function snowball(){
 const c=$('ball').getContext('2d');
 c.translate(180,180);
 const light=c.createRadialGradient(-57,-65,8,-20,-25,192);
 light.addColorStop(0,'#fff');light.addColorStop(.45,'#f1fcff');light.addColorStop(.8,'#c4e7fa');light.addColorStop(1,'#81aace');
 c.fillStyle=light;c.beginPath();c.arc(0,0,164,0,Math.PI*2);c.fill();
 for(let j=0;j<8000;j++){
   const a=Math.random()*Math.PI*2,r=165*Math.sqrt(Math.random());
   const x=r*Math.cos(a),y=r*Math.sin(a);
   c.fillStyle=Math.random()>.35?'#fff':'#779cb7';c.globalAlpha=.05+Math.random()*.37;
   c.beginPath();c.arc(x,y,Math.random()*4+1,0,2*Math.PI);c.fill();
 }
}
snowball();
const view=$('flakes'),brush=view.getContext('2d');
let w=0,h=0,particles=[],prev=0,req;
const flakes=Array.from({length:64},()=>({x:Math.random(),y:Math.random(),s:Math.random(),t:Math.random()*6}));
function resize(){
  const d=Math.min(2,window.devicePixelRatio||1);
  w=view.clientWidth;h=view.clientHeight;
  view.width=w*d;view.height=h*d;brush.setTransform(d,0,0,d,0,0);
}
function burst(x,y) {
  if(smallMotion.matches)return;
  particles=Array.from({length:84},()=>{
    const a=2*Math.PI*Math.random(),v=85+Math.random()*350;
    return {x:w/2,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,al:1,r:1+4*Math.random()};
  });
}
function dot(x,y,r,al){
 brush.globalAlpha=al;brush.beginPath();brush.arc(x,y,r,0,Math.PI*2);brush.fill();
}
function frame(t){
  if(document.hidden||smallMotion.matches)return;
  const dt=Math.min(.05,(t-prev)/1000);
  req=requestAnimationFrame(frame);
  if(dt<.026)return;
  prev=t;brush.clearRect(0,0,w,h);brush.fillStyle='#fff';
  const limit=$('moroz').offsetHeight;
  for(const p of flakes){
    p.y=(p.y+dt*(12+p.s*33)/Math.max(h,1))%1;
    const px=w*p.x+Math.sin(p.t+t*.0006)*13,py=p.y*h;
    if(py<limit||px<w*.05||px>w*.95)
      dot(px,py,.55+p.s*1.65,.23+.5*p.s);
  }
  for(const p of particles){
    p.vy+=440*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.al-=dt*1.17;
    if(p.al>0)dot(p.x,p.y,p.r,p.al);
  }
  particles=particles.filter(p=>p.al>0);
}
function animate() {
 cancelAnimationFrame(req);resize();frame(performance.now());
}
if(window.ResizeObserver)new ResizeObserver(resize).observe($('stage'));
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',animate);
smallMotion.addEventListener?.('change',animate);
animate();

// Still art remains available for JPEG and if autoplay isn't permitted.
(()=>{
 const film=$('alive');
 film.muted=true;
 let timer;
 function stop(){
   clearTimeout(timer);
   film.pause();
   film.classList.remove('ready');
 }
 function allowed(){
   return !(document.hidden || smallMotion.matches || navigator.connection?.saveData || $('sheet').open);
 }
 function play(){
   clearTimeout(timer);
   if(!allowed())return stop();
   if(!film.hasAttribute('src'))film.src='wink.mp4';
   film.play().catch(stop);
 }
 film.addEventListener('playing',()=>film.classList.add('ready'));
 film.addEventListener('error',stop);
 film.addEventListener('ended',()=>{stop();timer=setTimeout(play,6500)});
 const changed=()=>{if(!allowed())stop();else play()};
 document.addEventListener('visibilitychange',changed);
 smallMotion.addEventListener?.('change',changed);
 new MutationObserver(changed).observe($('sheet'),{attributes:true,attributeFilter:['open']});
 window.addEventListener('pagehide',stop);
 window.addEventListener('pageshow',changed);
})();
