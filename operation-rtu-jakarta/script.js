// =======================================
// OPERATION RTU JAKARTA
// script.js
// =======================================

// Animasi saat halaman dibuka
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Efek klik tombol
const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(0.97)";

        setTimeout(() => {
            this.style.transform = "";
        }, 150);

    });

});

// Animasi muncul bertahap
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

buttons.forEach((btn)=>{

    observer.observe(btn);

});

// Efek hover pada logo
const logo = document.querySelector(".logo img");

if(logo){

logo.addEventListener("mouseenter",()=>{

logo.style.transform="rotate(5deg) scale(1.05)";

});

logo.addEventListener("mouseleave",()=>{

logo.style.transform="rotate(0deg) scale(1)";

});

}

// Tahun otomatis
const footer=document.querySelector("footer");

if(footer){

footer.innerHTML="© "+new Date().getFullYear()+" Operation RTU Jakarta";

}

// Efek scroll halus
document.documentElement.style.scrollBehavior="smooth";

console.log("Operation RTU Jakarta Loaded");