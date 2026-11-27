console.log("JAVASCRIPT IS WORKING!");
// ===================================
// 1. BIRTHDAY COUNTDOWN AND AUTO UNLOCK
// ===================================

const birthdayDate = new Date("2026-12-10T00:00:00+05:30");

const countdownPage = document.getElementById("countdownPage");
const birthdayPage = document.getElementById("birthdayPage");

let birthdayStarted = false;
let fireworksActive = false;

function checkBirthday() {
    const now = new Date();
    const difference = birthdayDate.getTime() - now.getTime();

    if (difference <= 0) {
        countdownPage.classList.add("hidden");
        birthdayPage.classList.remove("hidden");

        if (!birthdayStarted) {
            birthdayStarted = true;
            launchFireworks();
        }
        return;
    }

    document.getElementById("days").textContent =
        String(Math.floor(difference / 86400000)).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(Math.floor((difference % 86400000) / 3600000)).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(Math.floor((difference % 3600000) / 60000)).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(Math.floor((difference % 60000) / 1000)).padStart(2, "0");
}




// ===================================
// 2. BACKGROUND MUSIC
// ===================================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫ Music ON";
        } catch (error) {
            musicBtn.textContent = "Tap to Play Music";
        }
    } else {
        music.pause();
        musicBtn.textContent = "♫ Play Music";
    }
});

document.getElementById("startBtn").addEventListener("click", async () => {
    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });

    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫ Music ON";
        } catch (error) {
            musicBtn.textContent = "♫ Play Music";
        }
    }
});


// ===================================
// 3. PERSONAL QUIZ
// ===================================

const questions = [
    {
        question: "Where did our story begin?",
        answers: ["Pushkaravanam", "College", "Rajahmundry", "Home"],
        correct: "Pushkaravanam"
    },
    {
        question: "Which date became special for us?",
        answers: ["January 1", "May 1", "June 10", "December 10"],
        correct: "May 1"
    },
    {
        question: "Where was our first date?",
        answers: ["Restaurant", "Up Top Cafe", "Movie theatre", "Park"],
        correct: "Up Top Cafe"
    },
    {
        question: "Where was our first hug?",
        answers: ["Temple", "Cafe", "College", "Bus"],
        correct: "Temple"
    }
];

let currentQuestion = 0;
let quizFinished = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const levelElement = document.getElementById("level");
const nextButton = document.getElementById("nextQuestion");

function showQuestion() {
    const current = questions[currentQuestion];

    levelElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent = current.question;
    answersElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.classList.add("hidden");

    current.answers.forEach(answer => {
        const button = document.createElement("button");
        button.className = "answer-button";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(answer, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(answer, selectedButton) {
    const correctAnswer = questions[currentQuestion].correct;
    const allButtons = answersElement.querySelectorAll("button");

    if (answer === correctAnswer) {
        feedbackElement.textContent = "Correct! You remember it ❤️";
        feedbackElement.style.color = "#a8e6b0";

        allButtons.forEach(button => {
            button.disabled = true;

            if (button.textContent === correctAnswer) {
                button.style.background = "#286c4b";
            }
        });

        nextButton.classList.remove("hidden");
    } else {
        feedbackElement.textContent = "Not quite! Try another answer 😊";
        feedbackElement.style.color = "#f2a0a0";
        selectedButton.disabled = true;
    }
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        quizFinished = true;
        levelElement.textContent = "All questions completed!";
        questionElement.textContent = "You remember our story! ❤️";
        answersElement.innerHTML = "";
        feedbackElement.textContent = "Now find three hearts for your next surprise.";
        nextButton.classList.add("hidden");
        checkUnlock();
    }
});

showQuestion();


// ===================================
// 4. HIDDEN HEART GAME
// ===================================

const hearts = document.querySelectorAll(".heart");
let heartsFound = 0;

hearts.forEach(heart => {
    heart.addEventListener("click", () => {
        if (heart.classList.contains("found")) return;

        heart.classList.add("found");
        heart.textContent = "♥";
        heart.disabled = true;

        heartsFound++;

        document.getElementById("heartStatus").textContent =
            `${heartsFound} / 3 hearts found`;

        checkUnlock();
    });
});

function checkUnlock() {
    const unlockStatus = document.getElementById("unlockStatus");

    if (quizFinished && heartsFound >= 3) {
        document.getElementById("album").classList.remove("hidden");
        document.getElementById("letter").classList.remove("hidden");

        unlockStatus.textContent =
            "Surprise unlocked! Your memories and letter are ready ❤️";

        unlockStatus.style.color = "#a8e6b0";
    } else {
        unlockStatus.textContent =
            `Quiz: ${quizFinished ? "Completed" : "Not completed"} · Hearts: ${heartsFound}/3`;
    }
}


// ===================================
// 5. PHOTO GALLERY LIGHTBOX
// ===================================

const galleryPhotos = document.querySelectorAll(".gallery-photo");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

galleryPhotos.forEach(photo => {
    photo.addEventListener("click", () => {
        lightboxImage.src = photo.src;
        lightbox.classList.remove("hidden");
    });
});

function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImage.src = "";
}

document.getElementById("closeLightbox").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});


// ===================================
// 6. ACCEPT / REJECT SURPRISE
// ===================================

const acceptBtn = document.getElementById("acceptBtn");
const rejectBtn = document.getElementById("rejectBtn");
const loveResponse = document.getElementById("loveResponse");

let acceptScale = 1;

rejectBtn.addEventListener("click", () => {
    acceptScale = Math.min(acceptScale + 0.2, 2.5);

    acceptBtn.style.transform = `scale(${acceptScale})`;

    loveResponse.textContent =
        "The ACCEPT button is getting bigger! 😄";
});

acceptBtn.addEventListener("click", () => {
    loveResponse.textContent =
        "A special memory made even more special! ❤️";

    acceptBtn.textContent = "ACCEPTED ❤️";
    acceptBtn.style.background = "#a74c78";
});


// ===================================
// 7. FINAL SURPRISE
// ===================================

document.getElementById("finalBtn").addEventListener("click", () => {
    document.getElementById("finalMessage").classList.remove("hidden");

    document.getElementById("finalMessage").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// ===================================
// 8. FIREWORKS / BLASTERS
// ===================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrame;

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createFirework(x, y) {
    const colors = [
        "#ff82b2",
        "#ffd166",
        "#ffffff",
        "#c8a2ff",
        "#ffb347"
    ];

    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            size: Math.random() * 3 + 1,
            color: color
        });
    }
}

function animateFireworks() {
    if (!fireworksActive) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.035;
        particle.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, particle.alpha);
        ctx.fillStyle = particle.color;

        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );
        ctx.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }
    });

    ctx.globalAlpha = 1;
    animationFrame = requestAnimationFrame(animateFireworks);
}

function launchFireworks() {
    if (fireworksActive) return;

    fireworksActive = true;
    animateFireworks();

    // Celebration bursts for the first 15 seconds
    let bursts = 0;

    const burstInterval = setInterval(() => {
        createFirework(
            Math.random() * window.innerWidth,
            Math.random() * (window.innerHeight * 0.65)
        );

        bursts++;

        if (bursts >= 18) {
            clearInterval(burstInterval);
        }
    }, 700);

    // Stop the continuous animation after the particles fade
    setTimeout(() => {
        fireworksActive = false;
        cancelAnimationFrame(animationFrame);
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        particles = [];
    }, 18000);
}

// ===================================
// START BIRTHDAY COUNTDOWN
// ===================================

checkBirthday();

setInterval(checkBirthday, 1000);

document.addEventListener("visibilitychange", () => {
    checkBirthday();
});
