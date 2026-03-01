import { useState } from "react";
import styles from "./App.module.css";

function App() {
  const [operand1, setOperand1] = useState("");
  const [operator, setOperator] = useState("");
  const [operand2, setOperand2] = useState("");
  const [isResult, setIsResult] = useState(false);

  const NUMS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const operations = [
    { symbol: "C", action: "clear" },
    { symbol: "+", action: "add" },
    { symbol: "-", action: "subtract" },
    { symbol: "=", action: "calculate" },
  ];

  const handleNumberClick = (num) => {
    setIsResult(false);

    if (!operator) {
      if (operand1 === "0" && num === "0") return;
      if (operand1 === "0" && num !== "0") {
        setOperand1(num);
      } else {
        setOperand1(operand1 + num);
      }
    } else {
      if (operand2 === "0" && num === "0") return;
      if (operand2 === "0" && num !== "0") {
        setOperand2(num);
      } else {
        setOperand2(operand2 + num);
      }
    }
  };

  const handleOperationClick = (operation) => {
    switch (operation) {
      case "clear":
        setOperand1("");
        setOperator("");
        setOperand2("");
        setIsResult(false);
        break;

      case "add":
        if (operand1) {
          setOperator("+");
          setIsResult(false);
        }
        break;

      case "subtract":
        if (operand1) {
          setOperator("-");
          setIsResult(false);
        }
        break;

      case "calculate":
        if (operand1 && operator && operand2) {
          const num1 = parseInt(operand1);
          const num2 = parseInt(operand2);
          let result;

          if (operator === "+") {
            result = num1 + num2;
          } else if (operator === "-") {
            result = num1 - num2;
          }

          setOperand1(result.toString());
          setOperator("");
          setOperand2("");
          setIsResult(true);
        }
        break;

      default:
        break;
    }
  };

  const displayValue = `${operand1}${operator}${operand2}` || "0";

  return (
    <div className={styles.container}>
      <div className={styles.calculator}>
        <div className={`${styles.display} ${isResult ? styles.result : ""}`}>
          {displayValue}
        </div>

        <div className={styles.buttons}>
          <div className={styles.numbers}>
            {NUMS.map((num) => (
              <button
                key={num}
                className={styles.numberButton}
                onClick={() => handleNumberClick(num)}
              >
                {num}
              </button>
            ))}
          </div>

          <div className={styles.operations}>
            {operations.map((op) => (
              <button
                key={op.symbol}
                className={`${styles.operationButton} ${
                  op.symbol === "C" ? styles.clearButton : ""
                }`}
                onClick={() => handleOperationClick(op.action)}
              >
                {op.symbol}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
