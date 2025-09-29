import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../styles/choix.css";

const Choix = ({ icon, handleClick, res, operation }) => {
  return (
    <button onClick={handleClick} className="choix-left ">
      <FontAwesomeIcon icon={icon} /> le {operation} est {res}
    </button>
  );
};

export default Choix;
