$(window).scroll(function() {
    var scroll = $(window).scrollTop();
    if (scroll >= 50) {
        $('header').addClass("fixed");
    } else {
        $('header').removeClass("fixed");
    }
});

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 40,
    loop: true,
    
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
        640: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        },
      },
  });

  var swiper = new Swiper(".mySwiper2", {
    slidesPerView: 1,
    spaceBetween: 40,
    loop: true,
    
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
        640: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        },
      },
  });

  
    document.addEventListener('DOMContentLoaded', function () {
      const monthlyRadio = document.getElementById('switchMonthly');
      const yearlyRadio = document.getElementById('switchYearly');
      const toggleBoxes = document.querySelectorAll('.toggle-box');
  
      function updatePrices(planType) {
        toggleBoxes.forEach(box => {
          const shortBox = box.querySelector('.short-box');
          const priceEl = shortBox.querySelector('.price');
          const durationEl = shortBox.querySelector('.duration');
  
          const monthlyPrice = shortBox.getAttribute('data-monthly');
          const yearlyPrice = shortBox.getAttribute('data-yearly');
  
          if (planType === 'Monthly') {
            priceEl.textContent = monthlyPrice;
            durationEl.textContent = 'Month';
          } else {
            priceEl.textContent = yearlyPrice;
            durationEl.textContent = 'Year';
          }
        });
      }
  
      // Initial setup
      updatePrices(monthlyRadio.checked ? 'Monthly' : 'Yearly');
  
      // Toggle listeners
      monthlyRadio.addEventListener('change', () => updatePrices('Monthly'));
      yearlyRadio.addEventListener('change', () => updatePrices('Yearly'));
    });
  