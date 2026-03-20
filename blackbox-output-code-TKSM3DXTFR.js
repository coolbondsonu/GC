// Global Variables
let chartData = [];
let projectStartDate;
let projectEndDate;
let zoomLevel = 1;
let showGrid = true;

// Color palette for tasks
const colorPalette = [
    { main: '#6366f1', gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' },
    { main: '#06b6d4', gradient: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)' },
    { main: '#10b981', gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)' },
    { main: '#f59e0b', gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)' },
    { main: '#ef4444', gradient: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)' },
    { main: '#8b5cf6', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)' },
    { main: '#ec4899', gradient: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)' },
    { main: '#14b8a6', gradient: 'linear-gradient(135deg, #14b8a6 0%, #2dd4bf 100%)' }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    generateChart();
});

// ========================================
// Main Chart Generation Function
// ========================================
function generateChart() {
    try {
        hideError();
        
        // Get project settings
        const projectName = document.getElementById('projectName