import { useState } from "react";
import Square from "./component/Global";
import "./app.css";
import Choix from "./component/choix";
////
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTimes } from "@fortawesome/free-solid-svg-icons";

const App = () => {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count + 1);
  }
  const [count1, setCount1] = useState(0);
  function handleClick1() {
    setCount1(count1 + 1);
  }
  const [count2, setCount2] = useState(0);

  function handleClick2() {
    setCount2(count2 + 1);
  }
  const [count3, setCount3] = useState(0);
  function handleClick3() {
    setCount3(count3 + 1);
  }
  const somme = count + count1 + count2 + count3;
  const multiplication = count * count1 * count2 * count3;
  const [isVisible, setIsVisible] = useState(true);
  const handleToggle = () => setIsVisible((prev) => !prev);

  return (
    <div className="logo">
      <div className="div-left">
        <Choix
          icon={isVisible ? faPlus : faTimes}
          res={isVisible ? somme : multiplication}
          operation={isVisible ? "de la somme" : " de la multiplication"}
          handleClick={handleToggle}
        />
      </div>
      <div className="div-right">
        <Square count={count} handleClick={handleClick} />
        <Square count={count1} handleClick={handleClick1} />
        <Square count={count2} handleClick={handleClick2} />
        <Square count={count3} handleClick={handleClick3} />
      </div>
    </div>
  );
};
export default App;
