// Simple encoded storage for logged-in user info.
// NOTE: This is lightweight obfuscation (not strong cryptography).

const STORAGE_KEY = "hrms_user_session";
const SECRET = "hrms_v1_salt";

const encode = (obj) => {
    try {
        const json = JSON.stringify(obj);
        const xored = json
            .split("")
            .map((ch, idx) =>
                String.fromCharCode(
                    ch.charCodeAt(0) ^ SECRET.charCodeAt(idx % SECRET.length)
                )
            )
            .join("");
        return btoa(xored);
    } catch {
        return null;
    }
};

const decode = (str) => {
    try {
        const decoded = atob(str);
        const unxored = decoded
            .split("")
            .map((ch, idx) =>
                String.fromCharCode(
                    ch.charCodeAt(0) ^ SECRET.charCodeAt(idx % SECRET.length)
                )
            )
            .join("");
        return JSON.parse(unxored);
    } catch {
        return null;
    }
};

export const saveUserSession = (user) => {
    if (typeof window === "undefined") return;
    const encoded = encode(user);
    if (encoded) {
        window.localStorage.setItem(STORAGE_KEY, encoded);
    }
};

export const getUserSession = () => {
    if (typeof window === "undefined") return null;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return decode(raw);
};

export const clearUserSession = () => {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(STORAGE_KEY);
};

