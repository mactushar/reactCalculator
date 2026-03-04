import React from "react";

const keypad = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", ".","x" ,"c","00","="];
const operation = ["-", "+", "/", "*","%"];

const Keypad = () => {
  return (
    <>
      <div className="flex overflow-hidden">
        <div className="grid grid-cols-3 grid-rows-4">
          {keypad.map((num,index) => {
            return (
              <button
              key={index}
                className="w-12 h-12 rounded-full m-1 bg-slate-200"
                onClick={() => console.log(num)}
              >
                {num}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-1">
          {operation.map((op,index) => {
            return <button key={index} className="w-12 h-12 m-1 rounded-full bg-slate-500" onClick={() => console.log(op)}>{op}</button>;
          })}
        </div>
      </div>
    </>
  );
};

export default Keypad;
