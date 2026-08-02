const typing = document.getElementById("typing");
const startButton = document.getElementById("startButton");
const memories = document.querySelectorAll(".memory");
const envelopes = document.querySelectorAll(".envelope");
const cake = document.getElementById("cake");
const finalLetter = document.getElementById("typewriterLetter");

//texto 
const heroMessage =

`Aunque este año no pude estar para abrazarte y decirte lo mucho que te amo,
quiero regalarte algo que contruí para nosotras...  "Nuestro lugar"`;
//maquina
let heroIndex = 0;

function typeHero(){
    if(heroIndex < heroMessage.length){
        typing.innerHTML += heroMessage.charAt(heroIndex);
        heroIndex++;
        setTimeout(typeHero,40);
    }

}

//otros

window.onload=()=>{
    typeHero();
}

//btoon
startButton.addEventListener("click",()=>{
    document
    .getElementById("music")
    .scrollIntoView({
        behavior:"smooth"
    });

});

const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });

},{
    threshold:.3
});
memories.forEach(memory=>{
    observer.observe(memory);
});

envelopes.forEach(envelope=>{
    envelope.addEventListener("click",()=>{
        envelope.classList.toggle("opened");
    });

});

const wishButton =
document.getElementById("wishButton");

let cakeClicked=false;

cake.addEventListener("click",()=>{
    if(cakeClicked) return;
    cakeClicked=true;
    cake.classList.add("cake-active");
    wishButton.classList.remove("hidden");
    wishButton.classList.add("show");
});

wishButton.addEventListener("click",()=>{

    document
    .getElementById("final-letter")
    .scrollIntoView({
        behavior:"smooth"
    });

});

//carta final
const finalText =

`Y hoy la niña de mi vida cumple 19 años, y en esos 19 años esta es la primera vez que no podré abrazarla para festejar otro año a su lado.
Yo se que la conexión que tengo con ella es tan fuerte que no importa cuan lejos estemos nuestro cariño nunca se romperá,
esa pequeña niña a la que tengo el honor de llamar mi hermana, es la persona más importante en mi vida y no hay nada que me haga más feliz que verla crecer y cumplir sus sueños.
Feliz cumpleaños mi bibis, te amo con toda mi alma y espero que disfrutes de este día como ningún otro.

Te quiere Jime.`;

let letterIndex=0;

function writeLetter(){
    if(letterIndex<finalText.length){
        finalLetter.innerHTML+=finalText.charAt(letterIndex);
        letterIndex++;
        setTimeout(writeLetter,45);
    }

}const finalObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            if(letterIndex===0){
                writeLetter();
            }
        }
    });
},{
    threshold:.5
});

finalObserver.observe(document.getElementById("final-letter"));

const starsContainer = document.getElementById("stars");

const starSymbols = ["✦", "✧"];

function createStar() {
    const star = document.createElement("span");
    star.classList.add("star");
    star.textContent =
        starSymbols[Math.floor(Math.random() * starSymbols.length)];
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.fontSize =
        (Math.random() * 10 + 8) + "px";
    star.style.animationDuration =
        (Math.random() * 4 + 3) + "s";
    star.style.animationDelay =
        (Math.random() * 5) + "s";
    starsContainer.appendChild(star);
}

for(let i = 0; i < 70; i++){
    createStar();
}