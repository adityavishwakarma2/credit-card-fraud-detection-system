document.addEventListener('DOMContentLoaded', () => {
    const fraudCheckForm = document.getElementById('fraud-check-form');
    const resultsContainer = document.createElement('div');
    resultsContainer.id = 'fraud-results';
    resultsContainer.className = 'mt-4 container-fluid'; // Use a fluid container for full width
    fraudCheckForm.parentElement.appendChild(resultsContainer);

    if (!fraudCheckForm) {
        console.error('Fraud Check form not found.');
        return;
    }

    fraudCheckForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Collect form values
        const transactionNumber = document.getElementById('transaction-number').value.trim();
        const creditCardNumber = document.getElementById('credit-card-number').value.trim();

        if (!transactionNumber || !creditCardNumber) {
            alert('Please fill out all fields.');
            return;
        }

        // File path for fraud data
        const csvFile = './fraud_status_file_100k.csv'; 

        try {
            // Fetch and parse CSV file
            const response = await fetch(csvFile);
            const csvText = await response.text();
            const parsedRows = parseCSV(csvText);

            // Display all rows for debugging
            console.log('Parsed Rows:', parsedRows);

            // Find matching records
            const matchingRow = findMatch(parsedRows, transactionNumber, creditCardNumber);

            // Display results
            displayResults(matchingRow);
        } catch (error) {
            console.error('Error fetching or processing file:', error);
            alert('Error fetching fraud status. Please try again.');
        }
    });

    // Parse CSV into objects with proper handling of quoted values
    function parseCSV(data) {
        const rows = data.split('\n').map(row => row.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/));
        const headers = rows.shift().map(header => header.trim());

        return rows
            .filter(row => row.length === headers.length)
            .map(row =>
                row.reduce((acc, value, index) => {
                    acc[headers[index]] = value.replace(/(^"|"$)/g, '').trim(); // Remove quotes and trim
                    return acc;
                }, {})
            );
    }

    // Find a matching record
    function findMatch(rows, transactionNumber, creditCardNumber) {
        return rows.find(row =>
            row.trans_num === transactionNumber && row.cc_num === creditCardNumber
        );
    }

    // Display results
    function displayResults(matchingRow) {
        resultsContainer.innerHTML = ''; // Clear previous results

        if (!matchingRow) {
            resultsContainer.innerHTML =
                '<div class="alert alert-danger text-center">No matching records found.</div>';
            return;
        }

        // Create a table for the result
        const table = document.createElement('table');
        table.className = 'table table-bordered table-striped w-100'; // Full width

        // Generate a vertical table layout
        const tbody = document.createElement('tbody');

        for (const [key, value] of Object.entries(matchingRow)) {
            const row = document.createElement('tr');
            const keyCell = document.createElement('th');
            const valueCell = document.createElement('td');

            keyCell.textContent = key.replace(/_/g, ' ').toUpperCase(); // Format key
            keyCell.style.width = '30%'; // Make key column smaller
            valueCell.textContent = value || 'N/A';

            row.appendChild(keyCell);
            row.appendChild(valueCell);
            tbody.appendChild(row);
        }

        table.appendChild(tbody);
        resultsContainer.appendChild(table);

        // Ensure the results are centered horizontally
        resultsContainer.style.margin = '0 auto';
    }
});
