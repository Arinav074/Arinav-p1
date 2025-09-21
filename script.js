// Typing Animation for Heading
const nameEl = document.getElementById("name");
const projectsEl = document.getElementById("projects");

const text = "ARINAV PROJECTS";
let i = 0;

function typeText() {
  if (i < text.length) {
    nameEl.textContent += text.charAt(i);
    i++;
    setTimeout(typeText, 150);
  } else {
    projectsEl.textContent = " 🚀"; // rocket only at end
  }
}
typeText();

// SECTION SWITCH
document.querySelectorAll('.nav-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.content-section').forEach(s=>s.classList.remove('active'));
    document.getElementById(btn.dataset.section).classList.add('active');
  });
});

// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '🌙' : '☀️';
});

// GAME TAB SWITCH
document.querySelectorAll('.game-tabs button').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelectorAll('.game').forEach(g=>g.classList.remove('active'));
    document.getElementById(tab.dataset.game).classList.add('active');
  });
});

// GAME 1: Clicker
let clicks=0;
document.getElementById('clickBtn').addEventListener('click',()=>{
  clicks++;
  document.getElementById('clickCount').textContent = clicks;
});

// GAME 2: Dice Roll
document.getElementById('rollDice').addEventListener('click',()=>{
  const num = Math.floor(Math.random()*6)+1;
  document.getElementById('diceResult').textContent = num;
});

// GAME 3: Guess Number
let secret = Math.floor(Math.random()*10)+1;
document.getElementById('checkGuess').addEventListener('click',()=>{
  const guess = Number(document.getElementById('guessInput').value);
  const msg = document.getElementById('guessMsg');
  if (guess === secret) {
    msg.textContent = 'Correct! 🎉 New number chosen!';
    secret = Math.floor(Math.random()*10)+1;
  } else {
    msg.textContent = 'Try again!';
  }
});

// GAME 4: Move Box
const moveBox = document.getElementById('moveBox');
let x=0,y=0;
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowUp') y-=10;
  if(e.key==='ArrowDown') y+=10;
  if(e.key==='ArrowLeft') x-=10;
  if(e.key==='ArrowRight') x+=10;
  moveBox.style.transform=`translate(${x}px,${y}px)`;
});

// GAME 5: Memory
const icons = ['🍎','🍎','🍌','🍌','🍇','🍇','🍒','🍒'];
let shuffled = icons.sort(()=>0.5-Math.random());
const grid = document.getElementById('memoryGrid');
let first=null, lock=false;

function checkWin() {
  if (document.querySelectorAll('.memory-card.flipped').length === icons.length) {
    setTimeout(() => alert('🎉 You matched all pairs!'), 300);
  }
}

shuffled.forEach(icon=>{
  const card=document.createElement('div');
  card.className='memory-card';
  card.textContent=icon;
  card.addEventListener('click',()=>{
    if(lock||card.classList.contains('flipped')) return;
    card.classList.add('flipped');
    if(!first){ first=card; }
    else{
      if(first.textContent!==card.textContent){
        lock=true;
        setTimeout(()=>{
          first.classList.remove('flipped');
          card.classList.remove('flipped');
          first=null; lock=false;
        },800);
      } else {
        first=null;
        checkWin();
      }
    }
  });
  grid.appendChild(card);
});

// GAME 6: Rock Paper Scissors
const rpsBtns = document.querySelectorAll('.rps');
const rpsResult = document.getElementById('rpsResult');
const choices = ['rock','paper','scissors'];

rpsBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    const user=btn.dataset.choice;
    const comp=choices[Math.floor(Math.random()*3)];
    if(user===comp) rpsResult.textContent=`Tie! Both chose ${user}`; 
    else if(
      (user==='rock'&&comp==='scissors')||
      (user==='paper'&&comp==='rock')||
      (user==='scissors'&&comp==='paper')
    ) rpsResult.textContent=`You Win! ${user} beats ${comp}`;
    else rpsResult.textContent=`You Lose! ${comp} beats ${user}`;
  });
});
