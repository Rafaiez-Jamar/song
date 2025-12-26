const lyricsBox = document.getElementById("lyricsBox");
const audio = document.getElementById("songAudio");

const lyrics = [
  "You said it was over",
  "But when we got closer",
  "You cried on my shoulder",
  "Goodbye"
];

let currentLine = 0;

// PAGE SWITCH
function switchPage(from,to){
  document.getElementById(from).classList.remove("active");
  document.getElementById(to).classList.add("active");

  if(to !== "songPage"){
    audio.pause();
    audio.currentTime = 0;
  }
}

// PAGE FLOW
function goToText(){
  switchPage("startPage","textPage");
}

// ENVELOPE
function openEnvelope(){
  const env = document.querySelector(".envelope");
  const btn = document.getElementById("nextBtn");

  if(env.classList.contains("open")) return;

  env.classList.add("open");

  setTimeout(()=>{
    btn.classList.remove("hidden");
    btn.classList.add("show");
  },900);
}

// SONG PAGE
function goToSong(){
  switchPage("textPage","songPage");
  renderLyrics();
  currentLine = 0;

  audio.currentTime = 0;
  audio.volume = 0.8;
  audio.play();

  setTimeout(()=>playLine(0),800);
}

// LYRICS
function renderLyrics(){
  lyricsBox.innerHTML = "";

  lyrics.forEach(line=>{
    const p = document.createElement("p");

    line.split(" ").forEach(word=>{
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = word + " ";
      p.appendChild(span);
    });

    lyricsBox.appendChild(p);
  });
}

// LYRICS ANIMATION (PELANN)
function playLine(i){
  if(i >= lyricsBox.children.length) return;

  const words = lyricsBox.children[i].children;
  let w = 0;

  const interval = setInterval(()=>{
    if(w < words.length){
      words[w].classList.add("active");
      w++;
    }else{
      clearInterval(interval);
      currentLine++;
      setTimeout(()=>playLine(currentLine),900);
    }
  },230);
}
