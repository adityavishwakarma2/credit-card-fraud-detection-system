// Get references to forms and cards
const loginForm = document.getElementById('login-form');
const otpForm = document.getElementById('otp-form');
const loginFormCard = document.getElementById('login-form-card');
const otpFormCard = document.getElementById('otp-form-card');

// Variable to store the generated OTP
let generatedOtp;

// Handle login form submission
loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert('Please fill in both fields!');
    } else {
        // Generate a random 6-digit OTP
        generatedOtp = Math.floor(100000 + Math.random() * 900000);
        console.log(`Generated OTP: ${generatedOtp}`); // For debugging

        // Simulate sending the OTP to the user's email
        alert(`An OTP has been sent to your email: ${email}`);

        // Hide login form and show OTP form
        loginFormCard.style.display = 'none';
        otpFormCard.style.display = 'block';
    }
});

// Handle OTP form submission
otpForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const otp = document.getElementById('otp').value;

    if (otp == generatedOtp) {
        alert('OTP verified successfully! Redirecting to Dashboard.');

        // Redirect to the dashboard
        window.location.href = "dashboard.html";
    } else {
        alert('Invalid OTP. Please try again.');
    }
});
