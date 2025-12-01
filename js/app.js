/**
 * ShoreSquad - Beach Cleanup Community App
 * Main JavaScript Application File
 * Features: Interactive Map, Weather Integration, Event Management
 */

// ==================== Configuration ====================
const CONFIG = {
    mapCenter: [1.3521, 103.8198], // Singapore coordinates (default)
    mapZoom: 12,
    weatherApiKey: 'YOUR_OPENWEATHERMAP_API_KEY', // Replace with actual API key
    maxWeatherDays: 5,
};

// ==================== Global Variables ====================
let map;
let userMarker;
let eventMarkers = [];
let allEvents = [];

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    console.log('🌊 ShoreSquad initializing...');
    
    // Initialize components
    initializeMap();
    initializeEventListeners();
    loadEventsData();
    loadWeatherData();
    loadStoredPreferences();
    
    // Register Service Worker for offline capability
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('js/sw.js').catch(err => 
            console.log('Service Worker registration failed:', err)
        );
    }
    
    console.log('✨ ShoreSquad ready!');
}

// ==================== Map Initialization ====================
function initializeMap() {
    // Initialize Leaflet map
    map = L.map('map-container').setView(CONFIG.mapCenter, CONFIG.mapZoom);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        className: 'map-tiles'
    }).addTo(map);
    
    // Add geolocation button functionality
    document.getElementById('locateBtn').addEventListener('click', getUserLocation);
    
    // Add search functionality
    document.getElementById('searchInput').addEventListener('input', debounce(searchLocations, 500));
}

// ==================== User Location ==================== 
function getUserLocation() {
    const locateBtn = document.getElementById('locateBtn');
    locateBtn.disabled = true;
    locateBtn.textContent = '📍 Locating...';
    
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                updateMapCenter(latitude, longitude);
                addUserMarker(latitude, longitude);
                locateBtn.disabled = false;
                locateBtn.textContent = '📍 Find Me';
                
                // Load weather for this location
                loadWeatherData(latitude, longitude);
            },
            error => {
                console.error('Geolocation error:', error);
                locateBtn.disabled = false;
                locateBtn.textContent = '📍 Find Me';
                showNotification('Unable to access your location', 'error');
            }
        );
    } else {
        showNotification('Geolocation not supported by your browser', 'error');
        locateBtn.disabled = false;
        locateBtn.textContent = '📍 Find Me';
    }
}

function updateMapCenter(lat, lng) {
    map.setView([lat, lng], CONFIG.mapZoom);
    savePreference('userLocation', { lat, lng });
}

function addUserMarker(lat, lng) {
    // Remove existing user marker
    if (userMarker) {
        map.removeLayer(userMarker);
    }
    
    // Add new user marker with custom icon
    userMarker = L.circleMarker([lat, lng], {
        radius: 10,
        fillColor: '#06D6A0',
        color: '#0077BE',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.8
    }).addTo(map);
    
    userMarker.bindPopup('<strong>Your Location</strong>');
}

// ==================== Events Management ====================
function loadEventsData() {
    // Sample events data - In production, fetch from API
    allEvents = [
        {
            id: 1,
            title: 'East Coast Beach Cleanup',
            date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
            location: 'East Coast Park',
            lat: 1.3021,
            lng: 103.9197,
            participants: 24,
            description: 'Join us for a morning cleanup session at East Coast Park!'
        },
        {
            id: 2,
            title: 'Changi Beach Community Drive',
            date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
            location: 'Changi Beach Park',
            lat: 1.3821,
            lng: 103.9789,
            participants: 18,
            description: 'Help us keep Changi Beach pristine and beautiful.'
        },
        {
            id: 3,
            title: 'West Coast Beach Warriors',
            date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
            location: 'West Coast Park',
            lat: 1.3221,
            lng: 103.7621,
            participants: 32,
            description: 'Epic weekend cleanup with food and prizes!'
        }
    ];
    
    // Add event markers to map
    addEventMarkers();
    
    // Render events list
    renderEventsList();
    
    savePreference('events', allEvents);
}

function addEventMarkers() {
    // Clear existing markers
    eventMarkers.forEach(marker => map.removeLayer(marker));
    eventMarkers = [];
    
    // Add new markers
    allEvents.forEach(event => {
        const marker = L.marker([event.lat, event.lng], {
            icon: L.icon({
                iconUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="%230077BE"/><text x="16" y="20" text-anchor="middle" font-size="14" fill="white" font-weight="bold">🌊</text></svg>',
                iconSize: [32, 32],
                iconAnchor: [16, 32]
            })
        }).addTo(map);
        
        marker.bindPopup(`
            <strong>${event.title}</strong><br>
            📍 ${event.location}<br>
            📅 ${formatDate(event.date)}<br>
            👥 ${event.participants} going<br>
            <button onclick="joinEvent(${event.id})" class="btn btn-small">Join Event</button>
        `);
        
        eventMarkers.push(marker);
    });
}

function renderEventsList() {
    const eventsList = document.getElementById('eventsList');
    eventsList.innerHTML = '';
    
    allEvents.forEach(event => {
        const eventCard = createEventCard(event);
        eventsList.appendChild(eventCard);
    });
}

function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.setAttribute('role', 'listitem');
    
    card.innerHTML = `
        <div class="event-date">${formatDate(event.date)}</div>
        <h3 class="event-title">${event.title}</h3>
        <div class="event-location">📍 ${event.location}</div>
        <div class="event-participants">👥 ${event.participants} participants</div>
        <p>${event.description}</p>
        <div class="event-actions">
            <button class="btn btn-secondary" onclick="joinEvent(${event.id})">Join Event</button>
            <button class="btn btn-secondary" onclick="shareEvent(${event.id})">Share</button>
        </div>
    `;
    
    return card;
}

function joinEvent(eventId) {
    const event = allEvents.find(e => e.id === eventId);
    if (event) {
        event.participants++;
        renderEventsList();
        savePreference('events', allEvents);
        showNotification(`🎉 You've joined "${event.title}"!`, 'success');
    }
}

function shareEvent(eventId) {
    const event = allEvents.find(e => e.id === eventId);
    if (event) {
        const shareText = `Check out "${event.title}" on ShoreSquad! 🌊 ${event.location} on ${formatDate(event.date)}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'ShoreSquad Event',
                text: shareText,
                url: window.location.href
            }).catch(err => console.log('Share cancelled:', err));
        } else {
            // Fallback: Copy to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                showNotification('Event link copied to clipboard!', 'success');
            });
        }
    }
}

// ==================== Weather Data ====================
function loadWeatherData(lat = null, lng = null) {
    // Using default coordinates if not provided
    const coords = lat && lng ? { lat, lng } : CONFIG.mapCenter;
    
    // Sample weather data - In production, fetch from OpenWeatherMap API
    const weatherData = [
        {
            day: 'Today',
            temp: 28,
            description: 'Sunny',
            icon: '☀️',
            wind: '12 km/h',
            humidity: '65%'
        },
        {
            day: 'Tomorrow',
            temp: 26,
            description: 'Partly Cloudy',
            icon: '⛅',
            wind: '15 km/h',
            humidity: '70%'
        },
        {
            day: 'Wednesday',
            temp: 24,
            description: 'Rainy',
            icon: '🌧️',
            wind: '20 km/h',
            humidity: '85%'
        },
        {
            day: 'Thursday',
            temp: 27,
            description: 'Sunny',
            icon: '☀️',
            wind: '10 km/h',
            humidity: '60%'
        },
        {
            day: 'Friday',
            temp: 29,
            description: 'Clear',
            icon: '🌞',
            wind: '8 km/h',
            humidity: '55%'
        }
    ];
    
    renderWeatherGrid(weatherData);
}

function renderWeatherGrid(weatherData) {
    const weatherGrid = document.getElementById('weatherGrid');
    weatherGrid.innerHTML = '';
    
    weatherData.forEach(weather => {
        const card = document.createElement('div');
        card.className = 'weather-card';
        card.setAttribute('role', 'article');
        
        card.innerHTML = `
            <h3>${weather.day}</h3>
            <div class="weather-icon">${weather.icon}</div>
            <div class="weather-temp">${weather.temp}°C</div>
            <div class="weather-description">${weather.description}</div>
            <div class="weather-details">
                <div>💨 ${weather.wind}</div>
                <div>💧 ${weather.humidity}</div>
            </div>
        `;
        
        weatherGrid.appendChild(card);
    });
}

// ==================== Search Functionality ====================
function searchLocations(event) {
    const query = event.target.value.toLowerCase();
    
    if (query.length < 2) {
        return;
    }
    
    // Filter events based on search query
    const filtered = allEvents.filter(event =>
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query)
    );
    
    // Update map to show only matching events
    eventMarkers.forEach(marker => {
        marker.setOpacity(0.3);
    });
    
    filtered.forEach(event => {
        const marker = eventMarkers[allEvents.indexOf(event)];
        if (marker) {
            marker.setOpacity(1);
        }
    });
}

// ==================== Navigation ====================
function initializeEventListeners() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    menuToggle?.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Start button
    document.getElementById('startBtn')?.addEventListener('click', () => {
        document.getElementById('map').scrollIntoView({ behavior: 'smooth' });
        getUserLocation();
    });
}

// ==================== Utility Functions ====================
function formatDate(date) {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'status');
    notification.setAttribute('aria-live', 'polite');
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#06D6A0' : type === 'error' ? '#ff6b6b' : '#0077BE'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== Local Storage ====================
function savePreference(key, value) {
    try {
        localStorage.setItem(`shoresquad_${key}`, JSON.stringify(value));
    } catch (e) {
        console.warn('localStorage not available:', e);
    }
}

function loadStoredPreferences() {
    try {
        const stored = localStorage.getItem('shoresquad_userLocation');
        if (stored) {
            const location = JSON.parse(stored);
            addUserMarker(location.lat, location.lng);
        }
    } catch (e) {
        console.warn('Failed to load preferences:', e);
    }
}

// ==================== Performance Optimizations ====================
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add slide animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

console.log('✨ ShoreSquad app.js loaded successfully!');
