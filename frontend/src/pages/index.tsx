import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, ProgressBar } from 'react-bootstrap';
import { FinoraNavbar } from "../components/navbar";

const HomePage: React.FC = () => {
  return (
    <>
      <FinoraNavbar></FinoraNavbar>
      <h1 className="container mt-5">HomePage</h1>
    </>
  );
};

export default HomePage;