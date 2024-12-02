import React from "react";
import { Container, Nav, Navbar, NavLinkProps, NavbarText, Button } from "react-bootstrap";
import { getUsername } from "../util/AuthUtil";
import { DEFAULT_NAVBAR_LOCATIONS, LOGIN, REGISTER } from "../const/navbar_locations";
import { URI_LOGOUT } from "../const/Uri";


const username = await getUsername();

/**
 * The properties for a navigation button in the navbar.
 */
type NavButtonProps = {
    /**
     * The text visible on the button.
     */
    label: string;
    /**
     * Where clicking on the button links to.
     */
    uri: string;
    hideWhenLoggedOut?: boolean;
    hideWhenLoggedIn?: boolean;
    otherProps?: NavLinkProps;
}

/**
 * Array of nav button properties, taken as argument by FinoraNavbar
 */
type NavButtonPropsObj = {
    additionalButtons?: NavButtonProps[]
}

/**
 * Intended to be called and the result used in JSX.
 * @param collection The default buttons that should be present in the navbar. More can be added through the FC
 * @returns A react functional component for the navbar.
 */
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
            buttons = buttons.filter((but) => !but.hideWhenLoggedOut)
        } else {
            // Logged in
            loginComponents.push((<Navbar.Text className="mx-2">Welcome: {username}</Navbar.Text>));
            // Signout button
            loginComponents.push((
                <Nav.Link href={URI_LOGOUT}> Logout </Nav.Link> 
            ))
            buttons = buttons.filter((but) => !but.hideWhenLoggedIn)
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

/**
 * Contains buttons for the default locations.
 * Add buttons with the `additionalButtons` prop.
 * See `DEFAULT_NAVBAR_LOCATIONS`
 */
export const FinoraNavbar = _FinoraNavbar(DEFAULT_NAVBAR_LOCATIONS)

/**
 * Does not contain any buttons by default except for registration / login.
 * Add buttons with the `additionalButtons` prop.
 * See `DEFAULT_NAVBAR_LOCATIONS`
 */
export const FinoraNavbarCustom = _FinoraNavbar()

export type { NavButtonProps, NavButtonPropsObj }
