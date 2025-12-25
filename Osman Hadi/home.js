const textElement = document.getElementById("typewriter-text");
const quotes = [
    "“শহীদের রক্ত কোনোদিন বৃথা যায় না।”",
    "“বিপ্লব হোক আদর্শের, বিজয় হোক সত্যের।”",
    "“আমরা ন্যায়ভিত্তিক রাষ্ট্র গঠনের স্বপ্ন দেখি।”"
];

let quoteIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < quotes[quoteIndex].length) {
        textElement.innerHTML += quotes[quoteIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        textElement.innerHTML = quotes[quoteIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        setTimeout(type, 500);
    }
}

document.addEventListener("DOMContentLoaded", type);
