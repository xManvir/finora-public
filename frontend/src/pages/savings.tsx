import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, ProgressBar } from 'react-bootstrap';
import { FinoraNavbar } from "../components/navbar";

const SavingsGoals: React.FC = () => {
    const [savingsGoal, setSavingsGoal] = useState<string>("");
    const [currentSavings, setCurrentSavings] = useState<string>("");

    const handleSavingsGoalSubmit = () => {
        if (savingsGoal !== "") {
          console.log("Savings Goal Set:", savingsGoal);
        }
        };

        const handleCurrentSavingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCurrentSavings(e.target.value);
        };

        const handleSavingsGoalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSavingsGoal(e.target.value);
        };

        const parsedSavingsGoal = parseFloat(savingsGoal);
        const parsedCurrentSavings = parseFloat(currentSavings);

        const validSavingsGoal = !isNaN(parsedSavingsGoal) && parsedSavingsGoal > 0;
        const validCurrentSavings = !isNaN(parsedCurrentSavings) && parsedCurrentSavings >= 0;

    return(
        <>
            <FinoraNavbar></FinoraNavbar>
            <div className="container mt-5">
              <div className="text-center mt-4">
                <h1 className="md-3">Savings Goal Tracker</h1>
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Enter your savings goal"
                  value={savingsGoal}
                  onChange={handleSavingsGoalChange}
                />
                <Button className="btn btn-primary me-2" onClick={handleSavingsGoalSubmit}>Set Savings Goal</Button>
              </div>
              <div className="text-center mt-4">
                <div className="md-3">
                  <h1 className="md-3">Current Savings:</h1>
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter your current savings"
                    value={currentSavings}
                    onChange={handleCurrentSavingsChange}
                  />

                  {validSavingsGoal && validCurrentSavings && (
                    <div>
                      <ProgressBar
                        now={(parsedCurrentSavings / parsedSavingsGoal) * 100}
                        label={`${((parsedCurrentSavings / parsedSavingsGoal) * 100).toFixed(2)}%`}
                      />
                      <p>You need ${(parsedSavingsGoal - parsedCurrentSavings).toFixed(2)} more to reach your goal.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
        </>
    );
};

export default SavingsGoals