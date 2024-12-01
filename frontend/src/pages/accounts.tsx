import React, { useState } from "react"
import { Accordion, Alert, Button, Card, Col, Container, Form, Modal, Row } from "react-bootstrap"
import { sendJson } from "../util/HttpUtil"
import { FinoraNavbar } from "../components/navbar"

const ACCOUNT_API_URI = "/api/accounts"
const GET_ALL_ACCOUNTS_URI = ACCOUNT_API_URI + "/getall"
const NEW_ACCOUNT_URI = ACCOUNT_API_URI + "/new"

type NewAccountRequest = {
    name: string
}

type ErrorResponse = {message: string}

interface Account {
    id?: number
    name: string
    value: number
}

type SubAccount = Account

type ParentAccount = Account & {
    subAccounts: SubAccount[]
}

type SubAccountCardProps = {
    name: string
    value: number
}

type AccountCardProps = SubAccountCardProps & {
    subAccounts: SubAccountCardProps[]
}

const [accounts, _updateAccounts] = React.useState<ParentAccount[]>([]);

async function updateAccounts() {
    type AllAccountsResponse = {
        accounts: ParentAccount[]
    }

    let response = await sendJson(GET_ALL_ACCOUNTS_URI, "GET", {})
    if (response.ok) {
        let allAccounts = (await response.json()) as AllAccountsResponse
        _updateAccounts(allAccounts.accounts)
    }
}

window.onload = () => {
    updateAccounts()
}

function formatAsCurrency(num: number): string {
    return new Intl.NumberFormat(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(num)
}

/**
 * 
 * @param show must default to false
 * @param handleClose must set show to closed when called
 */
const NewAccountModal = (show : boolean, handleClose : () => any, title : string, handleSubmit: (accName: string) => any) => {
    const [accName, setAccName] = React.useState("")

    const FormGroup = (label : string, onChange: (s: string) => any, placeholderText: string = "") => {
        return (
            <Form.Group>
                <Form.Label>{label}</Form.Label>
                <Form.Control placeholder={placeholderText} onChange={ text => handleSubmit.call(undefined, text.target.textContent || "")}></Form.Control>
            </Form.Group>
        )
    }

    function submit() {
        handleSubmit(accName)
        handleClose()
    }

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>
            <Form>
                <Modal.Body>
                    {FormGroup("Account name", setAccName)}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Cancel</Button>
                    <Button variant="primary" onClick={submit}> Submit </Button> //TODO
                </Modal.Footer>
            </Form>
        </Modal>
    )
}

const AccountCard: React.FC<AccountCardProps> = ({ name, value, subAccounts }) => {

    function SubAccountInfo(sub: SubAccountCardProps) : React.ReactNode{
        return (
            <Accordion.Item eventKey="0">
                <Accordion.Header>{sub.name + ": Value: " + formatAsCurrency(sub.value)}</Accordion.Header>
                <Accordion.Body>Test</Accordion.Body>
            </Accordion.Item>
        )
    }

    return (
        <Card>
            <Card.Body>
                <Card.Title>
                    {name}
                </Card.Title>
                <Card.Subtitle>Value: {formatAsCurrency(value)}</Card.Subtitle>
            </Card.Body>
            {subAccounts.map((s) => {return SubAccountInfo(s)})}
        </Card>
    )
}

function createGrid(elements : React.ReactNode[]) : React.ReactNode {
    function reduceIntoRows<T>(elements : T[]) : T[][] {
        const columns = 2;
        let idx = 0;
        let result : T[][] = []
        while (elements.length > idx) {
            if (elements.length >= idx + columns - 1) {
                result.push(elements.slice(idx, idx + columns))
                idx += columns
            } else {
                result.push(elements.slice(idx, -1))
                idx = elements.length
            }
        }
        return result
    }

    function mapToReact(arr : React.ReactNode[][]) : React.ReactNode {
        return (arr.map( (a) => {
            return (
                <Row>
                    {a.map( (a2) => {
                        return (
                            <Col>{a2}</Col>
                        )
                    })}
                </Row>
            )
        }))
    }

    return (
        <Container>
            {mapToReact(reduceIntoRows(elements))}
        </Container>
    )
}

const NewAccountButton : React.FC = () => {
    const [show, setShow] = React.useState(false)
    const [error, setError] = React.useState("")

    async function handleSubmit(name : string) {
        const reqBody : NewAccountRequest = {
            name: name
        }
        const response = await sendJson(NEW_ACCOUNT_URI, "PUT", reqBody)
        if (response.ok) {
            updateAccounts()
        } else {
            const err = await response.json() as ErrorResponse
            setError(err.message)
        }
    }

    return (
        <>
        <Button variant="primary" onClick={() => setShow(true)}>Create a new account</Button>
        {error? <Alert variant="warning">error</Alert> : <></>}
        {NewAccountModal(show, () => setShow(false), "Create a new Account", handleSubmit)}</>
    )
    
}

const Page = () => {
    return (
        <main>
            <FinoraNavbar></FinoraNavbar>
            <NewAccountButton />
            {createGrid(
                accounts.map((a) => AccountCard(a))
            )}
        </main>
    )
}

export default Page
