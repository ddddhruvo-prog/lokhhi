/* ===========================================================
   LOKKHI - A Little World
   Final Production Script
   Part 1A
===========================================================*/

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================================
      ELEMENTS
    =========================================================*/

    const loadingScreen = document.getElementById("loadingScreen");
    const welcomeScreen = document.getElementById("welcome");

    const loadingText = document.getElementById("loadingText");
    const loadingPercent = document.getElementById("loadingPercent");
    const progressBar = document.getElementById("progressBar");

    const enterBtn = document.getElementById("enterWorld");

    const bgMusic = document.getElementById("bgMusic");

    const envelope = document.getElementById("envelope");

    const storyNext = document.getElementById("storyNext");
    const letterNext = document.getElementById("letterNext");

    const proposalSection = document.getElementById("proposalSection");

    const yesBtn = document.getElementById("yesBtn");
    const timeBtn = document.getElementById("timeBtn");

    const yesSection = document.getElementById("yesSection");
    const timeSection = document.getElementById("timeSection");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeLightbox = document.getElementById("closeLightbox");

    /*=========================================================
      INITIAL STATE
    =========================================================*/

    if (yesSection) {

        yesSection.style.display = "none";

    }

    if (timeSection) {

        timeSection.style.display = "none";

    }

    /*=========================================================
      LOADING TEXTS
    =========================================================*/

    const loadingMessages = [

        "Initializing Love Portal...",

        "Finding Lokkhi...",

        "Preparing Beautiful Memories...",

        "Opening A Little World..."

    ];

    let progress = 0;

    /*=========================================================
      LOADING
    =========================================================*/

    const loadingInterval = setInterval(() => {

        progress++;

        if (progressBar) {

            progressBar.style.width = progress + "%";

        }

        if (loadingPercent) {

            loadingPercent.innerHTML = progress + "%";

        }

        if (progress == 25) {

            loadingText.innerHTML = loadingMessages[1];

        }

        if (progress == 50) {

            loadingText.innerHTML = loadingMessages[2];

        }

        if (progress == 75) {

            loadingText.innerHTML = loadingMessages[3];

        }

        if (progress >= 100) {

            clearInterval(loadingInterval);

            gsap.to(loadingScreen, {

                opacity: 0,

                duration: 1,

                onComplete: () => {

                    loadingScreen.style.display = "none";

                    welcomeScreen.classList.add("active");

                }

            });

        }

    }, 35);

    /*=========================================================
      ENTER WORLD
    =========================================================*/

    if (enterBtn) {

        enterBtn.addEventListener("click", () => {

            if (bgMusic) {

                bgMusic.volume = 0.35;

                bgMusic.play().catch(() => { });

            }

            gsap.to(welcomeScreen, {

                opacity: 0,

                duration: .8,

                onComplete: () => {

                    welcomeScreen.style.display = "none";

                    document
                        .getElementById("envelopeSection")
                        .scrollIntoView({

                            behavior: "smooth"

                        });

                }

            });

        });

    }

    /*=========================================================
      ENVELOPE
    =========================================================*/

    let opened = false;

    if (envelope) {

        envelope.addEventListener("click", () => {

            if (opened) return;

            opened = true;

            envelope.classList.add("open");

            gsap.to(".letter", {

                y: -150,

                duration: 1.2,

                ease: "power3.out"

            });

            setTimeout(() => {

                document
                    .getElementById("storySection")
                    .scrollIntoView({

                        behavior: "smooth"

                    });

            }, 1700);

        });

    }
        /*=========================================================
      STORY TYPING
    =========================================================*/

    if (document.getElementById("typedStory")) {

        new Typed("#typedStory", {

            strings: [

`Soma-r biyer nach practice-er din ta hoyto tomar kache shadharon chilo.<br><br>

Kintu amar kache...

sedin thekei shobkichu bodle jete shuru kore.<br><br>

Shobai jokhon practice niye byasto chilo...

Ami majhe majhe chupchap tomar dike takiye thaktam.<br><br>

Tomar nach...

Tomar hasi...

Tomar ragi chokh...

Jani na keno...

Kintu segulo amar mone alada jayga kore niyechilo.`

            ],

            typeSpeed: 32,
            backSpeed: 0,
            showCursor: true,
            cursorChar: "|",

            onComplete: function () {

                if (storyNext) {

                    storyNext.style.display = "inline-flex";

                }

            }

        });

    }

    /*=========================================================
      STORY BUTTON
    =========================================================*/

    if (storyNext) {

        storyNext.addEventListener("click", () => {

            document
                .getElementById("loveLetterSection")
                .scrollIntoView({

                    behavior: "smooth"

                });

        });

    }

    /*=========================================================
      LOVE LETTER
    =========================================================*/

    if (document.getElementById("loveLetterText")) {

        new Typed("#loveLetterText", {

            strings: [

`Lokkhi,<br><br>

Hoyto ami perfect na.<br><br>

Hoyto tomake impress korar moto hajar ta jinis amar nei.<br><br>

Kintu ekta jinis ami nishchit jani...<br><br>

Ami tomake sotti khub pochondo kori.<br><br>

Tomar sathe kotha bolle din ta onek bhalo lage.<br><br>

Tomake dekhle ojantei hasi chole ashe.<br><br>

Ar aj tai ei chotto portal-er maddhome amar moner kotha bolte chailam. ❤️`

            ],

            typeSpeed: 28,
            backSpeed: 0,
            showCursor: true,
            cursorChar: "|",

            onComplete: function () {

                if (letterNext) {

                    letterNext.style.display = "inline-flex";

                }

            }

        });

    }

    /*=========================================================
      LETTER BUTTON
    =========================================================*/

    if (letterNext) {

        letterNext.addEventListener("click", () => {

            document
                .getElementById("gallerySection")
                .scrollIntoView({

                    behavior: "smooth"

                });

        });

    }

    /*=========================================================
      GALLERY ANIMATION
    =========================================================*/

    const galleryItems = document.querySelectorAll(".polaroid");

    if (galleryItems.length > 0) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    gsap.fromTo(

                        entry.target,

                        {
                            opacity: 0,
                            y: 80,
                            scale: .8
                        },

                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: .9,
                            ease: "power3.out"
                        }

                    );

                    observer.unobserve(entry.target);

                }

            });

        }, {

            threshold: .2

        });

        galleryItems.forEach(item => observer.observe(item));

    }

    /*=========================================================
      GALLERY LIGHTBOX
    =========================================================*/

    if (lightbox && lightboxImage && closeLightbox) {

        document.querySelectorAll(".polaroid img").forEach(img => {

            img.addEventListener("click", () => {

                lightbox.style.display = "flex";

                lightboxImage.src = img.src;

                document.body.style.overflow = "hidden";

            });

        });

        closeLightbox.addEventListener("click", () => {

            lightbox.style.display = "none";

            document.body.style.overflow = "auto";

        });

        lightbox.addEventListener("click", (e) => {

            if (e.target === lightbox) {

                lightbox.style.display = "none";

                document.body.style.overflow = "auto";

            }

        });

    }
        /*=========================================================
      REASONS CARD ANIMATION
    =========================================================*/

    const reasonCards = document.querySelectorAll(".reasonCard");

    if (reasonCards.length > 0) {

        const reasonObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    gsap.fromTo(

                        entry.target,

                        {
                            opacity: 0,
                            y: 60,
                            scale: .8
                        },

                        {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: .8,
                            ease: "power3.out"
                        }

                    );

                    reasonObserver.unobserve(entry.target);

                }

            });

        }, {

            threshold: .2

        });

        reasonCards.forEach((card, index) => {

            card.style.transitionDelay = (index * .15) + "s";

            reasonObserver.observe(card);

        });

    }

    /*=========================================================
      YES BUTTON
    =========================================================*/

    if (yesBtn) {

        yesBtn.addEventListener("click", () => {

            proposalSection.style.display = "none";

            yesSection.style.display = "flex";

            confetti({

                particleCount:250,

                spread:180,

                origin:{y:.6}

            });
for(let i=0;i<6;i++){

setTimeout(()=>{

confetti({

particleCount:200,

spread:360,

origin:{

x:Math.random(),

y:Math.random()

}

});

},i*300);

}
            startHeartRain();

            startFireworks();

        });

    }

    /*=========================================================
      NEED MORE TIME
    =========================================================*/

    if (timeBtn) {

        timeBtn.addEventListener("click", () => {

            proposalSection.style.display = "none";

            timeSection.style.display = "flex";

        });

    }

    /*=========================================================
      HEART RAIN
    =========================================================*/

    function startHeartRain(){

        setInterval(()=>{

            const heart=document.createElement("div");

            heart.innerHTML="❤️";

            heart.style.position="fixed";

            heart.style.left=Math.random()*100+"vw";

            heart.style.top="-40px";

            heart.style.fontSize=(18+Math.random()*18)+"px";

            heart.style.zIndex="99999";

            heart.style.pointerEvents="none";

            document.body.appendChild(heart);

            gsap.to(heart,{

                y:window.innerHeight+100,

                rotation:360,

                duration:5+Math.random()*3,

                ease:"none",

                onComplete:()=>{

                    heart.remove();

                }

            });

        },180);

    }

    /*=========================================================
      FIREWORKS
    =========================================================*/

    function startFireworks(){

        let count=0;

        const fire=setInterval(()=>{

            confetti({

                particleCount:120,

                spread:160,

                startVelocity:60,

                origin:{

                    x:Math.random(),

                    y:Math.random()*.5

                }

            });

            count++;

            if(count>12){

                clearInterval(fire);

            }

        },500);

    }

    /*=========================================================
      AOS
    =========================================================*/

    AOS.init({

        once:true,

        duration:900

    });

    /*=========================================================
      END
    =========================================================*/
/* MUSIC BUTTON */

const musicToggle=document.getElementById("musicToggle");

if(musicToggle && bgMusic){

musicToggle.addEventListener("click",()=>{

if(bgMusic.paused){

bgMusic.play();

musicToggle.innerHTML='<i class="fas fa-volume-up"></i>';

}else{

bgMusic.pause();

musicToggle.innerHTML='<i class="fas fa-volume-mute"></i>';

}

});

}
});
const glow=document.createElement("div");

glow.className="cursorGlow";

document.body.appendChild(glow);

window.addEventListener("mousemove",(e)=>{

gsap.to(glow,{

left:e.clientX,

top:e.clientY,

duration:.25

});

});