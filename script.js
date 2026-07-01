let currentSlide = 2;
let isPlaying = false;

const slides = document.querySelectorAll(".slide");
const audio = document.getElementById("bgMusic");
const navBtns = document.querySelector(".nav-btns");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// awal tombol hidden
navBtns.style.display = "none";

function showSlide(num){
    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    document.getElementById("slide" + num).classList.add("active");

    // slide terakhir (video)
    if(num === 6){
        audio.volume = 0.2;
        nextBtn.style.display = "none"; // hapus tombol lanjut
    }else{
        audio.volume = 1;
        nextBtn.style.display = "inline-block";
    }

    // slide pertama setelah PIN
    if(num === 2){
        prevBtn.style.display = "none";
    }else{
        prevBtn.style.display = "inline-block";
    }
}

function checkPin(){
    const inputs = document.querySelectorAll(".pin-box input");
    const pin = [...inputs].map(i => i.value).join("");

    if(pin === "2003"){
        document.getElementById("pinCard").style.display = "none";
        navBtns.style.display = "flex";
        currentSlide = 2;
        showSlide(currentSlide);
    }else{
        document.getElementById("errorMsg").innerText = "PIN salah!";
        inputs.forEach(i => i.value = "");
    }
}

function nextSlide(){
    if(currentSlide < 6){
        currentSlide++;
        showSlide(currentSlide);
    }
}

function prevSlide(){
    if(currentSlide > 2){
        currentSlide--;
        showSlide(currentSlide);
    }
}

function pressNum(num){
    const inputs = document.querySelectorAll(".pin-box input");

    for(let i=0;i<inputs.length;i++){
        if(inputs[i].value === ""){
            inputs[i].value = num;
            break;
        }
    }
}

function deleteNum(){
    const inputs = document.querySelectorAll(".pin-box input");

    for(let i=inputs.length-1;i>=0;i--){
        if(inputs[i].value !== ""){
            inputs[i].value = "";
            break;
        }
    }
}

function toggleMusic(){
    if(isPlaying){
        audio.pause();
        isPlaying = false;
        document.getElementById("musicToggle").innerText = "▶ Play Musik";
    }else{
        audio.play();
        isPlaying = true;
        document.getElementById("musicToggle").innerText = "⏸ Stop Musik";
    }
}

/* LOVE BACKGROUND */
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Heart{
    constructor(){
        this.reset();
    }

    reset(){
        this.x = Math.random() * canvas.width;
        this.y = -Math.random() * canvas.height;
        this.size = 10 + Math.random() * 20;
        this.speed = 1 + Math.random() * 2;
        this.alpha = 0.15 + Math.random() * 0.25;
    }

    draw(){
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = `rgba(37,99,235,${this.alpha})`;

        ctx.beginPath();
        ctx.moveTo(0,-this.size/2);

        ctx.bezierCurveTo(
            this.size/2,-this.size,
            this.size,-this.size/4,
            0,this.size
        );

        ctx.bezierCurveTo(
            -this.size,-this.size/4,
            -this.size/2,-this.size,
            0,-this.size/2
        );

        ctx.fill();
        ctx.restore();
    }

    update(){
        this.y += this.speed;

        if(this.y > canvas.height + 50){
            this.reset();
        }

        this.draw();
    }
}

let hearts = [];

for(let i=0;i<40;i++){
    hearts.push(new Heart());
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    hearts.forEach(heart=>{
        heart.update();
    });

    requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", ()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});