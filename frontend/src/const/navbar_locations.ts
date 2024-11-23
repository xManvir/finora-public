import { NavButtonProps } from "../components/navbar";

export const LOGIN: NavButtonProps = {
    label: "Login",
    uri: "/login"
}

export const REGISTER: NavButtonProps = {
    label: "Register",
    uri: "/registration",
}

/**
 * Put buttons you want in the default navbar here.
 */
export const DEFAULT_NAVBAR_LOCATIONS: NavButtonProps[] = [
    /**
     * Below are for testing. Can be replaced when we have more real pages to link to.
     */

    {
        label: "Testing: Only when logged in",
        uri: "/testing/loggedin",
        hideWhenLoggedOut: true,
    },
    {
        label: "Testing: Only when logged out",
        uri: "/testing/loggedout",
        hideWhenLoggedIn: true,
    },
    {
        label: "Testing: Navbar button",
        uri: "/testing/testpage",
    },
]
