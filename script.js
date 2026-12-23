function calculateSum( num1, num2){
    return num1 + num2;
    }

function calculateProduct( num1, num2){
    return num1 * num2;
    }

function calculateDifference( num1, num2){
    return num1 - num2;
    }

function calculateQuotient( num1, num2){
    return num2===0? "Error" : num1 / num2;
}

function calculatePower(num1, num2) {
    return num1 ** num2;
}

let firstNumber, secondNumber , operator;

function operate(operator, num1, num2) {
    switch (operator) {
        case "+":
            return calculateSum(num1, num2);
        case "-":
            return calculateDifference(num1, num2);
        case "*":
            return calculateProduct(num1, num2);
        case "/":
            return calculateQuotient(num1, num2);
        case "^":
            return calculatePower(num1, num2);    
        default:
            return "Invalid operator";
    }    
} 
const display = document.getElementById("display");
let isResultDisplayed = false;
let hasError = false;


function appendToDisplay(value){
    if (hasError) {
        display.value = "";
        firstNumber = null;
        secondNumber = null;
        operator = null;
        hasError = false;
     
    }
    if (isResultDisplayed){
        display.value ="";
        firstNumber = null;
        secondNumber = null;
        operator = null;
        isResultDisplayed = false;
    }

    if(value ==="." && display.value.includes(".")){
        return;
    }
    display.value += value;

 }
function chooseOperator(op){
    if (hasError) {
        return;
    }

    if (isResultDisplayed){ 
        firstNumber = Number(display.value);
        isResultDisplayed = false; 
    }
    
    else if (display.value !== "" && operator !== null ){
        secondNumber = Number(display.value);

        let result = operate(operator, firstNumber, secondNumber);

        if (result === "Error") {
            display.value = "Error";
            hasError = true;
            return;
        }

        firstNumber = result;
    }
    else if (display.value !== "") {
         firstNumber =Number(display.value);   

    }
   
    operator= op;
    display.value = "";

}

function calculate() {
    if (hasError) {
        return;
    }

    if (!(isResultDisplayed && display.value !== "")) {
        if (display.value === "" || operator === null) {
            return;
        }

        secondNumber = Number(display.value);
    }

    let result = operate(operator, firstNumber, secondNumber);

    if (result === "Error") {
        display.value = "Error";
        hasError = true;
        isResultDisplayed = false;
        return;
    }

    display.value = result;
    firstNumber = result;
    isResultDisplayed = true;
}

function clearDisplay() {
    display.value = "";

    firstNumber = null;
    secondNumber = null;
    operator = null;
    isResultDisplayed= false;
    hasError = false
  } 
function backspace() {
    if (hasError) {
        return;
    }

    if (isResultDisplayed) {
        firstNumber = null;
        secondNumber = null;
        operator = null;
        isResultDisplayed = false;
    }

    display.value = display.value.slice(0, -1);

}
document.addEventListener("keydown", function(event) {

    if (event.key >= "0" && event.key <= "9") {
        appendToDisplay(event.key);
    }

    else if (event.key === ".") {
        appendToDisplay(".");
    }

    else if (["+", "-", "*", "/", "^"].includes(event.key)) {
        chooseOperator(event.key);
    }

    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }

    else if (event.key === "Backspace") {
        backspace();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

});