/**
 * For testing only, should be removed at later point
 */
import React from "react";
import { getUsername } from "../../util/AuthUtil"
import { FinoraNavbar } from "../../components/navbar";

const username = await getUsername();

const Page: React.FC = () => {
    return (
        <main>
            <FinoraNavbar></FinoraNavbar>
            <h1>This page is only visible when logged in.</h1>
            <h2>Welcome {username}</h2>
            <h4>For testing purposes.</h4>
        </main>
    )
}

export default Page

