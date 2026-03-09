/**
 * Weather Dashboard - Charts.js
 * Chart.js integration for temperature and weather trends
 * 
 * Developer: Kabelo Kgosana
 * Location: Pretoria, South Africa
 * 
 * Updated for WeatherAPI.com
 */

// ================================
// Chart Configuration
// ================================

// Chart.js default configuration
Chart.defaults.color = '#a0aec0';
Chart.defaults.font.family = "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
Chart.defaults.font.size = 12;

// Chart color palette
const chartColors = {
    primary: '#4a90e2',
    primaryLight: 'rgba(74, 144, 226, 0.2)',
    secondary: '#f39c12',
    secondaryLight: 'rgba(243, 156, 18, 0.2)',
    success: '#48bb78',
    successLight: 'rgba(72, 187, 120, 0.2)',
    danger: '#fc8181',
    dangerLight: 'rgba(252, 129, 129, 0.2)',
    gridColor: 'rgba(160, 174, 192, 0.1)',
    textColor: '#a0aec0'
};

// ================================
// Chart Instances
// ================================
let temperatureChart = null;
let humidityChart = null;

// ================================
// DOM Elements
// ================================
const chartElements = {
    temperatureChart: document.getElementById('temperatureChart'),
    humidityChart: document.getElementById('humidityChart')
};

// ================================
// Utility Functions
// ================================

/**
 * Format date for chart labels from weatherapi.com date string
 * @param {string} dateStr - Date string from API (YYYY-MM-DD)
 * @returns {string} Formatted day name
 */
function formatChartDate(dateStr) {
    const date = new Date(dateStr);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[date.getDay()];
}

// ================================
// Temperature Chart
// ================================

/**
 * Create or update temperature chart
 * @param {Array} forecastData - Array of forecast data from weatherapi.com
 */
function createTemperatureChart(forecastData) {
    const ctx = chartElements.temperatureChart.getContext('2d');
    
    // Prepare data from weatherapi.com format
    const labels = forecastData.map(item => formatChartDate(item.date));
    const maxTemps = forecastData.map(item => Math.round(item.day.maxtemp_c));
    const minTemps = forecastData.map(item => Math.round(item.day.mintemp_c));
    const avgTemps = forecastData.map(item => Math.round(item.day.avgtemp_c));
    
    // Destroy existing chart
    if (temperatureChart) {
        temperatureChart.destroy();
    }
    
    // Create new chart
    temperatureChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Max Temp (°C)',
                    data: maxTemps,
                    borderColor: chartColors.danger,
                    backgroundColor: chartColors.dangerLight,
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointBackgroundColor: chartColors.danger,
                    pointBorderColor: '#1a2332',
                    pointBorderWidth: 2
                },
                {
                    label: 'Avg Temp (°C)',
                    data: avgTemps,
                    borderColor: chartColors.primary,
                    backgroundColor: chartColors.primaryLight,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointHoverRadius: 10,
                    pointBackgroundColor: chartColors.primary,
                    pointBorderColor: '#1a2332',
                    pointBorderWidth: 2
                },
                {
                    label: 'Min Temp (°C)',
                    data: minTemps,
                    borderColor: chartColors.success,
                    backgroundColor: chartColors.successLight,
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointBackgroundColor: chartColors.success,
                    pointBorderColor: '#1a2332',
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            weight: '500'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 35, 50, 0.95)',
                    titleColor: '#ffffff',
                    bodyColor: '#a0aec0',
                    borderColor: 'rgba(74, 144, 226, 0.3)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y}°C`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: chartColors.gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        padding: 10,
                        font: {
                            size: 12
                        }
                    }
                },
                y: {
                    grid: {
                        color: chartColors.gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        padding: 10,
                        callback: function(value) {
                            return value + '°C';
                        },
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// ================================
// Humidity Chart
// ================================

/**
 * Create or update humidity chart
 * @param {Array} forecastData - Array of forecast data from weatherapi.com
 */
function createHumidityChart(forecastData) {
    const ctx = chartElements.humidityChart.getContext('2d');
    
    // Prepare data from weatherapi.com format
    const labels = forecastData.map(item => formatChartDate(item.date));
    const humidity = forecastData.map(item => item.day.avghumidity);
    
    // Destroy existing chart
    if (humidityChart) {
        humidityChart.destroy();
    }
    
    // Create new chart
    humidityChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Humidity (%)',
                data: humidity,
                backgroundColor: function(context) {
                    const chart = context.chart;
                    const {ctx, chartArea} = chart;
                    if (!chartArea) {
                        return chartColors.primary;
                    }
                    const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
                    gradient.addColorStop(0, 'rgba(74, 144, 226, 0.3)');
                    gradient.addColorStop(1, 'rgba(74, 144, 226, 0.8)');
                    return gradient;
                },
                borderColor: chartColors.primary,
                borderWidth: 1,
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            weight: '500'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 35, 50, 0.95)',
                    titleColor: '#ffffff',
                    bodyColor: '#a0aec0',
                    borderColor: 'rgba(74, 144, 226, 0.3)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return `Humidity: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        padding: 10,
                        font: {
                            size: 12
                        }
                    }
                },
                y: {
                    min: 0,
                    max: 100,
                    grid: {
                        color: chartColors.gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        padding: 10,
                        callback: function(value) {
                            return value + '%';
                        },
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// ================================
// Update Charts Function
// ================================

/**
 * Update all charts with new forecast data
 * @param {Array} forecastData - Array of forecast data from weatherapi.com
 */
function updateCharts(forecastData) {
    if (!forecastData || forecastData.length === 0) {
        console.warn('No forecast data available for charts');
        return;
    }
    
    createTemperatureChart(forecastData);
    createHumidityChart(forecastData);
}

// ================================
// Export Functions
// ================================

// Export for use in other scripts
window.weatherCharts = {
    updateCharts,
    createTemperatureChart,
    createHumidityChart,
    temperatureChart,
    humidityChart
};

