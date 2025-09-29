import { useState } from "react";
import "../styles/global.css";

const Square = ({ count, handleClick }) => {
  return (
    <button className="square-style " onClick={handleClick}>
      Cliquer ({count})
    </button>
  );
};
export default Square;
