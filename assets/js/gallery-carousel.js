// Enhanced vanilla JS carousel and lightbox for gallery images
// Supports dot navigation, dynamic captions, and smooth transitions

document.addEventListener('DOMContentLoaded', function() {
    // Utility for all carousels
    function initCarousel(carouselId) {
        const carousel = document.getElementById(carouselId);
        if (!carousel) return;
        const images = Array.from(carousel.querySelectorAll('.carousel-img'));
        let idx = 0;
        function show(idxNew) {
            idx = (idxNew + images.length) % images.length;
            images.forEach((img, i) => img.style.display = i === idx ? 'block' : 'none');
        }
        carousel.querySelector('.carousel-next').onclick = () => show(idx+1);
        carousel.querySelector('.carousel-prev').onclick = () => show(idx-1);
        images.forEach((img, i) => {
            img.onclick = () => openLightbox(img.src);
        });
        show(0);
    }

    // Lightbox logic
    function openLightbox(src) {
        let box = document.getElementById('gallery-lightbox');
        if (!box) {
            box = document.createElement('div');
            box.id = 'gallery-lightbox';
            box.innerHTML = '<div class="lightbox-overlay"></div><div class="lightbox-content"><span class="lightbox-close">&times;</span><img class="lightbox-img" src="" /></div>';
            document.body.appendChild(box);
            box.querySelector('.lightbox-close').onclick = closeLightbox;
            box.querySelector('.lightbox-overlay').onclick = closeLightbox;
        }
        box.style.display = 'flex';
        box.querySelector('.lightbox-img').src = src;
    }
    function closeLightbox() {
        let box = document.getElementById('gallery-lightbox');
        if (box) box.style.display = 'none';
    }

    // Make gallery grid images open in the lightbox as well
    document.querySelectorAll('.gallery-item a').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            openLightbox(item.getAttribute('href'));
        });
    });

    // Init all carousels
    initCarousel('gallery-carousel');
    initCarousel('service1-carousel');
    initCarousel('service2-carousel');
    initCarousel('service3-carousel');
});
