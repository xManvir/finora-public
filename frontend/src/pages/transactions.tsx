import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Modal, Button } from "react-bootstrap";
import { FinoraNavbar } from "../components/navbar";

const TransactionTracker: React.FC = () => {
  //Storing logged in user's ID
  const [userId, setUserId] = useState<string | null>(null);

  //States for creating a new transaction
  const [newAmount, setNewAmount] = useState<string>("");
  const [newDate, setNewDate] = useState<string>("");
  const [newPurpose, setNewPurpose] = useState<string>("");
  const [newDescription, setNewDescription] = useState<string>("");

  //States for editing transactions
  const [editTransaction, setEditTransaction] = useState<any>(null);
  const [editAmount, setEditAmount] = useState<string>("");
  const [editCategory, setEditCategory] = useState<string>("");
  const [editDate, setEditDate] = useState<string>("");
  const [editDescription, setEditDescription] = useState<string>("");

  //State for storing all transactions
  const [transactions, setTransactions] = useState<any[]>([]);

  //State for controlling the visibility of the edit modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  //Fetch user ID when the page is loaded
  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const response = await fetch("/api/login/id");
        if (response.ok) {
          const userId = await response.text();
          setUserId(userId);
        } else {
          console.error("Failed to fetch user ID");
        }
      } catch (error) {
        console.error("Error fetching user ID:", error);
      }
    };
    fetchUserId();
  }, []);

  //Fetch transactions for the logged in user
  useEffect(() => {
    if (userId) {
      const fetchTransactions = async () => {
        try {
          const response = await fetch(
            `http://localhost:8080/api/transactions/${userId}`,
          );
          const data = await response.json();
          setTransactions(data);
        } catch (error) {
          console.error("Error fetching transactions:", error);
        }
      };
      fetchTransactions();
    }
  }, [userId]);

  //Handle input changes for the newAmount field that allows only decimals
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setNewAmount(value);
    }
  };

  //Change newAmount input to a two decimal place when clicking off input box
  const handleAmountBlur = () => {
    if (newAmount) {
      const formattedAmount = parseFloat(newAmount).toFixed(2);
      setNewAmount(formattedAmount);
    }
  };

  //Handle input changes for editAmount field that allows only two decimal places
  const handleEditAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setEditAmount(value);
    }
  };

  //Change editAmount input to a two decimal place when clicking off input box
  const handleEditAmountBlur = () => {
    if (editAmount) {
      const formattedAmount = parseFloat(editAmount).toFixed(2);
      setEditAmount(formattedAmount);
    }
  };

  //Populate the edit modal with the selected transaction's details
  const handleEditTransaction = (transaction: any) => {
    setEditTransaction(transaction);
    setEditAmount(transaction.amount.toFixed(2));
    setEditCategory(transaction.category);
    setEditDate(transaction.date);
    setEditDescription(transaction.description);
    setIsModalOpen(true);
  };

  //Handle deletion of a transaction
  const handleDeleteTransaction = async (transactionId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?",
    );
    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:8080/api/transactions/${transactionId}`,
        {
          method: "DELETE",
        },
      );

      if (response.ok) {
        setTransactions((prevTransactions) =>
          prevTransactions.filter(
            (transaction) => transaction.transactionId !== transactionId,
          ),
        );
      } else {
        console.error(
          "Failed to delete the transaction. Server response:",
          response,
        );
        alert("Failed to delete transaction.");
      }
    } catch (error) {
      console.error("Error deleting the transaction:", error);
      alert("An error occurred while deleting the transaction.");
    }
  };

  //Handle edit of transaction
  const handleSaveEditTransaction = async () => {
    if (
      !editTransaction ||
      !editTransaction.transactionId ||
      parseFloat(editAmount) <= 0 ||
      !editCategory.trim() ||
      !editDate
    ) {
      alert("Please enter valid data.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/transactions/${editTransaction.transactionId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: editTransaction.userId,
            amount: parseFloat(editAmount),
            category: editCategory,
            date: editDate,
            description: editDescription,
          }),
        },
      );

      if (response.ok) {
        const updatedTransactions = await fetch(
          `http://localhost:8080/api/transactions/${userId}`,
        ).then((res) => res.json());
        setTransactions(updatedTransactions);
        setIsModalOpen(false);
      } else {
        console.error(
          "Failed to save the transaction. Server response:",
          response,
        );
        alert("Failed to save transaction.");
      }
    } catch (error) {
      console.error("Error saving the transaction:", error);
      alert("An error occurred while saving the transaction.");
    }
  };

  //Add a new transaction to the backend and update the UI
  const handleAddTransaction = async (type: "Income" | "Expense") => {
    if (!newAmount || !newDate || parseFloat(newAmount) <= 0) {
      alert("Please enter valid data.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: userId,
          amount: parseFloat(newAmount),
          category: type, // Set category based on the button clicked
          date: newDate,
          description: newDescription,
        }),
      });

      if (response.ok) {
        const updatedTransactions = await fetch(
          `http://localhost:8080/api/transactions/${userId}`,
        ).then((res) => res.json());
        setTransactions(updatedTransactions);
        setNewAmount("");
        setNewDate("");
        setNewDescription("");
      } else {
        console.error(
          "Failed to add the transaction. Server response:",
          response,
        );
        alert("Failed to add transaction.");
      }
    } catch (error) {
      console.error("Error adding the transaction:", error);
      alert("An error occurred while adding the transaction.");
    }
  };

  return (
    <>
      {/* Render the navigation bar */}
      <FinoraNavbar />
      <div className="container mt-5">
        <h1 className="text-center mb-4">Transaction Tracker</h1>
        {/* Form for adding new transactions */}
        <div className="mb-4">
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Amount"
            value={newAmount}
            onChange={handleAmountChange}
            onBlur={handleAmountBlur}
          />
          <input
            type="date"
            className="form-control mb-2"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            onFocus={(e) => e.target.showPicker && e.target.showPicker()}
          />
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Description (optional)"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
          <button
            className="btn btn-primary me-2"
            onClick={() => handleAddTransaction("Expense")}
          >
            Add Expense
          </button>
          <button
            className="btn btn-primary me-2"
            onClick={() => handleAddTransaction("Income")}
          >
            Add Income
          </button>
        </div>

        {/* List of transactions */}
        <div className="mt-5">
          <h2 className="mb-4">All Transactions</h2>
          {transactions.length === 0 ? (
            <p>No transactions found.</p>
          ) : (
            <ul className="list-group">
              {transactions.map((transaction) => (
                <li
                  key={transaction.transactionId}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  {transaction.date}: {transaction.category} - $
                  {transaction.amount.toFixed(2)} (Description:{" "}
                  {transaction.description || "N/A"})
                  <div>
                    <button
                      className="btn btn-sm btn-secondary me-2"
                      onClick={() => handleEditTransaction(transaction)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() =>
                        handleDeleteTransaction(transaction.transactionId)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Modal for editing a transaction */}
        <Modal show={isModalOpen} onHide={() => setIsModalOpen(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Transaction</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Amount"
              value={editAmount}
              onChange={handleEditAmountChange}
              onBlur={handleEditAmountBlur}
            />
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Category"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
            />
            <input
              type="date"
              className="form-control mb-2"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
            />
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveEditTransaction}>
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
};

export default TransactionTracker;
