// Elemente
const categoryBtns = document.querySelectorAll(".category-btn");
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const frageEl = document.getElementById('frage');
const antwortenEl = document.getElementById('antworten');
const scoreEl = document.getElementById('score');
const highscoresEl = document.getElementById('highscores');
const progressBar = document.getElementById('progress-bar');
const timerEl = document.getElementById('time');

let aktuelleFrage = 0;
let punktzahl = 0;
let timer;
let timeLeft = 15;
let fragen = [];

// Kategorie 1 Vokabeln (alle bisherigen)
const vokabeln = {
  1:[
    { frage:"ferry", antworten:["Fähre","Boot","Schiff","Kreuzfahrt"], korrekt:0 },
    { frage:"sand", antworten:["Sand","Stein","Erde","Schnee"], korrekt:0 },
    { frage:"sunshine", antworten:["Sonnenschein","Regen","Wind","Wolke"], korrekt:0 },
    { frage:"accommodation", antworten:["Unterbringung","Hotel","Zimmer","Appartement"], korrekt:0 },
    { frage:"passport", antworten:["Pass","Ticket","Ausweis","Buch"], korrekt:0 },
    { frage:"departure", antworten:["Abflug","Ankunft","Flug","Reise"], korrekt:0 },
    { frage:"arrival", antworten:["Ankunft","Abflug","Reise","Station"], korrekt:0 },
    { frage:"board", antworten:["An Bord gehen","Abflug","Einsteigen","Reisen"], korrekt:0 },
    { frage:"suitcase", antworten:["Koffer","Rucksack","Tasche","Beutel"], korrekt:0 },
    { frage:"check in", antworten:["Gepäckaufgabe","Abflug","Ankunft","Ticket"], korrekt:0 },
    { frage:"couch surfing", antworten:["Couchsurfing","Hotel","Wohnung","Camping"], korrekt:0 },
    { frage:"luggage", antworten:["Gepäck","Koffer","Tasche","Rucksack"], korrekt:0 },
    { frage:"breeze", antworten:["Brise","Wind","Sturm","Luft"], korrekt:0 },
    { frage:"luxury", antworten:["Luxus","Billigkeit","Einfachheit","Standard"], korrekt:0 },
    { frage:"delay", antworten:["Verzögerung","Ankunft","Start","Abflug"], korrekt:0 },
    { frage:"gate", antworten:["Gate","Flughafen","Abflug","Check-in"], korrekt:0 },
    { frage:"diving", antworten:["Tauchen","Schwimmen","Springen","Segeln"], korrekt:0 },
    { frage:"hopping", antworten:["Hüpfen","Springen","Laufen","Gehen"], korrekt:0 },
    { frage:"the bahamas", antworten:["Die Bahamas","Die Karibik","Florida","Jamaika"], korrekt:0 },
    { frage:"simply", antworten:["Einfach nur","Kompliziert","Schnell","Langsam"], korrekt:0 },
    { frage:"nearby", antworten:["In der Nähe","Entfernt","Weit","Fern"], korrekt:0 },
    { frage:"distant", antworten:["Entfernt","Nah","Nebenan","In der Nähe"], korrekt:0 },
    { frage:"beauty", antworten:["Schönheit","Hässlichkeit","Attraktivität","Form"], korrekt:0 },
    { frage:"take one's breath away", antworten:["Den Atem rauben","Erschrecken","Entspannen","Beeindrucken"], korrekt:0 },
    { frage:"dive", antworten:["Tauchen","Springen","Fliegen","Laufen"], korrekt:0 },
    { frage:"discover", antworten:["Entdecken","Verstecken","Suchen","Finden"], korrekt:0 },
    { frage:"beginner", antworten:["Anfänger","Fortgeschrittener","Experte","Lehrer"], korrekt:0 },
    { frage:"shipwreck", antworten:["Schiffswrack","Boot","Hafen","Meer"], korrekt:0 },
    { frage:"trinidad", antworten:["Trinidad","Bahamas","Jamaika","Kuba"], korrekt:0 },
    { frage:"steelpan", antworten:["Steelpan","Gitarre","Trommel","Piano"], korrekt:0 },
    { frage:"seafood", antworten:["Meeresfrüchte","Fleisch","Gemüse","Obst"], korrekt:0 },
    { frage:"nature", antworten:["Natur","Stadt","Land","See"], korrekt:0 },
    { frage:"volcano", antworten:["Vulkan","Berg","See","Insel"], korrekt:0 },
    { frage:"extraordinary", antworten:["Außergewöhnlich","Normal","Langweilig","Einfach"], korrekt:0 },
    { frage:"mist", antworten:["Nebel","Regen","Wind","Sonne"], korrekt:0 }
  ],
  2:[], 3:[]
};

// Kategorie auswählen und Quiz starten
categoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.category;
    fragen = vokabeln[cat].slice();
    startScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    aktuelleFrage = 0;
    punktzahl = 0;
    progressBar.style.width = '0%';
    showQuestion();
  });
});

function showQuestion() {
  clearInterval(timer);
  timeLeft = 15;
  timerEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if(timeLeft <=0){
      clearInterval(timer);
      checkAnswer(null);
    }
  },1000);

  const q = fragen[aktuelleFrage];
  frageEl.textContent = q.frage;
  antwortenEl.innerHTML = '';
  q.antworten.forEach((a,i) => {
    const li = document.createElement('li');
    li.textContent = a;
    li.addEventListener('click', () => checkAnswer(i));
    antwortenEl.appendChild(li);
  });
}

function checkAnswer(index){
  clearInterval(timer);
  const q = fragen[aktuelleFrage];
  const items = document.querySelectorAll('#antworten li');
  items.forEach((li,i) => {
    if(i === q.korrekt) li.classList.add('correct');
    else if(i === index) li.classList.add('wrong');
  });
  if(index === q.korrekt) punktzahl++;
  aktuelleFrage++;
  progressBar.style.width = `${(aktuelleFrage/fragen.length)*100}%`;
  nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', ()=>{
  nextBtn.classList.add('hidden');
  if(aktuelleFrage < fragen.length){
    showQuestion();
  }else{
    showResult();
  }
});

function showResult(){
  questionScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scoreEl.textContent = `Du hast ${punktzahl} von ${fragen.length} Punkten erreicht!`;
  displayHighscores();
}

restartBtn.addEventListener('click', ()=>{
  resultScreen.classList.add('hidden');
  startScreen.classList.remove('hidden');
});

function displayHighscores(){
  const stored = JSON.parse(localStorage.getItem('highscores')) || [];
  stored.push(punktzahl);
  stored.sort((a,b)=>b-a);
  localStorage.setItem('highscores', JSON.stringify(stored.slice(0,5)));
  highscoresEl.innerHTML = '';
  stored.slice(0,5).forEach(s=>{
    const li = document.createElement('li');
    li.textContent = s;
    highscoresEl.appendChild(li);
  });
}
