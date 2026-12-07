// ========================================
// USER REGISTRATION
// ========================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const emailInput = document.getElementById("email");
        const passwordInput = document.getElementById("password");
        const confirmPasswordInput = document.getElementById("confirmPassword");

        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        // Basic validation
        if (!email || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        // Check password length
        if (password.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }

        // Check passwords match
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {
            // Create Firebase Authentication account
            const userCredential =
                await auth.createUserWithEmailAndPassword(email, password);

            const user = userCredential.user;

            // Save basic user information in Firestore
            await db.collection("users").doc(user.uid).set({
                email: user.email,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            alert("Registration successful!");

            // Send the user to the login page
            window.location.href = "login.html";

        } catch (error) {
            console.error("Registration error:", error);

            let message = "Registration failed. Please try again.";

            switch (error.code) {
                case "auth/email-already-in-use":
                    message = "This email address is already registered.";
                    break;

                case "auth/invalid-email":
                    message = "Please enter a valid email address.";
                    break;

                case "auth/weak-password":
                    message = "Your password is too weak. Use at least 6 characters.";
                    break;

                case "auth/network-request-failed":
                    message = "Network error. Please check your internet connection.";
                    break;

                default:
                    message = error.message || message;
            }

            alert(message);
        }
    });
}