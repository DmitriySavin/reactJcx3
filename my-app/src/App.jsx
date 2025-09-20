import { ReceiptList } from "./components/ReceiptList/ReceiptList";
import recipes from "./receipt.json";

function App() {
  return (
    <>
      <ReceiptList recipes={recipes} />
    </>
  );
}

export default App;
