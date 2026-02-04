setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "bg-heart";
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}, 600);

function showLove(e) {
    const msg = document.getElementById("message");
    msg.style.display = "block";
    const circle = document.createElement("span");
    const diameter = Math.max(e.target.clientWidth, e.target.clientHeight);
    circle.style.width = circle.style.height = diameter + "px";
    circle.style.left = e.offsetX - diameter / 2 + "px";
    circle.style.top = e.offsetY - diameter / 2 + "px";
    e.target.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.innerHTML = "✨";
        sparkle.style.left = Math.random() * 260 + "px";
        sparkle.style.bottom = "20px";
        document.querySelector(".card").appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 2000);
    }
}