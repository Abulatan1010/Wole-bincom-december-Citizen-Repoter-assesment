
// REPORT.JS
// Handles creating and submitting reports

// Check Login Status


let currentUser = null;

auth.onAuthStateChanged(function (user) {

    if (user) {

        currentUser = user;

        console.log("Logged in as:", currentUser.email);

    } else {

        alert("Please login first.");

        window.location.href = "index.html";

    }

});


// Variables


let latitude = "";
let longitude = "";
let imageURL = "";


// Get Current Location


const locationBtn = document.getElementById("locationBtn");

locationBtn.addEventListener("click", function () {

    if (!navigator.geolocation) {

        alert("Geolocation is not supported.");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        function (position) {

            latitude = position.coords.latitude;
            longitude = position.coords.longitude;

            document.getElementById("locationText").innerHTML =
                "Latitude: " + latitude +
                "<br>Longitude: " + longitude;

        },

        function (error) {

            console.log(error);

            alert("Unable to get your location.");

        }

    );

});


// Upload Photo


// const photoInput = document.getElementById("photo");

// photoInput.addEventListener("change", function () {

//     const file = photoInput.files[0];

//     if (!file) return;

//     const fileName = Date.now() + "_" + file.name;

//     const storageRef = storage.ref("incidentPhotos/" + fileName);

//     storageRef.put(file)

//     .then(function(snapshot){

//         return snapshot.ref.getDownloadURL();

//     })

//     .then(function(url){

//         imageURL = url;

//         alert("Photo uploaded successfully!");

//     })

//     .catch(function(error){

//         console.log(error);

//         alert(error.message);

//     });

// });




// Submit Report


const submitBtn = document.getElementById("submitReport");

submitBtn.addEventListener("click", function () {

    if (!currentUser) {

        alert("Please wait... User session is loading.");

        return;

    }

    const category = document.getElementById("category").value.trim();
    const description = document.getElementById("description").value.trim();

    if (category === "" || description === "") {

        alert("Please complete all fields.");

        return;

    }

    if (latitude === "" || longitude === "") {

        alert("Please get your location first.");

        return;

    }

    const report = {

        userID: currentUser.uid,
        email: currentUser.email,
        category: category,
        description: description,
        latitude: latitude,
        longitude: longitude,
        image: imageURL,
        status: "Pending",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()

    };

    console.log(report);

    db.collection("incident")

        .add(report)

        .then(function () {

            alert("Incident submitted successfully!");

            window.location.href = "dashboard.html";

        })

        .catch(function (error) {

            console.log("Error:", error);

            alert(error.message);

        });

});