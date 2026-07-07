/* ==========================================
   FITX - script.js
========================================== */

// =========================
// PRELOADER
// =========================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition = "0.6s";

});

// =========================
// AOS INIT
// =========================

AOS.init({

    duration:1000,
    once:true

});

// =========================
// GSAP HERO ANIMATION
// =========================

gsap.from("header",{

    y:-100,
    opacity:0,
    duration:1

});

gsap.from(".hero-content h1",{

    y:100,
    opacity:0,
    duration:1,
    delay:.4

});

gsap.from(".hero-content h2",{

    y:80,
    opacity:0,
    duration:1,
    delay:.8

});

gsap.from(".hero-content p",{

    y:50,
    opacity:0,
    duration:1,
    delay:1.2

});

gsap.from(".buttons",{

    scale:.5,
    opacity:0,
    duration:1,
    delay:1.5

});

gsap.from(".floating-card",{

    x:100,
    opacity:0,
    duration:1.2,
    delay:1.8

});

// =========================
// STICKY HEADER
// =========================

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>80){

        header.style.background="rgba(0,0,0,.90)";

        header.style.padding="15px 8%";

    }

    else{

        header.style.background="rgba(0,0,0,.35)";

        header.style.padding="20px 8%";

    }

});

// =========================
// MOBILE MENU
// =========================

const menu=document.querySelector(".menu");
const nav=document.querySelector("nav");

menu.addEventListener("click",()=>{

    nav.classList.toggle("active");

});

// =========================
// COUNTER
// =========================

const counters=document.querySelectorAll(".counter");

const startCounter=()=>{

    counters.forEach(counter=>{

        const update=()=>{

            const target=+counter.dataset.target;

            const count=+counter.innerText;

            const speed=150;

            const increment=target/speed;

            if(count<target){

                counter.innerText=Math.ceil(count+increment);

                setTimeout(update,20);

            }

            else{

                counter.innerText=target;

            }

        }

        update();

    });

}

let counterStarted=false;

window.addEventListener("scroll",()=>{

    const stats=document.querySelector(".stats");

    const top=stats.offsetTop;

    if(window.scrollY>top-500 && !counterStarted){

        startCounter();

        counterStarted=true;

    }

});

// =========================
// BMI CALCULATOR
// =========================

function calculateBMI(){

    let height=document.getElementById("height").value;

    let weight=document.getElementById("weight").value;

    let result=document.getElementById("result");

    if(height=="" || weight==""){

        result.innerHTML="Enter Height & Weight";

        result.style.color="orange";

        return;

    }

    height=height/100;

    let bmi=weight/(height*height);

    bmi=bmi.toFixed(1);

    let status="";

    let color="";

    if(bmi<18.5){

        status="Underweight";

        color="#00bfff";

    }

    else if(bmi<25){

        status="Healthy";

        color="#00ff88";

    }

    else if(bmi<30){

        status="Overweight";

        color="orange";

    }

    else{

        status="Obese";

        color="red";

    }

    result.innerHTML="BMI : "+bmi+" ("+status+")";

    result.style.color=color;

}

// =========================
// SMOOTH SCROLL
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// =========================
// ACTIVE NAV LINK
// =========================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});

// =========================
// SCROLL PROGRESS BAR
// =========================

const progress=document.createElement("div");

progress.style.position="fixed";
progress.style.left="0";
progress.style.top="0";
progress.style.height="5px";
progress.style.background="#ff3b30";
progress.style.zIndex="99999";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

    const totalHeight=document.body.scrollHeight-window.innerHeight;

    const progressWidth=(window.pageYOffset/totalHeight)*100;

    progress.style.width=progressWidth+"%";

});

// =========================
// BACK TO TOP BUTTON
// =========================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.style.position="fixed";
topBtn.style.bottom="30px";
topBtn.style.right="30px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#ff3b30";
topBtn.style.color="#fff";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="9999";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

// =========================
// REVEAL ANIMATION
// =========================

const reveal=document.querySelectorAll(".card,.trainer,.price-card,.stat");

window.addEventListener("scroll",()=>{

    reveal.forEach(box=>{

        const windowHeight=window.innerHeight;

        const revealTop=box.getBoundingClientRect().top;

        const revealPoint=120;

        if(revealTop<windowHeight-revealPoint){

            box.classList.add("show");

        }

    });

});

// =========================
// CONSOLE
// =========================

console.log("FITX Premium Website Loaded Successfully");