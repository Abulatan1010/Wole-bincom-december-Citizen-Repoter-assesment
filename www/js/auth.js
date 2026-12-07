// ========================================
// AUTHENTICATION HELPERS
// ========================================

// Get password-related elements
const showPassword = document.getElementById("showPassword");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Show / hide password
if (showPassword && passwordInput) {
    showPassword.addEventListener("change", function () {
        const inputType = showPassword.checked ? "text" : "password";

        passwordInput.type = inputType;

        // Confirm password exists only on the registration page
        if (confirmPasswordInput) {
            confirmPasswordInput.type = inputType;
        }
    });
}