import { Analytics } from '@vercel/analytics/react';
import Balance from "./components/Balance";
import Summary from "./components/Summary";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";

export default function App() {
  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <Balance />
      <Summary />
      <AddTransaction />
      <TransactionList />
      <Analytics />
    </div>
  );
}