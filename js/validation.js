// Reusable validation helpers. These functions can be tested independently.
const CONTACT_FIELDS = ["name", "email", "message"];

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

function validateContactForm(data) {
    const errors = {};
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const message = String(data.message || "").trim();

    if (!name) errors.name = "Please enter your name.";
    if (!email) errors.email = "Please enter your email address.";
    else if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
    if (!message) errors.message = "Please enter a message.";

    return errors;
}

function displayFieldError(form, fieldName, message) {
    const field = form.elements[fieldName];
    const errorMessage = form.querySelector(`#${fieldName}-error`);
    if (!field || !errorMessage) return;

    errorMessage.textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
}

function clearFormErrors(form) {
    CONTACT_FIELDS.forEach((fieldName) => displayFieldError(form, fieldName, ""));
}

function getContactFormData(form) {
    return {
        name: form.elements.name.value,
        email: form.elements.email.value,
        message: form.elements.message.value
    };
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { isValidEmail, validateContactForm };
}

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
        const form = document.querySelector("#contact-form");
        if (!form) return;

        form.addEventListener("input", (event) => {
            if (CONTACT_FIELDS.includes(event.target.name)) {
                displayFieldError(form, event.target.name, "");
            }
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const errors = validateContactForm(getContactFormData(form));
            CONTACT_FIELDS.forEach((fieldName) => {
                displayFieldError(form, fieldName, errors[fieldName] || "");
            });

            const status = form.querySelector("#form-status");
            const firstInvalidField = form.querySelector('[aria-invalid="true"]');

            if (firstInvalidField) {
                status.textContent = "Please correct the highlighted fields and try again.";
                firstInvalidField.focus();
                return;
            }

            status.textContent = "Thank you. Your form has been validated. This demonstration does not send or store messages.";
            form.reset();
            clearFormErrors(form);
        });
    });
}
