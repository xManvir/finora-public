import * as React from "react"
import type { HeadFC, PageProps } from "gatsby"

const IndexPage: React.FC<PageProps> = () => {
  const [userId, setUserId] = React.useState<string>("");
  const [amount, setAmount] = React.useState<number>("");
  const [category, setCategory] = React.useState<string>("");
  const [date, setDate] = React.useState<string>("");
  const [description, setDescription] = React.useState<string>("");
  const [result, setResult] = React.useState<string | null>(null);
  const [transactions, setTransactions] = React.useState<any[]>([]);

  React.useEffect(() => {
      if (userId) {
        const fetchTransactions = async () => {
          try {
            const response = await fetch(`http://localhost:8080/api/transactions/${userId}`);
            const data = await response.json();
            setTransactions(data);
          } catch (error) {
            console.error("Error fetching transactions:", error);
          }
        };

        fetchTransactions();
      }
    }, [userId]);

  const handleAddTransaction = async () => {
      if (!userId || amount <= 0 || !category || !date) {
        alert("Please enter valid transaction data.");
        return;
      }

      const response = await fetch("http://localhost:8080/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId, amount, category, date, description }),
      });

      if (response.ok) {
        setResult("Transaction saved successfully");
        const fetchTransactions = async () => {
          try {
            const response = await fetch(`http://localhost:8080/api/transactions/${userId}`);
            const data = await response.json();
            setTransactions(data);
          } catch (error) {
            console.error("Error fetching transactions:", error);
          }
        };
        fetchTransactions(); //Update transactions on screen after click

        setUserId(""); setAmount(""); setCategory(""); setDate(""); setDescription(""); //set inputs to blank
      } else {
        setResult("Failed to save transaction");
      }
  };
  return (
      <div>
        <h1>Transaction Tracker</h1>
        <div>
          <input
            type="text"
            placeholder="User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <input
            type="text"
            inputMode="decimal"
            placeholder="Amount"
            pattern="^\d+(\.\d{1,2})?$" //will store only numbers (e.g., 2d is saved as 2)
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <input
            type="date"
            placeholder="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button onClick={handleAddTransaction}>Add Transaction</button>
        </div>

        <div>Result: {result}</div>
        <h2>All Transactions for User: {userId}</h2>
        <ul>
          {transactions.map((transaction) => (
            <li key={transaction.transactionId}>
              {transaction.date}: {transaction.category} - ${transaction.amount} (Description: {transaction.description || "N/A"})
            </li>
          ))}
        </ul>
      </div>
    );  //Print out the database
};


export default IndexPage

export const Head: HeadFC = () => <title>Home Page</title>
