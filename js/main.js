document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const headerNav = document.querySelector('.header-nav');

  if (mobileMenuBtn && headerNav) {
    // باز و بسته شدن با کلیک روی دکمه همبرگری
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // جلوگیری از انتقال کلیک به بقیه صفحه
      headerNav.classList.toggle('nav-open');
    });

    // بسته شدن منو با کلیک در فضای بیرون از آن
    document.addEventListener('click', (e) => {
      // اگر منو باز بود و کلیک کاربر خارج از منو و خارج از دکمه بود
      if (headerNav.classList.contains('nav-open') && 
          !headerNav.contains(e.target) && 
          !mobileMenuBtn.contains(e.target)) {
        
        headerNav.classList.remove('nav-open');
      }
    });
  }
});













document.addEventListener("DOMContentLoaded", () => {

    // ===== GALLERY =====
    const galleryContainer = document.getElementById('gallery-container');

    if (galleryContainer) {

        fetch('./db.json')
            .then(res => res.json())
            .then(data => {

                const gallery = data.gallery;

                gallery.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'gallery-item';

                    const img = document.createElement('img');
                    img.src = item.imageUrl;
                    img.alt = `Image ${item.id}`;

                    div.appendChild(img);
                    galleryContainer.appendChild(div);
                });

            })
            .catch(err => console.log("Gallery error:", err));
    }

});















const prSwiper = new Swiper(".prswiper", {
    slidesPerView: 1,
    spaceBetween: 10,
    
    pagination: {
        el: ".prswiper-pagination",
        clickable: true,
    },

    breakpoints: {
        480: {
            slidesPerView: 2,
            spaceBetween: 15,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 25,
        },
        1200: {
            slidesPerView: 5,
            spaceBetween: 30,
        }
    }
});





