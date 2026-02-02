document.getElementById("current-datetime").innerHTML = localStorage.getItem("Time Header")
const currencyFrom = document.getElementById("currency-from");
const currencyTo = document.getElementById("currency-to");
const convertButton = document.getElementById("convert-button");
const resultDiv = document.getElementById("conversion-result");
const amountInput = document.getElementById("currency-amount");
document.getElementById("plans-count").textContent = localStorage.getItem("WanderLast Plans") ? JSON.parse(localStorage.getItem("WanderLast Plans")).length : 0;

setInterval(() => {
   document.getElementById("loading-overlay").classList.add("hidden");
}, 1000);

const convertPair = fetch(`https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/pair/${currencyFrom.value}/${currencyTo.value}/${amountInput.value}`)
    .then(response => response.json())
    .then(data => {
        convertButton.addEventListener("click", () => {
            const conversionResult = data.conversion_result;
            resultDiv.innerHTML = `${amountInput.value} ${currencyFrom.value} = ${conversionResult} ${currencyTo.value}`;
        });
    })