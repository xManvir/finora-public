

export async function sendJson(uri: string, method: string, body: object): Promise<Response> {
    const response = await fetch(uri, {
        method: method,
        body: JSON.stringify(body),
        headers: {
            'Content-Type': 'application/json',
        }
    })

    return response;
}

