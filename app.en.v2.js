const data=`Meeting new friends|👋|meeting new friends|a school club|a summer camp
Pets|🐾|pets|a cat|a dog
Breakfast|🥐|breakfast|toast|porridge
Colours|🎨|colours|green|blue
Toys|🧸|toys|a puzzle|a toy train
Fruit|🍓|fruit|an apple|a peach
Drinks|🥤|drinks|juice|water
Clothes|🧢|clothes|a hoodie|a jacket
Rooms|🏠|rooms|a bedroom|a kitchen
School subjects|📚|school subjects|art|maths
Sports|⚽|sports|tennis|football
Music|🎵|music|rock|jazz
Films|🎬|films|a comedy|a cartoon
Books|📖|books|a mystery|a comic
Weekend plans|🛼|weekend plans|a picnic|a bike ride
After-school clubs|🎭|after-school clubs|drama|dance
Holidays|🏖️|holidays|camping|a beach trip
Café snacks|☕|café snacks|a sandwich|a muffin
Presents|🎁|presents|a board game|a scarf
Transport|🚲|transport|a bike|a bus
Team projects|🧩|team projects|a class newspaper|a podcast
Green habits|🌱|green habits|recycling|saving water
Travel plans|🧭|travel plans|a city tour|a hiking trip
Volunteering|🤝|volunteering|helping animals|planting trees
Technology|💻|technology|robots|virtual reality
Festivals|🎪|festivals|a food festival|a music festival
Future jobs|🔭|future jobs|teaching|engineering
Inventions|💡|inventions|a solar car|a robot helper
School news|📰|school news|a sports report|an interview
Cultural exchange|🌍|cultural exchange|sharing recipes|sharing songs`.split('\n').map(s=>s.split('|'));
const app=document.querySelector('main'), read=k=>JSON.parse(localStorage.getItem(k)||'[]'),save=(k,v)=>localStorage.setItem(k,JSON.stringify(v)),level=i=>['A1','A2','B1'][Math.floor(i/10)];let filter='All',i,n,pick,last,q,a,selection='';
function home(){app.innerHTML='<section><span>ENGLISH CONVERSATION PRACTICE</span><h1>Let’s talk!</h1><p>Choose a topic to start a conversation.</p></section><h2>Practice topics</h2><nav>'+['All','A1','A2','B1'].map(x=>'<button class="'+(filter===x?'active':'')+'" onclick="filter=this.textContent;home()">'+x+'</button>').join('')+'</nav><div class="grid">'+data.map(([t,e,en],j)=>filter==='All'||filter===level(j)?'<button class="card" onclick="start('+j+')"><span class="icon">'+e+'</span><strong>'+t+'</strong><small>'+level(j)+' · 10 questions '+(read('done').includes(j)?'✓':'')+'</small></button>':'').join('')+'</div>'}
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
if(n===1){const [topicQuestion,...choices]=questions[i];stages[1]=[pick[0].toUpperCase()+pick.slice(1)+". "+topicQuestion,choices]}if(n===2)stages[2]=["You said, “"+stagesAnswer+"” Shall we explore "+en+" with a friend?",["Yes, together.","I prefer working alone."]];[q,a]=stages[n];app.innerHTML='<div class="panel"><small>'+level(i)+' · '+t+' · '+(n+1)+' / 10</small><h2 lang="en">'+q+'</h2><button onclick="say(q)">▷ Listen to the question</button><h3>Your answer</h3>'+a.map((v,j)=>'<div class="row"><button lang="en" onclick="answer('+j+')">'+v+'</button><button aria-label="Listen to this answer" onclick="say(a['+j+'])">▷</button></div>').join('')+'<hr><small>Select a word to save it. </small><button onpointerdown="event.preventDefault()" onclick="add()">＋ Save word</button><p id="msg" role="status"></p></div>'}
let stagesAnswer="";function answer(j){if(n===1)stagesAnswer=a[j];if(getSelection().toString().trim())return;if(!n)pick=a[j];if(n===5)window.time=a[j].toLowerCase();last=j;if(++n<10)draw();else{save('done',[...new Set([...read('done'),i])]);app.innerHTML='<section><h1>Conversation complete!</h1><p>'+data[i][0]+' · 10 of 10</p><button onclick="home()">Back to topics</button></section>'}}
function say(s){if(!window.speechSynthesis){alert('This browser cannot play speech audio.');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)}
function add(){let s=getSelection().toString().trim().toLowerCase();if(!/^[a-z][a-z’'-]*$/.test(s)){msg.textContent='Select one English word first.';return}save('words',[...new Set([...read('words'),s])]);msg.textContent='Saved · '+s}
function words(){app.innerHTML='<section><h1>My words</h1><p>Words from your conversations</p></section><div class="panel">'+(read('words').map((w,j)=>'<div class="row"><button onclick="say(read(\'words\')['+j+'])">▷ '+w+'</button></div>').join('')||'Save a word during a conversation to practise it here.')+'</div>'}home()

