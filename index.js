let result = ""

const inputEl = document.getElementById("input-el")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")

function displayResult() {
    let inputValue = Number(inputEl.value)
    let meter = inputValue * 3.281
    let feet = inputValue / 3.281
    let liter = inputValue * 0.264
    let gallon = inputValue / 0.264
    let kilogram = inputValue * 2.204
    let pound = inputValue / 2.204

    lengthEl.textContent =`${inputValue} feet = ${meter.toFixed(2)} meters | ${inputValue} meter = ${feet.toFixed(3)} feets `
    volumeEl.textContent =`${inputValue} liters = ${gallon.toFixed(2)} gallons | ${inputValue} gallon = ${liter.toFixed(3)} liters `
    massEl.textContent =`${inputValue} kilos = ${pound.toFixed(2)} pounds | ${inputValue} pounds = ${kilogram.toFixed(3)} kilos `


}