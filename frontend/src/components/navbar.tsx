import React, { Children, useState } from "react";
import { Container, Nav, Navbar, NavLinkProps, NavbarText } from "react-bootstrap";
import { getUsername } from "../util/AuthUtil";
import { DEFAULT_NAVBAR_LOCATIONS } from "../const/navbar_locations";



const username = await getUsername();

type NavButtonProps = {
    label: string;
    uri: string;
    hideWhenLoggedOut?: boolean;
    hideWhenLoggedIn?: boolean;
    otherProps?: NavLinkProps;
}

const LOGIN: NavButtonProps = {
    label: "Login",
    uri: "/login"
}

const REGISTER: NavButtonProps = {
    label: "Register",
    uri: "/registration",
}

type NavButtonPropsObj = {
    additionalButtons?: NavButtonProps[]
}


function _FinoraNavbar(collection: NavButtonProps[] = []): React.FC<NavButtonPropsObj> {
    return ({ additionalButtons = [] }) => {

        const NavBarItem: React.FC<NavButtonProps> = (navLocation: NavButtonProps) => {
            return (
                <Nav.Link href={navLocation.uri} {...navLocation.otherProps}>{navLocation.label}</Nav.Link>
            )
        }

        let buttons = collection;
        buttons = buttons.concat(additionalButtons);

        let loginComponents: Array<React.ReactNode> = [];

        if (!username) {
            // Logged out
            loginComponents.push(NavBarItem(LOGIN), NavBarItem(REGISTER));
            buttons = buttons.filter( (but) => !but.hideWhenLoggedOut)
        } else {
            // Logged in
            loginComponents.push( (<Navbar.Text>Welcome: {username}</Navbar.Text>) );
            buttons = buttons.filter( (but) => !but.hideWhenLoggedIn)
        }

        return (
            <Navbar bg="success-subtle" className="border-bottom border-success border-3 rounded-bottom-4 border-opacity-25">
                <Container>
                    <Navbar.Brand href="/"> Finora </Navbar.Brand>
                    <Nav>
                        {buttons.map(NavBarItem)}
                        <div className="vr mx-3" />
                        {loginComponents}
                    </Nav>
                </Container>
            </Navbar>
        )
    }

}

export const FinoraNavbar = _FinoraNavbar(DEFAULT_NAVBAR_LOCATIONS)

/**
 * Add buttons with the `additionalButtons` prop
 */
export const FinoraNavbarCustom = _FinoraNavbar()

export type { NavButtonProps }
