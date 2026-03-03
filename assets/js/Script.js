// Loading
const images = document.querySelectorAll("img");
let isLoaded = false;
let isLoadingAnimationEnd = false;
const imgLoad = imagesLoaded(images);

const entranceAnimation = () => {
    const tl = gsap.timeline();
    tl.to(".loading-image", {
        y: -100,
        duration: 1,
        ease: "power2.inOut"
    })
    .to(
      ".loading",
      {
        yPercent: -100,
        duration: 1.25,
        ease: "power4.inOut"
      },
      0
    )
    .to(
      ".maincontent",
      {
        duration: 1,
        opacity: 1,
        y: 0,
        stagger: 0.1,
        ease: "power2.out"
      },
      0.6
    )
    .to(
      ".site-footer",
      {
        duration: 1,
        opacity: 1,
        stagger: 0.1,
        ease: "power2.out"
      },
      0.6
    )
    .to(
      ".site-header",
      {
        duration: 1,
        opacity: 1,
        stagger: 0.1,
        ease: "power2.out"
      },
      0.6
    );
};

const loadingAnimation = () => {
  const tl = gsap
    .timeline({
      onComplete: () => {
        isLoadingAnimationEnd = true;
        if (isLoaded) entranceAnimation();
      }
    })
    .from(".loading", {
      yPercent: 100,
      ease: "power3.inOut",
      duration: 1
    })
    .from(
      ".loading-image",
      {
        y: 80,
        duration: 1,
        ease: "power2.out"
      },
      0.5
    );
};

loadingAnimation();

imgLoad.on("always", function () {
  isLoaded = true;
  if (isLoadingAnimationEnd) entranceAnimation();
});

// mainmenu
document.addEventListener("DOMContentLoaded", function () {
    const t1 = gsap.timeline({ paused: true });

    t1.to(".mainmenu", {
        duration: 1,
        width: "100%",
        ease: "expo.inOut"
    })
    .to(".sidemenu__channel", {
        opacity: 0,
        duration: 1,
        ease: "expo.inOut"
    },0.5)

    t1.to(".mainmenu__item a, .mainmenu__info", 0.6, {
        opacity: 1,
        top: "0px",
        ease: "expo.inOut"
        },
        0.5,
        "-=0.8"
    );

    t1.reverse();

    document.addEventListener("click", function (event) {
        if (
            event.target.matches(".hamburger-menu") ||
            event.target.closest(".hamburger-menu")
        ) {
        t1.reversed(!t1.reversed());
        } else if (
            event.target.matches(".mainmenu__item a") ||
            event.target.closest(".mainmenu__item a")
        ) {
        t1.reversed(!t1.reversed());
        }
    });
});

// Accordion
$("#feature-01").show();
var $accordionToggles = $('.accordion').find('.accordion-toggle');
$accordionToggles.click(function() {
    var $thisToggle = $(this);
    var $thisFeature = $(this).attr("data-content");
    var $thisPanel = $thisToggle.next('.accordion-panel');
    $(".feature-img img").hide();
    $("#"+$thisFeature).show();

    if ($thisToggle.hasClass('active-tab')) {
        $thisToggle.removeClass('active-tab');
        $thisPanel.removeClass('is-open').slideUp('fast');
    } else {
        $accordionToggles.removeClass('active-tab');
        $('.accordion-panel').removeClass('is-open').slideUp('fast');
        $thisToggle.addClass('active-tab');
        $thisPanel.addClass('is-open').slideDown('fast');
    }
});

// Element Animate
$(document).ready(function() {
    $(window).scroll(function () {
        if (window.innerWidth >= 1024) { // 條件判斷，只在桌機版執行
            if ($(this).scrollTop() > 700) {
                $('.goto.is-top').fadeIn();
                $('.goto.is-top .goto__button').addClass('is-active');
                $('.site-header .topmenu').addClass('is-active');
            } else {
                $('.goto.is-top').fadeOut();
                $('.goto.is-top .goto__button').removeClass('is-active');
                $('.site-header .topmenu').removeClass('is-active');
            }
        }
    });
});

// Go Top
$('.goto__button.is-top').click(function () {
    $("html, body").animate({
        scrollTop: 0
    }, 100);
    return false;
});

$('.play-button').on('click', function() {
    $(this).addClass('is-active');
    $('.video')[0].src += "&autoplay=1";
    ev.preventDefault();
});