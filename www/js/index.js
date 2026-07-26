


// =========================
// LOGIN USER
// =========================

document.getElementById("Login").addEventListener("click", function () {

    // Get the email from the input field
    const email = document.getElementById("email").value;

    // Get the password from the input field
    const password = document.getElementById("password").value;

    // Sign the user into Firebase
    auth.signInWithEmailAndPassword(email, password)

        .then((userCredential) => {

            // Login successful
            alert("Login Successful!");

            console.log(userCredential.user);

            
// Redirect to dashboard if user is already logged in

window.location.href = "dashboard.html";

        })

        .catch((error) => {

            alert("Login Failed: " + error.message);

            console.error(error);

        });

});


  