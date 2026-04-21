// Scroll suave
document.querySelectorAll("nav a").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// Mensaje de bienvenida
window.onload = () => {
    console.log("Bienvenido a Mapimí, Durango");
};