const typingText = document.querySelector('.typing-text p');
const inputFeild = document.querySelector('.input-feild');
const time = document.querySelector('.time span b');
const mistakes = document.querySelector('.mistake span');
const wpm = document.querySelector('.wpm span');
const cpm = document.querySelector('.cpm span');
const btn = document.querySelector('button');

let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistake = 0;
let isTyping = false;

function loadParagraph() {
    const paragraph = [
        "The alarm went off and Jake rose awake.",
        "Rising early had become a daily ritual, one that he could not fully explain.",
        "From the outside, it was a wonder that he was able to get up so early each morning for someone who had absolutely no plans to be productive during the entire day."
    ];

    const randomIndex = Math.floor(Math.random() * paragraph.length);
    typingText.innerHTML = "";

    for (const char of paragraph[randomIndex]) {
        typingText.innerHTML += `<span>${char}</span>`;
    }

    typingText.querySelectorAll("span")[0].classList.add("active");

    document.addEventListener("keydown", () => inputFeild.focus());
    typingText.addEventListener("click", () => inputFeild.focus());
}

function initTyping() {
    const characters = typingText.querySelectorAll("span");
    let typedChar = inputFeild.value.charAt(charIndex);

    if (charIndex < characters.length && timeLeft > 0) {

        if (!isTyping) {
            timer = setInterval(initTime, 1000);
            isTyping = true;
        }

        if (typedChar === characters[charIndex].innerText) {
            characters[charIndex].classList.add("correct");
        } else {
            characters[charIndex].classList.add("incorrect");
            mistake++;
            mistakes.innerText = mistake;
        }

        charIndex++;
        characters[charIndex]?.classList.add("active");

        cpm.innerText = charIndex - mistake;
    } else {
        clearInterval(timer);
        inputFeild.value = "";
    }
}

function initTime() {
    if (timeLeft > 0) {
        timeLeft--;
        time.innerText = timeLeft;

        let elapsedTime = maxTime - timeLeft;
        let wpmVal = Math.round(((charIndex - mistake) / 5) / (elapsedTime / 60));
        wpm.innerText = wpmVal > 0 && wpmVal !== Infinity ? wpmVal : 0;
    } else {
        clearInterval(timer);
    }
}

function reset() {
    loadParagraph();
    clearInterval(timer);

    timeLeft = maxTime;
    time.innerText = timeLeft;

    inputFeild.value = "";
    charIndex = 0;
    mistake = 0;
    isTyping = false;

    wpm.innerText = 0;
    cpm.innerText = 0;
    mistakes.innerText = 0;
}

inputFeild.addEventListener("input", initTyping);
btn.addEventListener("click", reset);

loadParagraph();
