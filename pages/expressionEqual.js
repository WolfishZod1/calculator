export default function expressionEqual(previousNumber, currentSign, currentNumber) {
    previousNumber = Number(previousNumber);
    currentNumber = Number(currentNumber);
    switch (currentSign) {
        case "+":
            return previousNumber + currentNumber;
        case "-":
            return previousNumber - currentNumber;
        case "*":
            return previousNumber * currentNumber;
        case "/":
            return previousNumber / currentNumber;
        default:
            console.log("error!")
    }
}