const registerForm = document.querySelector("#register-form");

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

function validateLogin(loginInput) {
    const loginValue = loginInput.value.trim();
    if (loginValue === "") {
        return "Введите логин";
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

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const loginMessage = validateLogin(loginInput);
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



