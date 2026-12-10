const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value) {
    const email = value.trim();
    return email.length <= 254 && emailPattern.test(email);
}
