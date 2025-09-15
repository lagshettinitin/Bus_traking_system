// Mock data for the application
const mockData = {
    drivers: {
        '3434': { id: '3434', password: 'pass123', name: 'John Smith', route: 'Route A' },
        '123': { id: '123', password: 'driver123', name: 'John Smith', route: 'Route A' },
        '456': { id: '456', password: 'driver456', name: 'Sarah Johnson', route: 'Route B' },
        '789': { id: '789', password: 'driver789', name: 'Mike Wilson', route: 'Route C' }
    },
    routes: {
        'Route A': {
            name: 'Solapur to Pandharpur',
            stops: [
                { name: 'Solapur City', time: '00:00', status: 'departed' },
                { name: 'Mohol', time: '00:15', status: 'next' },
                { name: 'Pandharpur', time: '00:30', status: 'upcoming' }
            ],
            busStatus: 'running',
            eta: 5
        },
        'Route B': {
            name: 'Solapur to Barshi',
            stops: [
                { name: 'Solapur City', time: '00:00', status: 'departed' },
                { name: 'Kurnur', time: '00:20', status: 'next' },
                { name: 'Barshi', time: '00:40', status: 'upcoming' }
            ],
            busStatus: 'delayed',
            eta: 12
        },
        'Route C': {
            name: 'Solapur to Akalkot',
            stops: [
                { name: 'Solapur City', time: '00:00', status: 'departed' },
                { name: 'Takli', time: '00:25', status: 'next' },
                { name: 'Akalkot', time: '00:50', status: 'upcoming' }
            ],
            busStatus: 'running',
            eta: 8
        },
        'Route D': {
            name: 'Pandharpur to Barshi',
            stops: [
                { name: 'Pandharpur', time: '00:00', status: 'departed' },
                { name: 'Mangalwedha', time: '00:20', status: 'next' },
                { name: 'Barshi', time: '00:45', status: 'upcoming' }
            ],
            busStatus: 'running',
            eta: 15
        }
    },
    buses: {
        '123': {
            id: '123',
            route: 'Route A',
            currentStop: 'Solapur City',
            nextStop: 'Mohol',
            status: 'running',
            lastUpdate: new Date(),
            driver: 'Rajesh Kumar',
            capacity: 45,
            eta: 5
        },
        '456': {
            id: '456',
            route: 'Route B',
            currentStop: 'Solapur City',
            nextStop: 'Kurnur',
            status: 'delayed',
            lastUpdate: new Date(),
            driver: 'Suresh Patil',
            capacity: 50,
            eta: 12
        },
        '789': {
            id: '789',
            route: 'Route C',
            currentStop: 'Solapur City',
            nextStop: 'Takli',
            status: 'running',
            lastUpdate: new Date(),
            driver: 'Amit Desai',
            capacity: 40,
            eta: 8
        },
        '101': {
            id: '101',
            route: 'Route A',
            currentStop: 'Mohol',
            nextStop: 'Pandharpur',
            status: 'running',
            lastUpdate: new Date(),
            driver: 'Vikram Singh',
            capacity: 45,
            eta: 15
        },
        '202': {
            id: '202',
            route: 'Route B',
            currentStop: 'Kurnur',
            nextStop: 'Barshi',
            status: 'running',
            lastUpdate: new Date(),
            driver: 'Prakash Joshi',
            capacity: 50,
            eta: 20
        },
        '303': {
            id: '303',
            route: 'Route C',
            currentStop: 'Takli',
            nextStop: 'Akalkot',
            status: 'stopped',
            lastUpdate: new Date(),
            driver: 'Nitin Sharma',
            capacity: 40,
            eta: 0
        },
        '404': {
            id: '404',
            route: 'Route D',
            currentStop: 'Pandharpur',
            nextStop: 'Mangalwedha',
            status: 'running',
            lastUpdate: new Date(),
            driver: 'Ravi Gupta',
            capacity: 35,
            eta: 10
        },
        '505': {
            id: '505',
            route: 'Route A',
            currentStop: 'Pandharpur',
            nextStop: 'Solapur City',
            status: 'delayed',
            lastUpdate: new Date(),
            driver: 'Sunil Agarwal',
            capacity: 45,
            eta: 25
        }
    }
};

// Global state
let currentDriver = null;
let currentRoute = null;
let emergencyTimeout = null;
let map = null;
let busMarkers = [];
let tripStarted = false;
let tripStartTime = null;
let tripDurationInterval = null;

// Page navigation functions
function showPage(pageId) {
    console.log('Showing page:', pageId);
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
}

function showDriverHome() {
    console.log('Switching to Driver Home page');
    // Initialize driver without login
    initializeDriver();
    showPage('driverHome');
    document.querySelector('.nav-btn[onclick="showDriverHome()"]').classList.add('active');
}

function showUserHome() {
    console.log('Switching to User Home page');
    // First hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        console.log('Hiding page:', page.id);
    });
    
    // Show the user home page
    const userPage = document.getElementById('userHome');
    if (userPage) {
        userPage.classList.add('active');
        console.log('Showing user home page');
        
        // Initialize map when switching to user page
        setTimeout(() => {
            initializeMap();
        }, 100);
    } else {
        console.error('User home page not found!');
    }
    
    // Update navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const userBtn = document.querySelector('.nav-btn[onclick="showUserHome()"]');
    if (userBtn) {
        userBtn.classList.add('active');
        console.log('User button activated');
    }
}

// Driver functionality (no login required)
function initializeDriver() {
    // Set a default driver for demo purposes
    currentDriver = {
        busNumber: '3434',
        name: 'John Smith',
        route: 'Route A'
    };
    
    // Reset trip state
    tripStarted = false;
    tripStartTime = null;
    
    // Clear any existing timer
    if (tripDurationInterval) {
        clearInterval(tripDurationInterval);
        tripDurationInterval = null;
    }
    
    // Reset button visibility
    document.getElementById('startTripBtn').style.display = 'flex';
    document.getElementById('nextStopBtn').style.display = 'none';
    document.getElementById('stopTripBtn').style.display = 'none';
    
    // Hide trip duration and start time
    document.getElementById('tripTimeItem').style.display = 'none';
    document.getElementById('tripStartTimeItem').style.display = 'none';
    
    // Update driver homepage with current info
    updateDriverHomepage();
}


function updateDriverHomepage() {
    if (!currentDriver) return;
    
    const busInfo = mockData.buses[currentDriver.busNumber];
    if (busInfo) {
        document.getElementById('currentBusNumber').textContent = `Bus #${currentDriver.busNumber}`;
        document.getElementById('currentRoute').textContent = busInfo.route;
        document.getElementById('currentStop').textContent = busInfo.currentStop;
        document.getElementById('nextStop').textContent = busInfo.nextStop;
        
        // Update trip status based on trip state
        let statusText, statusClass;
        
        if (tripStarted) {
            if (busInfo.status === 'running') {
                statusText = 'Trip Active';
                statusClass = 'started';
            } else if (busInfo.status === 'delayed') {
                statusText = 'Trip Active (Delayed)';
                statusClass = 'delayed';
            } else {
                statusText = 'Trip Active';
                statusClass = 'started';
            }
        } else {
            if (busInfo.status === 'completed') {
                statusText = 'Trip Ended';
                statusClass = 'completed';
            } else {
                statusText = 'Not Started';
                statusClass = 'parked';
            }
        }
        
        document.getElementById('tripStatus').textContent = statusText;
        document.getElementById('tripStatus').className = `status-${statusClass}`;
        
        // Update start time display
        if (tripStartTime) {
            document.getElementById('tripStartTimeDisplay').textContent = tripStartTime.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
        }
    }
}

// Driver action functions
function startTrip() {
    if (!currentDriver) return;
    
    tripStarted = true;
    tripStartTime = new Date();
    
    // Update button visibility
    document.getElementById('startTripBtn').style.display = 'none';
    document.getElementById('nextStopBtn').style.display = 'flex';
    document.getElementById('stopTripBtn').style.display = 'flex';
    
    // Show trip duration and start time
    document.getElementById('tripTimeItem').style.display = 'flex';
    document.getElementById('tripStartTimeItem').style.display = 'flex';
    
    // Update trip status
    const busInfo = mockData.buses[currentDriver.busNumber];
    if (busInfo) {
        busInfo.status = 'running';
        updateDriverHomepage();
    }
    
    // Start trip duration timer
    startTripDurationTimer();
    
    // Show location popup
    showLocationPopup();
    
    // Show notification
    showNotification('Trip started! Location tracking is now active.', 'success');
}

function showLocationPopup() {
    const popup = document.getElementById('locationPopup');
    const busInfo = mockData.buses[currentDriver.busNumber];
    
    if (busInfo) {
        // Update popup content
        document.getElementById('currentLocationName').textContent = busInfo.currentStop;
        document.getElementById('tripStartTime').textContent = tripStartTime.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        document.getElementById('tripRouteName').textContent = busInfo.route;
        document.getElementById('tripBusNumber').textContent = `Bus #${currentDriver.busNumber}`;
    }
    
    popup.style.display = 'flex';
}

function closeLocationPopup() {
    const popup = document.getElementById('locationPopup');
    popup.style.display = 'none';
}

function stopTripFromPopup() {
    closeLocationPopup();
    stopTrip();
}

function startTripDurationTimer() {
    if (tripDurationInterval) {
        clearInterval(tripDurationInterval);
    }
    
    tripDurationInterval = setInterval(() => {
        if (tripStarted && tripStartTime) {
            const now = new Date();
            const duration = now - tripStartTime;
            const minutes = Math.floor(duration / 60000);
            const seconds = Math.floor((duration % 60000) / 1000);
            
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            document.getElementById('tripDuration').textContent = timeString;
        }
    }, 1000);
}

function showTripEndPopup(currentStopName) {
    const popup = document.getElementById('locationPopup');
    
    // Update popup content for trip end
    document.querySelector('.popup-header h3').textContent = 'Trip Completed';
    document.getElementById('currentLocationName').textContent = currentStopName;
    document.getElementById('tripStartTime').textContent = tripStartTime ? tripStartTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    }) : 'N/A';
    document.getElementById('tripRouteName').textContent = currentDriver.route;
    document.getElementById('tripBusNumber').textContent = `Bus #${currentDriver.busNumber}`;
    
    // Update popup actions
    const popupActions = document.querySelector('.popup-actions');
    popupActions.innerHTML = `
        <button class="popup-btn continue-btn" onclick="closeLocationPopup()">
            <i class="fas fa-check"></i>
            OK
        </button>
    `;
    
    popup.style.display = 'flex';
}

function updateNextStop() {
    if (!currentDriver) return;
    
    const busInfo = mockData.buses[currentDriver.busNumber];
    if (busInfo) {
        // Simulate updating to next stop
        const route = mockData.routes[busInfo.route];
        const currentIndex = route.stops.findIndex(stop => stop.name === busInfo.currentStop);
        
        if (currentIndex < route.stops.length - 1) {
            // Update current stop
            busInfo.currentStop = route.stops[currentIndex + 1].name;
            route.stops[currentIndex + 1].status = 'departed';
            
            // Update next stop
            if (currentIndex + 2 < route.stops.length) {
                busInfo.nextStop = route.stops[currentIndex + 2].name;
                route.stops[currentIndex + 2].status = 'next';
            } else {
                busInfo.nextStop = 'Final Stop';
            }
            
            // Update last update time
            busInfo.lastUpdate = new Date();
            
            // Update UI
            updateDriverHomepage();
            
            // Show notification
            showNotification(`Arrived at ${busInfo.currentStop}`, 'success');
            
            // Simulate real-time update to user app
            simulateUserUpdate();
        } else {
            showNotification('Already at final stop', 'info');
        }
    }
}

function stopTrip() {
    if (!currentDriver) return;
    
    const busInfo = mockData.buses[currentDriver.busNumber];
    if (busInfo) {
        // Get current stop name before changing status
        const currentStopName = busInfo.currentStop;
        
        busInfo.status = 'completed';
        busInfo.currentStop = 'Trip Ended';
        busInfo.nextStop = 'N/A';
        
        // Reset trip state
        tripStarted = false;
        tripStartTime = null;
        
        // Stop trip duration timer
        if (tripDurationInterval) {
            clearInterval(tripDurationInterval);
            tripDurationInterval = null;
        }
        
        // Hide trip duration and start time
        document.getElementById('tripTimeItem').style.display = 'none';
        document.getElementById('tripStartTimeItem').style.display = 'none';
        
        // Update button visibility
        document.getElementById('startTripBtn').style.display = 'flex';
        document.getElementById('nextStopBtn').style.display = 'none';
        document.getElementById('stopTripBtn').style.display = 'none';
        
        // Update UI
        updateDriverHomepage();
        
        // Show trip end popup
        showTripEndPopup(currentStopName);
        
        // Show confirmation
        showNotification(`Trip ended at ${currentStopName}! Location tracking stopped.`, 'success');
        
        // Simulate user notification
        setTimeout(() => {
            showEmergencyNotification(`Bus service completed. Trip ended at ${currentStopName}.`);
        }, 1000);
    }
}

function reportEmergency() {
    if (!currentDriver) return;
    
    const busInfo = mockData.buses[currentDriver.busNumber];
    if (busInfo) {
        busInfo.status = 'emergency';
        
        // Update UI
        updateDriverHomepage();
        
        // Show emergency form (simplified)
        const emergencyType = prompt('Emergency type:\n1. Breakdown\n2. Driver Change\n3. Accident\n4. Other\n\nEnter number (1-4):');
        const emergencyTypes = ['Breakdown', 'Driver Change', 'Accident', 'Other'];
        const selectedType = emergencyTypes[parseInt(emergencyType) - 1] || 'Emergency';
        
        showNotification(`Emergency reported: ${selectedType}`, 'error');
        
        // Simulate user notification
        setTimeout(() => {
            showEmergencyNotification(`Service Alert: ${selectedType} reported for Bus #${currentDriver.busNumber}`);
        }, 1000);
    }
}

function logout() {
    currentDriver = null;
    showPage('userHome');
    showNotification('Switched to User view', 'info');
}

// User functionality
function searchRoute() {
    const fromLocation = document.getElementById('fromLocation').value;
    const toLocation = document.getElementById('toLocation').value;
    
    if (!fromLocation || !toLocation) {
        showNotification('Please select both starting point and destination', 'error');
        return;
    }
    
    if (fromLocation === toLocation) {
        showNotification('Starting point and destination cannot be the same', 'error');
        return;
    }
    
    // Find matching route
    const route = findRoute(fromLocation, toLocation);
    if (route) {
        currentRoute = route;
        
        // Show available buses for this route
        const availableBuses = Object.values(mockData.buses).filter(bus => 
            bus.route === route.name
        );
        
        if (availableBuses.length > 0) {
            showNotification(`Found ${availableBuses.length} bus(es) for this route`, 'success');
            displayBuses(availableBuses, route);
            document.getElementById('allBusesSection').style.display = 'flex';
        } else {
            showNotification('No buses currently available for this route', 'error');
        }
        
        showRouteDetails(route);
    } else {
        showNotification('No direct route found. Please try different locations.', 'error');
    }
}

function findRoute(from, to) {
    // Simple route matching logic for Solapur area
    const routeMap = {
        'solapur-city-pandharpur': 'Route A',
        'pandharpur-solapur-city': 'Route A',
        'solapur-city-barshi': 'Route B',
        'barshi-solapur-city': 'Route B',
        'solapur-city-akalkot': 'Route C',
        'akalkot-solapur-city': 'Route C',
        'pandharpur-barshi': 'Route D',
        'barshi-pandharpur': 'Route D'
    };
    
    const key = `${from}-${to}`;
    const routeName = routeMap[key];
    
    if (routeName && mockData.routes[routeName]) {
        return {
            name: routeName,
            ...mockData.routes[routeName]
        };
    }
    
    return null;
}

function showRouteDetails(route) {
    // Update route details page
    document.getElementById('routeName').textContent = `${route.name}: ${route.stops[0].name} to ${route.stops[route.stops.length - 1].name}`;
    document.getElementById('busStatus').textContent = route.busStatus;
    document.getElementById('busStatus').className = `status-${route.busStatus}`;
    document.getElementById('etaTime').textContent = `${route.eta} minutes`;
    
    // Update stops list
    const stopsList = document.querySelector('.stops-list');
    const stopsHTML = route.stops.map((stop, index) => {
        let statusClass = '';
        let timeText = '';
        
        if (stop.status === 'departed') {
            statusClass = 'current';
            timeText = 'Departed 2 min ago';
        } else if (stop.status === 'next') {
            statusClass = 'next';
            timeText = `Arriving in ${route.eta} min`;
        } else {
            timeText = `Arriving in ${route.eta + (index * 3)} min`;
        }
        
        return `
            <div class="stop-item ${statusClass}">
                <div class="stop-marker"></div>
                <div class="stop-info">
                    <span class="stop-name">${stop.name}</span>
                    <span class="stop-time">${timeText}</span>
                </div>
            </div>
        `;
    }).join('');
    
    stopsList.innerHTML = `
        <h3>Stops</h3>
        ${stopsHTML}
    `;
    
    showPage('routeDetails');
}

function goBack() {
    showPage('userHome');
}

function showAllBuses() {
    const fromLocation = document.getElementById('fromLocation').value;
    const toLocation = document.getElementById('toLocation').value;
    
    if (!fromLocation || !toLocation) {
        showNotification('Please select both starting point and destination first', 'error');
        return;
    }
    
    // Find matching route
    const route = findRoute(fromLocation, toLocation);
    if (!route) {
        showNotification('No buses available for this route', 'error');
        return;
    }
    
    // Filter buses for the selected route
    const availableBuses = Object.values(mockData.buses).filter(bus => 
        bus.route === route.name
    );
    
    // Display buses
    displayBuses(availableBuses, route);
    
    // Show buses section
    document.getElementById('allBusesSection').style.display = 'flex';
}

function displayBuses(buses, route) {
    const busesList = document.getElementById('busesList');
    
    if (buses.length === 0) {
        busesList.innerHTML = `
            <div class="no-buses">
                <i class="fas fa-bus"></i>
                <h4>No Buses Available</h4>
                <p>No buses are currently running on this route. Please try again later.</p>
            </div>
        `;
        return;
    }
    
    const busesHTML = buses.map(bus => `
        <div class="bus-card">
            <div class="bus-header">
                <div class="bus-number">Bus #${bus.id}</div>
                <div class="bus-status ${bus.status}">${bus.status.charAt(0).toUpperCase() + bus.status.slice(1)}</div>
            </div>
            <div class="bus-route">${route.name}</div>
            <div class="bus-info">
                <div class="bus-info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${bus.currentStop}</span>
                </div>
                <div class="bus-info-item">
                    <i class="fas fa-flag-checkered"></i>
                    <span>${bus.nextStop}</span>
                </div>
                <div class="bus-info-item">
                    <i class="fas fa-user"></i>
                    <span>${bus.driver}</span>
                </div>
                <div class="bus-info-item">
                    <i class="fas fa-users"></i>
                    <span>${bus.capacity} seats</span>
                </div>
            </div>
            <div class="bus-eta">
                <span class="eta-label">Next Arrival:</span>
                <span class="eta-time">${bus.eta} min</span>
            </div>
        </div>
    `).join('');
    
    busesList.innerHTML = busesHTML;
}

function hideAllBuses() {
    document.getElementById('allBusesSection').style.display = 'none';
}

function showFavorites() {
    showNotification('Showing favorite routes', 'info');
    // In a real app, this would show saved favorite routes
}

// Emergency notification system
function showEmergencyNotification(message) {
    const notification = document.getElementById('emergencyNotification');
    const messageElement = document.getElementById('emergencyMessage');
    
    messageElement.textContent = message;
    notification.style.display = 'flex';
    
    // Auto-hide after 10 seconds
    if (emergencyTimeout) {
        clearTimeout(emergencyTimeout);
    }
    
    emergencyTimeout = setTimeout(() => {
        notification.style.display = 'none';
    }, 10000);
}

// Simulate real-time updates to user app
function simulateUserUpdate() {
    // This would normally be a WebSocket or API call
    // For demo purposes, we'll just show a notification
    setTimeout(() => {
        showNotification('Bus location updated', 'info');
    }, 2000);
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        z-index: 1001;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    // Add animation keyframes if not exists
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle',
        warning: 'exclamation-triangle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        info: '#2196F3',
        warning: '#ff9800'
    };
    return colors[type] || '#2196F3';
}

// Map initialization
function initializeMap() {
    if (map) {
        map.remove();
    }
    
    // Initialize map centered on Solapur, Maharashtra
    map = L.map('map').setView([17.6599, 75.9064], 11); // Solapur coordinates
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add bus stops
    addBusStops();
    
    // Add bus markers
    addBusMarkers();
}

// Add bus stops to the map
function addBusStops() {
    const busStops = [
        { name: 'Solapur City', lat: 17.6599, lng: 75.9064, id: 'solapur-city' },
        { name: 'Pandharpur', lat: 17.6792, lng: 75.3309, id: 'pandharpur' },
        { name: 'Barshi', lat: 18.2347, lng: 75.6927, id: 'barshi' },
        { name: 'Akalkot', lat: 17.5256, lng: 76.2056, id: 'akalkot' },
        { name: 'Karmala', lat: 18.4078, lng: 75.1931, id: 'karmala' },
        { name: 'Mohol', lat: 17.8167, lng: 75.6667, id: 'mohol' },
        { name: 'Mangalwedha', lat: 17.5167, lng: 75.4500, id: 'mangalwedha' },
        { name: 'Sangola', lat: 17.4333, lng: 75.2000, id: 'sangola' },
        { name: 'Kurnur', lat: 17.7500, lng: 75.8500, id: 'kurnur' },
        { name: 'Takli', lat: 17.6000, lng: 75.7500, id: 'takli' }
    ];
    
    busStops.forEach(stop => {
        const marker = L.marker([stop.lat, stop.lng])
            .addTo(map)
            .bindPopup(`
                <div style="text-align: center;">
                    <strong>${stop.name}</strong><br>
                    <small>Bus Stop</small>
                </div>
            `);
        
        // Add custom bus stop icon
        marker.setIcon(L.divIcon({
            className: 'bus-stop-icon',
            html: '<div class="bus-stop-marker"><i class="fas fa-map-marker-alt"></i></div>',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        }));
    });
}

// Add bus markers to the map
function addBusMarkers() {
    // Clear existing bus markers
    busMarkers.forEach(marker => map.removeLayer(marker));
    busMarkers = [];
    
    // Add bus markers for each active bus
    Object.values(mockData.buses).forEach(bus => {
        if (bus.status !== 'completed') {
            const busIcon = L.divIcon({
                className: 'bus-marker',
                html: `<div class="bus-marker-icon ${bus.status}"><i class="fas fa-bus"></i></div>`,
                iconSize: [25, 25],
                iconAnchor: [12, 12]
            });
            
            // Get coordinates for current stop (simplified)
            const coordinates = getStopCoordinates(bus.currentStop);
            const marker = L.marker(coordinates, { icon: busIcon })
                .addTo(map)
                .bindPopup(`
                    <div style="text-align: center;">
                        <strong>Bus #${bus.id}</strong><br>
                        <small>Status: ${bus.status}</small><br>
                        <small>Current: ${bus.currentStop}</small>
                    </div>
                `);
            
            busMarkers.push(marker);
        }
    });
}

// Get coordinates for a stop name
function getStopCoordinates(stopName) {
    const stopCoords = {
        'Solapur City': [17.6599, 75.9064],
        'Pandharpur': [17.6792, 75.3309],
        'Barshi': [18.2347, 75.6927],
        'Akalkot': [17.5256, 76.2056],
        'Karmala': [18.4078, 75.1931],
        'Mohol': [17.8167, 75.6667],
        'Mangalwedha': [17.5167, 75.4500],
        'Sangola': [17.4333, 75.2000],
        'Kurnur': [17.7500, 75.8500],
        'Takli': [17.6000, 75.7500]
    };
    return stopCoords[stopName] || [17.6599, 75.9064]; // Default to Solapur City
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set up event listeners
    document.getElementById('fromLocation').addEventListener('change', function() {
        // Auto-populate destination options based on available routes
        updateDestinationOptions();
    });
    
    // Initialize with user home page by default
    console.log('Initializing app with User Home page');
    
    // The User page is already set as active in HTML, so we just need to ensure navigation is correct
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const userBtn = document.querySelector('.nav-btn[onclick="showUserHome()"]');
    if (userBtn) {
        userBtn.classList.add('active');
        console.log('User button set as active');
    }
    
    // Initialize map when user page is shown
    setTimeout(() => {
        initializeMap();
    }, 100);
    
    // Simulate some initial data updates
    setInterval(() => {
        updateETA();
        // Update bus markers on map
        if (map) {
            addBusMarkers();
        }
    }, 30000); // Update every 30 seconds
});

function updateDestinationOptions() {
    const fromLocation = document.getElementById('fromLocation').value;
    const toLocationSelect = document.getElementById('toLocation');
    
    // Reset options
    toLocationSelect.innerHTML = '<option value="">To</option>';
    
    if (fromLocation) {
        // Add available destinations based on selected starting point
        const availableDestinations = {
            'solapur-city': ['pandharpur', 'barshi', 'akalkot', 'mohol', 'kurnur', 'takli'],
            'pandharpur': ['solapur-city', 'barshi', 'mangalwedha', 'sangola'],
            'barshi': ['solapur-city', 'pandharpur', 'karmala', 'mohol'],
            'akalkot': ['solapur-city', 'takli', 'kurnur'],
            'karmala': ['barshi', 'mohol'],
            'mohol': ['solapur-city', 'barshi', 'karmala', 'kurnur'],
            'mangalwedha': ['pandharpur', 'sangola'],
            'sangola': ['pandharpur', 'mangalwedha'],
            'kurnur': ['solapur-city', 'akalkot', 'mohol', 'takli'],
            'takli': ['solapur-city', 'akalkot', 'kurnur']
        };
        
        const destinations = availableDestinations[fromLocation] || [];
        destinations.forEach(dest => {
            const option = document.createElement('option');
            option.value = dest;
            option.textContent = getLocationName(dest);
            toLocationSelect.appendChild(option);
        });
    } else {
        // Show all options
        const allLocations = [
            { value: 'solapur-city', name: 'Solapur City' },
            { value: 'pandharpur', name: 'Pandharpur' },
            { value: 'barshi', name: 'Barshi' },
            { value: 'akalkot', name: 'Akalkot' },
            { value: 'karmala', name: 'Karmala' },
            { value: 'mohol', name: 'Mohol' },
            { value: 'mangalwedha', name: 'Mangalwedha' },
            { value: 'sangola', name: 'Sangola' },
            { value: 'kurnur', name: 'Kurnur' },
            { value: 'takli', name: 'Takli' }
        ];
        
        allLocations.forEach(location => {
            const option = document.createElement('option');
            option.value = location.value;
            option.textContent = location.name;
            toLocationSelect.appendChild(option);
        });
    }
}

function getLocationName(location) {
    const names = {
        'solapur-city': 'Solapur City',
        'pandharpur': 'Pandharpur',
        'barshi': 'Barshi',
        'akalkot': 'Akalkot',
        'karmala': 'Karmala',
        'mohol': 'Mohol',
        'mangalwedha': 'Mangalwedha',
        'sangola': 'Sangola',
        'kurnur': 'Kurnur',
        'takli': 'Takli'
    };
    return names[location] || location;
}

function updateETA() {
    // Simulate ETA updates
    Object.values(mockData.buses).forEach(bus => {
        if (bus.status === 'running' && bus.eta > 0) {
            bus.eta = Math.max(0, bus.eta - 1);
        }
    });
    
    // Update UI if route details are visible
    if (currentRoute && document.getElementById('routeDetails').classList.contains('active')) {
        const etaElement = document.getElementById('etaTime');
        if (etaElement) {
            etaElement.textContent = `${currentRoute.eta} minutes`;
        }
    }
}

// Add touch-friendly interactions for mobile
document.addEventListener('touchstart', function(e) {
    // Add touch feedback to buttons
    if (e.target.classList.contains('driver-btn') || 
        e.target.classList.contains('action-btn') || 
        e.target.classList.contains('search-btn')) {
        e.target.style.transform = 'scale(0.95)';
    }
});

document.addEventListener('touchend', function(e) {
    // Remove touch feedback
    if (e.target.classList.contains('driver-btn') || 
        e.target.classList.contains('action-btn') || 
        e.target.classList.contains('search-btn')) {
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }
});

// Prevent zoom on double tap for better mobile experience
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);
