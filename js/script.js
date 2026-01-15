// Destination data
const destinations = [
    {
        id: 'uae-dubai',
        name: 'UAE - Dubai',
        tagline: 'Luxury & Modern Marvels',
        emoji: '🏙️',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        temperature: '20-28°C',
        visa: 'Visa on Arrival (Free for Chinese passport)',
        flight: '¥3,500-5,500 (7-8 hours direct)',
        duration: '3-4 days recommended',
        attractions: [
            { name: 'Burj Khalifa', desc: 'World\'s tallest building with stunning observation decks' },
            { name: 'Dubai Mall & Fountain', desc: 'Luxury shopping and spectacular fountain shows' },
            { name: 'Palm Jumeirah', desc: 'Iconic artificial island with beaches and resorts' },
            { name: 'Dubai Marina', desc: 'Waterfront district with dining and yacht tours' },
            { name: 'Gold & Spice Souks', desc: 'Traditional markets for authentic shopping experience' }
        ],
        itinerary: [
            { day: 'Day 1', activities: 'Arrival → Check-in → Dubai Mall → Burj Khalifa at sunset → Fountain show' },
            { day: 'Day 2', activities: 'Palm Jumeirah beach → Atlantis → Dubai Marina walk → Dhow cruise dinner' },
            { day: 'Day 3', activities: 'Gold Souk → Spice Souk → Creek crossing → Mall of Emirates → Ski Dubai' },
            { day: 'Day 4', activities: 'Morning desert safari → Shopping → Departure' }
        ],
        highlights: 'Modern luxury, Shopping paradise, Desert experience'
    },
    {
        id: 'uae-abudhabi',
        name: 'UAE - Abu Dhabi',
        tagline: 'Cultural Elegance',
        emoji: '🕌',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        temperature: '19-27°C',
        visa: 'Visa on Arrival (Free for Chinese passport)',
        flight: '¥3,500-5,500 (8 hours, via Dubai)',
        duration: '2-3 days recommended',
        attractions: [
            { name: 'Sheikh Zayed Grand Mosque', desc: 'Stunning white marble mosque, architectural masterpiece' },
            { name: 'Louvre Abu Dhabi', desc: 'World-class art museum with diverse collections' },
            { name: 'Qasr Al Watan', desc: 'Presidential palace showcasing Arabian heritage' },
            { name: 'Corniche Beach', desc: 'Beautiful waterfront promenade with beaches' },
            { name: 'Ferrari World', desc: 'Theme park with thrilling rides and attractions' }
        ],
        itinerary: [
            { day: 'Day 1', activities: 'Arrival from Dubai → Sheikh Zayed Mosque → Corniche evening walk' },
            { day: 'Day 2', activities: 'Louvre Abu Dhabi → Qasr Al Watan → Heritage Village → Sunset at beach' },
            { day: 'Day 3', activities: 'Ferrari World → Yas Mall shopping → Return to Dubai or departure' }
        ],
        highlights: 'Grand Mosque, Cultural sites, Art & Architecture'
    },
    {
        id: 'malaysia-langkawi',
        name: 'Malaysia - Langkawi',
        tagline: 'Tropical Paradise',
        emoji: '🏝️',
        gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        temperature: '25-32°C',
        visa: 'Visa-free (15 days for Chinese passport)',
        flight: '¥2,000-3,500 (6 hours, 1 stop)',
        duration: '3-4 days recommended',
        attractions: [
            { name: 'Sky Bridge & Cable Car', desc: 'Panoramic views from curved suspension bridge' },
            { name: 'Tanjung Rhu Beach', desc: 'Pristine white sand beach with crystal clear water' },
            { name: 'Kilim Geoforest Park', desc: 'Mangrove kayaking and wildlife spotting' },
            { name: 'Underwater World', desc: 'Large aquarium with diverse marine life' },
            { name: 'Eagle Square', desc: 'Iconic landmark by the sea' }
        ],
        itinerary: [
            { day: 'Day 1', activities: 'Arrival → Check-in → Eagle Square → Cenang Beach sunset → Night market' },
            { day: 'Day 2', activities: 'Cable car → Sky Bridge → Oriental Village → Tanjung Rhu Beach' },
            { day: 'Day 3', activities: 'Island hopping tour → Pregnant Maiden Lake → Eagle feeding → Beach relaxation' },
            { day: 'Day 4', activities: 'Kilim Geoforest mangrove tour → Duty-free shopping → Departure' }
        ],
        highlights: 'Island beaches, Duty-free shopping, Natural beauty'
    },
    {
        id: 'malaysia-penang',
        name: 'Malaysia - Penang',
        tagline: 'Heritage & Street Food Heaven',
        emoji: '🍜',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        temperature: '24-32°C',
        visa: 'Visa-free (15 days for Chinese passport)',
        flight: '¥2,000-3,500 (6-7 hours, 1 stop)',
        duration: '2-3 days recommended',
        attractions: [
            { name: 'George Town UNESCO Site', desc: 'Historic street art and colonial architecture' },
            { name: 'Penang Hill', desc: 'Hilltop views via funicular railway' },
            { name: 'Kek Lok Si Temple', desc: 'Largest Buddhist temple in Malaysia' },
            { name: 'Street Food Tours', desc: 'Famous for Char Kway Teow, Assam Laksa, and more' },
            { name: 'Batu Ferringhi Beach', desc: 'Popular beach with night market' }
        ],
        itinerary: [
            { day: 'Day 1', activities: 'Arrival → George Town walking tour → Street art hunt → Armenian Street → Food tour' },
            { day: 'Day 2', activities: 'Penang Hill morning → Kek Lok Si Temple → Batu Ferringhi Beach → Night market' },
            { day: 'Day 3', activities: 'Clan Jetties → Chew Jetty → Tropical Spice Garden → Departure' }
        ],
        highlights: 'UNESCO heritage, Best street food, Cultural diversity'
    },
    {
        id: 'sri-lanka',
        name: 'Sri Lanka',
        tagline: 'Pearl of the Indian Ocean',
        emoji: '🦁',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        temperature: '25-31°C',
        visa: 'ETA required (Online, ~$50 USD)',
        flight: '¥3,000-4,500 (7-8 hours, 1 stop)',
        duration: '5-7 days recommended',
        attractions: [
            { name: 'Sigiriya Rock Fortress', desc: 'Ancient rock fortress and UNESCO site' },
            { name: 'Temple of the Tooth', desc: 'Sacred Buddhist temple in Kandy' },
            { name: 'Tea Plantations', desc: 'Scenic hill country tea estates in Nuwara Eliya' },
            { name: 'Galle Fort', desc: 'Colonial Dutch fort town by the ocean' },
            { name: 'Elephant Orphanage', desc: 'Pinnawala elephant sanctuary' }
        ],
        itinerary: [
            { day: 'Day 1', activities: 'Arrival Colombo → City tour → Galle Face Green' },
            { day: 'Day 2', activities: 'Sigiriya Rock climb → Dambulla Cave Temple → Village tour' },
            { day: 'Day 3', activities: 'Kandy → Temple of Tooth → Cultural dance show → Lake walk' },
            { day: 'Day 4', activities: 'Nuwara Eliya → Tea plantation tour → Train ride (scenic)' },
            { day: 'Day 5', activities: 'Galle Fort → Beach time → Return to Colombo' },
            { day: 'Day 6', activities: 'Pinnawala Elephants → Shopping → Departure' }
        ],
        highlights: 'Ancient culture, Tea country, Wildlife & nature'
    },
    {
        id: 'singapore',
        name: 'Singapore',
        tagline: 'Garden City of the Future',
        emoji: '🌆',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        temperature: '24-31°C',
        visa: 'Visa required (e-Visa, ~$30 SGD)',
        flight: '¥2,500-4,000 (6 hours direct)',
        duration: '3-4 days recommended',
        attractions: [
            { name: 'Gardens by the Bay', desc: 'Futuristic gardens with Supertree Grove and Cloud Forest' },
            { name: 'Marina Bay Sands', desc: 'Iconic skyline with rooftop infinity pool and observation deck' },
            { name: 'Sentosa Island', desc: 'Resort island with beaches, USS, and attractions' },
            { name: 'Chinatown & Little India', desc: 'Vibrant cultural neighborhoods' },
            { name: 'Singapore Zoo & Night Safari', desc: 'World-class wildlife experiences' }
        ],
        itinerary: [
            { day: 'Day 1', activities: 'Arrival → Marina Bay → Gardens by the Bay → Light show → Merlion Park' },
            { day: 'Day 2', activities: 'Sentosa Island → USS or beaches → Cable car → Clarke Quay evening' },
            { day: 'Day 3', activities: 'Singapore Zoo morning → Orchard Road shopping → Little India → Chinatown' },
            { day: 'Day 4', activities: 'Botanic Gardens → Shopping → Hawker center food tour → Departure' }
        ],
        highlights: 'Modern & clean, Food paradise, Shopping & entertainment'
    },
    {
        id: 'vietnam',
        name: 'Vietnam',
        tagline: 'Vibrant Culture & Natural Wonders',
        emoji: '🏞️',
        gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        temperature: '20-28°C (North), 25-32°C (South)',
        visa: 'E-Visa required (~$25 USD, 90 days)',
        flight: '¥1,500-3,000 (4-5 hours direct)',
        duration: '6-8 days recommended',
        attractions: [
            { name: 'Ha Long Bay', desc: 'UNESCO site with limestone karsts and emerald waters' },
            { name: 'Hanoi Old Quarter', desc: 'Historic streets, street food, and French colonial architecture' },
            { name: 'Hoi An Ancient Town', desc: 'UNESCO heritage town with lanterns and tailors' },
            { name: 'Saigon (Ho Chi Minh)', desc: 'Bustling city with war history and modern energy' },
            { name: 'Mekong Delta', desc: 'River delta with floating markets and villages' }
        ],
        itinerary: [
            { day: 'Day 1', activities: 'Arrival Hanoi → Old Quarter walk → Hoan Kiem Lake → Water puppet show' },
            { day: 'Day 2', activities: 'Ha Long Bay cruise (overnight) → Kayaking → Cave exploration' },
            { day: 'Day 3', activities: 'Ha Long Bay morning → Return Hanoi → Train Museum → Temple of Literature' },
            { day: 'Day 4', activities: 'Flight to Da Nang → Hoi An → Ancient town exploration → Lantern evening' },
            { day: 'Day 5', activities: 'Hoi An beach day → Tailor shopping → Cooking class' },
            { day: 'Day 6', activities: 'Flight to Saigon → City tour → Ben Thanh Market → Reunification Palace' },
            { day: 'Day 7', activities: 'Cu Chi Tunnels → Mekong Delta tour → Floating market' },
            { day: 'Day 8', activities: 'Last minute shopping → Departure' }
        ],
        highlights: 'Affordable luxury, Rich history, Diverse landscapes'
    }
];

// Comparison table data
const comparisonData = [
    { destination: 'UAE - Dubai', temp: '20-28°C', visa: 'Free on arrival', flight: '¥3,500-5,500', duration: '3-4 days', highlights: 'Modern luxury, Shopping' },
    { destination: 'UAE - Abu Dhabi', temp: '19-27°C', visa: 'Free on arrival', flight: '¥3,500-5,500', duration: '2-3 days', highlights: 'Grand Mosque, Culture' },
    { destination: 'Malaysia - Langkawi', temp: '25-32°C', visa: 'Visa-free 15d', flight: '¥2,000-3,500', duration: '3-4 days', highlights: 'Island paradise, Beaches' },
    { destination: 'Malaysia - Penang', temp: '24-32°C', visa: 'Visa-free 15d', flight: '¥2,000-3,500', duration: '2-3 days', highlights: 'Street food, Heritage' },
    { destination: 'Sri Lanka', temp: '25-31°C', visa: 'ETA ~$50', flight: '¥3,000-4,500', duration: '5-7 days', highlights: 'Ancient sites, Tea country' },
    { destination: 'Singapore', temp: '24-31°C', visa: 'e-Visa ~$30', flight: '¥2,500-4,000', duration: '3-4 days', highlights: 'Futuristic, Clean' },
    { destination: 'Vietnam', temp: '20-32°C', visa: 'e-Visa ~$25', flight: '¥1,500-3,000', duration: '6-8 days', highlights: 'Affordable, Diverse' }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderDestinations();
    renderComparisonTable();
    setupAccordions();
});

// Render destination cards
function renderDestinations() {
    const main = document.getElementById('destinations');
    
    destinations.forEach(dest => {
        const card = createDestinationCard(dest);
        main.appendChild(card);
    });
}

// Create destination card element
function createDestinationCard(dest) {
    const card = document.createElement('article');
    card.className = 'destination-card';
    card.innerHTML = `
        <div class="card-header">
            <h2>${dest.name}</h2>
            <p class="tagline">${dest.tagline}</p>
        </div>
        <div class="card-image" style="background: ${dest.gradient}">
            ${dest.emoji}
        </div>
        <div class="card-content">
            <div class="info-grid">
                <div class="info-item">
                    <div class="label">Temperature</div>
                    <div class="value">${dest.temperature}</div>
                </div>
                <div class="info-item">
                    <div class="label">Visa</div>
                    <div class="value">${dest.visa}</div>
                </div>
                <div class="info-item">
                    <div class="label">Flight</div>
                    <div class="value">${dest.flight}</div>
                </div>
                <div class="info-item">
                    <div class="label">Duration</div>
                    <div class="value">${dest.duration}</div>
                </div>
            </div>
            
            <div class="accordion">
                <div class="accordion-item" data-accordion>
                    <div class="accordion-header">
                        <h3>✨ Top Attractions</h3>
                        <span class="accordion-icon">▼</span>
                    </div>
                    <div class="accordion-content">
                        <div class="accordion-body">
                            <ul class="attractions-list">
                                ${dest.attractions.map(attr => `
                                    <li>
                                        <div class="attraction-name">${attr.name}</div>
                                        <div class="attraction-desc">${attr.desc}</div>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="accordion-item" data-accordion>
                    <div class="accordion-header">
                        <h3>📅 Sample Itinerary</h3>
                        <span class="accordion-icon">▼</span>
                    </div>
                    <div class="accordion-content">
                        <div class="accordion-body">
                            <ul class="itinerary-list">
                                ${dest.itinerary.map(day => `
                                    <li>
                                        <div class="day-title">${day.day}</div>
                                        <div class="day-activities">${day.activities}</div>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Render comparison table
function renderComparisonTable() {
    const table = document.getElementById('comparison-table');
    
    const thead = `
        <thead>
            <tr>
                <th>Destination</th>
                <th>Temperature</th>
                <th>Visa</th>
                <th>Flight Price</th>
                <th>Duration</th>
                <th>Highlights</th>
            </tr>
        </thead>
    `;
    
    const tbody = `
        <tbody>
            ${comparisonData.map(row => `
                <tr>
                    <td><strong>${row.destination}</strong></td>
                    <td>${row.temp}</td>
                    <td>${row.visa}</td>
                    <td>${row.flight}</td>
                    <td>${row.duration}</td>
                    <td>${row.highlights}</td>
                </tr>
            `).join('')}
        </tbody>
    `;
    
    table.innerHTML = thead + tbody;
}

// Setup accordion functionality
function setupAccordions() {
    document.addEventListener('click', function(e) {
        const header = e.target.closest('.accordion-header');
        if (!header) return;
        
        const item = header.closest('.accordion-item');
        const wasActive = item.classList.contains('active');
        
        // Close all accordions in the same card
        const card = header.closest('.destination-card');
        card.querySelectorAll('.accordion-item').forEach(i => {
            i.classList.remove('active');
        });
        
        // Toggle current accordion
        if (!wasActive) {
            item.classList.add('active');
        }
    });
}
