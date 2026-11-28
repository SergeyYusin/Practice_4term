/**
Кейс-задача № 4. 
Разработайте интерактивный калькулятор:
•	Создайте интерфейс, включающий 4 кнопки два инпута и пустое окно для вывода результата;
•	Стилизуйте интерфейс по своему усмотрению, назовите кнопки по наименованию математических операций “сумма”, “разность”, “произведение”, “деление”;
•	Реализуйте 4 функции, соответствующие математическим действиям, обозначенных в названиях кнопок;
•	С помощью обработчиков событий создайте функционал, при котором можно ввести в инпуты два произвольных числа и, нажав на любую из созданных кнопок, получить в окошке “результат” соответствующее значение;
•	Добавьте вывод в окошко “результат” сообщение об ошибке, если в инпуты введены не цифры.
 */

(function () {
    "use strict";

  
    const input1El = document.getElementById("input1");
    const input2El = document.getElementById("input2");
    const resultEl = document.getElementById("result");
    const btnSum = document.getElementById("btn-sum");
    const btnDiff = document.getElementById("btn-diff");
    const btnProduct = document.getElementById("btn-product");
    const btnDivide = document.getElementById("btn-divide");

    function isNumber(str) {
        if (str === "" || str === null || str === undefined) {
            return false;
        }
        return !isNaN(parseFloat(str)) && isFinite(str);
    }

    function showResult(value) {
        resultEl.textContent = value;
        resultEl.classList.remove("error");
    }

    function showError(message) {
        resultEl.textContent = message;
        resultEl.classList.add("error");
    }

    function getInputs() {
        const a = input1El.value.trim();
        const b = input2El.value.trim();

        if (!isNumber(a) && !isNumber(b)) {
            showError("Ошибка: введите корректные числа в оба поля!");
            return { valid: false };
        }
        if (!isNumber(a)) {
            showError("Ошибка: первое поле должно содержать число!");
            return { valid: false };
        }
        if (!isNumber(b)) {
            showError("Ошибка: второе поле должно содержать число!");
            return { valid: false };
        }

        return { a: parseFloat(a), b: parseFloat(b), valid: true };
    }

    function sum(a, b) {
        return a + b;
    }

    function difference(a, b) {
        return a - b;
    }

    function product(a, b) {
        return a * b;
    }

    function divide(a, b) {
        if (b === 0) {
            return "Ошибка: деление на ноль невозможно!";
        }
        return a / b;
    }

    btnSum.addEventListener("click", function () {
        const inputs = getInputs();
        if (inputs.valid) {
            const res = sum(inputs.a, inputs.b);
            showResult("Результат: " + res);
        }
    });

    btnDiff.addEventListener("click", function () {
        const inputs = getInputs();
        if (inputs.valid) {
            const res = difference(inputs.a, inputs.b);
            showResult("Результат: " + res);
        }
    });

    btnProduct.addEventListener("click", function () {
        const inputs = getInputs();
        if (inputs.valid) {
            const res = product(inputs.a, inputs.b);
            showResult("Результат: " + res);
        }
    });

    btnDivide.addEventListener("click", function () {
        const inputs = getInputs();
        if (inputs.valid) {
            const res = divide(inputs.a, inputs.b);
            if (typeof res === "string" && res.startsWith("Ошибка")) {
                showError(res);
            } else {
                showResult("Результат: " + res);
            }
        }
    });
})();
