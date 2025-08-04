
export default function Display({currentNumber, currentSign, previousNumber}) {
    return (
        <div className="display">
            <div className="previousNumber">
                {previousNumber ? previousNumber + " " + currentSign : ""}
            </div>
            <div className="currentCalculation">
                {currentNumber}
            </div>
        </div>
    );
}