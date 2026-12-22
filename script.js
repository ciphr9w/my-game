const topics = [
  {name:"New Year",icon:"✳",questions:[
    ["When is New Year’s Eve celebrated?","On 31 December, the last day of the year."],
    ["What do people traditionally do at midnight?","They count down, welcome the new year and often make a toast or wish."],
    ["What is a New Year’s resolution?","A promise or goal someone makes for the coming year, such as learning a skill or being more active."],
    ["Why do people watch fireworks on New Year’s Eve?","Fireworks are a festive way to mark the beginning of a new year. They create a sense of celebration and hope."],
    ["Imagine you are hosting an international New Year party. Name three traditions or activities you could include so that guests from different countries feel welcome.","For example: a countdown, sharing wishes, music and food from different cultures, or a tradition wall where guests explain a custom from home."]
  ]},
  {name:"Christmas",icon:"✧",questions:[
    ["On what date is Christmas Day celebrated in many countries?","25 December."],
    ["What plant is often used as a Christmas decoration and has red berries?","Holly."],
    ["Who is traditionally said to bring presents to children in many Christmas stories?","Santa Claus."],
    ["What is an Advent calendar, and what is its purpose?","It is a calendar with numbered doors or windows, usually opened one per day to count down the days until Christmas."],
    ["Compare two Christmas traditions from different countries. Give one similarity and one difference.","Answers may vary. For example, many countries decorate a tree, while meals, gift-giving times and local characters differ."]
  ]},
  {name:"Kalyady",icon:"❋",questions:[
    ["What does the Belarusian word “Kalyady” refer to?","A traditional winter holiday period and festive customs connected with Christmas and the New Year."],
    ["What do people traditionally sing when they go from house to house during Kalyady?","They sing carols, known as “kalядki” or Kalyady songs."],
    ["What is “kaliadavanne”?","A traditional custom in which groups visit homes, sing songs and wish the hosts health, happiness and prosperity."],
    ["Why might people wear costumes or carry a symbolic star during Kalyady celebrations?","Costumes and symbols help create a festive performance and represent traditional characters or the Christmas story."],
    ["How can Kalyady help preserve Belarusian cultural identity? Give two examples.","It passes songs, language, costumes and customs from one generation to another and brings communities together."]
  ]},
  {name:"Maslenitsa",icon:"☼",questions:[
    ["What food is most closely associated with Maslenitsa?","Pancakes, called bliny."],
    ["What season does Maslenitsa traditionally say goodbye to?","Winter."],
    ["Why are pancakes an important symbol of Maslenitsa?","Their round shape and golden colour are often associated with the sun and the coming of spring."],
    ["What are two common activities during Maslenitsa week?","Eating pancakes, visiting friends and relatives, folk games, singing and outdoor celebrations."],
    ["Maslenitsa is often described as a bridge between winter and spring. Explain this idea using two features of the holiday.","It includes winter farewell traditions and joyful outdoor activities that welcome warmer weather and the new season."]
  ]},
  {name:"Valentine’s Day",icon:"♡",questions:[
    ["On what date is Valentine’s Day celebrated?","14 February."],
    ["What is a common symbol of Valentine’s Day?","A heart."],
    ["Who can people celebrate on Valentine’s Day besides a romantic partner?","Friends, family members and other people they care about."],
    ["Why do some people exchange cards or small gifts on Valentine’s Day?","To express affection, appreciation, friendship or gratitude."],
    ["Do you think Valentine’s Day should focus only on romantic love? Give a reasoned opinion and an example.","There is no single correct opinion. A strong answer explains a view and supports it with an example, such as celebrating friendship or family."]
  ]},
  {name:"International Women’s Day",icon:"✿",questions:[
    ["On what date is International Women’s Day celebrated?","8 March."],
    ["What colour is often associated with International Women’s Day?","Purple is widely associated with the day; green and white are also used in its history."],
    ["Is International Women’s Day only about giving flowers and presents?","No. It also recognises women’s achievements and raises awareness of equal rights and opportunities."],
    ["Name two areas in which women’s achievements are recognised on this day.","For example: science, education, culture, sport, politics, business or community life."],
    ["Suggest a meaningful school activity for International Women’s Day that goes beyond giving gifts. Explain what students could learn from it.","For example: a presentation about women scientists, an interview project, or a display of women’s achievements. Explain how it encourages respect and equal opportunities."]
  ]}
];
const values=[100,200,300,400,500];
let used=new Set(), scores=[], teamCount=1, active=null;
const $=id=>document.getElementById(id);
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.add('hidden'));$(id).classList.remove('hidden')}

function teamLabel(i){return teamCount===1?'Score':`Team ${i+1}`}

function renderScores(){
  const row=$('scoresRow');
  row.innerHTML='';
  scores.forEach((s,i)=>{
    const pill=document.createElement('div');
    pill.className='score-pill';
    pill.innerHTML=`${teamLabel(i)} <strong>${s}</strong>`;
    row.appendChild(pill);
  });
}

function renderTeamAward(){
  const box=$('teamAward');
  box.innerHTML='';
  if(teamCount===1){
    const btn=document.createElement('button');
    btn.className='correct-btn';
    btn.textContent='Correct + points';
    btn.onclick=()=>mark(true,0);
    box.appendChild(btn);
    return;
  }
  const label=document.createElement('span');
  label.className='award-label';
  label.textContent='Award points to:';
  box.appendChild(label);
  scores.forEach((_,i)=>{
    const btn=document.createElement('button');
    btn.className='correct-btn team-score-btn';
    btn.textContent=`Team ${i+1}`;
    btn.onclick=()=>mark(true,i);
    box.appendChild(btn);
  });
}

function renderBoard(){
  const board=$('gameBoard');board.innerHTML='';
  const corner=document.createElement('div');corner.className='board-corner';corner.textContent='TOPIC';board.appendChild(corner);
  values.forEach(points=>{const h=document.createElement('div');h.className='points-head';h.textContent=points;board.appendChild(h)});
  topics.forEach((topic,ti)=>{
    const head=document.createElement('div');head.className='topic-head';
    head.innerHTML=`<span class="topic-number">TOPIC 0${ti+1}</span><span class="topic-name">${topic.name}</span>`;
    board.appendChild(head);
    values.forEach((points,qi)=>{
      const key=`${ti}-${qi}`;const btn=document.createElement('button');btn.className='tile';btn.textContent=points;btn.disabled=used.has(key);
      btn.addEventListener('click',()=>openQuestion(ti,qi,key));board.appendChild(btn);
    });
  });
  renderScores();
}

function openQuestion(ti,qi,key){
  active={ti,qi,key};const q=topics[ti].questions[qi];
  $('questionCategory').textContent=topics[ti].name.toUpperCase();$('questionPoints').textContent=`${values[qi]} POINTS`;
  $('questionText').textContent=q[0];$('answerText').textContent=q[1];
  $('answerBox').classList.add('hidden');$('showAnswerButton').classList.remove('hidden');$('markActions').classList.add('hidden');
  renderTeamAward();
  $('questionModal').classList.remove('hidden');
}
function closeQuestion(){ $('questionModal').classList.add('hidden'); active=null; }

// team picker
document.querySelectorAll('.team-opt').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.team-opt').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    teamCount=Number(btn.dataset.teams);
  });
});

$('startButton').onclick=()=>{
  scores=Array(teamCount).fill(0);
  used.clear();
  show('gameScreen');
  renderBoard();
};
$('rulesButton').onclick=()=>$('rulesModal').classList.remove('hidden');
$('closeRules').onclick=()=>$('rulesModal').classList.add('hidden');
$('gotItButton').onclick=()=>$('rulesModal').classList.add('hidden');
$('closeModal').onclick=closeQuestion;
$('showAnswerButton').onclick=()=>{$('answerBox').classList.remove('hidden');$('showAnswerButton').classList.add('hidden');$('markActions').classList.remove('hidden')};

function mark(correct,teamIndex){
  if(!active)return;
  used.add(active.key);
  if(correct) scores[teamIndex]+=values[active.qi];
  closeQuestion();
  renderBoard();
}
$('wrongButton').onclick=()=>mark(false,0);

$('finishButton').onclick=()=>{
  closeQuestion();
  const box=$('finalScores');
  box.innerHTML='';
  if(teamCount===1){
    box.innerHTML=`<div class="final-score"><span>YOUR FINAL SCORE</span><strong>${scores[0]}</strong><small>POINTS</small></div>`;
  } else {
    const wrap=document.createElement('div');
    wrap.className='final-scores-grid';
    scores.forEach((s,i)=>{
      const card=document.createElement('div');
      card.className='final-score team-final';
      card.innerHTML=`<span>${teamLabel(i)}</span><strong>${s}</strong><small>POINTS</small>`;
      wrap.appendChild(card);
    });
    box.appendChild(wrap);
  }
  show('resultScreen');
};

$('restartButton').onclick=()=>{used.clear();scores=[];show('startScreen')};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeQuestion();$('rulesModal').classList.add('hidden')}});
