"use strict";
window.login = function () {
    const id = document.getElementById('studentId').value;
    const pass = document.getElementById('password').value;
    // Demo credentials
    if (id === "1SB22CS038" && pass === "19082004") {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('mainApp').style.display = 'block';
    }
    else {
        document.getElementById('loginError').innerText = "Invalid credentials!";
    }
};
window.showSection = function (section, btn) {
    document.getElementById('courses').style.display = 'none';
    document.getElementById('video').style.display = 'none';
    document.getElementById('quiz').style.display = 'none';
    document.getElementById(section).style.display = 'block';
    // Remove active from all buttons
    const buttons = document.querySelectorAll("nav button");
    buttons.forEach(b => b.classList.remove("active"));
    // Add active to clicked button
    btn.classList.add("active");
};
window.enroll = function () {
    alert("Enrolled successfully!");
};
window.trackProgress = function (video) {
    const percent = Math.floor((video.currentTime / video.duration) * 100);
    document.getElementById('progress').innerText = percent.toString();
    document.getElementById('bar').style.width = percent + "%";
};
window.checkAnswer = function (answer) {
    if (answer === 'Framework') {
        document.getElementById('result').innerText = "✅ Correct!";
    }
    else {
        document.getElementById('result').innerText = "❌ Wrong!";
    }
};
window.simulateProgress = function () {
    let percent = 0;
    const interval = setInterval(() => {
        if (percent >= 100) {
            clearInterval(interval);
        }
        else {
            percent += 5;
            document.getElementById('progress').innerText = percent.toString();
            document.getElementById('bar').style.width = percent + "%";
        }
    }, 500);
};
