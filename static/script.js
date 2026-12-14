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

function formatRubPrice(price) {
    return String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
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
    const MAP_LOCATION = { center: [30.315720, 59.916580], zoom: 16.5, duration: 400 };
    function loadMapScript(mapKey) {
        return new Promise(function (resolve, reject) {
            const script = document.createElement("script");
            script.referrerPolicy = "strict-origin-when-cross-origin";
            script.src = "https://api-maps.yandex.ru/v3/?apikey=" + mapKey + "&lang=ru_RU";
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
            const configResponse = await fetch("/api/config");
            if (!configResponse.ok) {
                throw new Error("Не удалось получить конфигурацию: " + configResponse.status);
            }
            const config = await configResponse.json();
            if (!config.map_key) {
                mapStatus.classList.add("is-error");
                mapStatus.textContent = "Не удалось загрузить карту. Мы находимся по адресу, указанному выше.";
                return;
            }
            await loadMapScript(config.map_key);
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
    let brands = [];

    const catalogStatus = document.querySelector("#catalog-status");
    const filterForm = document.querySelector("#filter-form");
    const brandSelect = document.querySelector("#brand");
    const modelSelect = document.querySelector("#model");
    const sortSelect = document.querySelector("#sort");

    async function loadBrands() {
        const response = await fetch("/api/brands");
        if (!response.ok) {
            throw new Error("Не удалось загрузить марки автомобилей: " + response.status);
        }
        brands = await response.json();
        brands.forEach(function (brand) {
            const option = document.createElement("option");
            option.value = brand.id;
            option.textContent = brand.name;
            brandSelect.appendChild(option);
        });
        showModels("");
    }

    function showModels(brandId) {
        modelSelect.innerHTML = '<option value="">Все модели</option>';
        let models;
        if (brandId === "") {
            models = brands.flatMap(function (brand) {
                return brand.models;
            });
        }
        else {
            const brand = brands.find(function (item) {
                return item.id === Number(brandId);
            });
            models = brand.models;
        }
        models.forEach(function (model) {
            const option = document.createElement("option");
            option.value = model.id;
            option.textContent = model.name;
            modelSelect.appendChild(option);
        });
    }

    function renderProducts(products) {
        catalogGrid.innerHTML = "";
        products.forEach(function (product) {
            const card = document.createElement("a");
            card.className = "product-card";
            card.href = "product.html?id=" + product.id;
            card.dataset.price = product.price;

            const img = document.createElement("img");
            img.src = product.image;
            img.alt = product.name;

            const title = document.createElement("h3");
            title.textContent = product.name;

            const price = document.createElement("p");
            price.className = "price";
            price.textContent = formatPrice(product.price);

            card.append(img, title, price);
            catalogGrid.appendChild(card);
        });
    }

    async function loadProducts() {
        const params = new URLSearchParams();
        if (brandSelect.value !== "") {
            params.set("brand_id", brandSelect.value);
        }
        if (modelSelect.value !== "") {
            params.set("model_id", modelSelect.value);
        }
        params.set("sort", sortSelect.value);
        try {
            catalogStatus.textContent = "Загрузка…";
            const response = await fetch("/api/products?" + params);
            if (!response.ok) {
                throw new Error("Не удалось загрузить товар: " + response.status);
            }
            const products = await response.json();
            renderProducts(products);
            if (products.length === 0) {
                catalogStatus.textContent = "Ничего не найдено";
            }
            else {
                catalogStatus.textContent = "";
            }
        }
        catch (error) {
            console.error(error);
            catalogGrid.innerHTML = "";
            catalogStatus.textContent = "Не удалось загрузить каталог";
        }
    }

    let USD = null;
    let isUsd = false;

    function formatPrice(price) {
        if (isUsd && USD !== null) {
            return formatUsdPrice(price, USD);
        }
        else {
            return formatRubPrice(price);
        }
    }

    function formatUsdPrice(price, rate) {
        const usdPrice = Number(price) / rate;
        return usdPrice.toFixed(2) + " $";
    }

    function updatePrices() {
        catalogGrid.querySelectorAll(".product-card").forEach(function (card) {
            card.querySelector(".price").textContent = formatPrice(card.dataset.price);
        });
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
                isUsd = false;
                updatePrices();
                currencyButton.classList.remove("is-usd");
                currencyButton.setAttribute("aria-pressed", "false");
                currencyButton.setAttribute("aria-label", "Показать цены в долларах");
                return;
            }

            currencyButton.disabled = true;
            currencyButton.classList.add("is-loading");

            try {
                const rate = await loadUsdRate();
                isUsd = true;
                updatePrices();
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
    brandSelect.addEventListener("change", function () {
        showModels(brandSelect.value);
    });

    filterForm.addEventListener("submit", function (event) {
        event.preventDefault();
        loadProducts();
    });

    filterForm.addEventListener("reset", function () {
        setTimeout(function () {
            showModels("");
            loadProducts();
        }, 0);
    });

    loadBrands().catch(function (error) {
        console.error(error);
        catalogStatus.textContent = "Не удалось загрузить марки автомобилей";
    });
    loadProducts();
}

const featuredGrid = document.querySelector("#featured-grid");
if (featuredGrid !== null) {
    const featuredStatus = document.querySelector("#featured-status");

    function renderFeatured(products) {
        featuredGrid.innerHTML = "";
        products.forEach(function (product) {
            const card = document.createElement("a");
            card.className = "product-card";
            card.href = "product.html?id=" + product.id;

            const img = document.createElement("img");
            img.src = product.image;
            img.alt = product.name;

            const title = document.createElement("h3");
            title.textContent = product.name;

            const price = document.createElement("p");
            price.className = "price";
            price.textContent = formatRubPrice(product.price);

            card.append(img, title, price);
            featuredGrid.appendChild(card);
        });
    }

    async function loadFeatured() {
        try {
            featuredStatus.textContent = "Загрузка…";
            const response = await fetch("/api/products?sort=popular");
            if (!response.ok) {
                throw new Error("Не удалось загрузить товары: " + response.status);
            }
            const products = await response.json();
            renderFeatured(products.slice(0, 6));
            featuredStatus.textContent = "";
        }
        catch (error) {
            console.error(error);
            featuredGrid.innerHTML = "";
            featuredStatus.textContent = "Не удалось загрузить товары";
        }
    }

    loadFeatured();
}

const productDetail = document.querySelector(".product-detail");
if (productDetail !== null) {
    const productId = new URLSearchParams(window.location.search).get("id");
    const productStatus = document.querySelector("#product-status");
    const addButton = document.querySelector("#add-to-cart");

    const productImage = document.querySelector("#product-image");
    const productTitle = document.querySelector("#product-title");
    const productPrice = document.querySelector("#product-price");
    const productDescription = document.querySelector("#product-description");
    const productSpecs = document.querySelector("#product-specs");
    const productBrands = document.querySelector("#product-brands");

    addButton.disabled = true;

    function renderProduct(product) {
        document.title = product.name + " — Strada Nera";
        productImage.src = product.image;
        productImage.alt = product.name;
        productTitle.textContent = product.name;
        productPrice.textContent = formatRubPrice(product.price);
        productDescription.textContent = product.description;

        productSpecs.innerHTML = "";
        product.specifications.forEach(function (spec) {
            const item = document.createElement("li");
            const name = document.createElement("strong");
            name.textContent = spec.name + ": ";
            item.append(name, spec.value);
            productSpecs.appendChild(item);
        });

        if (product.brands.length === 0) {
            productBrands.textContent = "";
        }
        else {
            productBrands.textContent = "Подходит для: " + product.brands.join(", ");
        }

        addButton.dataset.productId = product.id;
        addButton.disabled = false;
    }

    async function loadProduct() {
        if (productId === null) {
            setStatus(productStatus, "Товар не указан", "is-error");
            return;
        }
        try {
            setStatus(productStatus, "Загрузка…", "is-pending");
            const response = await fetch("/api/products/" + productId);
            if (response.status === 404 || response.status === 422) {
                setStatus(productStatus, "Товар не найден", "is-error");
                return;
            }
            if (!response.ok) {
                throw new Error("Не удалось загрузить товар: " + response.status);
            }
            const product = await response.json();
            renderProduct(product);
            setStatus(productStatus, "", "");
        }
        catch (error) {
            console.error(error);
            setStatus(productStatus, "Не удалось загрузить товар", "is-error");
        }
    }

    addButton.addEventListener("click", async function () {
        const currentProductId = addButton.dataset.productId;
        setStatus(productStatus, "Добавление…", "is-pending");
        addButton.disabled = true;
        try {
            const response = await fetch("/api/cart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ product_id: Number(currentProductId), quantity: 1 })
            });
            if (response.ok) {
                setStatus(productStatus, "Товар добавлен в корзину", "");
            }
            else if (response.status === 401) {
                window.location.href = "login.html";
            }
            else {
                const errorData = await response.json();
                setStatus(productStatus, errorData.detail, "is-error");
            }
        }
        catch (error) {
            console.error(error);
            setStatus(productStatus, "Не удалось связаться с сервером", "is-error");
        }
        finally {
            addButton.disabled = false;
        }
    });

    loadProduct();
}

const cartBody = document.querySelector("#cart-body");
if (cartBody !== null) {
    const cartTable = document.querySelector(".cart-table");
    const cartSummary = document.querySelector("#cart-summary");
    const cartTotal = document.querySelector("#cart-total");
    const cartStatus = document.querySelector("#cart-status");
    const checkoutButton = document.querySelector("#checkout-button");

    function renderCart(items) {
        cartBody.innerHTML = "";
        items.forEach(function (item) {
            const row = document.createElement("tr");
            const nameCell = document.createElement("td");
            const quantityCell = document.createElement("td");
            const priceCell = document.createElement("td");
            const sumCell = document.createElement("td");
            const removeCell = document.createElement("td");
            const removeButton = document.createElement("button");

            removeButton.type = "button";
            removeButton.className = "cart-remove";
            removeButton.textContent = "Удалить";
            removeButton.setAttribute("aria-label", "Удалить «" + item.name + "» из корзины");
            removeButton.addEventListener("click", function () {
                removeFromCart(item.product_id, removeButton);
            });
            removeCell.appendChild(removeButton);

            nameCell.textContent = item.name;
            quantityCell.textContent = item.quantity + " шт.";
            priceCell.textContent = formatRubPrice(item.price);
            sumCell.textContent = formatRubPrice(item.price * item.quantity);

            row.append(nameCell, quantityCell, priceCell, sumCell, removeCell);
            cartBody.appendChild(row);
        });
        const total = items.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);
        cartTotal.textContent = formatRubPrice(total);
    }

    async function removeFromCart(productId, button) {
        button.disabled = true;
        try {
            const response = await fetch("/api/cart/" + productId, { method: "DELETE" });
            if (response.ok || response.status === 404 || response.status === 401) {
                await loadCart();
            }
            else {
                setStatus(cartStatus, "Не удалось удалить товар", "is-error");
                button.disabled = false;
            }
        }
        catch (error) {
            console.error(error);
            setStatus(cartStatus, "Не удалось удалить товар", "is-error");
            button.disabled = false;
        }
    }

    async function loadCart() {
        try {
            cartTable.classList.add("hidden");
            cartSummary.classList.add("hidden");
            setStatus(cartStatus, "Загрузка…", "is-pending");
            const response = await fetch("/api/cart");
            if (response.status === 401) {
                setStatus(cartStatus, "Войдите, чтобы увидеть корзину ", "");
                const link = document.createElement("a");
                link.href = "login.html";
                link.textContent = "Войти";
                cartStatus.appendChild(link);
                return;
            }
            if (!response.ok) {
                throw new Error("Не удалось загрузить корзину: " + response.status);
            }
            const items = await response.json();
            if (items.length === 0) {
                setStatus(cartStatus, "Корзина пуста ", "");
                const link = document.createElement("a");
                link.href = "catalog.html";
                link.textContent = "Перейти в каталог";
                cartStatus.appendChild(link);
                return;
            }
            renderCart(items);
            setStatus(cartStatus, "", "");
            cartTable.classList.remove("hidden");
            cartSummary.classList.remove("hidden");
        }
        catch (error) {
            console.error(error);
            setStatus(cartStatus, "Не удалось загрузить корзину", "is-error");
        } 
    }

    checkoutButton.addEventListener("click", async function () {
        checkoutButton.disabled = true;
        setStatus(cartStatus, "Оформление…", "is-pending");
        try {
            const response = await fetch("/api/orders", { method: "POST" });
            if (response.ok) {
                await loadCart();
                setStatus(cartStatus, "Заказ оформлен", "");
            }
            else if (response.status === 401) {
                window.location.href = "login.html";
            }
            else {
                const errorData = await response.json();
                setStatus(cartStatus, errorData.detail, "is-error");
            }
        }
        catch (error) {
            console.error(error);
            setStatus(cartStatus, "Не удалось оформить заказ", "is-error");
        }
        finally {
            checkoutButton.disabled = false;
        }
    });

    loadCart();
}

const accountInfo = document.querySelector("#account-info");
if (accountInfo !== null) {
    const accountLink = document.querySelector(".account-link");
    const accountLogin = document.querySelector("#account-login");
    const logoutButton = document.querySelector("#logout-button");
    async function loadAccount() {
        try {
            const response = await fetch("/api/me");
            if (!response.ok) {
                return;
            }
            const user = await response.json();
            accountLogin.textContent = user.login;
            accountInfo.classList.remove("hidden");
            accountLink.classList.add("hidden");
        }
        catch (error) {
            console.error(error);
        }
    }

    logoutButton.addEventListener("click", async function () {
        logoutButton.disabled = true;
        try {
            const response = await fetch("/api/logout", { method: "POST" });
            if (response.ok) {
                window.location.href = "index.html";
            }
            else {
                console.error("Не удалось выйти: " + response.status);
            }
        }
        catch (error) {
            console.error(error);
        }
        finally {
            logoutButton.disabled = false;
        }
    });
    loadAccount();
}