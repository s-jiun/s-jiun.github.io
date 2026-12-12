/* ===================================================================
 * Ceevee 2.0.0 - Main JS
 *
 * ------------------------------------------------------------------- */

(function(html) {

    "use strict";
    
    html.className = html.className.replace(/\bno-js\b/g, '') + ' js ';


   /* Preloader
    * -------------------------------------------------- */
    const ssPreloader = function() {

        const preloader = document.querySelector('#preloader');
        if (!preloader) return;

        window.addEventListener('load', function() {
            
            document.querySelector('body').classList.remove('ss-preload');
            document.querySelector('body').classList.add('ss-loaded');

            preloader.addEventListener('transitionend', function(e) {
                if (e.target.matches("#preloader")) {
                    this.style.display = 'none';
                }
            });

        });

        // force page scroll position to top at page refresh
        // window.addEventListener('beforeunload' , function () {
        //     window.scrollTo(0, 0);
        // });

    }; // end ssPreloader


   /* Parallax
    * -------------------------------------------------- */
    const ssParallax = function() { 

        if (document.querySelector('.rellax')) new Rellax('.rellax');

    }; // end ssParallax


   /* Move header menu
    * -------------------------------------------------- */
    const ssMoveHeader = function () {

        const hdr = document.querySelector('.s-header');
        const hero = document.querySelector('#hero');
        let triggerHeight;

        if (!(hdr && hero) || hdr.classList.contains('s-header--portfolio')) return;

        setTimeout(function(){
            triggerHeight = hero.offsetHeight - 170;
        }, 300);

        window.addEventListener('scroll', function () {

            let loc = window.scrollY;
           

            if (loc > triggerHeight) {
                hdr.classList.add('sticky');
            } else {
                hdr.classList.remove('sticky');
            }

            if (loc > triggerHeight + 20) {
                hdr.classList.add('offset');
            } else {
                hdr.classList.remove('offset');
            }

            if (loc > triggerHeight + 150) {
                hdr.classList.add('scrolling');
            } else {
                hdr.classList.remove('scrolling');
            }

        });

    }; // end ssMoveHeader


   /* Mobile Menu
    * ---------------------------------------------------- */ 
    const ssMobileMenu = function() {

        const toggleButton = document.querySelector('.s-header__menu-toggle');
        const headerNavWrap = document.querySelector('.s-header__nav-wrap');
        const siteBody = document.querySelector("body");

        if (!(toggleButton && headerNavWrap)) return;

        const mobile = window.matchMedia('(max-width: 800px)');

        const setMenuOpen = function (open) {
            toggleButton.classList.toggle('is-clicked', open);
            siteBody.classList.toggle('menu-is-open', open);
            toggleButton.setAttribute('aria-expanded', String(open));
        };

        toggleButton.addEventListener('click', function (event) {
            event.preventDefault();
            setMenuOpen(!siteBody.classList.contains('menu-is-open'));
        });

        headerNavWrap.querySelectorAll('.s-header__nav a').forEach(function (link) {
            link.addEventListener('click', function () {
                if (!mobile.matches) return;
                setMenuOpen(false);

                if (toggleButton.tagName === 'BUTTON') {
                    const destination = document.getElementById(link.hash.slice(1));
                    if (destination) {
                        destination.tabIndex = -1;
                        destination.focus({ preventScroll: true });
                    }
                }
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key !== 'Escape' || !siteBody.classList.contains('menu-is-open')) return;
            setMenuOpen(false);
            toggleButton.focus();
        });

        mobile.addEventListener('change', function (event) {
            if (!event.matches) setMenuOpen(false);
        });

    }; // end ssMobileMenu


   /* Highlight active menu link on pagescroll
    * ------------------------------------------------------ */
    const ssScrollSpy = function() {

        const sections = document.querySelectorAll(".target-section");

        // Add an event listener listening for scroll
        window.addEventListener("scroll", navHighlight);

        function navHighlight() {
        
            // Get current scroll position
            let scrollY = window.pageYOffset;
        
            // Loop through sections to get height(including padding and border), 
            // top and ID values for each
            sections.forEach(function(current) {
                const sectionHeight = current.offsetHeight;
                const sectionTop = current.offsetTop - 50;
                const sectionId = current.getAttribute("id");
            
               /* If our current scroll position enters the space where current section 
                * on screen is, add .current class to parent element(li) of the thecorresponding 
                * navigation link, else remove it. To know which link is active, we use 
                * sectionId variable we are getting while looping through sections as 
                * an selector
                */
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelector(".s-header__nav a[href*=" + sectionId + "]").parentNode.classList.add("current");
                } else {
                    document.querySelector(".s-header__nav a[href*=" + sectionId + "]").parentNode.classList.remove("current");
                }
            });
        }

    }; // end ssScrollSpy


   /* Swiper
    * ------------------------------------------------------ */ 
    const ssSwiper = function() {

        const mySwiper = new Swiper('.swiper-container', {

            slidesPerView: 1,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },          
            breakpoints: {
                // when window width is >= 401px
                401: {
                    slidesPerView: 1,
                    spaceBetween: 20
                },
                // when window width is >= 801px
                801: {
                    slidesPerView: 2,
                    spaceBetween: 48
                }
            }
         });

    }; // end ssSwiper


   /* Lightbox
    * ------------------------------------------------------ */
    const ssLightbox = function() {

        const folioLinks = document.querySelectorAll('.folio-item a');
        const modals = [];

        folioLinks.forEach(function(link) {
            let modalbox = link.getAttribute('href');
            let instance = basicLightbox.create(
                document.querySelector(modalbox),
                {
                    onShow: function(instance) {
                        //detect Escape key press
                        document.addEventListener("keydown", function(evt) {
                            evt = evt || window.event;
                            if(evt.keyCode === 27){
                            instance.close();
                            }
                        });
                    }
                }
            )
            modals.push(instance);
        });

        folioLinks.forEach(function(link, index) {
            link.addEventListener("click", function(e) {
                e.preventDefault();
                modals[index].show();
            });
        });

    };  // end ssLightbox


   /* Alert boxes
    * ------------------------------------------------------ */
    const ssAlertBoxes = function() {

        const boxes = document.querySelectorAll('.alert-box');
  
        boxes.forEach(function(box) {

            box.addEventListener('click', function(e){
                if (e.target.matches(".alert-box__close")) {
                    e.stopPropagation();
                    e.target.parentElement.classList.add("hideit");

                    setTimeout(function() {
                        box.style.display = "none";
                    }, 500)
                }    
            });

        })

    }; // end ssAlertBoxes


   /* Smoothscroll
    * ------------------------------------------------------ */
    const ssSmoothScroll = function () {
        
        const triggers = document.querySelectorAll(".smoothscroll");

        triggers.forEach(function(trigger) {
            if (trigger.closest('.s-header--portfolio')) return;
            trigger.addEventListener("click", function() {
                const target = trigger.getAttribute("href");

                Jump(target, {
                    duration: 1200,
                });
            });
        });

    }; // end ssSmoothScroll


   /* back to top
    * ------------------------------------------------------ */
    const ssBackToTop = function() {

        const pxShow = 900;
        const goTopButton = document.querySelector(".ss-go-top");

        if (!goTopButton) return;

        // Show or hide the button
        if (window.scrollY >= pxShow) goTopButton.classList.add("link-is-visible");

        window.addEventListener('scroll', function() {
            if (window.scrollY >= pxShow) {
                if(!goTopButton.classList.contains('link-is-visible')) goTopButton.classList.add("link-is-visible")
            } else {
                goTopButton.classList.remove("link-is-visible")
            }
        });

    }; // end ssBackToTop



   /* Portfolio entrances */
    const ssPortfolioMotion = function () {
        const page = document.querySelector('.portfolio-page');
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (!page || !window.IntersectionObserver || !Element.prototype.animate) return;

        const groups = [
            ['.s-hero--portfolio', '.portfolio-portrait img, h1, .portfolio-role, .portfolio-intro, .portfolio-actions'],
            ['.portfolio-section-heading', 'h2, .portfolio-project-links'],
            ['.ai-project', 'h3, .ai-project__panel, .ai-project__screenshot, .ai-project__details, .ai-project__stack'],
            ['.s-about--portfolio', 'h2, .s-about__content > p, .s-about__content-bottom'],
            ['.resume-overview', 'h2, .resume-overview__entries > article'],
            ['.resume-details .resume-block', '.resume-block__header'],
            ['.s-resume__section', 'h3'],
            ['.portfolio-skills', 'h2, .portfolio-skills__list > div'],
            ['.s-portfolio__header, .archive-project', 'h2, .archive-project__content > div, .archive-project__content a'],
        ];
        const animations = new Set();
        const delays = new Map();
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                observer.unobserve(entry.target);
                if (motion.matches) return;

                const animation = entry.target.animate([
                    { opacity: .12, transform: 'translateY(12px)' },
                    { opacity: 1, transform: 'translateY(0)' },
                ], {
                    duration: 580,
                    delay: delays.get(entry.target),
                    easing: 'ease-out',
                    fill: 'backwards',
                });
                animations.add(animation);
                const remove = function () { animations.delete(animation); };
                animation.onfinish = remove;
                animation.oncancel = remove;
            });
        }, { rootMargin: '0px 0px -10% 0px' });

        groups.forEach(function ([group, items]) {
            page.querySelectorAll(group).forEach(function (element) {
                element.querySelectorAll(items).forEach(function (item, index) {
                    delays.set(item, Math.min(index * 95, 380));
                    observer.observe(item);
                });
            });
        });

        motion.addEventListener('change', function (event) {
            if (event.matches) animations.forEach(function (animation) { animation.cancel(); });
        });
    };


   /* initialize
    * ------------------------------------------------------ */
    (function ssInit() {

        ssPreloader();
        ssParallax();
        ssMoveHeader();
        ssMobileMenu();
        ssScrollSpy();
        ssSwiper();
        ssLightbox();
        ssAlertBoxes();
        ssSmoothScroll();
        ssBackToTop();
        ssPortfolioMotion();

    })();

})(document.documentElement);