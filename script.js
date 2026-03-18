// TASK 1: Welcome Message (Only Once)
if (!sessionStorage.getItem("welcomeShown")) {
    alert("Welcome to Smart City Transport Portal");
    console.log("Welcome to Smart City Transport Portal");
    sessionStorage.setItem("welcomeShown", "true");
}

// TASK 2: Show Current Date & Time
function showDateTime() {
    let now = new Date();
    document.getElementById("datetime").innerHTML =
        "Current Date & Time: " + now.toLocaleString();
}
window.onload = showDateTime;

// TASK 3: Show Bus Routes
function showRoutes() {
    document.getElementById("routeDisplay").innerHTML =
        "<b>Available Routes:</b><br>Route 101: Central Station → City Mall<br>Route 202: Airport → Downtown";
}

// TASK 4: Ticket Fare Calculator
function calculateFare() {
    let stops = document.getElementById("stopsInput").value;
    let fare = stops * 5;
    document.getElementById("fareResult").innerHTML =
        "Total Fare: ₹" + fare;
}

// TASK 5: Bus Availability
function checkAvailability() {
    let hour = new Date().getHours();
    let message = "";
    if (hour >= 6 && hour <= 22) {
        message = "Bus Service is Available";
    } else {
        message = "Bus Service is Not Available (Night Hours)";
    }
    document.getElementById("availabilityResult").innerHTML = message;
}

// TASK 6: Store Bus Stops (Array)
let busStops = ["Central Station", "City Square", "City Mall", "Airport", "Downtown"];

function displayStops() {

    let list = `
    <div style="display:flex; justify-content:center;">
        <ul style="list-style-type:disc; padding-left:20px; margin:0; text-align:left;">
    `;

    for (let i = 0; i < busStops.length; i++) {
        list += "<li style='margin:8px 0;'>" + busStops[i] + "</li>";
    }

    list += "</ul></div>";

    document.getElementById("stopList").innerHTML = list;
}

// TASK 7: Search Bus Stop
function searchStop() {
    let input = document.getElementById("searchInput").value;
    let found = false;
    for (let i = 0; i < busStops.length; i++) {
        if (busStops[i].toLowerCase() === input.toLowerCase()) {
            found = true;
            break;
        }
    }
    if (found) {
        document.getElementById("searchResult").innerHTML = "Stop Found ✅";
    } else {
        document.getElementById("searchResult").innerHTML = "Stop Not Found ❌";
    }
}

// TASK 8: Display Route Details
function showRoute(routeNumber) {
    let details = "";
    if (routeNumber == 101) {
        details = "Central Station → City Square → City Mall";
    } else if (routeNumber == 202) {
        details = "Airport → Central Library → Downtown";
    } else {
        details = "Route Not Available";
    }
    document.getElementById("routeDetails").innerHTML = details;
}

// TASK 9: Delay Notification
function showDelay() {
    document.getElementById("delayBox").innerHTML =
        "⚠ Route 202 is Delayed by 20 minutes";
}

// TASK 10: Dynamic Schedule Table
function generateSchedule() {
    // Hide static tables
    document.getElementById("staticSchedule1").style.display = "none";
    document.getElementById("staticSchedule2").style.display = "none";
    let schedule = [
        {route:101, stop:"Central Station", arrival:"09:00", departure:"09:05"},
        {route:101, stop:"City Mall", arrival:"09:45", departure:"09:50"},
        {route:202, stop:"Airport", arrival:"10:00", departure:"10:05"},
        {route:202, stop:"Downtown", arrival:"10:45", departure:"10:50"}
    ];
    let table = "<table class='schedule'><tr><th>Route</th><th>Stop</th><th>Arrival</th><th>Departure</th></tr>";
    for (let i = 0; i < schedule.length; i++) {
        table += "<tr><td>" + schedule[i].route + "</td><td>" +
                 schedule[i].stop + "</td><td>" +
                 schedule[i].arrival + "</td><td>" +
                 schedule[i].departure + "</td></tr>";
    }
    table += "</table>";
    document.getElementById("dynamicSchedule").innerHTML = table;
}