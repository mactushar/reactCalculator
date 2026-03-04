import React, { useState } from "react";
import Keypad from "./Keypad";
import Display from "./Display";

const Calculator = () => {

    const [expresion,setExpresion] =useState("3+3+3")
    const [result,setReult] = useState("9")
  return (
    <>
      <div className="h-100 flex justify-center items-center overflow-hidden">
        <div className="border rounded-md p-2">
          <Display expresion={expresion} result={result}/>
          <Keypad />
        </div>
      </div>
    </>
  );
};

export default Calculator;
