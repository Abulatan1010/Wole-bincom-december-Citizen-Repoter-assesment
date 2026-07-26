
// DASHBOARD


// Check if a user is logged in
auth.onAuthStateChanged(function(user) {
 console.log("user");
    if (user) {

       document.getElementById("welcomeUser").innerHTML =
`
<h3>👋 Welcome back</h3>
<p>${user.email}</p>
`;
            loadDashboardStats();

    } else {

        console.log("No user logged in.");

        window.location.href = "index.html";

    }

});

function loadDashboardStats(){

    let total=0;
    let pending=0;
    let progress=0;
    let resolved=0;

    db.collection("incident")

    .get()

    .then(function(snapshot){

        total=snapshot.size;

        snapshot.forEach(function(doc){

            const report=doc.data();

            if(report.status==="Pending"){

                pending++;

            }

            if(report.status==="In Progress"){

                progress++;

            }

            if(report.status==="Resolved"){

                resolved++;

            }

        });

        document.getElementById("totalReports").innerHTML=total;
        document.getElementById("pendingReports").innerHTML=pending;
        document.getElementById("progressReports").innerHTML=progress;
        document.getElementById("resolvedReports").innerHTML=resolved;

    });

}

// LOGOUT


function logoutUser() {

    auth.signOut()

        .then(function() {

            alert("Logged out successfully.");

            window.location.href = "index.html";

        })

        .catch(function(error) {

            alert(error.message);

        });

}