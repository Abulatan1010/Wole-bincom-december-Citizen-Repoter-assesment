
// AUTHENTICATION (LOGIN & REGISTER)


// Get the Register button
const registerBtn = document.getElementById("Register");

// Only add the event listener if the button exists
if (registerBtn) {

    registerBtn.addEventListener("click", function () {

        // Read the email entered by the user
        const email = document.getElementById("email").value.trim();

        // Read the password entered by the user
        const password = document.getElementById("password").value;

        // Check that both fields have values
        if (!email === "" || !password === "") {
            alert("Please enter an email and password.");
            return;
        }

        // Create the user in Firebase Authentication
        auth.createUserWithEmailAndPassword(email, password)

            .then((userCredential) => {

                alert("Registration Successful!");

                console.log(userCredential.user);

            })

            .catch((error) => {

                alert(error.message);

                console.error(error);

            });

    });

}



// LOGIN


// Get the Login button
const loginBtn = document.getElementById("login");

// Only add the event listener if the button exists
if (loginBtn) {

    loginBtn.addEventListener("click", function () {

        // Read the email entered by the user
        const email = document.getElementById("email").value.trim();

        // Read the password entered by the user
        const password = document.getElementById("password").value;

        // Check that both fields have values
        if (!email === "" || !password === "") {
            alert("Please enter an email and password.");
            return;
        }

        // Sign in to Firebase
        auth.signInWithEmailAndPassword(email, password)

            .then((userCredential) => {

                alert("Login Successful!");

                // Go to the dashboard
                window.location.href = "dashboard.html";

            })

            .catch((error) => {

                alert(error.message);

                console.error(error);

            });

    });

}



