 // Initialize the map
        const map = L.map('map').setView([40.7128, -74.0060], 13);

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18,
        }).addTo(map);

        // Add a marker for the office location
        const officeMarker = L.marker([40.7128, -74.0060]).addTo(map);
        officeMarker.bindPopup("<b>Wanderlust Travels HQ</b><br>123 Travel Street, Adventure City").openPopup();

        // Form submission handling
        document.getElementById('contactForm').addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;

            // In a real application, you would send this data to a server
            // For this demo, we'll just show an alert
            alert(`Thank you ${name}! Your message has been sent. We'll contact you at ${email} regarding your ${subject} inquiry within 24 hours.`);

            // Reset the form
            document.getElementById('contactForm').reset();
        });

        // Add a subtle animation to form inputs on focus
        const formInputs = document.querySelectorAll('.form-control');
        formInputs.forEach(input => {
            input.addEventListener('focus', function () {
                this.parentElement.style.transform = 'translateY(-2px)';
                this.parentElement.style.transition = 'transform 0.2s ease';
            });

            input.addEventListener('blur', function () {
                this.parentElement.style.transform = 'translateY(0)';
            });
        });

        // FAQ Accordion
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const faqItem = question.parentElement;
                faqItem.classList.toggle('active');

                // Close other FAQ items
                document.querySelectorAll('.faq-item').forEach(item => {
                    if (item !== faqItem) {
                        item.classList.remove('active');
                    }
                });
            });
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
