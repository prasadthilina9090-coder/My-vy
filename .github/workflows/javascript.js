// Mock database - replace with your API endpoint
const database = [
    { id: 1, name: "John Doe", email: "john.doe@gmail.com", city: "London", role: "Developer" },
    { id: 2, name: "Jane Smith", email: "jane.smith@outlook.com", city: "New York", role: "Designer" },
    { id: 3, name: "Bob Johnson", email: "bob.johnson@yahoo.com", city: "London", role: "Manager" },
    { id: 4, name: "Alice Brown", email: "alice.brown@gmail.com", city: "Paris", role: "Developer" },
    { id: 5, name: "Charlie Wilson", email: "charlie.wilson@company.com", city: "Berlin", role: "Tester" },
    // Add more records...
];

let allResults = [...database];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateUrlDisplay();
    performSearchFromUrl();
});

// Get URL parameters
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        q: params.get('q') || '',
        field: params.get('field') || 'all'
    };
}

// Perform search from URL parameters
function performSearchFromUrl() {
    const { q, field } = getUrlParams();
    
    if (q) {
        document.getElementById('searchInput').value = q;
        document.getElementById('searchField').value = field;
        performSearch();
    }
}

// Main search function
function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const field = document.getElementById('searchField').value;
    
    if (!query) {
        showAllResults();
        return;
    }
    
    // Update URL
    const url = new URL(window.location);
    url.searchParams.set('q', query);
    url.searchParams.set('field', field);
    window.history.pushState({}, '', url);
    
    updateUrlDisplay();
    
    // Show loading
    document.getElementById('loading').style.display = 'block';
    document.getElementById('resultsList').innerHTML = '';
    document.getElementById('noResults').style.display = 'none';
    
    // Simulate API delay
    setTimeout(() => {
        let results = database.filter(item => {
            const searchValue = field === 'all' ? 
                JSON.stringify(item).toLowerCase() : 
                item[field]?.toLowerCase() || '';
            return searchValue.includes(query);
        });
        
        allResults = results;
        displayResults(results);
        document.getElementById('loading').style.display = 'none';
    }, 500);
}

// Display search results
function displayResults(results) {
    const resultsContainer = document.getElementById('resultsList');
    
    if (results.length === 0) {
        document.getElementById('noResults').style.display = 'block';
        return;
    }
    
    resultsContainer.innerHTML = results.map(item => `
        <div class="result-card">
            <div class="result-name">${item.name}</div>
            <div class="result-details">
                <div class="detail-item">
                    <div class="detail-label">Email</div>
                    ${item.email}
                </div>
                <div class="detail-item">
                    <div class="detail-label">City</div>
                    ${item.city}
                </div>
                <div class="detail-item">
                    <div class="detail-label">Role</div>
                    ${item.role}
                </div>
                <div class="detail-item">
                    <div class="detail-label">ID</div>
                    ${item.id}
                </div>
            </div>
        </div>
    `).join('');
}

// Show all results
function showAllResults() {
    const url = new URL(window.location);
    url.searchParams.delete('q');
    url.searchParams.delete('field');
    window.history.pushState({}, '', url);
    
    displayResults(database);
    updateUrlDisplay();
}

// Clear search
function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('searchField').value = 'all';
    showAllResults();
}

// Update URL display
function updateUrlDisplay() {
    document.getElementById('currentUrl').textContent = window.location.href;
}

// Copy URL to clipboard
function copyUrl() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = '✅ Copied!';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
}

// Listen for browser back/forward buttons
window.addEventListener('popstate', performSearchFromUrl);
