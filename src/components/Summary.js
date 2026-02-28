import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function Summary() {
  const { state } = useContext(ExpenseContext);

  const income = state.transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = state.transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div>
      <h4>Removed from account: ₹{income}</h4>
      <h4>addded to account : ₹{Math.abs(expense)}</h4>
    </div>
  );
}