import { ReceiptInfo } from "../receiptInfo/ReceiptInfo";

export const ReceiptList = ({ recipes }) => {
  return (
    <ul>
      {recipes.map((recip) => (
        <li key={recip.name}>
          <ReceiptInfo
            image={recip.image}
            name={recip.name}
            time={recip.time}
            servings={recip.servings}
            colories={recip.calories}
            difficulty={recip.difficulty}
          />
        </li>
      ))}
    </ul>
  );
};
