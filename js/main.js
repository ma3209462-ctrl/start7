function calculate() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let operator = document.getElementById("operator").value;
    let num2 = parseFloat(document.getElementById("num2").value);
    let resultElement = document.getElementById("result");
    let result = 0;

    if (isNaN(num1) || isNaN(num2)) {
        resultElement.innerText = "Error";
        return;
    }

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            resultElement.innerText = "Error";
            return;
        }
        result = num1 / num2;
    }

    resultElement.innerText = result;
}