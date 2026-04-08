import './App.css'

function App() {
  // 1. Змінна з ім’ям
  const name = "Влад";

  // 2. Дані для посилання
  const site = {
    назва_сайту: "Google",
    url: "https://www.google.com/"
  };

  // 3. Два числа і сума
  const a = 25;
  const b = 20;
  const sum = a + b;

  // 4. Масив кольорів
  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div>
      {/* Ім’я */}
      <h1>{name}</h1>

      {/* Текст */}
      <p>Ласкаво просимо до нашого сайту!</p>

      {/* Зображення */}
      <img
        src={"https://picsum.photos/200"}
        alt={"Випадкове зображення"}
      />

      {/* Посилання */}
      <p>
        <a href={site.url}>
          {site.назва_сайту}
        </a>
      </p>

      {/* Сума */}
      <p>Сума: {sum}</p>

      {/* Список кольорів */}
      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;