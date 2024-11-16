import React, { Children, useState } from "react";
import { Container, Nav, Navbar, NavLinkProps,NavbarText} from "react-bootstrap";
import { getUsername } from "../util/AuthUtil";



const username = await getUsername();

type NavLocation = {
    label: string;
    uri: string
    otherProps? : NavLinkProps
}

const LOGIN : NavLocation= {
    label: "Login",
    uri: "/login"
}

const REGISTER : NavLocation = {
    label: "Register",
    uri: "/registration",
}

/**
 * Place nav locations here
 * 
 */
const DEFAULT : Array<NavLocation> = []


function _FinoraNavbar(collection: Array<NavLocation> = []): React.FC {
    return () => {

        const NavBarItem: React.FC<NavLocation> = (navLocation : NavLocation) => {
            return (
                <Nav.Link href={navLocation.uri} {...navLocation.otherProps}>{navLocation.label}</Nav.Link>
            )
        }

        let text = null;

        if (!username) {
            collection.push(LOGIN, REGISTER);
        } else {
            text = "Welcome: " + username;
        }

        return (
            <Navbar>
                <Container>
                    <Navbar.Brand href="/"> Finora </Navbar.Brand>
                        <Nav>
                            {collection.map(NavBarItem)}
                            {text != null ? <Navbar.Text>{text}</Navbar.Text> : <></> }
                        </Nav>
                </Container>
            </Navbar>
        )
    }

}

export const FinoraNavbar = _FinoraNavbar(DEFAULT)
