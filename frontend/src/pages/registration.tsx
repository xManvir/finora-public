import { HeadFC } from "gatsby";
import * as React from "react";
import * as httpUtil from "../util/HttpUtil"

// TODO: Move these somewhere better
const registrationUri = "/auth/registration";
const successRedirectUri = "/user/home"

type ErrorString = string;

class RegistrationInformation {
    readonly username: string;
    readonly password: string;

    static build(username: string, password: string): RegistrationInformation | ErrorString {
        if (username == null) return "Username invalid!";
        if (password == null) return "Password invalid!";
        return new RegistrationInformation(username, password);
    }

    private constructor(username: string, password: string) {
        this.username = username;
        this.password = password;
    }

    /**
     * 
     * @returns Does not return if successful. ErrorString if
     * unsuccessful
     */
    async submitRegistration(): Promise<undefined | ErrorString> {
        const response = httpUtil.sendJson(registrationUri, "POST", this);
        if ((await response).ok) {
            window.location.assign(successRedirectUri);
        } else {
            // TODO: Show error message
            return ""
        }
    }
}


interface FormProps {
    label: string;
    name: string;
}

const Input: React.FC<FormProps> = ({ label, name }) => {
    return (
        <label>
            {label}
            <input type="text" name={name} minLength={1} />
        </label>
    )
}


const RegistrationForm: React.FC = () => {
    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        // Don't auto refresh page
        event.preventDefault()

        type FormInputNames = {
            username: { value: string };
            password: { value: string };
        }

        const target = event.target as typeof event.target & FormInputNames
        var regInfo = RegistrationInformation.build(target.username.value, target.password.value);
        if (typeof regInfo === "string") {
            // TODO: Display error message
        } else regInfo.submitRegistration();

    }


    return (
        <form onSubmit={handleSubmit}>
            <Input label="Username:" name="username" />
            <br />
            <Input label="Password:" name="password" />
            <br />
            <button name="submitButton" type="submit" value="Register">
                Submit
            </button>
        </form>
    )
}

const Page: React.FC = () => {
    return (
        <main>
            <h1>Create an Account</h1><br />
            <RegistrationForm />
        </main>
    )
}

export default Page;

export const Head: HeadFC = () => <title>Create an Account</title>
