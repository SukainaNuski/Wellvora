const healthSlogans = [
    "Your journey to wellness starts here",
    "Nourish your body, nurture your mind",
    "Small steps lead to big changes",
    "Healthy habits, happy life",
    "Fuel your body with goodness",
    "Wellness is a journey, not a destination",
    "Eat well, move more, live better"
];
const healthTips = [
    {
        title: "Sunday - Meal Prep Day",
        content: "Start your week right by preparing healthy meals in advance. Spend 2-3 hours on Sunday cooking and portioning meals for the week. This saves time and helps you make healthier choices when you're busy."
    },
    {
        title: "Monday - Hydration Focus",
        content: "Drink at least 8 glasses of water today! Start your morning with a glass of warm lemon water to kickstart your metabolism. Keep a water bottle with you throughout the day as a reminder to stay hydrated."
    },
    {
        title: "Tuesday - Move Your Body",
        content: "Aim for at least 30 minutes of physical activity today. It doesn't have to be intense - a brisk walk, yoga session, or dancing to your favorite music all count. Movement boosts your mood and energy levels!"
    },
    {
        title: "Wednesday - Mindful Eating",
        content: "Practice mindful eating today. Eat slowly, chew thoroughly, and pay attention to your food's taste, texture, and aroma. Put away distractions like phones and TV. This helps with digestion and prevents overeating."
    },
    {
        title: "Thursday - Veggie Power",
        content: "Make vegetables the star of your meals today. Aim to fill half your plate with colorful vegetables. Try a new vegetable you haven't had before! The variety of colors ensures you get different nutrients."
    },
    {
        title: "Friday - Stress Relief",
        content: "Take 10 minutes today for deep breathing or meditation. Stress can impact your health negatively. Practice the 4-7-8 breathing technique: breathe in for 4 counts, hold for 7, exhale for 8. Repeat 4 times."
    },
    {
        title: "Saturday - Quality Sleep",
        content: "Prioritize getting 7-9 hours of quality sleep tonight. Create a bedtime routine: dim lights 1 hour before bed, avoid screens, keep your room cool, and try reading or gentle stretching. Good sleep is essential for recovery and health."
    }
];
function rotateHeroSlogans() {
    const sloganElement = document.getElementById('heroSlogan');
    let currentIndex = 0;
    if (sloganElement) {
        sloganElement.textContent = healthSlogans[currentIndex];
        setInterval(function () {
            sloganElement.style.opacity = '0';
            setTimeout(function () {
                currentIndex = currentIndex + 1;
                if (currentIndex >= healthSlogans.length) {
                    currentIndex = 0;
                }
                sloganElement.textContent = healthSlogans[currentIndex];
                sloganElement.style.opacity = '1';
            }, 300);
        }, 4000);
    }
}
function displayDailyHealthTip() {
    const dayIndex = getCurrentDayIndex();
    const tip = healthTips[dayIndex];
    const tipTitle = document.getElementById('tipTitle');
    const tipContent = document.getElementById('tipContent');
    if (tipTitle && tipContent) {
        setTimeout(function () {
            tipTitle.textContent = tip.title;
            tipContent.textContent = tip.content;
            const tipContainer = document.getElementById('tipContainer');
            if (tipContainer) {
                tipContainer.classList.add('slide-up');
            }
        }, 500);
    }
}
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(function (card) {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}
document.addEventListener('DOMContentLoaded', function () {
    rotateHeroSlogans();
    displayDailyHealthTip();
    initSmoothScroll();
    initCardHoverEffects();
});

