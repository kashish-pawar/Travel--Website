function toggleActionMenu() {
      document.querySelector('.nav-actions').classList.toggle('active');
    }

    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    let index = 0;

    function showSlide(i) {
      slides.forEach(slide => slide.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));

      slides[i].classList.add('active');
      dots[i].classList.add('active');
    }

    setInterval(() => {
      index = (index + 1) % slides.length;
      showSlide(index);
    }, 3000);

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        index = i;
        showSlide(index);
      });
    });

    // Add star ratings dynamically to hotel cards
    document.querySelectorAll('.hotel-card').forEach(card => {
      const rating = card.getAttribute('data-rating');
      const starsContainer = card.querySelector('.stars');

      if (starsContainer && rating) {
        const starCount = parseFloat(rating);
        let starsHTML = '';

        for (let i = 1; i <= 5; i++) {
          if (i <= Math.floor(starCount)) {
            starsHTML += '<i class="fas fa-star"></i>';
          } else if (i === Math.ceil(starCount) && !Number.isInteger(starCount)) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
          } else {
            starsHTML += '<i class="far fa-star"></i>';
          }
        }

        starsContainer.innerHTML = starsHTML;
      }
    });

    function openLogin(){
    document.getElementById("loginModal").classList.add("active");
}

function closeLogin(){
    document.getElementById("loginModal").classList.remove("active");
}
