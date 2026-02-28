import { useState, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

export default function AddTransaction() {
  const { dispatch } = useContext(ExpenseContext);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
 const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);  

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      text,
      amount: +amount,
      date
    };

    dispatch({ type: "ADD_TRANSACTION", payload: newTransaction });

    setText("");
    setAmount("");
    setDate(today);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Description"
        value={text}
        onChange={(e) => setText(e.target.value)}
        
        required
      />
      <input
        type="number"
        placeholder="Amount (+ income, - expense)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        
        required
      />
      
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button>Add Transaction</button>
    </form>
  );
}