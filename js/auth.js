
async function createPasswordCredentials(password) {

    const salt = Array.from(
        crypto.getRandomValues(new Uint8Array(16))
    ).map(byte => byte.toString(16).padStart(2, "0")).join("");

    const data = new TextEncoder().encode(salt + password);

    const hash = await crypto.subtle.digest("SHA-256", data);

    const passwordHash = Array.from(
        new Uint8Array(hash)
    ).map(byte => byte.toString(16).padStart(2, "0")).join("");

    return {
        passwordSalt: salt,
        passwordHash: passwordHash
    };
}

async function verifyPassword(password, salt, savedHash) {

    const data = new TextEncoder().encode(salt + password);

    const hash = await crypto.subtle.digest("SHA-256", data);

    const passwordHash = Array.from(
        new Uint8Array(hash)
    ).map(byte => byte.toString(16).padStart(2, "0")).join("");

    return passwordHash === savedHash;
}
