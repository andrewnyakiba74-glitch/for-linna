const landing = document.getElementById("landing");
const story = document.getElementById("story");
const beginBtn = document.getElementById("beginBtn");
const nextBtn = document.getElementById("nextBtn");
const typewriter = document.getElementById("typewriter");
const chapter = document.getElementById("chapter");
const proposal = document.getElementById("proposal");
const celebration = document.getElementById("celebration");

const yesBtn = document.getElementById("yesBtn");
const timeBtn = document.getElementById("timeBtn");
const pages = [

{
chapter:"Introduction",
text:"Hey Linna."
},

{
chapter:"Introduction",
text:"Thank you for opening this."
},

{
chapter:"Introduction",
text:"There's something I've wanted to tell you for a while now."
},

{
chapter:"Introduction",
text:"So instead of sending you a message..."
},

{
chapter:"Introduction",
text:"I decided to build something just for you."
},

{
chapter:"Chapter One",
text:"Our Beginning"
},

{
chapter:"Our Beginning",
text:"Three months ago, we met through a friend."
},

{
chapter:"Our Beginning",
text:"I never imagined one conversation could become such an important part of my day."
},

{
chapter:"Our Beginning",
text:"But after talking for two months..."
},

{
chapter:"Our Beginning",
text:"I realized I was looking forward to hearing from you every day."
},

{
chapter:"Chapter Two",
text:"What I Admire"
},

{
chapter:"What I Admire",
text:"You're thoughtful."
},

{
chapter:"What I Admire",
text:"You're funny."
},

{
chapter:"What I Admire",
text:"You're genuinely a vibe to be around."
},

{
chapter:"What I Admire",
text:"Every time I saw your name pop up on my phone..."
},

{
chapter:"What I Admire",
text:"I couldn't help but smile."
},

{
chapter:"Chapter Three",
text:"A Promise"
},

{
chapter:"A Promise",
text:"Do you remember when I promised to be your guardian angel?"
},

{
chapter:"A Promise",
text:"I meant it."
},

{
chapter:"A Promise",
text:"Not because I can protect you from everything..."
},

{
chapter:"A Promise",
text:"But because I want to be someone who supports you, makes you laugh, and stands beside you."
},

{
chapter:"Chapter Four",
text:"My Heart"
},

{
chapter:"My Heart",
text:"I always imagined asking you this in person."
},

{
chapter:"My Heart",
text:"But I didn't want to keep waiting to tell you how I feel."
},

{
chapter:"My Heart",
text:"So I made this instead."
},

{
chapter:"My Heart",
text:"And when I'm back..."
},

{
chapter:"My Heart",
text:"I'd love to take you on our first official date and celebrate this moment together."
}

];

let currentPage = 0;
let isTyping = false;

beginBtn.onclick = () => {

    switchScreen(landing, story);

setTimeout(showPage,600);

};

nextBtn.onclick = () => {

    currentPage++;

    if(currentPage < pages.length){

        showPage();

    }else{

    switchScreen(story, proposal);

}

}
;

function showPage(){

    chapter.textContent = pages[currentPage].chapter;

    typewriter.textContent = "";

    nextBtn.disabled = true;

    isTyping = true;

    let text = pages[currentPage].text;

    let i = 0;

    const typing = setInterval(() => {

        typewriter.textContent += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(typing);

            isTyping = false;

            nextBtn.disabled = false;

        }

    },45);

}
yesBtn.onclick = ()=>{

    switchScreen(proposal, celebration);

launchConfetti();

};

timeBtn.onclick=()=>{

    alert("Thank you for reading this. No matter what your answer is, I'm grateful you took the time to read what was in my heart. ❤️");

}
function switchScreen(current, next){

    current.style.opacity = "0";

    setTimeout(() => {

        current.style.display = "none";

        next.style.display = "flex";

        next.style.opacity = "0";

        requestAnimationFrame(() => {

            next.style.opacity = "1";

        });

    },600);

}
function launchConfetti(){

    confetti({

        particleCount:150,

        spread:80,

        origin:{ y:0.6 }

    });

}