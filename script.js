const tg = window.Telegram.WebApp;
tg.expand();

let step = 0;

const steps = [
  {
    title: "Шаг 1: Белый крест",
    text: "Собери белый крест так, чтобы боковые цвета совпадали с центрами."
  },
  {
    title: "Шаг 2: Белые углы",
    text: "Алгоритм:\nR U R' U'\nПовторяй, пока белый слой не будет собран."
  },
  {
    title: "Шаг 3: Второй слой",
    text: "Алгоритмы:\nВправо: U R U' R' U' F' U F\nВлево: U' L' U L U F U' F'"
  },
  {
    title: "Шаг 4: Жёлтый крест",
    text: "Алгоритм:\nF R U R' U' F'\nПовторяй, пока не появится крест."
  },
  {
    title: "Шаг 5: Жёлтые углы",
    text: "Алгоритм:\nR U R' U R U2 R'"
  },
  {
    title: "🎉 Кубик собран!",
    text: "Поздравляю! Ты собрал кубик Рубика 🧠🔥"
  }
];

function renderStep() {
  const el = document.getElementById("stepText");
  el.innerHTML = `<b>${steps[step].title}</b><br><br>${steps[step].text.replace(/\n/g, "<br>")}`;
}

function nextStep() {
  if (step < steps.length - 1) {
    step++;
    renderStep();
  } else {
    tg.showAlert("Кубик уже собран 😎");
  }
}

renderStep();
