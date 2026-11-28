/*
  Кейс-задача № 2. 
  Создайте простейший счетчик (counter) с использованием стилизации интерфейса:
  •	С помощью html и css создайте пользовательский интерфейс, состоящий из двух кнопок - “плюс” и “минус” и окошка отображения результата (можно использовать любой формат - h1, div, span… на усмотрение исполнителя). Добавьте стили к приложению: фон - линейный градиент (произвольные цвета), центровку интерактивных элементов относительно окна браузера, чтобы находились посередине, кнопки имели радиальное скругление по 5 пикселей и их фон также был градиентом;
  •	Реализуйте, используя ванильный JS, через слушателей событий, функционал, где при нажатии на кнопку “плюс” значение в окошке “результат” будет увеличиваться на единицу, а при нажатии на кнопку “минус”, уменьшаться на единицу;
  •	Напишите следующий функционал к коду на JS: при положительных значениях в окошке “результат”, фон данного окна должен быть жёлтым, при отрицательных значениях - зелёным, когда в окошке появляется ноль, фон должен меняться на красный;
  •	 Добавьте реализацию такого варианта: при достижении значения 10 в окне результата, кнопка “плюс” становилась неактивной. Аналогично, при достижении значения минус 10, становилась неактивной кнопка “минус”. При этом любые значения, отличные от 10 и минус 10 активировали ту или иную кнопку;
  •	Сделайте ниже кнопок новое окно, в котором, при достижении значений 10 или минус 10 появлялась надпись - “вы достигли экстремального значения”.

*/

(function () {
    "use strict";

    let count = 0;

   
    const resultEl = document.getElementById("result");
    const btnPlus = document.getElementById("btn-plus");
    const btnMinus = document.getElementById("btn-minus");
    const extremeMessageEl = document.getElementById("extreme-message");

  
    function updateDisplay() {
        resultEl.textContent = count;


        if (count > 0) {
            resultEl.style.backgroundColor = "#ffeb3b";
        } else if (count < 0) {
            resultEl.style.backgroundColor = "#4caf50";
        } else {
            resultEl.style.backgroundColor = "#f44336"; 
        }


        btnPlus.disabled = count >= 10;
        btnMinus.disabled = count <= -10;


        if (count === 10 || count === -10) {
            extremeMessageEl.textContent = "Вы достигли экстремального значения";
        } else {
            extremeMessageEl.textContent = "";
        }
    }

    
    btnPlus.addEventListener("click", function () {
        count++;
        updateDisplay();
    });

    btnMinus.addEventListener("click", function () {
        count--;
        updateDisplay();
    });

    updateDisplay();
})();
