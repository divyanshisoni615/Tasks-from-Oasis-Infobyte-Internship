function convertTemperature() {
  let temp = document.getElementById("tempInput").value;
  let unit = document.getElementById("unitSelect").value;
  let resultBox = document.getElementById("result");

  // Validate number
  if (isNaN(temp) || temp === "") {
    resultBox.innerHTML = "❌ Please enter a valid number.";
    return;
  }

  temp = parseFloat(temp);
  let convertedTemp, finalUnit;

  if (unit === "celsius") {
    convertedTemp = {
      fahrenheit: (temp * 9/5) + 32,
      kelvin: temp + 273.15
    };
    resultBox.innerHTML = `
      ${convertedTemp.fahrenheit.toFixed(2)} °F <br>
      ${convertedTemp.kelvin.toFixed(2)} K
    `;
  }

  else if (unit === "fahrenheit") {
    convertedTemp = {
      celsius: (temp - 32) * 5/9,
      kelvin: ((temp - 32) * 5/9) + 273.15
    };
    resultBox.innerHTML = `
      ${convertedTemp.celsius.toFixed(2)} °C <br>
      ${convertedTemp.kelvin.toFixed(2)} K
    `;
  }

  else if (unit === "kelvin") {
    convertedTemp = {
      celsius: temp - 273.15,
      fahrenheit: (temp - 273.15) * 9/5 + 32
    };
    resultBox.innerHTML = `
      ${convertedTemp.celsius.toFixed(2)} °C <br>
      ${convertedTemp.fahrenheit.toFixed(2)} °F
    `;
  }
}
