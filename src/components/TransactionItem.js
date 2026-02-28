import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function TransactionItem({ transaction }) {
  const { dispatch } = useContext(ExpenseContext);

  return (
    <li>
      {transaction.date} - { transaction.text} - ₹{transaction.amount}
      <button
        onClick={() =>
          dispatch({ type: "DELETE_TRANSACTION", payload: transaction.id })
        }
      >
      ❌
      </button>
    </li>
  );
}