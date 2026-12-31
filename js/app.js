import { MAX_POSITION, nthPrime } from "./primalidad.js";

const positionInput = document.querySelector("#position");
const decrementButton = document.querySelector("#decrement");
const incrementButton = document.querySelector("#increment");
const searchButton = document.querySelector("#search");
const resultRegion = document.querySelector("#result");

function readPosition() {
  const rawValue = positionInput.value.trim();

  // Se exige una cadena de dígitos para descartar decimales y signos.
  if (!/^[0-9]+$/.test(rawValue)) return null;

  const value = Number(rawValue);
  if (!Number.isSafeInteger(value) || value < 1 || value > MAX_POSITION) {
    return null;
  }
  return value;
}

function updateStepButtons() {
  const position = readPosition();
  decrementButton.disabled = position === 1;
  incrementButton.disabled = position === MAX_POSITION;
}

function renderResult(titleText, descriptionText, state = "normal") {
  resultRegion.replaceChildren();
  resultRegion.classList.toggle("result--error", state === "error");
  resultRegion.classList.toggle("result--busy", state === "busy");

  const title = document.createElement("h2");
  title.className = "result__title";
  title.textContent = titleText;

  const description = document.createElement("p");
  description.textContent = descriptionText;

  resultRegion.append(title, description);
}

function findPrime() {
  const position = readPosition();

  if (position === null) {
    renderResult(
      "Posición no válida",
      `Introduce un entero positivo entre 1 y ${MAX_POSITION.toLocaleString("es")}.`,
      "error"
    );
    updateStepButtons();
    return;
  }

  searchButton.disabled = true;
  renderResult("Calculando…", "Buscando el primo correspondiente a esa posición.", "busy");

  // Permite que el navegador muestre el estado antes del cálculo.
  window.setTimeout(() => {
    try {
      const prime = nthPrime(position);
      const formattedPosition = position.toLocaleString("es");
      const formattedPrime = prime.toLocaleString("es");

      renderResult(
        `El primo número ${formattedPosition} es ${formattedPrime}.`,
        `Resultado matemático: p(${formattedPosition}) = ${formattedPrime}.`
      );
    } catch (error) {
      renderResult("No se pudo completar la búsqueda", error.message, "error");
    } finally {
      searchButton.disabled = false;
      updateStepButtons();
    }
  }, 10);
}

decrementButton.addEventListener("click", () => {
  const position = readPosition();
  if (position !== null && position > 1) {
    positionInput.value = String(position - 1);
  }
  updateStepButtons();
  findPrime();
});

incrementButton.addEventListener("click", () => {
  const position = readPosition();
  if (position !== null && position < MAX_POSITION) {
    positionInput.value = String(position + 1);
  }
  updateStepButtons();
  findPrime();
});

searchButton.addEventListener("click", findPrime);
positionInput.addEventListener("input", updateStepButtons);
positionInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") findPrime();
});

updateStepButtons();
findPrime();
