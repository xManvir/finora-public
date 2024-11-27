import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, ProgressBar, Stack, Container, ButtonGroup } from 'react-bootstrap';
import { FinoraNavbar } from "../components/navbar";
import { URI_LOGIN, URI_REGISTRATION } from "../const/Uri";
import { isLoggedIn } from "../util/AuthUtil";

const loggedIn: boolean = await isLoggedIn();

function LoginOrUsername(): React.ReactNode {
  if (loggedIn) {
    return (<p>Click on a button on the navbar at the top to navigate to a page.</p>)
  } else {
    return (
      <ButtonGroup>
        <Button variant="primary" href={URI_LOGIN}>Login</Button>
        <Button variant="success" href={URI_REGISTRATION}>Register an Account</Button>
      </ButtonGroup>
    )
  }
}

const HomePage: React.FC = () => {
  return (
    <>
      <FinoraNavbar></FinoraNavbar>
      <div className="mt-4">
        <Stack gap={5} className="col-md-5 mx-auto bg-light border p-4 rounded-5 w-75">
          <h1 className="container mt-5 text-center">Finora</h1>
          <p>Finora is a personal finance app that simplifies finance management by helping you track your income, expenses, and budgets.</p>
          {LoginOrUsername()}
        </Stack>
      </div>
    </>
  );
};

export default HomePage;