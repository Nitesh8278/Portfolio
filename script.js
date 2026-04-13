
// MENU TOGGLE
function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}

// AUTO CLOSE MENU AFTER CLICK (MOBILE)
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navMenu").classList.remove("show");
    });
});
// smooth scroll (optional but nice)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
});
/* text area*/
const textarea = document.querySelector("textarea");

textarea.addEventListener("input", function () {
    this.style.height = "auto";   // reset
    this.style.height = this.scrollHeight + "px"; // expand
    /* text area clear code after submit form*/
    document.querySelector("form").addEventListener("submit", function () {
    setTimeout(() => {
        this.reset();
    }, 500);
});
});
/* tping */
const text = "Web Developer";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 100);
    }
}
typing();