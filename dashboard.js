// Get references to buttons and content container
const homeBtn = document.getElementById('home-btn');
const fraudCheckBtn = document.getElementById('fraud-check-btn');
const dashboardContent = document.getElementById('dashboard-content');

// Function to display the Home overview
function displayHomeOverview() {
    dashboardContent.innerHTML = `
        <div class="row align-items-center fade-in">
            <div class="col-md-6">
                <h1 class="mb-4 text-light text-start">"Security is not a product, but a process."  Bruce Schneier</h1>
                <h2 class="mb-4 text-light text-start">Welcome to the Credit Card Fraud Detection System</h2>
                <p class="lead text-light text-start">
                    Our mission is to provide secure financial transactions by identifying and preventing fraudulent activities. Here's an overview of what you can do on this dashboard:
                </p>
                <div class="mt-4 text-start">
                    <h3 class="text-warning">Overview of Fraud Check</h3>
                    <p class="text-light">
                        The Fraud Check section allows you to review suspicious transactions flagged by the system. Use this section to analyze data and mark transactions as safe or fraudulent.
                    </p>
                    <h3 class="text-warning">Overview of Transactions</h3>
                    <p class="text-light">
                        The Transactions section gives you access to all transaction records in the system, including completed, pending, and flagged transactions. Stay updated and ensure transparency across all financial activities.
                    </p>
                </div>
            </div>
            <div class="col-md-6 text-center">
                <img src="ccfd3.jpg" alt="Dashboard Illustration" class="img-fluid rounded shadow">
            </div>
        </div>
    `;
}

// Function to redirect to Fraud Check page
function redirectToFraudCheckPage() {
    window.location.href = "fraudcheck.html"; // Navigate to Fraud Check page
}

// Event Listeners for Navigation Buttons
homeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    displayHomeOverview();
});

fraudCheckBtn.addEventListener('click', (e) => {
    e.preventDefault();
    redirectToFraudCheckPage();
});

// Default: Load Home Overview on Page Load
displayHomeOverview();
