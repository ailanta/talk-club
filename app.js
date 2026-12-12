const data=`Знакомство|👋|meeting new friends|a school club|a summer camp
Питомцы|🐾|pets|a cat|a dog
Завтрак|🥐|breakfast|toast|porridge
Цвета|🎨|colours|green|blue
Игрушки|🧸|toys|a puzzle|a toy train
Фрукты|🍓|fruit|an apple|a peach
Напитки|🥤|drinks|juice|water
Одежда|🧢|clothes|a hoodie|a jacket
Мой дом|🏠|rooms|a bedroom|a kitchen
Школьные предметы|📚|school subjects|art|maths
Спорт|⚽|sports|tennis|football
Музыка|🎵|music|rock|jazz
Кино|🎬|films|a comedy|a cartoon
Книги|📖|books|a mystery|a comic
Выходные|🛼|weekend plans|a picnic|a bike ride
Кружки|🎭|after-school clubs|drama|dance
Каникулы|🏖️|holidays|camping|a beach trip
В кафе|☕|café snacks|a sandwich|a muffin
Подарки|🎁|presents|a board game|a scarf
Транспорт|🚲|transport|a bike|a bus
Командный проект|🧩|team projects|a class newspaper|a podcast
Экология|🌱|green habits|recycling|saving water
Путешествия|🧭|travel plans|a city tour|a hiking trip
Волонтёрство|🤝|volunteering|helping animals|planting trees
Технологии|💻|technology|robots|virtual reality
Фестиваль|🎪|festivals|a food festival|a music festival
Профессии|🔭|future jobs|teaching|engineering
Изобретения|💡|inventions|a solar car|a robot helper
Школьные новости|📰|school news|a sports report|an interview
Обмен культурой|🌍|cultural exchange|sharing recipes|sharing songs`.split('\n').map(s=>s.split('|'));
const app=document.querySelector('main'), read=k=>JSON.parse(localStorage.getItem(k)||'[]'),save=(k,v)=>localStorage.setItem(k,JSON.stringify(v)),level=i=>['A1','A2','B1'][Math.floor(i/10)];let filter='Все',i,n,pick,last,q,a,selection='';
function home(){app.innerHTML='<section><span>АНГЛИЙСКИЙ В ДИАЛОГАХ</span><h1>Давай поговорим!</h1><p>Выбери тему и начни разговор.</p></section><h2>Темы для практики</h2><nav>'+['Все','A1','A2','B1'].map(x=>'<button class="'+(filter===x?'active':'')+'" onclick="filter=this.textContent;home()">'+x+'</button>').join('')+'</nav><div class="grid">'+data.map(([t,e,en],j)=>filter==='Все'||filter===level(j)?'<button class="card" onclick="start('+j+')"><span class="icon">'+e+'</span><strong>'+t+'</strong>'+en+'<br><small>'+level(j)+' · 10 вопросов '+(read('done').includes(j)?'✓':'')+'</small></button>':'').join('')+'</div>'}
function start(j){i=j;n=0;last=0;pick='';draw();scrollTo(0,0)}
function draw(){const [t,e,en,x,y]=data[i], stages=[
['Let’s talk about '+en+'. Which would you choose?',[x,y]],
['You chose '+pick+'. Do you know much about it?',['Yes, quite a lot.','Only a little.']],
[last?'Would you like to learn with a friend?':'Would you like to teach a friend?',['Yes, together.','I prefer working alone.']],
[last?'Where do you like to work alone?':'Where could you meet your friend?',['At school.','At home.']],
[last?'When are you free at home?':'When are you free at school?',['In the morning.','In the afternoon.']],
[last?'What time in the afternoon works for you?':'What time in the morning works for you?',last?['At three.','At four.']:['At nine.','At ten.']],
['Great, '+(window.time||'')+' How much time do you have?',['Half an hour.','One hour.']],
[last?'A whole hour! How shall we start?':'Half an hour! What shall we do first?',['Draw a picture.','Write about '+pick+'.']],
[last?'What will you write first?':'What will you draw first?',last?['A short title.','My first idea.']:['A small sketch.','A big shape.']],
[last?'Good idea. Who will see your work first?':'Nice start. Who will you show it to?',['My family.','My classmates.']]];
if(n===1){const [topicQuestion,...choices]=questions[i];stages[1]=[pick[0].toUpperCase()+pick.slice(1)+". "+topicQuestion,choices]}if(n===2)stages[2]=["You said, “"+stagesAnswer+"” Shall we explore "+en+" with a friend?",["Yes, together.","I prefer working alone."]];[q,a]=stages[n];app.innerHTML='<div class="panel"><small>'+level(i)+' · '+t+' · '+(n+1)+' / 10</small><h2 lang="en">'+q+'</h2><button onclick="say(q)">▷ Слушать вопрос</button><h3>Твой ответ</h3>'+a.map((v,j)=>'<div class="row"><button lang="en" onclick="answer('+j+')">'+v+'</button><button aria-label="Прослушать ответ" onclick="say(a['+j+'])">▷</button></div>').join('')+'<hr><small>Выдели английское слово и нажми </small><button onpointerdown="event.preventDefault()" onclick="add()">＋ В словарь</button><p id="msg" role="status"></p></div>'}
let stagesAnswer="";function answer(j){if(n===1)stagesAnswer=a[j];if(getSelection().toString().trim())return;if(!n)pick=a[j];if(n===5)window.time=a[j].toLowerCase();last=j;if(++n<10)draw();else{save('done',[...new Set([...read('done'),i])]);app.innerHTML='<section><h1>Диалог пройден!</h1><p>'+data[i][0]+' · 10 из 10</p><button onclick="home()">К темам</button></section>'}}
function say(s){if(!window.speechSynthesis){alert('Браузер не поддерживает озвучку.');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)}
function add(){let s=getSelection().toString().trim().toLowerCase();if(!/^[a-z][a-z’'-]*$/.test(s)){msg.textContent='Выдели одно английское слово.';return}save('words',[...new Set([...read('words'),s])]);msg.textContent='Сохранено · '+s}
function words(){app.innerHTML='<section><h1>Мой словарь</h1><p>Слова из твоих диалогов</p></section><div class="panel">'+(read('words').map((w,j)=>'<div class="row"><button onclick="say(read(\'words\')['+j+'])">▷ '+w+'</button></div>').join('')||'Выделяй новые слова в диалоге, чтобы повторять их здесь.')+'</div>'}home()

