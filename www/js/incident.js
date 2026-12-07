// ========================================
// INCIDENT LIST
// ========================================

document.addEventListener("DOMContentLoaded", function () {
    auth.onAuthStateChanged(function (user) {
        if (!user) {
            window.location.href = "login.html";
            return;
        }

        loadIncidents();
    });
});


// ========================================
// LOAD INCIDENTS
// ========================================

async function loadIncidents() {
    const incidentsContainer =
        document.getElementById("incidentsContainer");

    const loadingMessage =
        document.getElementById("loadingMessage");

    const emptyMessage =
        document.getElementById("emptyMessage");

    try {
        if (loadingMessage) {
            loadingMessage.style.display = "block";
        }

        if (emptyMessage) {
            emptyMessage.style.display = "none";
        }

        const snapshot = await db
            .collection("incidents")
            .orderBy("createdAt", "desc")
            .get();

        if (loadingMessage) {
            loadingMessage.style.display = "none";
        }

        if (!incidentsContainer) {
            return;
        }

        // Clear existing incidents
        incidentsContainer.innerHTML = "";

        if (snapshot.empty) {
            if (emptyMessage) {
                emptyMessage.style.display = "block";
            }

            return;
        }

        snapshot.forEach(function (doc) {
            const incident = doc.data();

            const card = createIncidentCard(
                doc.id,
                incident
            );

            incidentsContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading incidents:", error);

        if (loadingMessage) {
            loadingMessage.style.display = "none";
        }

        if (incidentsContainer) {
            incidentsContainer.innerHTML = `
                <div class="empty-state">
                    <p>Unable to load reports.</p>
                    <button onclick="loadIncidents()">
                        Try Again
                    </button>
                </div>
            `;
        }
    }
}


// ========================================
// CREATE INCIDENT CARD
// ========================================

function createIncidentCard(id, incident) {
    const card = document.createElement("div");

    card.className = "card incident-card";

    const title = escapeHtml(
        incident.title || "Untitled Report"
    );

    const description = escapeHtml(
        incident.description || "No description provided."
    );

    const location = escapeHtml(
        incident.location || "Location not provided"
    );

    const category = escapeHtml(
        incident.category || "General"
    );

    const status = (
        incident.status || "pending"
    ).toLowerCase();

    const userEmail = escapeHtml(
        incident.userEmail || "Unknown user"
    );

    const imageUrl = incident.imageUrl || "";

    let dateText = "Date unavailable";

    if (incident.createdAt) {
        const date = incident.createdAt.toDate();

        dateText = date.toLocaleString();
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

            <span class="status ${getStatusClass(status)}">
                ${escapeHtml(capitalizeFirstLetter(status))}
            </span>

        </div>
    `;

    return card;
}


// ========================================
// STATUS CLASS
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


// ========================================
// CAPITALIZE TEXT
// ========================================

function capitalizeFirstLetter(text) {
    if (!text) {
        return "";
    }

    return text.charAt(0).toUpperCase() + text.slice(1);
}


// ========================================
// BASIC HTML SAFETY
// ========================================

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