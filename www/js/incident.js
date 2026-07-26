
// INCIDENTS.JS
// Displays all submitted reports


let allReports = [];


// CHECK LOGIN


auth.onAuthStateChanged(function(user){

    if(user){

        console.log("Viewing reports as:", user.email);

        loadReports();

    }else{

        window.location.href = "index.html";

    }

});


// LOAD REPORTS


function loadReports(){

    const reportList = document.getElementById("reportList");

    reportList.innerHTML = "Loading reports...";

    db.collection("incident")

    .orderBy("createdAt","desc")

    .get()

    .then(function(snapshot){

        if(snapshot.empty){

            reportList.innerHTML = "<h3>No reports submitted yet.</h3>";

            return;

        }

        allReports = [];

        snapshot.forEach(function(doc){

            allReports.push(doc.data());

        });

        displayReports(allReports);

    })

    .catch(function(error){

        console.log(error);

        reportList.innerHTML = "<h3>Unable to load reports.</h3>";

    });

}


// DISPLAY REPORTS


function displayReports(reports){

    const reportList = document.getElementById("reportList");

    reportList.innerHTML = "";

    reports.forEach(function(report){

        const card = document.createElement("div");

        card.className = "card";

        let date = "No Date";

        if(report.createdAt){

            date = report.createdAt.toDate().toLocaleString();

        }

        card.innerHTML = `

<h3>${report.category}</h3>

${report.image ? `
<img
    src="${report.image}"
    width="100%"
    style="border-radius:10px;margin-bottom:10px;">
` : ""}

<p>${report.description}</p>

<p><strong><i class="fa-solid fa-user"></i> Reporter:</strong> ${report.email}</p>

<p><strong><i class="fa-solid fa-calendar-days"></i>Date:</strong> ${date}</p>

<p>
<strong>Status:</strong>
<span class="${getStatusClass(report.status)}">
${report.status}
</span>
</p>

<button onclick="openMap(${report.latitude}, ${report.longitude})">
<i class="fa-solid fa-map-location-dot"></i> View Location
</button>

`;
        reportList.appendChild(card);

    });

}

function getStatusClass(status){

    if(status === "Pending"){

        return "pending";

    }

    if(status === "In Progress"){

        return "progress";

    }

    if(status === "Resolved"){

        return "resolved";

    }

    return "";

}




// SEARCH REPORTS


const searchInput = document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        const keyword = this.value.toLowerCase();

        const filtered = allReports.filter(function(report){

            return (

                report.category.toLowerCase().includes(keyword) ||

                report.description.toLowerCase().includes(keyword)

            );

        });

        displayReports(filtered);

    });

}


// OPEN GOOGLE MAPS


function openMap(latitude, longitude){

    window.open(

        "https://www.google.com/maps?q=" + latitude + "," + longitude,

        "_blank"

    );

}



// FILTER REPORTS


const statusFilter = document.getElementById("statusFilter");

if(statusFilter){

    statusFilter.addEventListener("change", function(){

        const status = this.value;

        if(status === "All"){

            displayReports(allReports);

            return;

        }

        const filtered = allReports.filter(function(report){

            return report.status === status;

        });

        displayReports(filtered);

    });

}