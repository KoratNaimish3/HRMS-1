export const isEmailValid = (email) =>
    /^\S+@\S+\.\S+$/.test(email);

export const isOnlyDigits = (value, length) =>
    /^[0-9]+$/.test(value) && value.length === length;
