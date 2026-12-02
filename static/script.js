const products = [

    {
        name: "Latte",
        category: "CLASSIC COLLECTION",
        description: "Smooth espresso blended with silky steamed milk.",
        icon: "☕",
        symbol: "☕",
        color: "#a8794f",
        price: 4.50,
        seconds: 180,
        iced: false
    },

    {
        name: "Matcha Latte",
        category: "SIGNATURE COLLECTION",
        description: "Japanese matcha combined with creamy steamed milk.",
        icon: "🍵",
        symbol: "🍵",
        color: "#91a77b",
        price: 5.50,
        seconds: 240,
        iced: false
    },

    {
        name: "Espresso",
        category: "COFFEE COLLECTION",
        description: "A rich and bold shot of freshly brewed espresso.",
        icon: "☕",
        symbol: "☕",
        color: "#69432e",
        price: 3.00,
        seconds: 90,
        iced: false
    },

    {
        name: "Iced Americano",
        category: "ICED COLLECTION",
        description: "Bold espresso with chilled water and refreshing ice cubes.",
        icon: "🧊",
        symbol: "🧊",
        color: "#806044",
        price: 4.00,
        seconds: 120,
        iced: true
    }

];


// HTML ELEMENTS

const menuList = document.getElementById("menu-list");

const drinkTitle = document.getElementById("drink-title");
const drinkCategory = document.getElementById("drink-category");
const drinkDescription = document.getElementById("drink-description");

const drinkSymbol = document.getElementById("drink-symbol");
const drinkNumber = document.getElementById("drink-number");

const liquid = document.getElementById("liquid");
const cupBody = document.getElementById("cup-body");

const timeLeft = document.getElementById("time-left");
const timerStatus = document.getElementById("timer-status");

const progressBar = document.getElementById("progress-bar");
const progressPercent = document.getElementById("progress-percent");

const ringProgress = document.getElementById("ring-progress");


// TIMER SETTINGS

const circumference = 2 * Math.PI * 140;

let currentProduct = 0;
let remainingSeconds = 0;
let timerInterval = null;


// FORMAT PRICE

function formatPrice(price) {
    return "$" + price.toFixed(2);
}

// FORMAT TIME

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const secondsLeft = seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(secondsLeft).padStart(2, "0")
    );

}


// CREATE MENU

function createMenu() {

    products.forEach((product, index) => {

        const card = document.createElement("button");

        card.className = "menu-card";

        card.innerHTML = `

            <div class="menu-icon">
                ${product.icon}
            </div>

            <div class="menu-details">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

            </div>

            <div class="menu-price">
                ${formatPrice(product.price)}
            </div>

        `;

        card.addEventListener("click", () => {

            selectProduct(index);

        });

        menuList.appendChild(card);

    });

}


// UPDATE PROGRESS

function updateProgress() {

    const product = products[currentProduct];

    const completed =
        product.seconds - remainingSeconds;

    const percentage =
        (completed / product.seconds) * 100;

    const offset =
        circumference -
        (percentage / 100) * circumference;


    ringProgress.style.strokeDashoffset = offset;

    progressBar.style.width = percentage + "%";

    progressPercent.textContent =
        Math.floor(percentage) + "%";

    timeLeft.textContent =
        formatTime(remainingSeconds);


    if (remainingSeconds <= 0) {

        timerStatus.textContent = "READY TO SERVE";

        progressPercent.textContent = "100%";

    }

}


// START TIMER

function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        if (remainingSeconds > 0) {

            remainingSeconds--;

            updateProgress();

        } else {

            clearInterval(timerInterval);

            timerStatus.textContent = "READY TO SERVE";

        }

    }, 1000);

}


// SELECT PRODUCT

function selectProduct(index) {

    currentProduct = index;

    const product = products[index];

    remainingSeconds = product.seconds;


    // Active menu item

    const cards = document.querySelectorAll(".menu-card");

    cards.forEach(card => {

        card.classList.remove("active");

    });

    cards[index].classList.add("active");


    // Product information

    drinkTitle.textContent = product.name;

    drinkCategory.textContent = product.category;

    drinkDescription.textContent = product.description;

    drinkSymbol.textContent = product.symbol;

    liquid.style.background = product.color;


    // Iced drink appearance

    if (product.iced) {

        cupBody.classList.add("iced");

    } else {

        cupBody.classList.remove("iced");

    }


    // Product number

    drinkNumber.textContent =
        String(index + 1).padStart(2, "0") + " / 04";


    // Reset progress

    timerStatus.textContent = "PREPARING";

    updateProgress();


    // Start the selected drink timer

    startTimer();

}


// INITIALIZE

createMenu();

selectProduct(0);
