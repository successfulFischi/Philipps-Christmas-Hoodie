/**
 * Interactive Hoodie Tracking Website
 * JavaScript for animated hoodie traveling across Germany
 */

// ============================================
// CONFIGURATION & WAYPOINTS
// ============================================

/**
 * German cities as waypoints with their approximate positions on the map
 * Coordinates are in percentage relative to the map container
 */
const cities = [
    { name: 'Hamburg', x: 55, y: 15 },
    { name: 'Berlin', x: 73, y: 25 },
    { name: 'Hannover', x: 52, y: 30 },
    { name: 'Leipzig', x: 70, y: 38 },
    { name: 'Dresden', x: 78, y: 42 },
    { name: 'Köln', x: 35, y: 45 },
    { name: 'Frankfurt', x: 50, y: 48 },
    { name: 'Nürnberg', x: 58, y: 60 },
    { name: 'Stuttgart', x: 48, y: 65 },
    { name: 'München', x: 65, y: 75 },
    { name: 'Freiburg', x: 40, y: 72 },
    { name: 'Dortmund', x: 38, y: 38 },
    { name: 'Bremen', x: 48, y: 20 },
    { name: 'Erfurt', x: 58, y: 42 },
    { name: 'Regensburg', x: 68, y: 62 }
];

/**
 * Animation configuration
 */
const config = {
    animationDuration: 4000, // milliseconds for travel between cities
    intervalBetweenMoves: 5000, // milliseconds to wait before next move
    rotationVariation: 15 // degrees of rotation during travel
};

// ============================================
// GLOBAL STATE
// ============================================

let currentCityIndex = 0;
let animationInterval = null;
let isAnimating = false;

// ============================================
// DOM ELEMENTS
// ============================================

const hoodieElement = document.getElementById('hoodie');
const locationLabel = document.getElementById('currentCity');
const mapView = document.getElementById('mapView');
const explanationView = document.getElementById('explanationView');
const backToMapButton = document.getElementById('backToMap');

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get a random city index different from the current one
 * @returns {number} Random city index
 */
function getRandomCityIndex() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * cities.length);
    } while (newIndex === currentCityIndex && cities.length > 1);
    return newIndex;
}

/**
 * Calculate random rotation angle for travel animation
 * @returns {number} Rotation angle in degrees
 */
function getRandomRotation() {
    return (Math.random() - 0.5) * config.rotationVariation;
}

/**
 * Update the location label with the current city name
 * @param {string} cityName - Name of the current city
 */
function updateLocationLabel(cityName) {
    // Location label is currently hidden, so skip update
    if (!locationLabel) return;

    locationLabel.textContent = cityName;
    // Add a subtle animation to the label
    locationLabel.style.animation = 'none';
    setTimeout(() => {
        locationLabel.style.animation = 'labelSlide 0.5s ease-out';
    }, 10);
}

/**
 * Move hoodie to a specific city with smooth animation
 * @param {Object} city - City object with name, x, and y coordinates
 */
function moveHoodieTo(city) {
    if (isAnimating) return;

    isAnimating = true;
    const rotation = getRandomRotation();

    // Update location label immediately when starting to move
    updateLocationLabel(city.name);

    // Apply transform to move and rotate hoodie
    hoodieElement.style.transform = `translate(${city.x}%, ${city.y}%) rotate(${rotation}deg)`;

    // Reset animation flag after animation completes
    setTimeout(() => {
        isAnimating = false;
    }, config.animationDuration);
}

/**
 * Start the automatic hoodie animation
 */
function startAnimation() {
    // Initial position
    const initialCity = cities[currentCityIndex];
    hoodieElement.style.transform = `translate(${initialCity.x}%, ${initialCity.y}%)`;
    updateLocationLabel(initialCity.name);

    // Set up interval for continuous movement
    animationInterval = setInterval(() => {
        currentCityIndex = getRandomCityIndex();
        const targetCity = cities[currentCityIndex];
        moveHoodieTo(targetCity);
    }, config.intervalBetweenMoves);
}

/**
 * Stop the hoodie animation
 */
function stopAnimation() {
    if (animationInterval) {
        clearInterval(animationInterval);
        animationInterval = null;
    }
}

// ============================================
// VIEW SWITCHING
// ============================================

/**
 * Switch to the explanation view
 */
function showExplanationView() {
    mapView.classList.remove('active');
    explanationView.classList.add('active');
    stopAnimation();
}

/**
 * Switch back to the map view
 */
function showMapView() {
    explanationView.classList.remove('active');
    mapView.classList.add('active');
    startAnimation();
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Handle hoodie click event
 */
hoodieElement.addEventListener('click', () => {
    showExplanationView();
});

/**
 * Handle back to map button click
 */
backToMapButton.addEventListener('click', () => {
    showMapView();
});

/**
 * Add keyboard shortcuts for accessibility
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && explanationView.classList.contains('active')) {
        showMapView();
    }
});

// ============================================
// PARTICLE EFFECTS (Optional Enhancement)
// ============================================

/**
 * Create floating particle effects in the background
 */
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = `${Math.random() * 4 + 2}px`;
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animation = `float ${Math.random() * 10 + 10}s ease-in-out infinite`;
        particle.style.animationDelay = `${Math.random() * 5}s`;

        particlesContainer.appendChild(particle);
    }
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the application when DOM is fully loaded
 */
function init() {
    console.log('🚚 Hoodie Tracking Website initialized!');
    console.log(`📍 Tracking ${cities.length} cities across Germany`);

    // Create visual effects
    createParticles();

    // Start the hoodie animation
    startAnimation();

    // Log animation info for debugging
    console.log('✨ Animation started!');
    console.log(`⏱️ Moving every ${config.intervalBetweenMoves / 1000} seconds`);
}

// ============================================
// FUTURE ENHANCEMENTS PLACEHOLDER
// ============================================

/**
 * Integration point for real tracking URL
 * When you have the actual tracking link, uncomment and use this function
 *
 * @param {string} trackingUrl - The actual package tracking URL
 */
/*
function enableRealTracking(trackingUrl) {
    // Uncomment the tracking-link-section in index.html
    const trackingButton = document.querySelector('.btn-tracking');
    if (trackingButton) {
        trackingButton.href = trackingUrl;
        trackingButton.style.display = 'inline-block';
    }

    // Optionally, automatically redirect after some time
    // setTimeout(() => {
    //     window.location.href = trackingUrl;
    // }, 10000);
}

// Example usage (when tracking URL is available):
// enableRealTracking('https://www.dhl.de/de/privatkunden/pakete-empfangen/verfolgen.html?piececode=YOUR_TRACKING_NUMBER');
*/

// ============================================
// START THE APPLICATION
// ============================================

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================
// EASTER EGGS & FUN FEATURES
// ============================================

/**
 * Konami Code easter egg: instant delivery!
 */
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);

    if (konamiCode.join(',').includes(konamiSequence.join(','))) {
        activateKonamiMode();
    }
});

/**
 * Activate special mode when Konami code is entered
 */
function activateKonamiMode() {
    console.log('🎉 KONAMI CODE ACTIVATED! Instant delivery mode!');

    // Super speed animation
    stopAnimation();
    let rapidIndex = 0;

    const rapidAnimation = setInterval(() => {
        rapidIndex = getRandomCityIndex();
        moveHoodieTo(cities[rapidIndex]);
    }, 300);

    // Show celebratory message
    const celebration = document.createElement('div');
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(39, 174, 96, 0.95);
        color: white;
        padding: 2rem 3rem;
        border-radius: 20px;
        font-size: 2rem;
        font-weight: bold;
        z-index: 9999;
        animation: scaleIn 0.5s ease-out;
        text-align: center;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    `;
    celebration.innerHTML = '🎉<br>EXPRESS MODE<br>AKTIVIERT!<br>🚀';
    document.body.appendChild(celebration);

    // Remove celebration message and restore normal speed after 5 seconds
    setTimeout(() => {
        clearInterval(rapidAnimation);
        celebration.remove();
        startAnimation();
    }, 5000);
}

// Log a friendly message for developers
console.log('%c🎁 Hoodie Tracking Website', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cTip: Try the Konami Code! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA', 'color: #764ba2; font-size: 12px;');
