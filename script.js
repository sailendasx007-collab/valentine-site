let yesBtn = document.getElementById("yes");
let noBtn = document.getElementById("no");

const music = document.getElementById("bgMusic");
const tapScreen = document.getElementById("tapToPlay");

/* Play music on tap */
tapScreen.addEventListener("click", () => {
  music.play();
  tapScreen.style.display = "none";
});

/* Moving NO button */
noBtn.onmouseover = () => {
  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random()*window.innerHeight + "px";
  noBtn.style.left = Math.random()*window.innerWidth + "px";
};

/* Heart Rain */
const heartsContainer = document.querySelector(".hearts");

function createHeart(){
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random()*100 + "vw";
  heart.style.animationDuration = (4 + Math.random()*3) + "s";
  heartsContainer.appendChild(heart);
  setTimeout(()=>heart.remove(),7000);
}
setInterval(createHeart,200);

/* Glitter Stars */
const starsContainer = document.querySelector(".stars");

for(let i=0;i<80;i++){
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.left = Math.random()*100 + "vw";
  star.style.top = Math.random()*100 + "vh";
  star.style.animationDelay = Math.random()*3 + "s";
  starsContainer.appendChild(star);
}

/* YES Click */
yesBtn.onclick = () => {

  for(let i=0;i<40;i++){
    const h = document.createElement("div");
    h.classList.add("heart");
    h.style.position="fixed";
    h.style.left="50%";
    h.style.top="50%";
    h.style.animation="burst 1s ease forwards";
    document.body.appendChild(h);
    setTimeout(()=>h.remove(),1000);
  }

  document.body.innerHTML += `
  <div style="
    position:fixed;
    top:50%;
    left:50%;
    transform:translate(-50%,-50%);
    background:linear-gradient(135deg,rgba(255,182,193,0.85),rgba(255,228,236,0.9));
    padding:28px 34px;
    border-radius:26px;
    font-family:'Great Vibes', cursive;
    font-size:36px;
    color:#b30047;
    text-align:center;
    z-index:9999;
    box-shadow:0 0 35px rgba(255,105,180,0.35);
  ">
    💖 Thank You Nupur 💖<br>
    You Made Me The Happiest Person 😍
  </div>`;
};

/* Burst Animation */
const style = document.createElement("style");
style.innerHTML = `
@keyframes burst{
0%{ transform:scale(1); }
100%{
transform:scale(0.4) translate(
${Math.random()*600-300}px,
${Math.random()*600-300}px
);
opacity:0;
}}
`;
document.head.appendChild(style);