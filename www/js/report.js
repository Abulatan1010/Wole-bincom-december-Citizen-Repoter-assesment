// ========================================
// INCIDENT REPORTING
// ========================================

const reportForm = document.getElementById("reportForm");

if (reportForm) {
    reportForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        // Make sure the user is logged in
        const user = auth.currentUser;

        if (!user) {
            alert("Please log in before submitting a report.");
            window.location.href = "login.html";
            return;
        }

        // Get form fields
        const titleInput = document.getElementById("title");
        const descriptionInput = document.getElementById("description");
        const locationInput = document.getElementById("location");
        const categoryInput = document.getElementById("category");
        const imageInput = document.getElementById("image");

        const title = titleInput ? titleInput.value.trim() : "";
        const description = descriptionInput
            ? descriptionInput.value.trim()
            : "";
        const location = locationInput
            ? locationInput.value.trim()
            : "";
        const category = categoryInput
            ? categoryInput.value
            : "";

        // Validate required fields
        if (!title || !description || !location || !category) {
            alert("Please fill in all required fields.");
            return;
        }

        try {
            // Disable submit button while saving
            const submitButton = reportForm.querySelector(
                'button[type="submit"]'
            );

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Submitting...";
            }

            let imageUrl = "";

            // ========================================
            // OPTIONAL IMAGE UPLOAD
            // ========================================

            if (
                imageInput &&
                imageInput.files &&
                imageInput.files.length > 0
            ) {
                const file = imageInput.files[0];

                // Limit image size to 5 MB
                const maxSize = 5 * 1024 * 1024;

                if (file.size > maxSize) {
                    alert("Image must be smaller than 5 MB.");

                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.textContent = "Submit Report";
                    }

                    return;
                }

                // Make sure it is an image
                if (!file.type.startsWith("image/")) {
                    alert("Please select a valid image file.");

                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.textContent = "Submit Report";
                    }

                    return;
                }

                const fileName =
                    Date.now() +
                    "_" +
                    file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

                const storageRef = storage
                    .ref()
                    .child(`incident-images/${user.uid}/${fileName}`);

                const uploadSnapshot = await storageRef.put(file);

                imageUrl = await uploadSnapshot.ref.getDownloadURL();
            }

            // ========================================
            // SAVE INCIDENT TO FIRESTORE
            // ========================================

            await db.collection("incidents").add({
                title: title,
                description: description,
                location: location,
                category: category,

                imageUrl: imageUrl,

                userId: user.uid,
                userEmail: user.email,

                status: "pending",

                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            alert("Your report has been submitted successfully!");

            // Return to dashboard
            window.location.href = "dashboard.html";

        } catch (error) {
            console.error("Error submitting report:", error);

            let message =
                "Unable to submit your report. Please try again.";

            if (error.code === "storage/unauthorized") {
                message =
                    "You do not have permission to upload this image.";
            } else if (error.code === "storage/canceled") {
                message = "Image upload was canceled.";
            } else if (error.code === "permission-denied") {
                message =
                    "You do not have permission to submit this report.";
            }

            alert(message);

            // Re-enable button
            const submitButton = reportForm.querySelector(
                'button[type="submit"]'
            );

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Submit Report";
            }
        }
    });
}