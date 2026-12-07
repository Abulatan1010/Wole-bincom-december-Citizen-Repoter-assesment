// ========================================
// USER LOGIN
// ========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const emailInput = document.getElementById("email");
        const passwordInput = document.getElementById("password");

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Basic validation
        if (!email || !password) {
            alert("Please enter your email and password.");
            return;
        }

        try {
            // Sign in with Firebase Authentication
            await auth.signInWithEmailAndPassword(email, password);

            alert("Login successful!");

            // Go to dashboard
            window.location.href = "dashboard.html";

        } catch (error) {
            console.error("Login error:", error);

            let message = "Login failed. Please try again.";

            switch (error.code) {
                case "auth/invalid-email":
                    message = "Please enter a valid email address.";
                    break;

                case "auth/user-not-found":
                    message = "No account was found with this email.";
                    break;

                case "auth/wrong-password":
                    message = "Incorrect password.";
                    break;

                case "auth/invalid-credential":
                    message = "Incorrect email or password.";
                    break;

                case "auth/user-disabled":
                    message = "This account has been disabled.";
                    break;

                case "auth/too-many-requests":
                    message = "Too many failed attempts. Please try again later.";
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