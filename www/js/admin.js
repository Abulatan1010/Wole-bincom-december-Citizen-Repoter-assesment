
// ADMIN.JS


// Admin email(s)
const adminEmails = [
    "samuwole2020@gmail.com"
];


// CHECK LOGIN & ADMIN ACCESS


auth.onAuthStateChanged(function(user){

    if(user){

        if(adminEmails.includes(user.email)){

            loadAdminReports();

        }else{

            alert("Access Denied! Admins only.");

            window.location.href = "dashboard.html";

        }

    }else{

        window.location.href = "index.html";

    }

});


// LOAD REPORTS


function loadAdminReports(){

    const container = document.getElementById("adminReports");

    container.innerHTML = `
        <div class="loading">
            ⏳ Loading reports...
        </div>
    `;

    db.collection("incident")
    .orderBy("createdAt","desc")
    .get()

    .then(function(snapshot){

        container.innerHTML = "";

        let total = snapshot.size;
        let pending = 0;
        let progress = 0;
        let resolved = 0;

        if(snapshot.empty){

            container.innerHTML = `
                <div class="empty">
                   <i class="fa-solid fa-folder-open"></i>
                  No reports submitted yet.
                    <h3>No Incidents Yet</h3>
                    <p>Reports submitted by citizens will appear here.</p>
                </div>
            `;

        }

        snapshot.forEach(function(doc){

            const report = doc.data();

            // Count reports
            if(report.status === "Pending"){
                pending++;
            }else if(report.status === "In Progress"){
                progress++;
            }else if(report.status === "Resolved"){
                resolved++;
            }

            let date = "No Date";

            if(report.createdAt){
                date = report.createdAt.toDate().toLocaleString();
            }

            const card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `

                <h3>${report.category}</h3>

                ${report.image ? `
                <img
                    src="${report.image}"
                    width="100%"
                    style="border-radius:10px;margin-bottom:10px;">
                ` : ""}

                <p>${report.description}</p>

                <p><strong>Reported By:</strong> ${report.email}</p>

                <p><strong>Date:</strong> ${date}</p>

                <p><strong>Latitude:</strong> ${report.latitude}</p>

                <p><strong>Longitude:</strong> ${report.longitude}</p>

                <p><strong>Status:</strong></p>

                <select onchange="updateStatus('${doc.id}', this.value)">

                    <option value="Pending"
                    ${report.status==="Pending" ? "selected" : ""}>
                    Pending
                    </option>

                    <option value="In Progress"
                    ${report.status==="In Progress" ? "selected" : ""}>
                    In Progress
                    </option>

                    <option value="Resolved"
                    ${report.status==="Resolved" ? "selected" : ""}>
                    Resolved
                    </option>

                </select>

                <br><br>

                <div class="admin-buttons">

                    <button onclick="openMap(${report.latitude}, ${report.longitude})">
                       <i class="fa-solid fa-map-location-dot"></i> View Map
                    </button>

                    <button onclick="deleteReport('${doc.id}')">
                        🗑 Delete
                    </button>

                </div>

                <hr>

            `;

            container.appendChild(card);

        });

        // Update statistics
        document.getElementById("adminTotal").innerHTML = total;
        document.getElementById("adminPending").innerHTML = pending;
        document.getElementById("adminProgress").innerHTML = progress;
        document.getElementById("adminResolved").innerHTML = resolved;

    })

    .catch(function(error){

        console.log(error);

        container.innerHTML = "<h3>Unable to load reports.</h3>";

    });

}


// UPDATE STATUS


function updateStatus(id,newStatus){

    if(!confirm("Update this report status?")){
        loadAdminReports();
        return;
    }

    db.collection("incident")
    .doc(id)
    .update({

        status:newStatus

    })

    .then(function(){

        alert("Status updated successfully.");

        loadAdminReports();

    })

    .catch(function(error){

        alert(error.message);

    });

}


// DELETE REPORT


function deleteReport(id){

    if(confirm("Are you sure you want to delete this report?")){

        db.collection("incident")
        .doc(id)
        .delete()

        .then(function(){

            alert("Report deleted successfully.");

            loadAdminReports();

        })

        .catch(function(error){

            alert(error.message);

        });

    }

}


// GOOGLE MAP


function openMap(latitude,longitude){

    window.open(

        "https://www.google.com/maps?q="+latitude+","+longitude,

        "_blank"

    );

}