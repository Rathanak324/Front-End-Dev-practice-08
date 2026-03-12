import React from "react";
import { useState } from "react";

export default function App() {
  const [InputValue, SetInputValue] = useState(0);

  function getWidth(event){
    const value = event.target.value;
    SetInputValue(value);
  }

  const getScoreBarStyle = () => {
    // 1- Compute width
    const scoreWidth = `${InputValue * 10}%`;

    // 2- Compute color (optional)
    let scoreColor = "white";

    if(InputValue > 7){
      scoreColor = "#9CC54B"
    }else if (InputValue > 5){
      scoreColor = "#C7E755"
    }else if (InputValue > 2){
      scoreColor = "#B9C54B";
    }else{
      scoreColor = "#F3BC47";
    }

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input type="number" min="0" max="10" onChange={getWidth}></input>

        <div className="score-bar">
          <div className="score-bar-value" style={getScoreBarStyle()}></div>
        </div>
      </div>
    </>
  );

}
