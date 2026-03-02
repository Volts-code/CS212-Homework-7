console.log("Hello World!");

// Variables
const name = "Volts-code";
let hasDownloadedResume = false;

// Greeting
function showGreeting(name) {
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

function daysUntilDeadline(deadlineDate) {

    const currentDate = new Date();
    const projectDeadline = new Date(deadlineDate);

    const differenceInTime = projectDeadline - currentDate;

    const differenceInDays = Math.ceil(
        differenceInTime / (1000 * 60 * 60 * 24)
    );

    return differenceInDays;
}

document.addEventListener("DOMContentLoaded", function () {

    // Show
    const greetingElement = document.getElementById("greetingMessage");

    if (greetingElement) {
        greetingElement.textContent = showGreeting(name);
    }

    //Days Remaining
    const daysElement = document.getElementById("daysRemaining");

    if (daysElement) {
        const remainingDays = daysUntilDeadline("December 31, 2026");
        daysElement.textContent = remainingDays;
        console.log("Days until deadline:", remainingDays);
    }

});

// Resume Alert
const resumeButton = document.getElementById("downloadResume");

if (resumeButton) {
    resumeButton.addEventListener("click", function () {

        if (!hasDownloadedResume) {
            alert("Your resume is downloaded successfully!");
            hasDownloadedResume = true;
        }

    });
}