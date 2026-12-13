const registerForm = document.querySelector("#register-form");

function setStatus(element, text, state) {
    element.classList.remove("is-pending", "is-error");
    if (state !== "") {
        element.classList.add(state);
    }
    element.textContent = text;
}

function validateText(textInput, text) {
    const textValue = textInput.value.trim();
    if (textValue === "") {
        return text;
    }
    else {
        return "";
    }
}
function validateEmail(emailInput) {
    const emailValue = emailInput.value.trim();
    if (emailValue === "") {
        return "Введите email";
    }
    // При отсутствии элемента .lastIndexOf(".") возвращает -1. Тогда условие emailValue.lastIndexOf(".") < emailValue.lastIndexOf("@") всегда выполняется.
    else if (!emailValue.includes("@") || emailValue.lastIndexOf(".") < emailValue.lastIndexOf("@")) {                                                                                               
        return "Неверный формат email";
    }
    else {
        return "";
    }
}
function validatePassword(passwordInput) {
    const passwordValue = passwordInput.value;
    if (passwordValue === "") {
        return "Введите пароль";
    }

    else if (passwordValue.length < 8) {

        return "Пароль должен быть минимум 8 символов";
    }
    else {
        return "";
    }
}
function validatePasswordConfirm(passwordConfirmInput, passwordInput) {
    const passwordConfirmValue = passwordConfirmInput.value;
    const passwordValue = passwordInput.value;
    if (passwordConfirmValue === "") {
        return "Введите пароль еще раз";
    }
    else if (passwordConfirmValue !== passwordValue) {
        return "Пароли не совпадают";
    }
    else {
        return "";
    }
}

if (registerForm !== null) {

    // login
    const loginError = document.querySelector("#login-error"); // Находит span
    const loginInput = document.querySelector("#login");         // Находит input login

    // email
    const emailError = document.querySelector("#email-error");
    const emailInput = document.querySelector("#email");

    //password
    const passwordError = document.querySelector("#password-error");
    const passwordInput = document.querySelector("#password");

    // password-confirm
    const passwordConfirmError = document.querySelector("#password-confirm-error");
    const passwordConfirmInput = document.querySelector("#password-confirm");

    const pushMessage = document.querySelector("#registration-successful");
    const submitButton = registerForm.querySelector("button[type='submit']");

    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const loginMessage = validateText(loginInput, "Введите логин");
        const emailMessage = validateEmail(emailInput);
        const passwordMessage = validatePassword(passwordInput);
        const passwordConfirmMessage = validatePasswordConfirm(passwordConfirmInput, passwordInput);

        const formIsTrue = (loginMessage === "" && emailMessage === "" && passwordMessage === "" && passwordConfirmMessage === "");

        loginError.textContent = loginMessage;
        emailError.textContent = emailMessage;
        passwordError.textContent = passwordMessage;
        passwordConfirmError.textContent = passwordConfirmMessage;

        if (formIsTrue) {
            setStatus(pushMessage, "Отправка...", "is-pending");
            submitButton.disabled = true;
            try {
                const response = await fetch("/api/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        login: loginInput.value,
                        email: emailInput.value,
                        password: passwordInput.value
                    })
                });
                if (response.ok) {
                    setStatus(pushMessage, "Регистрация прошла успешно", "");
                    setTimeout(function () { window.location.href = "login.html"; }, 1000);
                }
                else {
                    const errorData = await response.json();
                    setStatus(pushMessage, errorData.detail, "is-error");
                }
            }
            catch (error) {
                console.error(error);
                setStatus(pushMessage, "Не удалось связаться с сервером", "is-error");
            }
            finally {
                submitButton.disabled = false;
            }
        }
        else {
            setStatus(pushMessage, "", "");
        }
    });
}

const loginForm = document.querySelector("#login-form");
if (loginForm !== null) {
    const loginError = document.querySelector("#login-error");
    const loginInput = document.querySelector("#login");

    const passwordError = document.querySelector("#password-error");
    const passwordInput = document.querySelector("#password");

    const pushMessage = document.querySelector("#registration-successful");
    const submitButton = loginForm.querySelector("button[type='submit']");

    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        const loginMessage = validateText(loginInput, "Введите логин");
        const passwordMessage = validateText(passwordInput, "Введите пароль");

        const formIsTrue = (loginMessage === "" && passwordMessage === "");

        loginError.textContent = loginMessage;
        passwordError.textContent = passwordMessage;

        if (formIsTrue) {
            setStatus(pushMessage, "Отправка...", "is-pending");
            submitButton.disabled = true;
            try {
                const response = await fetch("/api/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        login: loginInput.value,
                        password: passwordInput.value
                    })
                });
                if (response.ok) {
                    setStatus(pushMessage, "Вход прошел успешно", "");
                    setTimeout(function () { window.location.href = "catalog.html"; }, 1000);
                }
                else {
                    const errorData = await response.json();
                    setStatus(pushMessage, errorData.detail, "is-error");
                }
            }
            catch (error) {
                console.error(error);
                setStatus(pushMessage, "Не удалось связаться с сервером", "is-error");
            }
            finally {
                submitButton.disabled = false;
            }
        }
        else {
            setStatus(pushMessage, "", "");
        }
    });
}


const feedbackForm = document.querySelector("#feedback-form");

if (feedbackForm !== null) {

    // name
    const nameError = document.querySelector("#name-error");
    const nameInput = document.querySelector("#name");

    // email
    const emailError = document.querySelector("#email-feedback-error");
    const emailInput = document.querySelector("#emailFeedback");

    // message
    const messageError = document.querySelector("#message-error");
    const messageInput = document.querySelector("#message");

    const pushMessage = document.querySelector("#registration-successful");
    feedbackForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameMessage = validateText(nameInput, "Введите ваше имя");
        const emailMessage = validateEmail(emailInput);
        const textMessage = validateText(messageInput, "Введите сообщение");
        const formIsTrue = (nameMessage === "" && emailMessage === "" && textMessage === "");

        nameError.textContent = nameMessage;
        emailError.textContent = emailMessage;
        messageError.textContent = textMessage;

        if (formIsTrue) {
            setStatus(pushMessage, "Все поля верные", "");
        }
        else {
            setStatus(pushMessage, "", "");
        }
    });
}

const mapContainer = document.querySelector("#map");
if (mapContainer !== null) {
    const MAP_KEY = "f98316d4-add3-4657-a52a-90635ed9e5ce";
    const MAP_LOCATION = { center: [30.315720, 59.916580], zoom: 16.5, duration: 400 };
    function loadMapScript() {
        return new Promise(function (resolve, reject) {
            const script = document.createElement("script");
            script.referrerPolicy = "strict-origin-when-cross-origin";
            script.src = "https://api-maps.yandex.ru/v3/?apikey=" + MAP_KEY + "&lang=ru_RU";
            script.addEventListener("load", resolve);
            script.addEventListener("error", function () {
                reject(new Error("Failed to load map script"));
            });
            document.head.append(script);
        });
    }

    const mapStatus = document.querySelector("#map-status");
    async function showMap() {
        mapStatus.classList.remove("is-error");
        mapStatus.classList.add("is-loading");
        mapStatus.textContent = "Загрузка карты…";
        try {
            await loadMapScript();
            await ymaps3.ready;
            const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } = ymaps3;
            const map = new YMap(
                mapContainer,
                {
                    location: {
                        center: MAP_LOCATION.center,
                        zoom: MAP_LOCATION.zoom
                    }
                }
            );
            map.addChild(new YMapDefaultSchemeLayer());

            map.addChild(new YMapDefaultFeaturesLayer());
            const markerElement = document.createElement("button");
            markerElement.type = "button";
            markerElement.className = "map-marker";
            markerElement.setAttribute("aria-label", "Strada Nera — ул. 1-я Красноармейская, д. 1/21");
            markerElement.addEventListener("click", function () {
                map.update({
                    location: {
                        center: MAP_LOCATION.center,
                        zoom: MAP_LOCATION.zoom,
                        duration: MAP_LOCATION.duration
                    }
                });
            });
            const markerLabel = document.createElement("span");
            markerLabel.className = "map-marker-label";
            markerLabel.textContent = "Strada Nera";

            const markerPin = document.createElement("span");
            markerPin.className = "map-marker-pin";

            markerElement.append(markerLabel, markerPin);

            const marker = new YMapMarker(
                {
                    coordinates: MAP_LOCATION.center
                },
                markerElement
            );
            map.addChild(marker);

            mapStatus.textContent = "";
        } catch (error) {
            console.error(error);
            mapStatus.classList.add("is-error");
            mapStatus.textContent = "Не удалось загрузить карту. Мы находимся по адресу, указанному выше.";
        } finally {
            mapStatus.classList.remove("is-loading");
        }
    }

    showMap();
}

const catalogGrid = document.querySelector("#catalog-grid");
if (catalogGrid !== null) {

    const carModels = {
        mercedes: [
            { value: "c-class", textContent: "C-Class" },
            { value: "e-class", textContent: "E-Class" },
            { value: "s-class", textContent: "S-Class" }
        ],
        bmw: [
            { value: "3-series", textContent: "3 Series" },
            { value: "5-series", textContent: "5 Series" },
            { value: "x5", textContent: "X5" }
        ],
        maserati: [
            { value: "ghibli", textContent: "Ghibli" },
            { value: "levante", textContent: "Levante" }
        ],
        "": [
            { value: "c-class", textContent: "C-Class" },
            { value: "e-class", textContent: "E-Class" },
            { value: "s-class", textContent: "S-Class" },
            { value: "3-series", textContent: "3 Series" },
            { value: "5-series", textContent: "5 Series" },
            { value: "x5", textContent: "X5" },
            { value: "ghibli", textContent: "Ghibli" },
            { value: "levante", textContent: "Levante" }
        ]
    };

    const filterForm = document.querySelector("#filter-form");
    const cards = catalogGrid.querySelectorAll(".product-card");

    const brandSelect = document.querySelector("#brand");
    const modelSelect = document.querySelector("#model");
    const sortSelect = document.querySelector("#sort");

    function showModels(brand) {
        const models = carModels[brand];
        modelSelect.innerHTML = '<option value="">Все модели</option>';
        models.forEach(function (model) {
            const option = document.createElement("option");
            option.value = model.value;
            option.textContent = model.textContent;
            modelSelect.appendChild(option);
        });
    }

    function sortPriceFilter(sortValue) {
        const cardsArray = Array.from(cards);
        if (sortValue === "price-asc") {
            cardsArray.sort(function (a, b) { return Number(a.dataset.price) - Number(b.dataset.price); });
        }
        else if (sortValue === "price-desc") {
            cardsArray.sort(function (a, b) { return Number(b.dataset.price) - Number(a.dataset.price); });
        }
        cardsArray.forEach(function (card) { catalogGrid.appendChild(card); });
    }

    filterForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const brandSelectValue = brandSelect.value;
        const modelSelectValue = modelSelect.value;

        cards.forEach(function (card) {

            const brandCard = card.dataset.brands.split(" ");
            const modelCard = card.dataset.models.split(" ");

            card.classList.toggle("hidden", !((brandSelectValue === "" || brandCard.includes(brandSelectValue)) && (modelSelectValue === "" || modelCard.includes(modelSelectValue))));
        });

        sortPriceFilter(sortSelect.value);
    });

    filterForm.addEventListener("reset", function () {
        cards.forEach(function (card) {
            card.classList.remove("hidden");
        });
        showModels("");
        sortPriceFilter("popular");
    });

    brandSelect.addEventListener("change", function () {
        showModels(brandSelect.value);
    });

    
    
    let USD = null;
    let isUsd = false;

    function formatRubPrice(price) {
        return String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
    }

    function formatUsdPrice(price, rate) {
        const usdPrice = Number(price) / rate;
        return usdPrice.toFixed(2) + " $";
    }

    async function loadUsdRate() {
        if (USD === null) {
            const response = await fetch("https://www.cbr-xml-daily.ru/daily_json.js");
            if (!response.ok) {
                throw new Error("Failed to load exchange rate: " + response.status);
            }
            const data = await response.json();
            USD = data.Valute.USD.Value;
        }
        return USD;
    }

    const currencyButton = document.querySelector("#currency");
    if (currencyButton !== null) {
        currencyButton.addEventListener("click", async function () {
            if (currencyButton.disabled) {
                return;
            }

            currencyButton.classList.remove("is-error");

            if (isUsd) {
                cards.forEach(function (card) {
                    const currencyPrice = card.querySelector(".price");
                    currencyPrice.textContent = formatRubPrice(card.dataset.price);
                });
                isUsd = false;
                currencyButton.classList.remove("is-usd");
                currencyButton.setAttribute("aria-pressed", "false");
                currencyButton.setAttribute("aria-label", "Показать цены в долларах");
                return;
            }

            currencyButton.disabled = true;
            currencyButton.classList.add("is-loading");

            try {
                const rate = await loadUsdRate();
                cards.forEach(function (card) {
                    const currencyPrice = card.querySelector(".price");
                    currencyPrice.textContent = formatUsdPrice(card.dataset.price, rate);
                });
                isUsd = true;
                currencyButton.classList.add("is-usd");
                currencyButton.setAttribute("aria-pressed", "true");
                currencyButton.setAttribute("aria-label", "Показать цены в рублях");
                currencyButton.title = "Курс ЦБ РФ: 1 $ = " + rate.toFixed(2) + " ₽";
            } catch (error) {
                console.error(error);
                currencyButton.classList.add("is-error");
                currencyButton.title = "Не удалось загрузить курс доллара";
            } finally {
                currencyButton.disabled = false;
                currencyButton.classList.remove("is-loading");
            }
        });
    }
}
   