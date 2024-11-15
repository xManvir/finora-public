
const USERNAME_API_URI = "/api/login/username"


export async function getUsername() : Promise<String | null> {
    const response = await fetch(USERNAME_API_URI, {
        method: "GET",
    })
    if (response.ok) {
        return response.text()
    } else return null;
}

