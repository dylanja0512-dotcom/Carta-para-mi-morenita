const btn = document.getElementById("btn");
const passwordInput = document.getElementById("password");
const letter = document.getElementById("letter");
const music = document.getElementById("music");

btn.addEventListener("click", checkPassword);

function checkPassword() {
    if (passwordInput.value === "0826") {
        letter.style.display = "block";
        music.volume = 0.5; // volumen suave
music.play().catch(error => {
    console.log("Autoplay bloqueado por el navegador");
});

        generateHearts();
        startCounter();

    } else {
        btn.classList.add("shake");
        setTimeout(() => btn.classList.remove("shake"), 400);
        alert("Creo que olvidaste el día que cambió nuestras vidas 💕");
    }
}

function generateHearts() {
    const heartsContainer = document.getElementById("hearts");

    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 15) + "px";
        heart.innerHTML = "💛";
        heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }, 800);
}

function startCounter() {

    // Año, mes (0 = enero, 7 = agosto), día
    const startDate = new Date(2025, 7, 26); 
    // 👆 CAMBIA EL 2023 POR EL AÑO REAL

    setInterval(() => {
        const now = new Date();
        const diff = now - startDate;

        const seconds = Math.floor(diff / 1000) % 60;
        const minutes = Math.floor(diff / (1000 * 60)) % 60;
        const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
        const daysTotal = Math.floor(diff / (1000 * 60 * 60 * 24));

        const months = Math.floor(daysTotal / 30);
        const days = daysTotal % 30;

        document.getElementById("timeTogether").innerHTML =
            `${months} meses, ${days} días, ${hours} horas y ${seconds} segundos 💗`;
    }, 1000);
}
