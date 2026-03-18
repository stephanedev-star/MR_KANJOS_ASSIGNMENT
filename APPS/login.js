// Simple front-end check (for example/demo only)
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent real form submission

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const feedback = document.getElementById('feedback');

    // Example validation (replace with real server logic)
    if (email === "" || password === "") {
        feedback.textContent = "Please fill in all fields.";
        return;
    }

    // Dummy credentials for demo
    const validEmail = "user@example.com";
    const validPass = "securePass123";

    // Check credentials
    if (email === validEmail && password === validPass) {
        feedback.style.color = "green";
        feedback.textContent = "Login successful! Redirecting...";
        // In a real app you would redirect to the dashboard
        setTimeout(() => { window.location.href = "dashboard.html"; }, 1000);
    } else {
        feedback.style.color = "#d00";
        feedback.textContent = "Invalid email or password.";
    }
});
