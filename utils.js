function generateRandomNumber() {
  return Math.floor(Math.random() * 100) + 10;
}

function celciusToFahrenheit(celcius) {
  return (celcius * 9) / 5 + 32;
}
export { generateRandomNumber, celciusToFahrenheit };
