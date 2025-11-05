const textElement = document.querySelector(".typing-text");
const texts = ["Web Development", "Machine Learning", "Data Analysis", "Web Scraping"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 120;
const eraseSpeed = 60;
const delayBetween = 1200; // pause between words

function type() {
  const current = texts[textIndex];
  if (!isDeleting && charIndex < current.length) {
    textElement.textContent += current.charAt(charIndex);
    charIndex++;
    setTimeout(type, typingSpeed);
  } else if (isDeleting && charIndex > 0) {
    textElement.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    setTimeout(type, eraseSpeed);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(type, delayBetween);
    } else {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      setTimeout(type, typingSpeed);
    }
  }
}

type();




