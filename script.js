const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

const themeButton = document.getElementById("theme-button");

const backToTop = document.getElementById("back-to-top");


// MENU HAMBÚRGUER

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


// FECHAR MENU AO CLICAR EM UM LINK

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});


// TEMA CLARO / ESCURO

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
    }
});


// BOTÃO VOLTAR AO TOPO

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});


// VOLTAR AO TOPO AO CLICAR

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});