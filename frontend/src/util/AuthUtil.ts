import { isBrowser } from "./BrowserUtil";

const USERNAME_API_URI = "/api/login/username"

export async function getUsername(): Promise<String | null> {
    if (!isBrowser()) return null

    const response = await fetch(USERNAME_API_URI, {
        method: "GET",
    })
    if (response.ok) {
        return response.text()
    } else return null;
}

export async function isLoggedIn(): Promise<boolean> {
    return Boolean(await getUsername())
}

