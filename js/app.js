const lines=[

"Loading memories...",

"Collecting smiles...",

"Finding stars...",

"Preparing our journey..."

];

let index=0;

const loaderText=

document.getElementById(
"loaderText"

);


function animateLoader(){

loaderText.innerText=
lines[index];

index++;

if(index<lines.length){

setTimeout(
animateLoader,
900
);

}else{

setTimeout(()=>{

document.getElementById(
"loader"

).style.opacity=0;

setTimeout(()=>{

document.getElementById(
"loader"

).style.display=
"none";

},1500);

},1000);

}

}

animateLoader();



const music=

document.getElementById(
"bgMusic"

);

const musicBtn=

document.getElementById(
"musicBtn"

);


musicBtn.onclick=()=>{

if(music.paused){

music.play();

musicBtn.innerHTML="??";

}

else{

music.pause();

musicBtn.innerHTML="??";

}

};



document.getElementById(
"journeyBtn"

).onclick=()=>{

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

};

const reveals=

document.querySelectorAll(
".reveal"
);

window.addEventListener(
"scroll",

()=>{

reveals.forEach(el=>{

const top=

el.getBoundingClientRect()
.top;

if(top<window.innerHeight-100){

el.classList.add(
"show"
);

}

});

}

);

/* CHAT ANIMATION */

const messages=[

{

type:"you",

text:"Hi ??"

},

{

type:"her",

text:"Hello ??"

},

{

type:"you",

text:"Busy?"

},

{

type:"her",

text:"Little ??"

},

{

type:"you",

text:"Can we talk?"

},

{

type:"her",

text:"Yes ??"

}

];


const chatBox=

document.getElementById(
"chatMessages"
);

let msgIndex=0;


function addMessage(){

if(msgIndex>=messages.length){

return;

}

const msg=

document.createElement(
"div"
);

msg.classList.add(
"message"
);

msg.classList.add(

messages[msgIndex].type

);

msg.innerHTML=

messages[msgIndex].text;


chatBox.appendChild(msg);

chatBox.scrollTop=

chatBox.scrollHeight;

msgIndex++;

setTimeout(
addMessage,
1800
);

}


setTimeout(
addMessage,
2500
);




/* IMAGE POPUP */

const shots=

document.querySelectorAll(
".chat-shot"
);

const popup=

document.getElementById(
"imagePopup"
);

const popupImg=

document.getElementById(
"popupImg"
);


shots.forEach(img=>{

img.onclick=()=>{

popup.style.display=
"flex";

popupImg.src=
img.src;

};

});


document.getElementById(
"closePopup"

).onclick=()=>{

popup.style.display=
"none";

};


/* DREAM FLOAT */

const dreams=

document.querySelectorAll(
".dream-card"
);

dreams.forEach(

(card,index)=>{

card.style.animation=

`floatDream ${
4+index
}s infinite`;

}

);


/* BOOK NAVIGATION */

let currentPage = 1;

const totalPages = 4;


function showPage(page){

document.querySelectorAll(".page")

.forEach(p=>p.classList.remove("active"));


document.getElementById(
"page"+page
)

.classList.add("active");

}


function nextPage(){

currentPage++;

if(currentPage>totalPages){

currentPage=1;

}

showPage(currentPage);

}


function restartBook(){

currentPage=1;

showPage(currentPage);

}


/* SECRET ROOM */

const secretTrigger =
document.getElementById("secretTrigger");

const secretRoom =
document.getElementById("secretRoom");

const secretContent =
document.getElementById("secretContent");

const secretInput =
document.getElementById("secretInput");

const secretError =
document.getElementById("secretError");


secretTrigger.onclick = () => {
secretRoom.style.display = "flex";
};


function checkSecret(){

const pass = secretInput.value;

if(pass === "forever"){

secretRoom.style.display = "none";

secretContent.style.display = "block";

/* optional music switch */
const music = document.getElementById("bgMusic");
music.src = "assets/music/secret.mp3";
music.play();

}else{

secretError.innerText = "Wrong password ?? Try again";

}

}

/* FINAL TEXT */

const finalLines = "This is not the end... it's just our favorite chapter ??";

let i = 0;

function typeFinal(){

const el = document.getElementById("finalText");

if(!el) return;

if(i < finalLines.length){

el.innerHTML += finalLines.charAt(i);

i++;

setTimeout(typeFinal, 80);

}

}

setTimeout(typeFinal, 2000);

function replayJourney(){

window.scrollTo({
top:0,
behavior:"smooth"
});

location.reload();

}

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function Firework(x,y){

this.x = x;
this.y = y;
this.radius = Math.random()*3;
this.color = `hsl(${Math.random()*360},100%,60%)`;

this.velocity = {
x:(Math.random()-0.5)*6,
y:(Math.random()-0.5)*6
};

this.alpha = 1;

}

Firework.prototype.update = function(){

this.x += this.velocity.x;
this.y += this.velocity.y;
this.alpha -= 0.01;

};

Firework.prototype.draw = function(){

ctx.globalAlpha = this.alpha;
ctx.beginPath();
ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);
ctx.fillStyle = this.color;
ctx.fill();

};


function animate(){

ctx.fillStyle = "rgba(0,0,0,0.15)";
ctx.fillRect(0,0,canvas.width,canvas.height);

particles.forEach((p,i)=>{

p.update();
p.draw();

if(p.alpha <= 0){
particles.splice(i,1);
}

});

requestAnimationFrame(animate);

}

animate();


setInterval(()=>{

for(let i=0;i<30;i++){

particles.push(new Firework(
Math.random()*canvas.width,
Math.random()*canvas.height
));

}

},1000);

