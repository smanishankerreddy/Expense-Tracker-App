import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import TransactionItem from "./TransactionItem";

export default function TransactionList() {
  const { state } = useContext(ExpenseContext);

  return (
    <ul>
      {state.transactions.map((t) => (
        <TransactionItem key={t.id} transaction={t} />
      ))}
    </ul>
  );
}