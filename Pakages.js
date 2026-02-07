 // Luxury Travel Packages Data
        const luxuryPackages = [
            {
                id: 1,
                name: "Maldives Overwater Paradise",
                destination: "North Malé Atoll, Maldives",
                image: "images/pack.avif",
                description: "7 nights in a private overwater villa with personal butler, private pool, and direct lagoon access.",
                price: "12,999",
                duration: "7 Nights",
                category: "luxury",
                features: ["Private Butler", "All Meals Included", "Spa Treatments", "Water Sports", "Private Transfer"],
                badge: "Most Popular"
            },
            {
                id: 2,
                name: "Swiss Alpine Retreat",
                destination: "St. Moritz, Switzerland",
                image: "images/pack1.avif",
                description: "Luxury ski-in/ski-out chalet with private chef, spa, and panoramic mountain views.",
                price: "15,500",
                duration: "8 Nights",
                category: "premium",
                features: ["Private Chef", "Ski Equipment", "Spa Access", "Wine Tasting", "Helicopter Tour"],
                badge: "Winter Exclusive"
            },
            {
                id: 3,
                name: "Tokyo Luxury Experience",
                destination: "Tokyo, Japan",
                image: "images/pack2.jpg",
                description: "Exclusive access to Michelin-starred restaurants, private tours, and luxury ryokan stay.",
                price: "9,800",
                duration: "6 Nights",
                category: "exclusive",
                features: ["Michelin Dining", "Geisha Experience", "Private Guide", "Bullet Train", "Tea Ceremony"],
                badge: "Cultural Luxury"
            },
            {
                id: 4,
                name: "Santorini Private Villa",
                destination: "Oia, Santorini",
                image: "images/pack3.avif",
                description: "Cliffside villa with infinity pool, private chef, and breathtaking caldera views.",
                price: "11,200",
                duration: "7 Nights",
                category: "luxury",
                features: ["Infinity Pool", "Private Chef", "Wine Tour", "Sunset Cruise", "Concierge Service"],
                badge: "Romantic"
            },
            {
                id: 5,
                name: "African Safari Adventure",
                destination: "Maasai Mara, Kenya",
                image: "images/pack4.avif",
                description: "Luxury tented camp with private game drives, bush dinners, and wildlife experts.",
                price: "18,500",
                duration: "9 Nights",
                category: "premium",
                features: ["Private Game Drives", "Bush Dinners", "Hot Air Balloon", "Photography Guide", "Cultural Visits"],
                badge: "Wildlife"
            },
            {
                id: 6,
                name: "Paris Haute Couture",
                destination: "Paris, France",
                image: "images/pack5.avif",
                description: "Suite at Plaza Athénée with private shopping experiences and exclusive dining.",
                price: "10,500",
                duration: "5 Nights",
                category: "exclusive",
                features: ["Luxury Shopping", "Private Tours", "Gourmet Dining", "Opera Tickets", "River Cruise"],
                badge: "Fashion Week"
            },
            {
                id: 7,
                name: "Bali Wellness Retreat",
                destination: "Ubud, Bali",
                image: "images/bali.jpg",
                description: "Private villa with daily yoga, spa treatments, organic cuisine, and spiritual guidance.",
                price: "8,900",
                duration: "10 Nights",
                category: "luxury",
                features: ["Daily Yoga", "Spa Treatments", "Organic Meals", "Meditation", "Cultural Workshops"],
                badge: "Wellness"
            },
            {
                id: 8,
                name: "Italian Coastal Escape",
                destination: "Amalfi Coast, Italy",
                image: "images/itli.jpg",
                description: "Luxury villa with private boat, cooking classes, and visits to exclusive wineries.",
                price: "13,750",
                duration: "8 Nights",
                category: "honeymoon",
                features: ["Private Boat", "Cooking Classes", "Wine Tasting", "Coastal Tours", "Gourmet Dining"],
                badge: "Honeymoon Special"
            },
            {
                id: 9,
                name: "Dubai Royal Experience",
                destination: "Dubai, UAE",
                image: "images/dubai.avif",
                description: "Burj Al Arab suite with private desert safari, yacht charter, and shopping experiences.",
                price: "16,800",
                duration: "6 Nights",
                category: "premium",
                features: ["Desert Safari", "Yacht Charter", "Shopping Tour", "Helicopter Ride", "Fine Dining"],
                badge: "Ultimate Luxury"
            },
            {
                id: 10,
                name: "Greek Islands Yacht Tour",
                destination: "Mykonos & Santorini",
                image: "images/greek.avif",
                description: "Private yacht charter with captain and crew, visiting hidden coves and exclusive islands.",
                price: "22,000",
                duration: "7 Nights",
                category: "exclusive",
                features: ["Private Yacht", "Professional Crew", "Island Hopping", "Water Sports", "Gourmet Meals"],
                badge: "Private Charter"
            },
            {
                id: 11,
                name: "Swiss Family Chalet",
                destination: "Zermatt, Switzerland",
                image: "images/greek2.avif",
                description: "Family-friendly luxury chalet with kid's club, ski lessons, and family activities.",
                price: "14,500",
                duration: "8 Nights",
                category: "family",
                features: ["Kid's Club", "Ski Lessons", "Family Activities", "Child Care", "Game Room"],
                badge: "Family Luxury"
            },
            {
                id: 12,
                name: "Caribbean Private Island",
                destination: "St. Barthélemy",
                image: "images/cal.jpg",
                description: "Entire private island rental with staff, water sports, and complete privacy.",
                price: "45,000",
                duration: "10 Nights",
                category: "exclusive",
                features: ["Private Island", "Full Staff", "Water Sports", "Complete Privacy", "Gourmet Dining"],
                badge: "Ultimate Privacy"
            },
             {
                id: 13,
                name: "baku Private Island",
                destination: "St. Barthélemy",
                image: "images/baku.jpg",
                description: "Entire private island rental with staff, water sports, and complete privacy.",
                price: "45,000",
                duration: "10 Nights",
                category: "exclusive",
                features: ["Private Island", "Full Staff", "Water Sports", "Complete Privacy", "Gourmet Dining"],
                badge: "Ultimate Privacy"
            },
             {
                id: 14,
                name: "Astana city",
                destination: "St. Barthélemy",
                image: "images/astana.jpg",
                description: "Entire private island rental with staff, water sports, and complete privacy.",
                price: "45,000",
                duration: "10 Nights",
                category: "exclusive",
                features: ["Private Island", "Full Staff", "Water Sports", "Complete Privacy", "Gourmet Dining"],
                badge: "Ultimate Privacy"
            }


        ];

        // Initialize variables
        let currentFilter = 'all';
        let isDragging = false;
        let startX;
        let scrollLeft;

        // Function to render packages
        function renderPackages(filter = 'all') {
            const grid = document.getElementById('packagesGrid');
            grid.innerHTML = '';

            // Filter packages
            let filteredPackages;
            if (filter === 'all') {
                filteredPackages = luxuryPackages;
            } else {
                filteredPackages = luxuryPackages.filter(pkg => pkg.category === filter);
            }

            // Create package cards
            filteredPackages.forEach(pkg => {
                const card = document.createElement('div');
                card.className = `package-card ${pkg.category}`;

                // Generate features list
                const features = pkg.features.map(feature =>
                    `<li><i class="fas fa-check"></i> ${feature}</li>`
                ).join('');

                card.innerHTML = `
                    ${pkg.badge ? `<div class="package-badge">${pkg.badge}</div>` : ''}
                    <div class="package-img">
                        <img src="${pkg.image}" alt="${pkg.name}">
                    </div>
                    <div class="package-info">
                        <div class="package-header">
                            <h3 class="package-title">${pkg.name}</h3>
                        </div>
                        <div class="package-destination">
                            <i class="fas fa-map-marker-alt"></i> ${pkg.destination}
                        </div>
                        <p class="package-description">${pkg.description}</p>
                        <div class="package-features">
                            <ul class="feature-list">
                                ${features}
                            </ul>
                        </div>
                        <div class="package-footer">
                            <div class="package-price">
                                $${pkg.price}
                                <span>${pkg.duration} • All Inclusive</span>
                            </div>
                            <button class="package-btn" onclick="bookPackage(${pkg.id})">
                                <i class="fas fa-gem"></i> Book Now
                            </button>
                        </div>
                    </div>
                `;

                grid.appendChild(card);
            });
        }

        // Function to scroll tabs
        function scrollTabs(direction) {
            const tabsContainer = document.querySelector('.filter-tabs');
            const scrollAmount = 200;
            
            if (direction === 'left') {
                tabsContainer.scrollLeft -= scrollAmount;
            } else {
                tabsContainer.scrollLeft += scrollAmount;
            }
        }

        // Add touch/swipe functionality
        function addSwipeFunctionality() {
            const tabsContainer = document.querySelector('.filter-tabs');
            
            // Mouse events
            tabsContainer.addEventListener('mousedown', (e) => {
                isDragging = true;
                startX = e.pageX - tabsContainer.offsetLeft;
                scrollLeft = tabsContainer.scrollLeft;
                tabsContainer.style.cursor = 'grabbing';
            });

            tabsContainer.addEventListener('mouseleave', () => {
                isDragging = false;
                tabsContainer.style.cursor = 'grab';
            });

            tabsContainer.addEventListener('mouseup', () => {
                isDragging = false;
                tabsContainer.style.cursor = 'grab';
            });

            tabsContainer.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                e.preventDefault();
                const x = e.pageX - tabsContainer.offsetLeft;
                const walk = (x - startX) * 2;
                tabsContainer.scrollLeft = scrollLeft - walk;
            });

            // Touch events for mobile
            tabsContainer.addEventListener('touchstart', (e) => {
                isDragging = true;
                startX = e.touches[0].pageX - tabsContainer.offsetLeft;
                scrollLeft = tabsContainer.scrollLeft;
            });

            tabsContainer.addEventListener('touchend', () => {
                isDragging = false;
            });

            tabsContainer.addEventListener('touchmove', (e) => {
                if (!isDragging) return;
                const x = e.touches[0].pageX - tabsContainer.offsetLeft;
                const walk = (x - startX) * 2;
                tabsContainer.scrollLeft = scrollLeft - walk;
            });
        }

        // Show/hide scroll buttons based on scroll position
        function updateScrollButtons() {
            const tabsContainer = document.querySelector('.filter-tabs');
            const leftBtn = document.querySelector('.scroll-btn.left');
            const rightBtn = document.querySelector('.scroll-btn.right');
            
            if (tabsContainer.scrollLeft > 0) {
                leftBtn.style.display = 'flex';
            } else {
                leftBtn.style.display = 'none';
            }
            
            if (tabsContainer.scrollLeft < (tabsContainer.scrollWidth - tabsContainer.clientWidth)) {
                rightBtn.style.display = 'flex';
            } else {
                rightBtn.style.display = 'none';
            }
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function () {
            // Render initial packages
            renderPackages();

            // Filter tab functionality
            const filterTabs = document.querySelectorAll('.filter-tab');
            filterTabs.forEach(tab => {
                tab.addEventListener('click', function () {
                    // Update active tab
                    filterTabs.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');

                    // Get filter and apply
                    const filter = this.getAttribute('data-filter');
                    currentFilter = filter;
                    renderPackages(filter);
                });
            });

            // Add swipe functionality to tabs
            addSwipeFunctionality();

            // Update scroll buttons on scroll
            const tabsContainer = document.querySelector('.filter-tabs');
            tabsContainer.addEventListener('scroll', updateScrollButtons);
            updateScrollButtons(); // Initial check

            // Book package functionality
            window.bookPackage = function (packageId) {
                const pkg = luxuryPackages.find(p => p.id === packageId);
                if (pkg) {
                    alert(`Thank you for your interest in "${pkg.name}"!\n\nA luxury travel consultant will contact you within 24 hours to discuss your booking.\n\nPackage: ${pkg.name}\nPrice: $${pkg.price} for ${pkg.duration}`);
                }
            };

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
