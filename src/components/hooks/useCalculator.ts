import { useState } from "react";

function powerWithLoop(base: number, exponent: number): number {
    if (exponent === 0) return 1;
    let exp = exponent;
    let isNegative = false;
    if (exp < 0) { isNegative = true; exp = -exp; }
    let result = 1;
    for (let i = 0; i < exp; i++) {
        result = result * base;
    }
    return isNegative ? 1 / result : result;
}

export function useCalculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState("Result: ");
    const [isNegative, setIsNegative] = useState(false);

    function showResult(value: number | string) {
        if (typeof value === "string") {
            setResult("Result: " + value);
            setIsNegative(false);
        } else {
            setResult("Result: " + value);
            setIsNegative(value < 0);
        }
    }

    function add() { showResult(Number(num1) + Number(num2)); }
    function subtract() { showResult(Number(num1) - Number(num2)); }
    function multiply() { showResult(Number(num1) * Number(num2)); }
    function divide() {
        if (Number(num2) === 0) { showResult("Cannot divide by 0"); return; }
        showResult(Number(num1) / Number(num2));
    }
    function power() {
        const exp = parseInt(num2);
        if (isNaN(exp)) { showResult("Exponent must be an integer"); return; }
        showResult(powerWithLoop(Number(num1), exp));
    }
    function clear() {
        setNum1("");
        setNum2("");
        setResult("Result: ");
        setIsNegative(false);
    }

    return { num1, setNum1, num2, setNum2, result, isNegative, add,
        subtract, multiply, divide, power, clear };
}