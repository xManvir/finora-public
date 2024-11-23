import { HeadFC } from "gatsby";
import * as React from "react";
import * as httpUtil from "../util/HttpUtil";
import { Alert, Button, Form, FormControl, FormLabel, Stack } from "react-bootstrap";
import "../css/show-linebreaks.css"
import { FinoraNavbar } from "../components/navbar";

// TODO: Move these somewhere better
const registrationUri = "/auth/registration";
const successRedirectUri = "/index.html"

type ErrorString = string;

/**
 * Class holding registration information to be submitted to the server.
 */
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
            const responseObj = (await response).json()
            const errorMsg = (await responseObj).message ??= "An error has occurred"
            return errorMsg;
        }
    }
}

/**
 * Properties for creating a form entry.
 */
interface FormProps {
    label: string;
    name: string;
    hideInput?: boolean;
    placeholder?: string;
}

const Input: React.FC<FormProps> = ({ label, name: name, hideInput = false, placeholder = "" }) => {
    return (
        <Form.Group>
            <Form.Label>
                {label}
            </Form.Label>
            <FormControl name={name} minLength={1} placeholder={placeholder} {...(hideInput ? { type: "password" } : {})} />
        </Form.Group>
    )
}


const RegistrationForm: React.FC = () => {

    const [errorMsg, setErrorMsg] = React.useState("")


    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        // Don't auto refresh page
        event.preventDefault()

        setErrorMsg("")

        type FormInputNames = {
            username: { value: string };
            password: { value: string };
        }

        const target = event.target as typeof event.target & FormInputNames
        var regInfo = RegistrationInformation.build(target.username?.value, target.password?.value);
        if (typeof regInfo === "string") {
            setErrorMsg(regInfo);
        } else (setErrorMsg((await regInfo.submitRegistration()) as string));
    }


    return (
        <Form onSubmit={handleSubmit}>
            <Input label="Username:" name="username" placeholder="Username" />
            <br />
            <Input label="Password:" name="password" hideInput={true} placeholder="Password" />
            <br />
            <Button name="submitButton" type="submit" value="Register">
                Submit
            </Button>
            <br />
            {errorMsg ? <Alert className="alert alert-warning show-linebreaks">{errorMsg} </Alert> : <></>}
        </Form>
    )
}

const Page: React.FC = () => {
    return (
        <main>
            <FinoraNavbar></FinoraNavbar>
            <div className="mt-4">
                <Stack className="col-md-5 mx-auto bg-light border p-4 rounded-5">
                    <h1>Create an Account</h1><br />
                    <RegistrationForm />
                </Stack>
            </div>
        </main>
    )
}

export default Page;

export const Head: HeadFC = () => <title>Create an Account</title>
