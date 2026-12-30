export interface Token {
    jwt: string,
    email: string,
}

export async function login(email: string, password: string): Promise<Token> {
    const request = await fetch(`${import.meta.env.VITE_APP_API_ROOT}/users/login`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        cache: 'no-cache',
        method: 'POST',
        body: JSON.stringify({ 'email': email, 'password': password })
    });
    const data = await request.json();
    return data;
}

export async function register(email: string, password: string): Promise<Token> {
    const request = await fetch(`${import.meta.env.VITE_APP_API_ROOT}/users/register`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        cache: 'no-cache',
        method: 'POST',
        body: JSON.stringify({ 'email': email, 'password': password })
    });
    const data = await request.json();
    return data;
}
