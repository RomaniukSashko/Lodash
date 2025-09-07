// Завдання 1

// Створіть слайдер на сторінці, який показує зображення. При переміщенні слайдера виконуйте деякі дії, наприклад, змінюйте розмір зображення. Використайте debounce для того, щоб ці дії виконувалися не занадто часто при швидкому переміщенні слайдера.

const inputRef = document.querySelector(".slider__input");
const imageRef = document.querySelector(".slider__image");

inputRef.addEventListener("input", _.debounce(onChangeInput, 150));

function onChangeInput(event) {
  const size = event.target.value;

  imageRef.style.width = size + "%";
}

// Завдання 2

// Потрібно забезпечити плавне переміщення об'єкту при русі мишкою. Рішення: використовуйте метод debounce з бібліотеки lodash. Встановіть час затримки в мілісекундах, наприклад 100мс, і передайте функцію, яка буде виконуватися при переміщенні мишкою.

const boxRef = document.getElementById("box");
const btnRef = document.querySelector("button");

btnRef.addEventListener("click", () => {
  window.addEventListener("mousemove",  _.debounce(onMouseMove, 50));

  function onMouseMove(event) {
    const x = event.clientX + "px";
    const y = event.clientY + "px";

    boxRef.style.transform = `translate(${x}, ${y})`;
  }
});
