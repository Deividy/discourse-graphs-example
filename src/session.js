const sessions = new Map();

export function login(token, user) {
    sessions.set(token, { user });
}

export function getUser(token) {
    return sessions.get(token)?.user ?? null;
}

export function logout(token) {
    sessions.delete(token);
}
