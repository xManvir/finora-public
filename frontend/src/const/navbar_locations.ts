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
        label: "Transactions",
        uri: "/transactions",
        hideWhenLoggedOut: true,
    },
    {
        label: "Savings",
        uri: "/savings",
        hideWhenLoggedOut: true,
    },
]
