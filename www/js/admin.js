// ========================================
// ADMIN DASHBOARD
// ========================================

// Temporary admin email list.
// IMPORTANT: Real admin security must also be enforced
// with Firestore Security Rules.
const adminEmails = [
    "samuwole2020@gmail.com"
];


// ========================================
// CHECK ADMIN ACCESS
// ========================================

document.addEventListener("DOMContentLoaded", function () {
    auth.onAuthStateChanged(function (user) {
        if (!user) {
            window.location.href = "login.html";
            return;
        }

        const isAdmin = adminEmails.includes(
            user.email.toLowerCase()
        );

        if (!isAdmin) {
            alert("Access denied. Admins only.");
            window.location.href = "dashboard.html";
            return;
        }

        loadAdminIncidents();
    });
});


// ========================================
// LOAD ALL INCIDENTS
// ========================================

async function loadAdminIncidents() {
    const container =
        document.getElementById("adminIncidents");

    const loading =
        document.getElementById("loadingMessage");

    if (!container) {
        return;
    }

    try {
        if (loading) {
            loading.style.display = "block";
        }

        const snapshot = await db
            .collection("incidents")
            .orderBy("createdAt", "desc")
            .get();

        container.innerHTML = "";

        if (loading) {
            loading.style.display = "none";
        }

        if (snapshot.empty) {
            container.innerHTML = `
                <div class="empty-state">
                    <p>No incident reports found.</p>
                </div>
            `;

            return;
        }

        snapshot.forEach(function (doc) {
            const incident = doc.data();

            const card = createAdminIncidentCard(
                doc.id,
                incident
            );

            container.appendChild(card);
        });

    } catch (error) {
        console.error(
            "Error loading admin incidents:",
            error
        );

        if (loading) {
            loading.style.display = "none";
        }

        container.innerHTML = `
            <div class="empty-state">
                <p>Unable to load reports.</p>
                <button onclick="loadAdminIncidents()">
                    Try Again
                </button>
            </div>
        `;
    }
}


// ========================================
// CREATE ADMIN INCIDENT CARD
// ========================================

function createAdminIncidentCard(id, incident) {
    const card = document.createElement("div");

    card.className = "card admin-incident-card";

    const title = escapeHtml(
        incident.title || "Untitled Report"
    );

    const description = escapeHtml(
        incident.description || "No description provided."
    );

    const location = escapeHtml(
        incident.location || "Not provided"
    );

    const category = escapeHtml(
        incident.category || "General"
    );

    const userEmail = escapeHtml(
        incident.userEmail || "Unknown user"
    );

    const status = (
        incident.status || "pending"
    ).toLowerCase();

    const imageUrl = incident.imageUrl || "";

    let dateText = "Date unavailable";

    if (incident.createdAt) {
        dateText = incident.createdAt
            .toDate()
            .toLocaleString();
    }

    card.innerHTML = `
        <div class="incident-content">

            ${
                imageUrl
                    ? `
                        <img
                            src="${escapeAttribute(imageUrl)}"
                            alt="Incident image"
                            class="incident-image"
                            loading="lazy"
                        >
                    `
                    : ""
            }

            <h3>${title}</h3>

            <p>
                <strong>Category:</strong>
                ${category}
            </p>

            <p>
                <strong>Location:</strong>
                ${location}
            </p>

            <p>
                <strong>Description:</strong>
                ${description}
            </p>

            <p>
                <strong>Reported by:</strong>
                ${userEmail}
            </p>

            <p>
                <strong>Date:</strong>
                ${escapeHtml(dateText)}
            </p>

            <p>
                <strong>Status:</strong>
                <span class="status ${getStatusClass(status)}">
                    ${escapeHtml(
                        capitalizeFirstLetter(status)
                    )}
                </span>
            </p>

            <div class="admin-actions">

                <button
                    type="button"
                    onclick="updateIncidentStatus(
                        '${id}',
                        'pending'
                    )"
                >
                    Pending
                </button>

                <button
                    type="button"
                    onclick="updateIncidentStatus(
                        '${id}',
                        'in progress'
                    )"
                >
                    In Progress
                </button>

                <button
                    type="button"
                    onclick="updateIncidentStatus(
                        '${id}',
                        'resolved'
                    )"
                >
                    Resolved
                </button>

                <button
                    type="button"
                    onclick="deleteIncident('${id}')"
                >
                    Delete
                </button>

            </div>

        </div>
    `;

    return card;
}


// ========================================
// UPDATE INCIDENT STATUS
// ========================================

async function updateIncidentStatus(id, status) {
    if (!id || !status) {
        return;
    }

    const confirmed = confirm(
        `Change this report status to "${status}"?`
    );

    if (!confirmed) {
        return;
    }

    try {
        await db
            .collection("incidents")
            .doc(id)
            .update({
                status: status,
                updatedAt:
                    firebase.firestore.FieldValue
                        .serverTimestamp()
            });

        alert("Report status updated.");

        loadAdminIncidents();

    } catch (error) {
        console.error(
            "Error updating incident:",
            error
        );

        alert(
            "Unable to update the report. " +
            "Please try again."
        );
    }
}


// ========================================
// DELETE INCIDENT
// ========================================

async function deleteIncident(id) {
    if (!id) {
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to delete this report? " +
        "This action cannot be undone."
    );

    if (!confirmed) {
        return;
    }

    try {
        await db
            .collection("incidents")
            .doc(id)
            .delete();

        alert("Report deleted successfully.");

        loadAdminIncidents();

    } catch (error) {
        console.error(
            "Error deleting incident:",
            error
        );

        alert(
            "Unable to delete the report. " +
            "Please try again."
        );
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
            console.error(
                "Logout error:",
                error
            );

            alert(
                "Unable to log out. Please try again."
            );
        });
}


// ========================================
// HELPER FUNCTIONS
// ========================================

function getStatusClass(status) {
    switch (status) {
        case "resolved":
            return "status-resolved";

        case "in progress":
        case "in-progress":
        case "processing":
            return "status-processing";

        case "rejected":
            return "status-rejected";

        case "pending":
        default:
            return "status-pending";
    }
}


function capitalizeFirstLetter(text) {
    if (!text) {
        return "";
    }

    return text.charAt(0).toUpperCase() + text.slice(1);
}


function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


function escapeAttribute(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}