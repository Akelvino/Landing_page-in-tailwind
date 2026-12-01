const navMenu = document.getElementById("nav-menu");
const Hamburg = document.getElementById("hamburg");
const navLinks = document.querySelectorAll(".nav_link");

Hamburg.addEventListener("click", ()=>{
    Hamburg.classList.toggle("ri-menu-line");
    Hamburg.classList.toggle("ri-close-line");

navMenu?.classList.toggle("-translate-y-full");
  navMenu?.classList.toggle("translate-y-0");
  navMenu?.classList.toggle("opacity-0");
  navMenu?.classList.toggle("opacity-100");
  navMenu?.classList.toggle("pointer-events-none");
  navMenu?.classList.toggle("pointer-events-auto");

  

})

function closeNavMenu() {
  if (!navMenu?.classList.contains("translate-y-0")) return;

  navMenu.classList.remove("translate-y-0");
  navMenu.classList.add("-translate-y-full");
  navMenu.classList.remove("opacity-100");
  navMenu.classList.add("opacity-0");
  navMenu.classList.remove("pointer-events-auto");
  navMenu.classList.add("pointer-events-none");

  Hamburg?.classList.remove("ri-close-line");
  Hamburg?.classList.add("ri-menu-line");
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeNavMenu);
})



const partnerSwiper = new Swiper('.partner-swiper', {
  loop: true,
  slidesPerView: 'auto',
  speed: 7000,
  allowTouchMove: false,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
    pauseOnMouseEnter: true
  },
});


const swiper = new Swiper('.testimonial_swiper', {
  loop: true,
  speed: 5000,
  spaceBetween: 16,
  clickable:true,
  autoplay:{
    delay:0,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
    pauseOnMouseEnter: true
  },

  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 3000,
    delay: 600,
    reset: true,
});

sr.reveal(".hero__content", { origin: 'top' });
sr.reveal(".hero__image", { origin: 'right' });
sr.reveal(".partner__content");
sr.reveal(".about__content");
sr.reveal(".about__item",{distance:'100px', interval:700});
sr.reveal(".feature__item",{distance:'100px', interval:700});
sr.reveal(".help__content");
sr.reveal(".schedule__image",{origin:'left'});
sr.reveal(".schedule__item",{origin:'right'});
sr.reveal(".pricing__content");
sr.reveal(".services__content");
sr.reveal(".testimonials__content");