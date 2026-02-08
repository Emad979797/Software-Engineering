function updateInputs() {
  const shape = document.getElementById("shape").value;
  const inputsDiv = document.getElementById("inputs");
  inputsDiv.innerHTML = "";

  if (shape === "square") {
    inputsDiv.innerHTML = `
      <label for="side">Side</label>
      <input type="number" id="side" placeholder="Enter side length" step="any">
    `;
  }

  if (shape === "rectangle") {
    inputsDiv.innerHTML = `
      <label for="length">Length</label>
      <input type="number" id="length" placeholder="Enter length" step="any">
      <label for="width">Width</label>
      <input type="number" id="width" placeholder="Enter width" step="any">
    `;
  }

  if (shape === "circle") {
    inputsDiv.innerHTML = `
      <label for="radius">Radius</label>
      <input type="number" id="radius" placeholder="Enter radius" step="any">
    `;
  }

  if (shape === "triangle") {
    inputsDiv.innerHTML = `
      <label for="base">Base</label>
      <input type="number" id="base" placeholder="Enter base" step="any">
      <label for="height">Height</label>
      <input type="number" id="height" placeholder="Enter height" step="any">
    `;
  }

  document.getElementById("result").innerText = "Result will appear here.";
}

function calculateArea() {
  const shape = document.getElementById("shape").value;
  const resultDiv = document.getElementById("result");

  if (!shape) {
    resultDiv.innerText = "Please select a shape first.";
    return;
  }

  let area = null;

  // helper: read positive number
  function readPositive(id) {
    const el = document.getElementById(id);
    if (!el) return null;
    const v = Number(el.value);
    if (!el.value || isNaN(v) || v <= 0) return null;
    return v;
  }

  if (shape === "square") {
    const side = readPositive("side");
    if (side === null) return (resultDiv.innerText = "Please enter a valid side (> 0).");
    area = side * side;
  }

  if (shape === "rectangle") {
    const length = readPositive("length");
    const width = readPositive("width");
    if (length === null || width === null) return (resultDiv.innerText = "Please enter valid length & width (> 0).");
    area = length * width;
  }

  if (shape === "circle") {
    const radius = readPositive("radius");
    if (radius === null) return (resultDiv.innerText = "Please enter a valid radius (> 0).");
    area = Math.PI * radius * radius;
  }

  if (shape === "triangle") {
    const base = readPositive("base");
    const height = readPositive("height");
    if (base === null || height === null) return (resultDiv.innerText = "Please enter valid base & height (> 0).");
    area = 0.5 * base * height;
  }

  resultDiv.innerText = `✅ Area = ${area.toFixed(2)}`;
}
