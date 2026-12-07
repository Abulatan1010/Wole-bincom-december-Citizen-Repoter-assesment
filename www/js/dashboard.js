// ========================================
// DASHBOARD
// ========================================

document.addEventListener("DOMContentLoaded", function () {
    checkUser();
    loadDashboardData();
});


// ========================================
// CHECK AUTHENTICATED USER
// ========================================

function checkUser() {
    auth.onAuthStateChanged(function (user) {
        if (!user) {
            // User is not logged in
            window.location.href = "login.html";
            return;
        }

        // Display user's email if the element exists
        const welcomeUser = document.getElementById("welcomeUser");

        if (welcomeUser) {
            welcomeUser.textContent = user.email;
        }
    });
}


// ========================================
// LOAD DASHBOARD DATA
// ========================================

async function loadDashboardData() {
    try {
        const snapshot = await db.collection("incidents").get();

        let totalReports = 0;
        let pendingReports = 0;
        let resolvedReports = 0;

        snapshot.forEach(function (doc) {
            const incident = doc.data();

            totalReports++;

            const status = (incident.status || "pending").toLowerCase();

            if (status === "pending") {
                pendingReports++;
            }

            if (status === "resolved") {
                resolvedReports++;
            }
        });

        // Update statistics
        updateElement("totalReports", totalReports);
        updateElement("pendingReports", pendingReports);
        updateElement("resolvedReports", resolvedReports);

    } catch (error) {
        console.error("Error loading dashboard data:", error);
    }
}


// ========================================
// UPDATE ELEMENT SAFELY
// ========================================

function updateElement(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}


// ========================================
// LOGOUT
// ========================================

function logout() {
    auth.signOut()
        .then(function () {
            window.location.href = "login.html";
        })
        .catch(function (error) {
            console.error("Logout error:", error);
            alert("Unable to log out. Please try again.");
        });
}