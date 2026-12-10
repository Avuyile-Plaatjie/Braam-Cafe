const { isValidEmail, validateContactForm } = require("../js/validation.js");

describe("isValidEmail", () => {
    test("accepts a valid email address", () => {
        expect(isValidEmail("hello@example.com")).toBe(true);
    });

    test("rejects an email address without an at sign", () => {
        expect(isValidEmail("hello.example.com")).toBe(false);
    });

    test("trims spaces around an email address", () => {
        expect(isValidEmail("  hello@example.com  ")).toBe(true);
    });
});

describe("validateContactForm", () => {
    test("returns an error for each empty required field", () => {
        expect(validateContactForm({ name: "", email: "", message: "" })).toEqual({
            name: "Please enter your name.",
            email: "Please enter your email address.",
            message: "Please enter a message."
        });
    });

    test("returns no errors for valid form data", () => {
        expect(validateContactForm({
            name: "Thando Mokoena",
            email: "thando@example.com",
            message: "I would like to enquire about the menu."
        })).toEqual({});
    });

    test("rejects an incorrectly formatted email", () => {
        expect(validateContactForm({
            name: "Thando",
            email: "not-an-email",
            message: "Hello"
        })).toHaveProperty("email");
    });
});
