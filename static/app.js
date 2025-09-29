// API Base URL
const API_BASE = '';

// DOM Elements
const loadingDiv = document.getElementById('loading');
const resultsDiv = document.getElementById('results');

// Show/hide loading spinner
function showLoading() {
    loadingDiv.classList.remove('hidden');
    resultsDiv.style.opacity = '0.5';
}

function hideLoading() {
    loadingDiv.classList.add('hidden');
    resultsDiv.style.opacity = '1';
}

// Generate multiplication table
async function generateTable() {
    const number = document.getElementById('number-input').value;
    
    if (!number || number < 1 || number > 100) {
        showError('Please enter a number between 1 and 100');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`/api/table/${number}`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate table');
        }
        
        displayTable(data);
        showSuccess(`Multiplication table for ${number} generated successfully!`);
        
    } catch (error) {
        showError(`Error: ${error.message}`);
    } finally {
        hideLoading();
    }
}

// Quick generate for example buttons
function quickGenerate(number) {
    document.getElementById('number-input').value = number;
    generateTable();
}

// Check API health
async function checkApiHealth() {
    const healthSpan = document.getElementById('api-health');
    healthSpan.textContent = 'Checking...';
    
    try {
        const response = await fetch('/api/health');
        const data = await response.json();
        
        if (response.ok && data.status === 'healthy') {
            healthSpan.innerHTML = '<span style="color: #27ae60;">✅ HEALTHY</span>';
        } else {
            healthSpan.innerHTML = '<span style="color: #e74c3c;">❌ UNHEALTHY</span>';
        }
    } catch (error) {
        healthSpan.innerHTML = '<span style="color: #e74c3c;">❌ ERROR</span>';
    }
}

// Display multiplication table
function displayTable(data) {
    const html = `
        <div class="table-container">
            <div class="table-header">
                <div class="table-title">📊 Multiplication Table for ${data.number}</div>
                <div class="table-info">${data.table.length} equations</div>
            </div>
            <div class="multiplication-table">
                ${data.table.map(item => `
                    <div class="table-row">
                        <strong>${item.equation}</strong>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    resultsDiv.innerHTML = html;
}

// Show error message
function showError(message) {
    const errorHtml = `
        <div class="error-message">
            <strong>❌ Error:</strong> ${message}
        </div>
    `;
    resultsDiv.innerHTML = errorHtml + resultsDiv.innerHTML;
    
    // Remove error after 5 seconds
    setTimeout(() => {
        const errorDiv = document.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.remove();
        }
    }, 5000);
}

// Show success message
function showSuccess(message) {
    const successHtml = `
        <div class="success-message">
            <strong>✅ Success:</strong> ${message}
        </div>
    `;
    resultsDiv.innerHTML = successHtml + resultsDiv.innerHTML;
    
    // Remove success message after 3 seconds
    setTimeout(() => {
        const successDiv = document.querySelector('.success-message');
        if (successDiv) {
            successDiv.remove();
        }
    }, 3000);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const focusedElement = document.activeElement;
        
        if (focusedElement.id === 'number-input') {
            generateTable();
        }
    }
});

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Check API health on load
    checkApiHealth();
    
    // Auto-generate a sample table
    setTimeout(() => {
        document.getElementById('number-input').value = '7';
        generateTable();
    }, 1000);
});