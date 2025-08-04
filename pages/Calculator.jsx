import { useState } from "react";
import Button from "./Button";
import Display from "./Display";
import PanelButtons from "./PanelButtons";
import transformNumber from "./transformNumber";
import expressionEqual from "./expressionEqual";


export default function Calculator() {
    const [currentNumber, setCurrentNumber] = useState("");
    const [currentSign, setCurrentSign] = useState("");
    const [previousNumber, setPreviousNumber] = useState();

    const meaningButtons = [
        "C", "<", "π", "±", "x²",
        "7", "8", "9", "1/x", "√",
        "4", "5", "6", "*", "/", 
        "1", "2", "3", "+", "-", 
        "0", "00", ".", "≈", "="
    ];

    const handleClick = (content, index) => {
        if ((index >= 5) && (index % 5 < 3)) {
            setCurrentNumber(`${currentNumber + content}`);
        } else if ((index > 2) && (index < 10)) {
            setCurrentNumber(`${transformNumber(content, currentNumber)}`);
        } else if ((index > 12) && (index < 20) && (!previousNumber)) {
            setCurrentSign(content);
            setPreviousNumber(currentNumber);
            setCurrentNumber("")
        } else if (index < 2) {
            if (index === 0) {
                setCurrentNumber("");
                setCurrentSign("");
            } else {
                setCurrentNumber(currentNumber.slice(0, -1));
            }
        } else if ((index === 23) && ((currentNumber !== "") || (previousNumber !== ""))) {
            setCurrentNumber(Math.round(expressionEqual(previousNumber, currentSign, currentNumber)) + "");
            setCurrentSign("");
            setPreviousNumber();
        } else if ((index === 24) && ((currentNumber !== "") || (previousNumber !== ""))) {
            setCurrentNumber(expressionEqual(previousNumber, currentSign, currentNumber) + "");
            setCurrentSign("");
            setPreviousNumber();
        }
    }

    const buttons = meaningButtons.map((meaning, index) => <Button content={meaning} index={index} onClick={() => handleClick(meaning, index)}/>);

    return (
        <div className="calculator">
            <Display currentNumber={currentNumber} currentSign={currentSign} previousNumber={previousNumber} />
            <PanelButtons buttons={buttons}/>
        </div>
    );
}