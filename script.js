const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

let yesSize = 1;

noBtn.addEventListener("click", () => {
    yesSize += 0.2; 
    yesBtn.style.transform = `scale(${yesSize})`;
});
yesBtn.addEventListener("click", () => {
    alert("Yay!! ❤️ You said YES!!");
});
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    document.body.appendChild(heart)

    heart.style.left = Math.random() * 100 + "vw"
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    
    setTimeout(() => heart.remove, 5000);
}

setInterval(createHeart, 500);