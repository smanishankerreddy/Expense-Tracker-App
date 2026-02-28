import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function Balance() {
  const { state } = useContext(ExpenseContext);

  const amounts = state.transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0);

  return (
    <div>
      <h2>Your total expenses</h2>
      <h3>₹{total}</h3>
    </div>
  );
}