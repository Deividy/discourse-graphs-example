const ONE_HOUR = 60 * 60;

export function toCookie(token) {
    return `session=${token}; Max-Age=${ONE_HOUR}; HttpOnly; Secure`;
}
