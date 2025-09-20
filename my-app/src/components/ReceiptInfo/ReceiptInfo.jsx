import PropTypes from "prop-types";
import { FaAd,FaAddressBook,FaAddressCard,FaAdjust } from "react-icons/fa";

export const ReceiptInfo = ({
  image,
  name,
  time,
  servings,
  colories,
  difficulty,
}) => {
  return (
    <div>
      <img src={image} alt={name} width="250" />
      <h2>{name}</h2>
          <p>
           <FaAd size={16} color={"red"}/> 
              Time:{time} minutes</p>
      <p>Servings:{servings}</p>
      <p>Calories: {colories}</p>
      <p>Difficulty: {difficulty}</p>
    </div>
  );
};

ReceiptInfo.PropTypes = {
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  time: PropTypes.string.isRequired,
  servings: PropTypes.number.isRequired,
  colories: PropTypes.number.isRequired,
  difficulty: PropTypes.number.isRequired,
};
