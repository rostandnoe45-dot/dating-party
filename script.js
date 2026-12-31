// DP - DATING PARTY
// Main JavaScript File

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Dating Party!");

    // Welcome message
    const joinButton = document.querySelector(".nav-btn");

    if (joinButton) {
        joinButton.addEventListener("click", function () {
            console.log("Welcome to DP!");
        });
    }

});
