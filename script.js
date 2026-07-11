// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Thank you! Your message has been submitted successfully.");

contactForm.reset();

});

}

// ==============================
// SCROLL ANIMATION
// ==============================

const sections=document.querySelectorAll("section");

const reveal=()=>{

const trigger=window.innerHeight*0.8;

sections.forEach(section=>{

const top=section.getBoundingClientRect().top;

if(top<trigger){

section.classList.add("show");

}

});

};

window.addEventListener("scroll",reveal);

reveal();


// ==============================
// ACTIVE NAVIGATION
// ==============================

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// ==============================
// SCROLL TO TOP BUTTON
// ==============================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="20px";
topBtn.style.bottom="20px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#38bdf8";
topBtn.style.color="white";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.fontSize="20px";
topBtn.style.boxShadow="0 10px 20px rgba(0,0,0,.3)";

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


// ==============================
// HERO BUTTON EFFECT
// ==============================

const btn=document.querySelector(".btn");

if(btn){

btn.addEventListener("mouseover",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

}


// ==============================
// CONSOLE MESSAGE
// ==============================

console.log("Portfolio Loaded Successfully 🚀");

