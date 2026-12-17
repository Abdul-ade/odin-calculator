let num1;
let operand;
let num2;
let buttons = document.querySelector('#keys');
let button = buttons.querySelectorAll('button');
let display = document.querySelector("#display");
let operation = [];
let current = "";

// function add(num1, num2) {
//     console.log(num1 + num2);
//     return num1 + num2;
// }
// function subtract(num1, num2) {
//     return num2 - num1;
// }
// function multiply(num1, num2) {
//     return num1 * num2;
// }
// function divide(num1, num2) {
//     return num1 / num2;
// }
function updateDisplay (number) {
    current += number;
    display.textContent += number;
}
function selectOperator (operator) {
    operation.push(Number(current));
    operation.push(operator);
    current = "";
}
function operate(num1, operand, num2) {
    switch (operand) {
        case "+":
            return num1 + num2;
        case "-":
            return num1 - num2;
        case "*":
            return num1 * num2;
        case "/":
            return num1 / num2;
    }
    // if(operand === '+') {
//         add(num1, num2);
//     }else if(operand === '-') {
//         subtract(num1, num2);
//     }else if(operand === '*') {
//         multiply(num1, num2);
//     }else {
//         divide(num1, num2);
//     }    
}
function calculate () {
    operation.push(Number(current));

    let result = operate (
        operation[0],
        operation[1],
        operation[2]
    );

    display.textContent = result;
    console.log(operation);

    operation = [];
    current = String(result);
}


// Add Event Listener on Each Button and Update Display
button.forEach((button) => {
    button.addEventListener("click", () => {
        if(button.textContent === "+"){
            selectOperator("+");
        }else if(button.textContent === "-"){
            selectOperator("-");
        }else if(button.textContent === "*"){
            selectOperator("*");
        }else if(button.textContent === "/"){
            selectOperator("/");
        }

        updateDisplay(button.textContent);
        console.log(current);
        console.log(operation);
    });
});
operand = document.querySelectorAll(".operator");
operand.forEach((operand) => {
    operand.addEventListener("click", () => {
        switch (operand){
            case "+":
                selectOperator("+");
            case "-":
                selectOperator("-");
            case "*":
                selectOperator("*");
            case "/":
                selectOperator("/");
            }
            current = "";
    });
});

let equals = document.querySelector('#equals');
equals.addEventListener('click', () => {
    calculate();
});

// Give Functionality to the Clear Button
let clear = document.querySelector('#clear');
clear.addEventListener("click", () => {
    display.textContent = "";
    // updateDisplay("");
    current = "";
    // operation = [];
});
// buttons.addEventListener("click", (event) => {
//     console.log(event.target.textContent);
// });

// Update Display
