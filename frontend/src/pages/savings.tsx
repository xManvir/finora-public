import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { ProgressBar, Button, Modal, Form } from "react-bootstrap";
import { FinoraNavbar } from "../components/navbar";

interface SavingsGoal {
  id: number;
  title: string;
  description: string;
  target: number;
  current: number;
}

const SavingsGoals: React.FC = () => {
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [goalTitle, setGoalTitle] = useState<string>("");
  const [savingsGoal, setSavingsGoal] = useState<number>(0); // Changed to number
  const [goalDescription, setGoalDescription] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);

  // State variables for editing a goal
  const [editGoalTitle, setEditGoalTitle] = useState<string>("");
  const [editSavingsGoal, setEditSavingsGoal] = useState<number>(0);
  const [editGoalDescription, setEditGoalDescription] = useState<string>("");

  // Fetch user ID when the component loads
  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const response = await fetch("/api/login/id");
        if (response.ok) {
          const userId = await response.text();
          // console.log(userId);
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

  useEffect(() => {
    // Fetch data from the API and update the `current` property
    // const fetchCurrentValue = async () => {
    //   try {
    //     const response = await fetch("/api/accounts/default");
    //     console.log(response);
    //     if (!response.ok) {
    //       throw new Error("Failed to fetch");
    //     }
    //     const data = await response.json();
    //     if (data.value !== undefined) {
    //       setGoals((prevGoals) =>
    //         prevGoals.map((goal) => ({
    //           id: goal.id,
    //           title: goal.title,
    //           description: goal.description,
    //           target: goal.amount || goal.target || 0, // Ensure the correct field is used
    //           current: data.value,
    //         })),
    //       );
    //     } else {
    //       console.error("API response does not contain 'value'");
    //     }
    //   } catch (error) {
    //     console.error("Error fetching current value:", error);
    //   }
    // };
    // fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/savingsGoals/${userId}`,
      );
      const responseDefaultAccount = await fetch("/api/accounts/default");

      if (response.ok && responseDefaultAccount.ok) {
        const data = await response.json();
        const dataDefault = await responseDefaultAccount.json();
        // console.log("Fetched Goals:", data);

        // Ensure the fields match your backend response
        const mappedGoals = data.map((goal: any) => ({
          id: goal.id,
          title: goal.title,
          description: goal.description,
          target: goal.amount || goal.target || 0, // Ensure the correct field is used
          current: dataDefault.value, // Ensure the correct field is used
        }));

        setGoals(mappedGoals);
      } else {
        console.error(
          "Failed to fetch savings goals. Status:",
          response.status,
        );
      }
    } catch (error) {
      console.error("Error fetching savings goals:", error);
    }
  };

  // Fetch savings goals when userId is available
  useEffect(() => {
    if (!userId) return;

    fetchGoals();
  }, [userId]);

  // Add a new savings goal
  const handleAddGoal = async () => {
    if (!goalTitle.trim() || savingsGoal <= 0) {
      console.error("Invalid input");
      return;
    }

    const newGoal = {
      userId: userId,
      title: goalTitle.trim(),
      description: goalDescription.trim() || "No description provided",
      amount: savingsGoal,
    };

    try {
      const response = await fetch("/api/savingsGoals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newGoal),
      });

      if (response.ok) {
        // Fetch updated list of savings goals after successful POST
        fetchGoals();

        // Reset form fields
        setGoalTitle("");
        setSavingsGoal(0);
        setGoalDescription("");
      } else {
        console.error("Failed to add savings goal. Status:", response.status);
      }
    } catch (error) {
      console.error("Error adding savings goal:", error);
    }
  };

  // Open the Edit Modal
  const openEditModal = (goal: SavingsGoal) => {
    setEditingGoal(goal);
    setEditGoalTitle(goal.title); // Set the title of the goal
    setEditSavingsGoal(goal.target); // Set the target savings
    setEditGoalDescription(goal.description); // Set the description
    setShowEditModal(true);
  };

  const closeEditModal = () => {
    setEditingGoal(null);
    setGoalTitle("");
    setSavingsGoal(0); // Reset to 0
    setGoalDescription("");
    setShowEditModal(false);
  };

  // Handle Edit Goal
  const handleEditGoal = async () => {
    if (!editingGoal) return;

    const updatedGoal = {
      ...editingGoal,
      title: editGoalTitle.trim(),
      description: editGoalDescription.trim(),
      amount: editSavingsGoal, // Already a number
    };

    try {
      const response = await fetch(`/api/savingsGoals/${editingGoal.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedGoal),
      });

      if (response.ok) {
        const updatedGoalFromServer = await response.json();
        setGoals((prevGoals) =>
          prevGoals.map((goal) =>
            goal.id === updatedGoalFromServer.id ? updatedGoalFromServer : goal,
          ),
        );
        fetchGoals();
        closeEditModal();
      } else {
        console.error("Failed to edit savings goal");
      }
    } catch (error) {
      console.error("Error editing savings goal:", error);
    }
  };

  // Handle Delete Goal
  const handleDeleteGoal = async (id: number) => {
    try {
      const response = await fetch(`/api/savingsGoals/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setGoals((prevGoals) => prevGoals.filter((goal) => goal.id !== id));
      } else {
        console.error("Failed to delete savings goal");
      }
    } catch (error) {
      console.error("Error deleting savings goal:", error);
    }
  };

  return (
    <>
      <FinoraNavbar />
      <div className="container-fluid py-4">
        <div className="row h-100">
          {/* Left Side: Add New Goals */}
          <div className="col-12 col-md-6 border-end px-4">
            <h3 className="text-primary mb-4">Add New Savings Goal</h3>
            <Form>
              <Form.Group>
                <Form.Label>Goal Title</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter goal title"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Target Amount</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter target amount"
                  value={savingsGoal || ""} // Ensure a string value is passed
                  onChange={(e) => setSavingsGoal(Number(e.target.value))}
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  placeholder="Enter goal description"
                  value={goalDescription}
                  onChange={(e) => setGoalDescription(e.target.value)}
                />
              </Form.Group>
              <Button className="btn btn-primary mt-3" onClick={handleAddGoal}>
                Add Goal
              </Button>
            </Form>
          </div>

          {/* Right Side: Display Current Goals */}
          <div className="col-12 col-md-6 px-4 overflow-auto">
            <h3 className="text-primary mb-4">Current Savings Goals</h3>
            {goals.map((goal) => (
              <div key={goal.id} className="bg-light p-3 mb-3 rounded">
                <h5>{goal.title}</h5>
                <p>{goal.description}</p>
                <p>Target: ${goal.target}</p>
                <p>Current: ${goal.current}</p>
                <ProgressBar
                  now={(goal.current / goal.target) * 100 || 0}
                  label={`${((goal.current / goal.target) * 100 || 0).toFixed(
                    1,
                  )}%`}
                />
                <button
                  className="btn btn-sm btn-secondary me-2"
                  onClick={() => openEditModal(goal)}
                >
                  Edit
                </button>
                <Button
                  variant="danger"
                  className="mt-2"
                  onClick={() => handleDeleteGoal(goal.id)}
                >
                  Delete
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Savings Goal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Goal Title</Form.Label>
            <Form.Control
              type="text"
              value={editGoalTitle}
              onChange={(e) => setEditGoalTitle(e.target.value)}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Target Savings Amount</Form.Label>
            <Form.Control
              type="number"
              value={editSavingsGoal}
              onChange={(e) => setEditSavingsGoal(Number(e.target.value))}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              value={editGoalDescription}
              onChange={(e) => setEditGoalDescription(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleEditGoal}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default SavingsGoals;
