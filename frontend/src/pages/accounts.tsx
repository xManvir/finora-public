import React, { useState } from "react"
import { Accordion, Alert, Button, Card, Col, Container, Form, ListGroup, Modal, Row, Stack } from "react-bootstrap"
import { getRequest, sendJson } from "../util/HttpUtil"
import { FinoraNavbar } from "../components/navbar"
import { isBrowser } from "../util/BrowserUtil"
import { FinoraPieChart, pieChartData } from "../components/pieChart"

const ACCOUNT_API_URI = "/api/accounts"
const GET_ALL_ACCOUNTS_URI = ACCOUNT_API_URI + "/getall"
const NEW_ACCOUNT_URI = ACCOUNT_API_URI + "/new"
const SET_VALUE_URI = ACCOUNT_API_URI + "/setvalue"
const subaccountUri = (parentId: number) => ACCOUNT_API_URI + "/newsub/" + String(parentId)

type NewAccountRequest = {
    name: string
}

type ErrorResponse = { message: string }

interface Account {
    id: number
    name: string
    value: number
}

type SubAccount = Account

type ParentAccount = Account & {
    subAccounts: SubAccount[]
}

// type SubAccountCardProps = {
//     name: string
//     value: number
// }

// type AccountCardProps = SubAccountCardProps & {
//     subAccounts: SubAccountCardProps[]
// }




let accounts: ParentAccount[] = await getAccounts()

async function getAccounts() {
    if (!isBrowser()) return []
    type AllAccountsResponse = {
        accounts: ParentAccount[]
    }

    console.log("Updating accounts")

    let response = await getRequest(GET_ALL_ACCOUNTS_URI)
    if (response.ok) {
        let allAccounts = (await response.json()) as AllAccountsResponse
        // _updateAccounts(allAccounts.accounts)
        // accounts = allAccounts.accounts
        return allAccounts.accounts
    }
    return []
}

async function updateAccounts() {
    if (isBrowser()) window.location.reload()
}

const Page = () => {

    // const [accounts, _updateAccounts] = React.useState<ParentAccount[]>([]);

    if (isBrowser()) {
        window.onload = async () => {
            await updateAccounts()
        }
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
    const NewAccountModal = (show: boolean, handleClose: () => any, title: string, handleSubmit: (accName: string) => any, label: string = "Account name") => {
        const [accName, setAccName] = React.useState("")

        const FormGroup = (label: string, onChange: (s: string) => any, placeholderText: string = "") => {
            return (
                <Form.Group>
                    <Form.Label>{label}</Form.Label>
                    <Form.Control placeholder={placeholderText} onChange={event => onChange(event.target.value || "")}></Form.Control>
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
                        {FormGroup(label, setAccName)}
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
                        <Button variant="primary" onClick={submit}> Submit </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        )
    }

    const AccountCard: React.FC<ParentAccount> = ({ name, value, subAccounts, id }) => {

        const [subAccShow, setSubAccShow] = useState(false)
        const [valShow, setValShow] = useState(false)

        let totalValue : number = value + subAccounts.map((s) => s.value).reduce((prev, current, idx, arr) => prev + current, 0)

        function SubAccountInfo(sub: SubAccount): React.ReactNode {
            const [valShow, setValShow] = useState(false)

            return (
                <ListGroup.Item>
                    {sub.name + " | Value: " + formatAsCurrency(sub.value) + " "}
                    <Button variant="primary" onClick={() => setValShow(true)} className="mx-2">Set Value</Button>
                    {NewAccountModal(valShow, () => setValShow(false), "Set account value", (str) => setValue(Number(str), sub.id), "New Account Value")}

                </ListGroup.Item>
            )
        }

        async function setValue(newVal: number, accId: number = id) {
            type SetAccountValueRequest = {
                id: number,
                value: number
            }
            const req: SetAccountValueRequest = { id: accId, value: newVal }
            const res = await sendJson(SET_VALUE_URI, "POST", req)
            if (res.ok) {
                updateAccounts()
            } else {
                console.error("Error when setting accounts")
            }
        }

        async function newSubAcc(name: string) {
            const req: NewAccountRequest = { name: name }
            const res = await sendJson(subaccountUri(id), "PUT", req)
            if (res.ok) { updateAccounts() }
            else { console.error("Error when creating new sub account") }
        }

        function createPieChart() : React.ReactNode {
            let show = Boolean(totalValue)
            if (!show) return (<></>)

            let chartData : pieChartData[] = [{
                category: name + " (parent account)",
                amount: value
            }];
            chartData = chartData.concat(subAccounts.map((s) => {
                return {
                    category: s.name,
                    amount: s.value
                }
            }))
            return (
                <div className="mx-auto px-auto">
                    <FinoraPieChart data={chartData}></FinoraPieChart>
                </div>
            )
        }

        return (
            <Card>
                <Card.Header>
                    {createPieChart()}
                </Card.Header>
                <Card.Body>
                    <Card.Title>
                        {name}
                    </Card.Title>
                    <Card.Subtitle>Value: {formatAsCurrency(value)}  |  Total Value: {formatAsCurrency(totalValue)}</Card.Subtitle>
                </Card.Body>
                <ListGroup>
                    {subAccounts.map((s) => { return SubAccountInfo(s) })}
                </ListGroup>
                <Card.Footer>
                    <Button variant="primary" onClick={() => setValShow(true)} className="mx-2">Set Value</Button>
                    {NewAccountModal(valShow, () => setValShow(false), "Set account value", (str) => setValue(Number(str)), "New Account Value")}
                    <Button variant="success" onClick={() => setSubAccShow(true)} className="mx-2">Add Sub-account</Button>
                    {NewAccountModal(subAccShow, () => setSubAccShow(false), "Add a sub-account to " + name, newSubAcc)}
                    {/* <br /> */}
                </Card.Footer>
            </Card>
        )
    }

    function createGrid(elements: React.ReactNode[]): React.ReactNode {
        function reduceIntoRows<T>(elements: T[]): T[][] {
            const columns = 2;
            let idx = 0;
            let result: T[][] = []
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

        function mapToReact(arr: React.ReactNode[][]): React.ReactNode {
            return (arr.map((a) => {
                return (
                    <Row>
                        {a.map((element) => {
                            return (
                                <Col>{element}</Col>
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

    const NewAccountButton: React.FC = () => {
        const [show, setShow] = React.useState(false)
        const [error, setError] = React.useState("")

        async function handleSubmit(name: string) {
            console.log("Handling new account submit button")
            const reqBody: NewAccountRequest = {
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
                {error ? <Alert variant="warning">error</Alert> : <></>}
                {NewAccountModal(show, () => setShow(false), "Create a new Account", handleSubmit)}
            </>
        )

    }

    return (
        <main>
            <FinoraNavbar></FinoraNavbar>
            <div className="m-4 p-3 border border-secondary rounded">
                <Stack gap={3}>
                    <NewAccountButton />
                    {createGrid(
                        accounts.map((a) => AccountCard(a))
                    )}
                </Stack>
            </div>
        </main>
    )
}

export default Page

