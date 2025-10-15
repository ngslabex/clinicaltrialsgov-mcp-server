document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('mcp-form');
    const resultsPanel = document.getElementById('results');

    form.addEventListener('submit', async (event) => {
        event.preventDefault(); // Prevent default form submission

        // Show loading state
        resultsPanel.innerHTML = '<p>Loading...</p>';

        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        console.log('Form Data:', data);

        // --- Mock Server Interaction ---
        // In a real scenario, you would use fetch() to send data to the MCP server.
        // For now, we'll simulate a server response.
        try {
            // Simulate a network delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Mock a successful response based on input
            const mockResponse = {
                status: 'Success',
                timestamp: new Date().toISOString(),
                requestParams: data,
                results: [
                    { id: 'STUDY-001', title: 'A Study on ' + (data.condition || 'a Condition'), status: 'Recruiting', location: data.location || 'USA' },
                    { id: 'STUDY-002', title: 'Interventional Trial for ' + (data.intervention || 'a Treatment'), status: 'Completed', location: data.location || 'Europe' }
                ]
            };

            // Uncomment the line below to simulate an error
            // throw new Error('Failed to connect to the server. Please check the connection.');

            // Render the successful response
            renderSuccess(mockResponse);

        } catch (error) {
            // Render an error message
            renderError(error.message);
        }
        // --- End of Mock Interaction ---
    });

    function renderSuccess(response) {
        resultsPanel.innerHTML = `
            <h3>Response Details</h3>
            <p><strong>Status:</strong> <span style="color: green;">${response.status}</span></p>
            <p><strong>Timestamp:</strong> ${response.timestamp}</p>
            <hr>
            <h4>Results Found: ${response.results.length}</h4>
        `;

        if (response.results.length > 0) {
            const resultList = document.createElement('ul');
            resultList.style.listStyleType = 'none';
            resultList.style.padding = '0';

            response.results.forEach(study => {
                const listItem = document.createElement('li');
                listItem.style.border = '1px solid #eee';
                listItem.style.padding = '15px';
                listItem.style.marginBottom = '10px';
                listItem.style.borderRadius = '5px';
                listItem.innerHTML = `
                    <strong>${study.title}</strong><br>
                    <small>ID: ${study.id} | Status: ${study.status} | Location: ${study.location}</small>
                `;
                resultList.appendChild(listItem);
            });
            resultsPanel.appendChild(resultList);
        } else {
            resultsPanel.innerHTML += '<p>No studies found matching the criteria.</p>';
        }
    }

    function renderError(errorMessage) {
        resultsPanel.innerHTML = `
            <h3>Error</h3>
            <p style="color: red;">${errorMessage}</p>
        `;
    }
});
