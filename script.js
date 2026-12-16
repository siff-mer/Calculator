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
        default:
            return "Invalid operator";
    }    
} 

function appendToDisplay(value){
    document.getElementById( "display").value += value;

 }
function chooseOperator(op){
    firstNumber = number(document.getElementById("display").value);
    operator= op;
    document.getElementById("display").value = "";

}

function calculate(){
    secondNumber = Number(document.getElementById("display").value);

    let result = operate(operator, firstNumber, secondNumber);

    document.getElementById("display").value = result;

}   
function clearDisplay() {
    document.getElementById("display").value = "";

    firstNumber = null;
    secondNumber = null;
    operator = null;
} 