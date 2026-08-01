/* ===========================================================
   FOR MAHI ❤️
   Premium Romantic Website
   script.js
   PART 1/5
=========================================================== */


/*========================
DOM
========================*/

const intro=document.getElementById("intro");

const mainPage=document.getElementById("mainPage");

const begin=document.getElementById("begin");

const timer=document.getElementById("timer");

const typing=document.getElementById("typing");

const yes=document.getElementById("yes");

const no=document.getElementById("no");

const hero=document.querySelector(".hero");

const nav=document.querySelector("nav");


/*========================
BACKGROUND MUSIC
========================*/

const music=new Audio("song.mp3");

music.loop=true;

music.volume=.45;


/*========================
BEGIN BUTTON
========================*/

begin?.addEventListener("click",()=>{

music.play().catch(()=>{});

intro.style.transition="1s";

intro.style.opacity="0";

setTimeout(()=>{

intro.style.display="none";

mainPage.style.display="block";

window.scrollTo({

top:0,

behavior:"smooth"

});

},900);

});


/*========================
LOVE TIMER
========================*/

const startDate=new Date("March 19, 2025 00:00:00");

function updateTimer(){

const now=new Date();

let diff=now-startDate;

const days=Math.floor(diff/(1000*60*60*24));

diff%=1000*60*60*24;

const hours=Math.floor(diff/(1000*60*60));

diff%=1000*60*60;

const minutes=Math.floor(diff/(1000*60));

const seconds=Math.floor((diff%(1000*60))/1000);

timer.innerHTML=`

❤️ ${days} Days <br>

🕒 ${hours} Hours <br>

💖 ${minutes} Minutes <br>

✨ ${seconds} Seconds

`;

}

updateTimer();

setInterval(updateTimer,1000);


/*========================
LOVE LETTER
========================*/

const message=`Dear Mahi,

Happy Girlfriend's Day ❤️

I know a website can never truly express
how much you mean to me...

But I wanted to create something
that will always remind you
how special you are.

Since 19 March 2025,

every day has become brighter,

every smile feels more genuine,

and every dream feels possible
because you're beside me.

Thank you for your love.

Thank you for your care.

Thank you for staying.

If life gives me another thousand chances,

I'll still choose you.

Again.

Again.

And Forever.

❤️

Love,
Yours Always.
`;

let letterIndex=0;

function typeLetter(){

if(letterIndex<message.length){

typing.textContent+=message.charAt(letterIndex);

letterIndex++;

setTimeout(typeLetter,32);

}

}

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

typeLetter();

observer.disconnect();

}

});

});

observer.observe(document.querySelector("#letter"));



/*========================
STAR BACKGROUND
========================*/

const canvas=document.getElementById("stars");

const ctx=canvas.getContext("2d");

function resizeCanvas(){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

let stars=[];

for(let i=0;i<320;i++){

stars.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

r:Math.random()*2+0.4,

speed:Math.random()*0.45+0.1

});

}

function animateStars(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";

stars.forEach(star=>{

ctx.beginPath();

ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

ctx.fill();

star.y+=star.speed;

if(star.y>canvas.height){

star.y=0;

star.x=Math.random()*canvas.width;

}

});

requestAnimationFrame(animateStars);

}

animateStars();
/* ===========================================================
   FOR MAHI ❤️
   Premium Romantic Website
   script.js
   PART 2/5
=========================================================== */


/*========================
FLOATING HEARTS
========================*/

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(8+Math.random()*6)+"s";

heart.style.opacity=.4+Math.random()*.6;

heart.style.transform=`scale(${0.5+Math.random()}) rotate(45deg)`;

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},15000);

}

setInterval(createHeart,700);



/*========================
SHOOTING STARS
========================*/

function shootingStar(){

const star=document.createElement("div");

star.className="shootingStar";

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top=Math.random()*250+"px";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},2500);

}

setInterval(shootingStar,3500);



/*========================
FLOWER PETALS
========================*/

const petals=["🌸","🌺","💮","🌷"];

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML=petals[Math.floor(Math.random()*petals.length)];

petal.style.left=Math.random()*100+"vw";

petal.style.fontSize=(18+Math.random()*16)+"px";

petal.style.animationDuration=(8+Math.random()*8)+"s";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},17000);

}

setInterval(createPetal,1600);



/*========================
CURSOR SPARKLES
========================*/

document.addEventListener("mousemove",(e)=>{

if(Math.random()>.90){

const spark=document.createElement("div");

spark.className="spark";

spark.style.left=e.clientX+"px";

spark.style.top=e.clientY+"px";

document.body.appendChild(spark);

setTimeout(()=>{

spark.remove();

},900);

}

});



/*========================
CLICK HEART
========================*/

document.addEventListener("click",(e)=>{

if(e.target.tagName==="BUTTON") return;

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=e.clientX+"px";

heart.style.top=e.clientY+"px";

heart.style.fontSize="24px";

heart.style.pointerEvents="none";

heart.style.transition="1.2s";

heart.style.zIndex="9999";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-90px) scale(2)";

heart.style.opacity="0";

},20);

setTimeout(()=>{

heart.remove();

},1200);

});



/*========================
PHOTO FULLSCREEN
========================*/

document.querySelectorAll(".card img").forEach(img=>{

img.addEventListener("click",()=>{

img.classList.toggle("fullscreen");

});

});



/*========================
PHOTO PARALLAX
========================*/

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=(x-rect.width/2)/18;

const rotateX=-(y-rect.height/2)/18;

card.style.transform=

`perspective(1000px)
 rotateX(${rotateX}deg)
 rotateY(${rotateY}deg)
 scale(1.03)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(1000px) rotateX(0) rotateY(0) scale(1)";

});

});



/*========================
NAVBAR EFFECT
========================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>120){

nav.classList.add("scrolled");

}else{

nav.classList.remove("scrolled");

}

});



/*========================
HERO PARALLAX
========================*/

window.addEventListener("scroll",()=>{

const y=window.scrollY;

if(hero){

hero.style.transform=`translateY(${y*.18}px)`;

hero.style.opacity=1-y/700;

}

});
/* ===========================================================
   FOR MAHI ❤️
   Premium Romantic Website
   script.js
   PART 3/5
=========================================================== */


/*========================
YES BUTTON ❤️
========================*/

yes?.addEventListener("click",()=>{

launchConfetti();

launchFireworks();

setTimeout(()=>{

document.getElementById("ending")?.scrollIntoView({

behavior:"smooth"

});

},800);

});


/*========================
CONFETTI
========================*/

function launchConfetti(){

const colors=[

"#ff5ea8",

"#ffd166",

"#8ec5ff",

"#ffffff",

"#ff9ec8",

"#b388ff"

];

for(let i=0;i<220;i++){

const piece=document.createElement("div");

piece.className="confetti";

piece.style.background=

colors[Math.floor(Math.random()*colors.length)];

piece.style.left=Math.random()*window.innerWidth+"px";

piece.style.top="-20px";

piece.style.transform=

`rotate(${Math.random()*360}deg)`;

document.body.appendChild(piece);

setTimeout(()=>{

piece.style.transition=

`${3+Math.random()*2}s linear`;

piece.style.transform=

`translateY(${window.innerHeight+120}px)
 rotate(${Math.random()*900}deg)`;

piece.style.opacity="0";

},30);

setTimeout(()=>{

piece.remove();

},5500);

}

}


/*========================
FIREWORKS
========================*/

function launchFireworks(){

const colors=[

"#ff4f98",

"#ffd166",

"#6cb8ff",

"#ffffff",

"#ff8bc7"

];

for(let i=0;i<180;i++){

const dot=document.createElement("div");

dot.className="firework";

dot.style.left=window.innerWidth/2+"px";

dot.style.top=window.innerHeight/2+"px";

dot.style.background=

colors[Math.floor(Math.random()*colors.length)];

const angle=Math.random()*Math.PI*2;

const distance=80+Math.random()*220;

dot.style.setProperty(

"--x",

`${Math.cos(angle)*distance}px`

);

dot.style.setProperty(

"--y",

`${Math.sin(angle)*distance}px`

);

document.body.appendChild(dot);

setTimeout(()=>{

dot.remove();

},1700);

}

}


/*========================
RUNAWAY NO BUTTON
========================*/

let noCount=0;

no?.addEventListener("mouseenter",()=>{

noCount++;

const maxX=window.innerWidth-160;

const maxY=window.innerHeight-80;

const x=Math.random()*maxX;

const y=Math.random()*maxY;

no.style.position="fixed";

no.style.left=x+"px";

no.style.top=y+"px";

const texts=[

"Nice Try 😜",

"Catch Me 😂",

"Impossible 😆",

"Hehe ❤️",

"No Chance 😁",

"Too Slow 🤭"

];

if(noCount>2){

no.innerHTML=

texts[Math.floor(Math.random()*texts.length)];

}

});


/*========================
DOUBLE CLICK SECRET
========================*/

let secret=0;

document.body.addEventListener("dblclick",()=>{

secret++;

if(secret===5){

alert(

`❤️

Dear Mahi,

No matter how many years pass...

You'll always be my favourite person.

Happy Girlfriend's Day ❤️`

);

secret=0;

}

});


/*========================
SECTION REVEAL
========================*/

const revealItems=document.querySelectorAll(

".glass,.card,.event,.reasonGrid div"

);

const revealObserver=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=

"translateY(0)";

}

});

},

{

threshold:.15

}

);

revealItems.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(60px)";

item.style.transition=".8s ease";

revealObserver.observe(item);

});


/*========================
AUTO SCROLL GLOW
========================*/

window.addEventListener("scroll",()=>{

const percent=

window.scrollY/

(document.body.scrollHeight-

window.innerHeight);

document.body.style.backgroundPosition=

`${percent*40}px ${percent*30}px`;

});


/*========================
LOVE QUOTES
========================*/

const quotes=[

"Every moment with you is my favourite memory ❤️",

"You are my safest place.",

"My heart smiles because of you.",

"Forever begins with you.",

"You are my today and all my tomorrows.",

"I found home in your heart."

];

let quoteIndex=0;

const heroText=document.querySelector(".hero p");

setInterval(()=>{

if(!heroText) return;

heroText.style.opacity="0";

setTimeout(()=>{

quoteIndex++;

if(quoteIndex>=quotes.length){

quoteIndex=0;

}

heroText.innerHTML=quotes[quoteIndex];

heroText.style.opacity="1";

},500);

},7000);
/* ===========================================================
   FOR MAHI ❤️
   Premium Romantic Website
   script.js
   PART 4/5
=========================================================== */


/*========================
MUSIC CONTROL
========================*/

let musicPlaying=true;

document.addEventListener("keydown",(e)=>{

if(e.key.toLowerCase()==="m"){

if(musicPlaying){

music.pause();

musicPlaying=false;

}else{

music.play().catch(()=>{});

musicPlaying=true;

}

}

});


/*========================
KEYBOARD SECRET
========================*/

let code=[];

const secretCode=["m","a","h","i"];

document.addEventListener("keydown",(e)=>{

code.push(e.key.toLowerCase());

if(code.length>4){

code.shift();

}

if(code.join("")===secretCode.join("")){

launchConfetti();

launchFireworks();

alert("❤️ Surprise Mahi ❤️");

code=[];

}

});


/*========================
EXTRA SHOOTING STARS
========================*/

function meteorShower(){

for(let i=0;i<3;i++){

setTimeout(()=>{

const meteor=document.createElement("div");

meteor.className="shootingStar";

meteor.style.left=Math.random()*window.innerWidth+"px";

meteor.style.top=Math.random()*180+"px";

meteor.style.opacity=.4+Math.random();

meteor.style.transform=`rotate(${-35+Math.random()*10}deg)`;

document.body.appendChild(meteor);

setTimeout(()=>{

meteor.remove();

},2500);

},i*350);

}

}

setInterval(meteorShower,12000);


/*========================
TOUCH EFFECT
========================*/

document.addEventListener("touchstart",(e)=>{

const touch=e.touches[0];

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=touch.clientX+"px";

heart.style.top=touch.clientY+"px";

heart.style.fontSize="28px";

heart.style.pointerEvents="none";

heart.style.transition="1.3s";

heart.style.zIndex="9999";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-90px) scale(2)";

heart.style.opacity="0";

},30);

setTimeout(()=>{

heart.remove();

},1300);

});


/*========================
AUTO PETALS
========================*/

function petalBurst(){

for(let i=0;i<12;i++){

setTimeout(()=>{

createPetal();

},i*120);

}

}

setInterval(petalBurst,18000);


/*========================
RANDOM LOVE MESSAGE
========================*/

const messages=[

"You are my favourite notification ❤️",

"Thank you for coming into my life 🌸",

"Every heartbeat whispers your name 💖",

"You're my happiest place 🥹",

"Forever starts with you ❤️"

];

setInterval(()=>{

const random=

messages[Math.floor(Math.random()*messages.length)];

console.log(random);

},10000);


/*========================
WINDOW FOCUS
========================*/

window.addEventListener("blur",()=>{

document.title="Come Back ❤️";

});

window.addEventListener("focus",()=>{

document.title="For Mahi ❤️";

});


/*========================
SMOOTH REVEAL
========================*/

const fadeItems=document.querySelectorAll(

".timeline,.proposal,#ending"

);

const fadeObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(60px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

fill:"forwards"

});

}

});

});

fadeItems.forEach(item=>fadeObserver.observe(item));


/*========================
PERFORMANCE
========================*/

window.addEventListener("resize",()=>{

resizeCanvas();

});


/*========================
LOVE CONSOLE
========================*/

console.log(`

❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️

Dear Mahi,

Happy Girlfriend's Day ❤️

If you are reading this...

You are the best thing
that ever happened to me.

Forever Yours ❤️

❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️

`);
/* ===========================================================
   FOR MAHI ❤️
   Premium Romantic Website
   script.js
   PART 5/5 (FINAL)
=========================================================== */


/*========================
PAGE LOADER
========================*/

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

setTimeout(()=>{

loader.classList.add("hide");

setTimeout(()=>{

loader.remove();

},1000);

},800);

}

});


/*========================
RANDOM REASONS GLOW
========================*/

const reasons=document.querySelectorAll(".reasonGrid div");

setInterval(()=>{

if(!reasons.length) return;

reasons.forEach(card=>{

card.style.boxShadow="none";

});

const random=Math.floor(Math.random()*reasons.length);

reasons[random].style.boxShadow="0 0 35px rgba(255,105,180,.7)";

},2500);


/*========================
HEART BURST ON YES
========================*/

function heartBurst(){

for(let i=0;i<25;i++){

setTimeout(()=>{

createHeart();

},i*80);

}

}

yes?.addEventListener("click",()=>{

heartBurst();

});


/*========================
PHOTO AUTO ANIMATION
========================*/

const cards=document.querySelectorAll(".card");

let activeCard=0;

setInterval(()=>{

if(!cards.length) return;

cards.forEach(card=>{

card.style.transform="scale(1)";

});

cards[activeCard].style.transform="scale(1.03)";

activeCard++;

if(activeCard>=cards.length){

activeCard=0;

}

},3500);


/*========================
SMALL HEARTS EVERYWHERE
========================*/

function miniHeart(x,y){

const h=document.createElement("div");

h.innerHTML="💖";

h.style.position="fixed";

h.style.left=x+"px";

h.style.top=y+"px";

h.style.fontSize="14px";

h.style.pointerEvents="none";

h.style.transition="1s";

h.style.opacity=".8";

h.style.zIndex="9999";

document.body.appendChild(h);

setTimeout(()=>{

h.style.transform="translateY(-40px) scale(1.8)";

h.style.opacity="0";

},20);

setTimeout(()=>{

h.remove();

},1000);

}

document.addEventListener("mousemove",(e)=>{

if(Math.random()>0.985){

miniHeart(e.clientX,e.clientY);

}

});


/*========================
AUTO SCROLL TOP
========================*/

const logo=document.querySelector(".logo");

logo?.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/*========================
ENDING MESSAGE
========================*/

const ending=document.getElementById("ending");

const endingObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

launchConfetti();

setTimeout(()=>{

heartBurst();

},600);

}

});

});

if(ending){

endingObserver.observe(ending);

}


/*========================
COPYRIGHT
========================*/

const footer=document.querySelector("footer");

if(footer){

footer.innerHTML=`

Made with ❤️ by Ayush

<br><br>

For Mahi • Forever ❤️

`;

}


/*========================
FINAL CONSOLE MESSAGE
========================*/

console.clear();

console.log(`

███████╗ ██████╗ ██████╗ 
██╔════╝██╔═══██╗██╔══██╗
█████╗  ██║   ██║██████╔╝
██╔══╝  ██║   ██║██╔══██╗
██║     ╚██████╔╝██║  ██║
╚═╝      ╚═════╝ ╚═╝  ╚═╝

❤️ FOR MAHI ❤️

Happy Girlfriend's Day

From:
Ayush ❤️

19 March 2025
Forever Begins Here ❤️

`);


/*========================
THE END ❤️
========================*/