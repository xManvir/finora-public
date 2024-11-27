import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { ProgressBar, Button } from "react-bootstrap";
import { FinoraNavbar } from "../components/navbar";

const SavingsGoals: React.FC = () => {
  const [goalTitle, setGoalTitle] = useState<string>(""); // Title of the goal
  const [savingsGoal, setSavingsGoal] = useState<string>(""); // Target savings amount
  const [goalDescription, setGoalDescription] = useState<string>(""); // Description of the goal
  const [goals, setGoals] = useState<
    { title: string; description: string; target: number; current: number }[]
  >([]); // Array of goals

  // Debugging the state whenever goals are updated
  useEffect(() => {
    console.log("Goals updated:", goals);
  }, [goals]);

  // Function to handle adding a new savings goal
  const handleAddGoal = () => {
    // Validation for title and savings amount
    if (!goalTitle.trim()) {
      console.error("Goal title is required");
      return;
    }
    if (!savingsGoal || isNaN(parseFloat(savingsGoal))) {
      console.error("Valid savings amount is required");
      return;
    }

    // Add the new goal to the list
    setGoals([
      ...goals,
      {
        title: goalTitle.trim(),
        description: goalDescription.trim() || "No description provided",
        target: parseFloat(savingsGoal),
        current: 0,
      },
    ]);

    // Log the added goal for debugging
    console.log("Goal added:", {
      title: goalTitle,
      description: goalDescription,
      target: parseFloat(savingsGoal),
    });

    // Clear the input fields
    setGoalTitle("");
    setSavingsGoal("");
    setGoalDescription("");
  };

  // Function to handle updating the current savings for a specific goal
  const handleUpdateSavings = (index: number, newCurrent: number) => {
    const updatedGoals = [...goals];
    updatedGoals[index].current = newCurrent;
    setGoals(updatedGoals);
  };

  return (
    <>
      <FinoraNavbar />
      <div className="container-fluid py-4">
        <div className="row h-100">
          {/* Left Side: Add New Goals */}
          <div className="col-12 col-md-6 border-end px-4">
            <h3 className="text-primary mb-4">Add New Savings Goal</h3>
            <div className="mb-4">
              <label htmlFor="goalTitleInput" className="form-label">
                Goal Title
              </label>
              <input
                type="text"
                className="form-control"
                id="goalTitleInput"
                placeholder="Enter goal title (e.g., Vacation Fund)"
                value={goalTitle}
                onChange={(e) => setGoalTitle(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="savingsGoalInput" className="form-label">
                Target Savings Amount
              </label>
              <input
                type="number"
                className="form-control"
                id="savingsGoalInput"
                placeholder="Enter target amount"
                value={savingsGoal}
                onChange={(e) => setSavingsGoal(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="goalDescriptionInput" className="form-label">
                Goal Description
              </label>
              <textarea
                className="form-control"
                id="goalDescriptionInput"
                placeholder="Enter a description for the savings goal (e.g., Vacation, Emergency Fund)"
                value={goalDescription}
                onChange={(e) => setGoalDescription(e.target.value)}
              ></textarea>
            </div>
            <Button className="btn btn-primary" onClick={handleAddGoal}>
              Add Goal
            </Button>
          </div>

          {/* Right Side: Display Current Goals */}
          <div
            className="col-12 col-md-6 px-4 overflow-auto"
            style={{ maxHeight: "100vh" }}
          >
            <h3 className="text-primary mb-4">Current Savings Goals</h3>
            {goals.length === 0 ? (
              <p className="text-muted">
                No goals added yet. Start by adding a new goal.
              </p>
            ) : (
              goals.map((goal, index) => (
                <div
                  key={index}
                  className="mb-4 p-4 bg-light rounded shadow-sm"
                >
                  <h5 className="text-dark">{goal.title}</h5>
                  <p className="text-muted">
                    <em>{goal.description}</em>
                  </p>
                  <p>
                    <strong>Target:</strong> ${goal.target.toFixed(2)}
                  </p>
                  <p>
                    <strong>Current Savings:</strong> ${goal.current.toFixed(2)}
                  </p>
                  <ProgressBar
                    now={(goal.current / goal.target) * 100}
                    label={`${((goal.current / goal.target) * 100).toFixed(
                      1
                    )}%`}
                  />
                  <div className="mt-3">
                    <label
                      htmlFor={`updateSavings-${index}`}
                      className="form-label"
                    >
                      Update Current Savings
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id={`updateSavings-${index}`}
                      placeholder="Enter new savings amount"
                      onChange={(e) =>
                        handleUpdateSavings(
                          index,
                          parseFloat(e.target.value) || 0
                        )
                      }
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SavingsGoals;
