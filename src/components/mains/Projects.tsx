import styled from "styled-components";
import { useCalculator } from "../hooks/useCalculator";

const StyledMain = styled.main`
    width: 70%;
    min-height: 100vh;
    text-align: center;
    font-size: calc(2px + 1.5vw);
    padding: 2vh 6vw;
    font-family: "Inconsolata", monospace;

    * { margin: 2%; }

    h3 {
        font-family: "Roboto Mono", monospace;
        font-size: calc(5px + 2.5vw);
        text-decoration: underline;
    }

    h4 {
        font-family: "Roboto Mono", monospace;
    }

    @media screen and (max-width: 1000px) {
        width: 100%;
    }

    @media screen and (max-width: 750px) {
        font-size: calc(12px + 2vw);
        padding: 2vh 4vw;
        h3 { font-size: calc(18px + 2.0vw); }
        h4 { font-size: calc(14px + 1.3vw); }
    }
`;

const Calculator = styled.div`
    width: min(650px, 95%);
    margin: 4vh auto;
    padding: 3%;
    border: 4px solid rgb(97, 97, 80);
    border-radius: 18px;
    background-color: rgb(255, 250, 242);
    box-shadow: 0 8px 0 rgb(97, 97, 80);

    @media screen and (max-width: 750px) {
        padding: 4%;
    }
`;

const CalcOutput = styled.p<{ $negative: boolean }>`
    border: 3px solid rgb(97, 97, 80);
    border-radius: 12px;
    padding: 2vh 2vw;
    margin: 2vh auto !important;
    width: 90%;
    font-size: calc(12px + 1.1vw);
    background-color: rgb(240, 230, 215);
    color: ${({ $negative }) => $negative ? "red" : "black"};
`;

const CalcInputs = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 2vw;
    width: 93%;
    margin: 0 auto 3vh auto !important;
`;

const CalcField = styled.div`
    width: 48%;
    min-width: 0;
    flex: 1;

    label {
        display: block;
        margin-bottom: 0.5vh;
        font-weight: bold;
    }

    input {
        width: 100%;
        padding: 10px;
        border: 2px solid rgb(97, 97, 80);
        border-radius: 10px;
        font-size: calc(12px + 0.6vw);
        font-family: "Inconsolata", monospace;
        box-sizing: border-box;
        margin: 0 !important;
    }
`;

const CalcButtons = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    width: 90%;
    margin: 2vh auto !important;

    @media screen and (max-width: 750px) {
        grid-template-columns: repeat(2, 1fr);
    }
`;

const CalcButton = styled.button`
    padding: 14px 10px;
    border: 3px solid rgb(97, 97, 80);
    border-radius: 14px;
    background-color: rgb(97, 97, 80);
    color: rgb(243, 244, 231);
    font-size: calc(12px + 0.7vw);
    cursor: pointer;
    box-shadow: 0 5px 0 rgb(56, 38, 51);
    font-family: "Inconsolata", monospace;

    @media screen and (max-width: 750px) {
        font-size: calc(10px + 1.5vw);
        padding: 10px 6px;
    }
`;

const ClearButton = styled(CalcButton)`
    background-color: rgb(56, 38, 51);
`;

export default function Projects() {
    const { num1, setNum1, num2, setNum2, result, isNegative, add, subtract, multiply, divide, power, clear } = useCalculator();

    return (
        <StyledMain>
            <h3>Projects</h3>
            <h4>Calculator</h4>
            <Calculator>
                <CalcOutput $negative={isNegative}>{result}</CalcOutput>
                <CalcInputs>
                    <CalcField>
                        <label htmlFor="num1">Number 1</label>
                        <input
                            type="number"
                            id="num1"
                            value={num1}
                            onChange={(e) => setNum1(e.target.value)}
                        />
                    </CalcField>
                    <CalcField>
                        <label htmlFor="num2">Number 2</label>
                        <input
                            type="number"
                            id="num2"
                            value={num2}
                            onChange={(e) => setNum2(e.target.value)}
                        />
                    </CalcField>
                </CalcInputs>
                <CalcButtons>
                    <CalcButton onClick={add}>+</CalcButton>
                    <CalcButton onClick={subtract}>-</CalcButton>
                    <CalcButton onClick={multiply}>*</CalcButton>
                    <CalcButton onClick={divide}>/</CalcButton>
                    <CalcButton onClick={power}>**</CalcButton>
                    <ClearButton onClick={clear}>Clear</ClearButton>
                </CalcButtons>
            </Calculator>
        </StyledMain>
    );
}