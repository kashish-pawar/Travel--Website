 // Destinations Data (35 destinations)
        const destinations = [
            {
                id: 1,
                name: "Santorini, Greece",
                location: "Cyclades, Greece",
                image: "images/destination1.jpg",
                description: "Famous for its stunning sunsets, white-washed buildings, and crystal-clear waters of the Aegean Sea.",
                price: "1,299",
                rating: 4.9,
                tags: ["beach", "luxury", "cultural"],
                badge: "Popular"
            },
            {
                id: 2,
                name: "Swiss Alps",
                location: "Switzerland",
                image: "images/destination2.jpg",
                description: "Majestic mountain peaks, picturesque villages, and world-class skiing in winter.",
                price: "2,199",
                rating: 4.8,
                tags: ["mountain", "adventure", "nature"],
                badge: "Winter Special"
            },
            {
                id: 3,
                name: "Kyoto, Japan",
                location: "Kansai, Japan",
                image: "images/destination3.jpg",
                description: "Ancient temples, traditional tea houses, and beautiful cherry blossoms in spring.",
                price: "1,899",
                rating: 4.9,
                tags: ["cultural", "city", "nature"],
                badge: "Cultural"
            },
            {
                id: 4,
                name: "Bali, Indonesia",
                location: "Indonesia",
                image: "images/destination4.jpg",
                description: "Tropical paradise with lush rice terraces, spiritual temples, and pristine beaches.",
                price: "899",
                rating: 4.7,
                tags: ["beach", "nature", "adventure"],
                badge: "Budget Friendly"
            },
            {
                id: 5,
                name: "Paris, France",
                location: "Île-de-France, France",
                image: "images/destination5.jpg",
                description: "The city of love, known for its art, fashion, gastronomy, and culture.",
                price: "1,499",
                rating: 4.8,
                tags: ["city", "cultural", "luxury"],
                badge: "Romantic"
            },
            {
                id: 6,
                name: "Safari, Kenya",
                location: "Maasai Mara, Kenya",
                image: "images/destination6.jpg",
                description: "Witness the Great Migration and see Africa's iconic wildlife in their natural habitat.",
                price: "3,299",
                rating: 4.9,
                tags: ["adventure", "nature"],
                badge: "Wildlife"
            },
            {
                id: 7,
                name: "New York City, USA",
                location: "New York, USA",
                image: "images/destination7.jpg",
                description: "The city that never sleeps, with iconic landmarks, Broadway shows, and diverse culture.",
                price: "1,699",
                rating: 4.7,
                tags: ["city", "cultural"],
                badge: "City Lights"
            },
            {
                id: 8,
                name: "Maldives",
                location: "Indian Ocean",
                image: "images/destination8.jpg",
                description: "Overwater bungalows, crystal clear lagoons, and some of the world's best diving spots.",
                price: "2,899",
                rating: 4.9,
                tags: ["beach", "luxury", "nature"],
                badge: "Luxury"
            },
            {
                id: 9,
                name: "Machu Picchu, Peru",
                location: "Cusco Region, Peru",
                image: "images/destination9.jpg",
                description: "Ancient Incan citadel set high in the Andes Mountains, a UNESCO World Heritage site.",
                price: "1,799",
                rating: 4.8,
                tags: ["cultural", "adventure", "mountain"],
                badge: "Historical"
            },
            {
                id: 10,
                name: "Sydney, Australia",
                location: "New South Wales, Australia",
                image: "images/destination10.jpg",
                description: "Vibrant harbor city with iconic Opera House, beautiful beaches, and friendly locals.",
                price: "2,199",
                rating: 4.7,
                tags: ["city", "beach", "cultural"],
                badge: "Down Under"
            },
            {
                id: 11,
                name: "Amalfi Coast, Italy",
                location: "Campania, Italy",
                image: "images/destination11.jpg",
                description: "Cliffside villages, lemon groves, and stunning Mediterranean views along the coastline.",
                price: "2,499",
                rating: 4.9,
                tags: ["beach", "luxury", "cultural"],
                badge: "Coastal"
            },
            {
                id: 12,
                name: "Iceland",
                location: "North Atlantic",
                image: "images/destination12.jpg",
                description: "Land of fire and ice with volcanoes, geysers, hot springs, and Northern Lights.",
                price: "1,999",
                rating: 4.8,
                tags: ["nature", "adventure", "mountain"],
                badge: "Northern Lights"
            },
            {
                id: 13,
                name: "Dubai, UAE",
                location: "United Arab Emirates",
                image: "images/destination13.jpg",
                description: "Ultra-modern architecture, luxury shopping, and vibrant nightlife in the desert.",
                price: "1,899",
                rating: 4.7,
                tags: ["city", "luxury", "cultural"],
                badge: "Luxury"
            },
            {
                id: 14,
                name: "Rio de Janeiro, Brazil",
                location: "Brazil",
                image: "images/destination14.jpg",
                description: "Vibrant city with iconic Christ the Redeemer statue, Carnival, and beautiful beaches.",
                price: "1,599",
                rating: 4.6,
                tags: ["city", "beach", "cultural"],
                badge: "Carnival"
            },
            {
                id: 15,
                name: "Banff, Canada",
                location: "Alberta, Canada",
                image: "images/destination15.jpg",
                description: "Stunning national park with emerald lakes, majestic mountains, and abundant wildlife.",
                price: "1,899",
                rating: 4.9,
                tags: ["mountain", "nature", "adventure"],
                badge: "Nature"
            },
            {
                id: 16,
                name: "Venice, Italy",
                location: "Veneto, Italy",
                image: "images/destination16.jpg",
                description: "Romantic city of canals, historic architecture, and gondola rides through waterways.",
                price: "1,699",
                rating: 4.7,
                tags: ["cultural", "city"],
                badge: "Romantic"
            },
            {
                id: 17,
                name: "Cape Town, South Africa",
                location: "Western Cape, South Africa",
                image: "images/destination17.jpg",
                description: "Table Mountain, beautiful coastlines, vineyards, and diverse cultural experiences.",
                price: "1,799",
                rating: 4.8,
                tags: ["city", "nature", "adventure"],
                badge: "Coastal"
            },
            {
                id: 18,
                name: "Tokyo, Japan",
                location: "Kanto, Japan",
                image: "images/destination18.jpg",
                description: "Bustling metropolis blending ultramodern with traditional, from neon-lit streets to ancient temples.",
                price: "2,099",
                rating: 4.8,
                tags: ["city", "cultural", "luxury"],
                badge: "Metropolis"
            },
            {
                id: 19,
                name: "Phuket, Thailand",
                location: "Thailand",
                image: "images/destination19.jpg",
                description: "Tropical island with stunning beaches, vibrant nightlife, and rich cultural heritage.",
                price: "899",
                rating: 4.6,
                tags: ["beach", "cultural", "nature"],
                badge: "Budget Friendly"
            },
            {
                id: 20,
                name: "Barcelona, Spain",
                location: "Catalonia, Spain",
                image: "images/destination20.jpg",
                description: "Vibrant city known for Gaudi's architecture, beautiful beaches, and lively food scene.",
                price: "1,399",
                rating: 4.7,
                tags: ["city", "cultural", "beach"],
                badge: "Cultural"
            },
            {
                id: 21,
                name: "Queenstown, New Zealand",
                location: "South Island, New Zealand",
                image: "images/destination2.jpg",
                description: "Adventure capital of the world with bungee jumping, skiing, and stunning landscapes.",
                price: "2,299",
                rating: 4.9,
                tags: ["adventure", "mountain", "nature"],
                badge: "Adventure"
            },
            {
                id: 22,
                name: "Marrakech, Morocco",
                location: "Morocco",
                image: "images/destination5.jpg",
                description: "Vibrant souks, historic palaces, and the bustling Jemaa el-Fnaa square.",
                price: "1,199",
                rating: 4.6,
                tags: ["cultural", "city"],
                badge: "Exotic"
            },
            {
                id: 23,
                name: "Hawaii, USA",
                location: "Pacific Ocean, USA",
                image: "images/destination7.jpg",
                description: "Volcanic islands with diverse landscapes, beautiful beaches, and rich Polynesian culture.",
                price: "1,999",
                rating: 4.8,
                tags: ["beach", "nature", "adventure"],
                badge: "Tropical"
            },
            {
                id: 24,
                name: "Prague, Czech Republic",
                location: "Czech Republic",
                image: "images/destination3.jpg",
                description: "Historic city with Gothic architecture, charming bridges, and a fairytale-like atmosphere.",
                price: "1,099",
                rating: 4.7,
                tags: ["cultural", "city"],
                badge: "Historic"
            },
            {
                id: 25,
                name: "Great Barrier Reef, Australia",
                location: "Queensland, Australia",
                image: "images/destination9.jpg",
                description: "World's largest coral reef system with incredible marine biodiversity and diving opportunities.",
                price: "2,399",
                rating: 4.9,
                tags: ["nature", "adventure", "beach"],
                badge: "Marine Life"
            },
            {
                id: 26,
                name: "Seoul, South Korea",
                location: "South Korea",
                image: "images/destination12.jpg",
                description: "Dynamic city blending modern skyscrapers with ancient palaces and vibrant street food culture.",
                price: "1,699",
                rating: 4.7,
                tags: ["city", "cultural"],
                badge: "Modern"
            },
            {
                id: 27,
                name: "Swiss Riviera",
                location: "Lake Geneva, Switzerland",
                image: "images/destination14.jpg",
                description: "Lakeside resorts, vineyards, and stunning views of the Alps along Lake Geneva.",
                price: "2,599",
                rating: 4.9,
                tags: ["luxury", "mountain", "nature"],
                badge: "Luxury"
            },
            {
                id: 28,
                name: "Lisbon, Portugal",
                location: "Portugal",
                image: "images/destination15.jpg",
                description: "Historic city with colorful tiles, steep hills, and stunning views over the Tagus River.",
                price: "1,299",
                rating: 4.6,
                tags: ["city", "cultural", "beach"],
                badge: "Coastal"
            },
            {
                id: 29,
                name: "Antelope Canyon, USA",
                location: "Arizona, USA",
                image: "images/destination1.jpg",
                description: "Slot canyon with wave-like structure and light beams creating magical photographic opportunities.",
                price: "1,499",
                rating: 4.8,
                tags: ["nature", "adventure"],
                badge: "Photography"
            },
            {
                id: 30,
                name: "Singapore",
                location: "Southeast Asia",
                image: "images/destination4.jpg",
                description: "Garden city with futuristic architecture, diverse cuisine, and vibrant cultural districts.",
                price: "1,599",
                rating: 4.7,
                tags: ["city", "luxury", "cultural"],
                badge: "Modern"
            },
            {
                id: 31,
                name: "Petra, Jordan",
                location: "Jordan",
                image: "images/destination13.jpg",
                description: "Ancient city carved into rose-red sandstone cliffs, one of the New Seven Wonders.",
                price: "1,899",
                rating: 4.8,
                tags: ["cultural", "adventure"],
                badge: "Historical"
            },
            {
                id: 32,
                name: "Norwegian Fjords",
                location: "Norway",
                image: "images/destination12.jpg",
                description: "Dramatic glacial valleys with steep cliffs, waterfalls, and pristine natural beauty.",
                price: "2,299",
                rating: 4.9,
                tags: ["nature", "mountain", "adventure"],
                badge: "Natural Wonder"
            },
            {
                id: 33,
                name: "Edinburgh, Scotland",
                location: "Scotland, UK",
                image: "images/destination10.jpg",
                description: "Historic city with medieval Old Town, Georgian New Town, and iconic Edinburgh Castle.",
                price: "1,399",
                rating: 4.7,
                tags: ["cultural", "city"],
                badge: "Historic"
            },
            {
                id: 34,
                name: "Angkor Wat, Cambodia",
                location: "Siem Reap, Cambodia",
                image: "images/destination19.jpg",
                description: "Largest religious monument in the world, a stunning temple complex from the Khmer Empire.",
                price: "1,199",
                rating: 4.8,
                tags: ["cultural", "adventure"],
                badge: "Historical"
            },
            {
                id: 35,
                name: "Tahiti, French Polynesia",
                location: "South Pacific",
                image: "images/destination20.jpg",
                description: "Lush volcanic islands with black sand beaches, turquoise lagoons, and overwater bungalows.",
                price: "3,199",
                rating: 4.9,
                tags: ["beach", "luxury", "nature"],
                badge: "Luxury"
            }
        ];

        // Initialize variables
        let displayedDestinations = 12;
        const destinationsPerLoad = 12;
        let currentFilter = 'all';

        // Function to render destinations
        function renderDestinations(filter = 'all', count = displayedDestinations) {
            const grid = document.getElementById('destinationsGrid');
            grid.innerHTML = '';

            // Filter destinations
            let filteredDestinations;
            if (filter === 'all') {
                filteredDestinations = destinations;
            } else {
                filteredDestinations = destinations.filter(dest => dest.tags.includes(filter));
            }

            // Slice to show only required count
            const destinationsToShow = filteredDestinations.slice(0, count);

            // Create destination cards
            destinationsToShow.forEach(destination => {
                const card = document.createElement('div');
                card.className = 'destination-card';
                card.setAttribute('data-category', destination.tags.join(' '));

                // Generate stars for rating
                const stars = Array(5).fill().map((_, i) =>
                    i < Math.floor(destination.rating) ?
                        '<i class="fas fa-star"></i>' :
                        '<i class="far fa-star"></i>'
                ).join('');

                // Generate tags
                const tags = destination.tags.map(tag =>
                    `<span class="tag">${tag.charAt(0).toUpperCase() + tag.slice(1)}</span>`
                ).join('');

                card.innerHTML = `
                    ${destination.badge ? `<div class="destination-badge">${destination.badge}</div>` : ''}
                    <div class="destination-img">
                        <img src="${destination.image}" alt="${destination.name}">
                    </div>
                    <div class="destination-info">
                        <div class="destination-header">
                            <h3 class="destination-title">${destination.name}</h3>
                        </div>
                        <div class="destination-location">
                            <i class="fas fa-map-marker-alt"></i> ${destination.location}
                        </div>
                        <p class="destination-description">${destination.description}</p>
                        <div class="destination-tags">
                            ${tags}
                        </div>
                        <div class="destination-footer">
                            <div class="destination-price">$${destination.price}<span> / person</span></div>
                            <div class="destination-rating">
                                ${stars}
                                <span>${destination.rating}</span>
                            </div>
                        </div>
                    </div>
                `;

                grid.appendChild(card);
            });

            // Update load more button visibility
            const loadMoreBtn = document.getElementById('loadMoreBtn');
            if (filteredDestinations.length <= count) {
                loadMoreBtn.style.display = 'none';
            } else {
                loadMoreBtn.style.display = 'inline-flex';
            }
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function () {
            // Render initial destinations
            renderDestinations();

            // Filter button functionality
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(button => {
                button.addEventListener('click', function () {
                    // Update active button
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');

                    // Get filter and apply
                    const filter = this.getAttribute('data-filter');
                    currentFilter = filter;
                    displayedDestinations = 12;
                    renderDestinations(filter, displayedDestinations);
                });
            });

            // Load more button functionality
            document.getElementById('loadMoreBtn').addEventListener('click', function () {
                displayedDestinations += destinationsPerLoad;
                renderDestinations(currentFilter, displayedDestinations);
            });

            // Search functionality
            const searchInput = document.querySelector('.search-box input');
            const searchButton = document.querySelector('.search-box button');

            searchButton.addEventListener('click', performSearch);
            searchInput.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') {
                    performSearch();
                }
            });

            function performSearch() {
                const searchTerm = searchInput.value.toLowerCase().trim();
                if (searchTerm) {
                    const filtered = destinations.filter(dest =>
                        dest.name.toLowerCase().includes(searchTerm) ||
                        dest.location.toLowerCase().includes(searchTerm) ||
                        dest.description.toLowerCase().includes(searchTerm) ||
                        dest.tags.some(tag => tag.includes(searchTerm))
                    );

                    // Update grid with search results
                    const grid = document.getElementById('destinationsGrid');
                    grid.innerHTML = '';

                    if (filtered.length === 0) {
                        grid.innerHTML = `
                            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                                <h3 style="color: #2a5c82; margin-bottom: 15px;">No destinations found</h3>
                                <p>Try searching with different keywords</p>
                            </div>
                        `;
                    } else {
                        filtered.forEach(destination => {
                            // Same card creation logic as in renderDestinations
                            const card = document.createElement('div');
                            card.className = 'destination-card';
                            card.setAttribute('data-category', destination.tags.join(' '));

                            const stars = Array(5).fill().map((_, i) =>
                                i < Math.floor(destination.rating) ?
                                    '<i class="fas fa-star"></i>' :
                                    '<i class="far fa-star"></i>'
                            ).join('');

                            const tags = destination.tags.map(tag =>
                                `<span class="tag">${tag.charAt(0).toUpperCase() + tag.slice(1)}</span>`
                            ).join('');

                            card.innerHTML = `
                                ${destination.badge ? `<div class="destination-badge">${destination.badge}</div>` : ''}
                                <div class="destination-img">
                                    <img src="${destination.image}" alt="${destination.name}">
                                </div>
                                <div class="destination-info">
                                    <div class="destination-header">
                                        <h3 class="destination-title">${destination.name}</h3>
                                    </div>
                                    <div class="destination-location">
                                        <i class="fas fa-map-marker-alt"></i> ${destination.location}
                                    </div>
                                    <p class="destination-description">${destination.description}</p>
                                    <div class="destination-tags">
                                        ${tags}
                                    </div>
                                    <div class="destination-footer">
                                        <div class="destination-price">$${destination.price}<span> / person</span></div>
                                        <div class="destination-rating">
                                            ${stars}
                                            <span>${destination.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            `;

                            grid.appendChild(card);
                        });
                    }

                    // Hide load more button during search
                    document.getElementById('loadMoreBtn').style.display = 'none';
                }
            }

            // Newsletter form submission
            const newsletterForm = document.querySelector('.newsletter-form');
            newsletterForm.addEventListener('submit', function (e) {
                e.preventDefault();
                const email = this.querySelector('input').value;
                if (email) {
                    alert(`Thank you for subscribing with ${email}! You'll receive our travel newsletter soon.`);
                    this.reset();
                }
            });

            // Login/Signup functionality
            function openSignup() {
                alert("Login/Signup functionality would be implemented here. For this demo, you can click the 'Explore Now' button to continue.");
            }
        });

        function toggleActionMenu() {
            document.querySelector('.nav-actions').classList.toggle('active');
        }

        function openLogin(){
    document.getElementById("loginModal").classList.add("active");
}

function closeLogin(){
    document.getElementById("loginModal").classList.remove("active");
}
