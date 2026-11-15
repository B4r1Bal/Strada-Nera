const registerForm = document.querySelector("#register-form");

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
    registerForm.addEventListener("submit", function (event) {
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
            pushMessage.textContent = "Все поля верные";
        }
        else {
            pushMessage.textContent = "";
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
            pushMessage.textContent = "Все поля верные";
        }
        else {
            pushMessage.textContent = "";
        }
    });
}     