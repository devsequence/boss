Fancybox.bind("[data-fancybox]", {});
$('.portfolio-for').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    loop: false,
    asNavFor: '.portfolio-nav'
});
$('.portfolio-nav').slick({
    slidesToShow: 6,
    slidesToScroll: 6,
    loop: false,
    asNavFor: '.portfolio-for',
    dots: true,
    focusOnSelect: true,
    prevArrow: $('.portfolio-nav__btn .arrow-prev'),
    nextArrow: $('.portfolio-nav__btn .arrow-next'),
});
$(window).on('scroll', function () {
    var $this = $(this),
        $header = $('.header');
    if ($this.scrollTop() > 1) {
        $header.addClass('scroll-nav');
    } else {
        $header.removeClass('scroll-nav');
    }
});
    jQuery(function ($) {
    const $sections = $('.parallax-section');

    if (!$sections.length) return;

    function updateParallax() {
    const scrollTop = $(window).scrollTop();
    const windowHeight = $(window).height();

    $sections.each(function () {
    const $section = $(this);
    const $image = $section.find('.parallax-media img');

    if (!$image.length) return;

    const offsetTop = $section.offset().top;
    const sectionHeight = $section.outerHeight();

    if (scrollTop + windowHeight > offsetTop && scrollTop < offsetTop + sectionHeight) {
    const progress = (scrollTop + windowHeight - offsetTop) / (windowHeight + sectionHeight);
    const move = (progress - 0.5) * 40;

    $image.css('transform', 'translateY(' + move + 'px)');
}
});
}

    $(window).on('scroll resize', updateParallax);
    updateParallax();
});
jQuery(function ($) {
    const $steps = $('.step-wrap .step-item');
    let current = 0;

    function animateSteps() {
        if (current >= $steps.length) {
            $steps.removeClass('active');
            current = 0;
        }

        $steps.eq(current).addClass('active');
        current++;
    }

    animateSteps();
    setInterval(animateSteps, 1200);
});

$('.faq-item__title').on('click', function () {
    const $this = $(this);
    const $parent = $this.closest('.faq-item');
    if ($parent.hasClass('active')) {
        $parent.removeClass('active');
    } else {
        $('.faq-item').removeClass('active');
        $parent.addClass('active');
    }
});

function popupOpen() {
    var $popupButton = $('.btn-popup');
    $popupButton.on('click', function (e) {
        e.preventDefault();
        var $this = $(this);
        var popupButtonData = $this.data('popup');
        if ($this.data('video-link')) {
            $('.popup video').attr('src', $this.data('video-link'))
            $('.popup').removeClass('active');
            $('div[data-popup = ' + popupButtonData + ']').addClass('active');
            $('body').addClass('is-scroll');
        } else {
            $('.popup').removeClass('active');
            $('div[data-popup = ' + popupButtonData + ']').addClass('active');
            $('body').addClass('is-scroll');
        }

    });

}

popupOpen();

$('.popup-close').on('click', function (e) {
    var $this = $(this);
    $('.popup').removeClass('active');
    $('body').removeClass('is-scroll');
    console.log('dss');
});
$('.popup-overlay').on('click', function (e) {
    var $this = $(this);
    $this.removeClass('active');
    $('.popup').removeClass('active');
    $('body').removeClass('is-scroll');
});
$('.header a').on('click', function (e) {
    e.preventDefault();
    const targetClass = $(this).attr('data-nav');
    const $headerHeight = $('.header').height;
    const $target = $('#' + targetClass);
    if ($target.length) {
        $('html, body').animate({
            scrollTop: $target.offset().top - 70
        }, 600);
    }

    $('.header-btn').removeClass('active');
    $('.header').removeClass('active');
    $('body').removeClass('is-scroll');
});
$('.header-btn').on('click', function (e) {
    e.preventDefault();
    $(this).toggleClass('active');
    $('.header').toggleClass('active');
    $('body').toggleClass('is-scroll');
});
jQuery(function ($) {
    const $forms = $('.modal-form');

    if (!$forms.length) return;

    function setError($fieldWrap) {
    $fieldWrap.addClass('modal-error');
}

    function clearError($fieldWrap) {
    $fieldWrap.removeClass('modal-error');
}

    function onlyDigits(value) {
    return value.replace(/\D/g, '');
}

    function applyPhoneMask(value) {
    let digits = onlyDigits(value);

    if (digits.startsWith('1')) {
    digits = digits.substring(1);
}

    digits = digits.substring(0, 10);

    let result = '+1';

    if (digits.length > 0) {
    result += ' (' + digits.substring(0, 3);
}
    if (digits.length >= 4) {
    result += ') ' + digits.substring(3, 6);
}
    if (digits.length >= 7) {
    result += '-' + digits.substring(6, 10);
}

    return result;
}

    function validateName($input) {
    const value = $.trim($input.val());
    const $wrap = $input.closest('.modal-input');

    if (!value) {
    setError($wrap);
    return false;
}

    clearError($wrap);
    return true;
}

    function validatePhone($input) {
        const value = $.trim($input.val());
        const digits = onlyDigits(value);
        const $wrap = $input.closest('.modal-input');

        let normalized = digits;
        if (normalized.startsWith('1')) {
            normalized = normalized.substring(1);
        }

        if (normalized.length !== 10) {
            $wrap.removeClass('input-check').addClass('modal-error');
            return false;
        }

        $wrap.removeClass('modal-error').addClass('input-check');
        return true;
    }

    function validateEmail($input) {
        const value = $.trim($input.val());
        const $wrap = $input.closest('.modal-input');

        if (!value) {
            $wrap.removeClass('modal-error input-check');
            return true;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(value)) {
            $wrap.removeClass('input-check').addClass('modal-error');
            return false;
        }

        $wrap.removeClass('modal-error').addClass('input-check');
        return true;
    }

    function validateSelect($input) {
    const value = $.trim($input.val());
    const $wrap = $input.closest('.modal-select');

    if (!value) {
    setError($wrap);
    return false;
}

    clearError($wrap);
    return true;
}

    function validateField($field) {
    const type = ($field.attr('type') || '').toLowerCase();
    const name = ($field.attr('name') || '').toLowerCase();

    if (type === 'text' || name === 'name') {
    return validateName($field);
}

    if (type === 'tel' || name === 'phone') {
    return validatePhone($field);
}

    if (type === 'email' || name === 'email') {
    return validateEmail($field);
}

    if ($field.hasClass('modal-select__select')) {
    return validateSelect($field);
}

    return true;
}

    function isFormValid($form) {
    const $name = $form.find('input[name="name"]');
    const $phone = $form.find('input[name="phone"]');
    const $email = $form.find('input[name="email"]');
    const $select = $form.find('.modal-select__select');

    const validName = validateName($name);
    const validPhone = validatePhone($phone);
    const validEmail = validateEmail($email);
    const validSelect = validateSelect($select);

    return validName && validPhone && validEmail && validSelect;
}

    function checkRequiredFilled($form) {
    const name = $.trim($form.find('input[name="name"]').val());
    const phone = $.trim($form.find('input[name="phone"]').val());
    const select = $.trim($form.find('.modal-select__select').val());

    const phoneDigits = onlyDigits(phone).replace(/^1/, '');

    return !!name && !!select && phoneDigits.length === 10;
}

    function updateSubmitState($form) {
    const $btn = $form.find('button[type="submit"]');
    const enabled = checkRequiredFilled($form) && isFormValidSilent($form);

    $btn.prop('disabled', !enabled);

    if (enabled) {
    $btn.removeClass('disable');
} else {
    $btn.addClass('disable');
}
}

    function isFormValidSilent($form) {
    const $name = $form.find('input[name="name"]');
    const $phone = $form.find('input[name="phone"]');
    const $email = $form.find('input[name="email"]');
    const $select = $form.find('.modal-select__select');

    const name = $.trim($name.val());
    const phone = $.trim($phone.val());
    const email = $.trim($email.val());
    const select = $.trim($select.val());

    let phoneDigits = onlyDigits(phone);
    if (phoneDigits.startsWith('1')) {
    phoneDigits = phoneDigits.substring(1);
}

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) return false;
    if (phoneDigits.length !== 10) return false;
    if (!select) return false;
    if (email && !emailRegex.test(email)) return false;

    return true;
}

    // dropdown open/close
    $(document).on('click', '.modal-select__title', function (e) {
    e.preventDefault();
    e.stopPropagation();

    const $select = $(this).closest('.modal-select');
    $('.modal-select').not($select).removeClass('is-open');
    $select.toggleClass('is-open');
});

    // dropdown choose
    $(document).on('click', '.modal-select ul li', function (e) {
    e.preventDefault();
    e.stopPropagation();

    const $item = $(this);
    const value = $.trim($item.text());
    const $select = $item.closest('.modal-select');
    const $form = $item.closest('form');

    $select.find('.modal-select__title').text(value);
    $select.find('.modal-select__select').val(value);

    $select.find('li').removeClass('selected');
    $item.addClass('selected');
    $select.removeClass('is-open');

    validateSelect($select.find('.modal-select__select'));
    updateSubmitState($form);
});

    $(document).on('click', function () {
    $('.modal-select').removeClass('is-open');
});

    $(document).on('click', '.modal-select', function (e) {
    e.stopPropagation();
});

    // phone mask
    $(document).on('input', '.modal-form input[name="phone"]', function () {
    const $input = $(this);
    const masked = applyPhoneMask($input.val());
    $input.val(masked);

    validatePhone($input);
    updateSubmitState($input.closest('form'));
});

    // validate on input
    $(document).on('input', '.modal-form input[name="name"]', function () {
    validateName($(this));
    updateSubmitState($(this).closest('form'));
});

    $(document).on('input', '.modal-form input[name="email"]', function () {
    validateEmail($(this));
    updateSubmitState($(this).closest('form'));
});

    // validate on blur
    $(document).on('blur', '.modal-form input[name="name"], .modal-form input[name="phone"], .modal-form input[name="email"]', function () {
    validateField($(this));
    updateSubmitState($(this).closest('form'));
});

    // submit
    $forms.on('submit', function (e) {
    const $form = $(this);

    if (!isFormValid($form)) {
    e.preventDefault();
    updateSubmitState($form);
    return false;
}
});

    // init
    $forms.each(function () {
    updateSubmitState($(this));
});
});

//
// jQuery(document).ready(function ($) {
//     let started = false;
//
//     function startCounter() {
//         const section = $('.about-number');
//
//         if (!section.length) return;
//
//         const sectionTop = section.offset().top;
//         const scrollTop = $(window).scrollTop();
//         const windowHeight = $(window).height();
//
//         if (!started && scrollTop + windowHeight > sectionTop + 50) {
//             started = true;
//
//             $('.about-number__item span').each(function () {
//                 const $this = $(this);
//                 const target = parseInt($this.attr('data-number'));
//                 const originalText = $this.text();
//
//                 let suffix = '';
//                 if (originalText.includes('++')) {
//                     suffix = '++';
//                 } else if (originalText.includes('+')) {
//                     suffix = '+';
//                 }
//
//                 $({ countNum: 0 }).animate(
//                     { countNum: target },
//                     {
//                         duration: 2000,
//                         easing: 'swing',
//                         step: function () {
//                             $this.text(Math.floor(this.countNum) + suffix);
//                         },
//                         complete: function () {
//                             $this.text(target + suffix);
//                         }
//                     }
//                 );
//             });
//         }
//     }
//
//     $(window).on('scroll load', startCounter);
// });
//
// jQuery(document).ready(function ($) {
//     const $slider = $('.reviews-slider');
//     const $progress = $('.reviews-progress span');
//
//     $slider.on('init reInit afterChange', function (event, slick, currentSlide) {
//         const i = (currentSlide ? currentSlide : 0) + 1;
//         const calc = (i / slick.slideCount) * 100;
//
//         $progress.css('width', calc + '%');
//     });
//
//     $slider.slick({
//         slidesToShow: 3,
//         infinite: true,
//         slidesToScroll: 1,
//         prevArrow: $('.reviews .arrow-prev'),
//         nextArrow: $('.reviews .arrow-next'),
//         dots: false,
//         responsive: [
//             {
//                 breakpoint: 769,
//                 settings: {
//                     slidesToShow: 1,
//                     variableWidth: true
//                 }
//             }
//         ]
//     });
// });
// jQuery(document).ready(function ($) {
//     const $slider = $('.projects-wrap');
//     const mobileBreakpoint = 769;
//
//     function initProjectsSlider() {
//         if ($(window).width() < mobileBreakpoint) {
//             if (!$slider.hasClass('slick-initialized')) {
//                 $slider.slick({
//                     slidesToShow: 1,
//                     slidesToScroll: 1,
//                     infinite: true,
//                     arrows: false,
//                     dots: false,
//                     variableWidth: true,
//                 });
//             }
//         } else {
//             if ($slider.hasClass('slick-initialized')) {
//                 $slider.slick('unslick');
//             }
//         }
//     }
//
//     initProjectsSlider();
//
//     $(window).on('resize orientationchange', function () {
//         initProjectsSlider();
//     });
// });
//
// function popupOpen() {
//     var $popupButton = $('.btn-popup');
//     $popupButton.on('click', function (e) {
//         e.preventDefault();
//         var $this = $(this);
//         var popupButtonData = $this.data('popup');
//         if($this.data('video-link')){
//             $('.popup video').attr('src', $this.data('video-link'))
//             $('.popup').removeClass('active');
//             $('div[data-popup = '+popupButtonData+']').addClass('active');
//             $('body').addClass('is-scroll');
//         }else{
//             $('.popup').removeClass('active');
//             $('div[data-popup = '+popupButtonData+']').addClass('active');
//             $('body').addClass('is-scroll');
//         }
//
//     });
//
// }
//
// popupOpen();
//
// $('.popup-close').on('click', function (e) {
//     var $this = $(this);
//     $('.popup').removeClass('active');
//     $('.popup-overlay').removeClass('active');
//     $('body').removeClass('is-scroll');
//     console.log('dss');
// });
// $('.popup-overlay').on('click', function (e) {
//     var $this = $(this);
//     $this.removeClass('active');
//     $('.popup').removeClass('active');
//     $('body').removeClass('is-scroll');
// });
// // $('.header a').on('click', function (e) {
// //     e.preventDefault();
// //     const targetClass = $(this).attr('data-nav');
// //     const $headerHeight = $('.header').height;
// //     const $target = $('#' + targetClass);
// //     if ($target.length) {
// //         $('html, body').animate({
// //             scrollTop: $target.offset().top - 70
// //         }, 600);
// //     }
// //
// //     $('.header-btn').removeClass('active');
// //     $('.header').removeClass('active');
// //     $('body').removeClass('is-scroll');
// // });
// $('.header-btn').on('click', function (e) {
//     e.preventDefault();
//     $(this).toggleClass('active');
//     $('.header').toggleClass('active');
//     $('body').toggleClass('is-scroll');
// });
//
// $('.faq-item__title').on('click', function () {
//     const $this = $(this);
//     const $parent = $this.closest('.faq-item');
//     if ($parent.hasClass('active')) {
//         $parent.removeClass('active');
//     } else {
//         $('.faq-item').removeClass('active');
//         $parent.addClass('active');
//     }
// });
//
// $('.has-sub > a').on('click', function (e) {
//     e.preventDefault();
//     const $this = $(this);
//     const $parent = $this.parent();
//     $parent.toggleClass('active');
// });
// $(document).mouseup( function(e){
//     var div = $( ".has-sub" );
//     if ( !div.is(e.target)
//         && div.has(e.target).length === 0 ) {
//         div.removeClass('active');
//     }
// });
// $('.menu-item-has-children > a').on('click', function (e) {
//     e.preventDefault();
//     const $this = $(this);
//     const $parent = $this.parent();
//     $('.menu-item-has-children').removeClass('active');
//     $parent.toggleClass('active');
// });
// $(document).mouseup( function(e){
//     var div = $( ".menu-item-has-children" );
//     if ( !div.is(e.target)
//         && div.has(e.target).length === 0 ) {
//         div.removeClass('active');
//     }
// });
//
// $('.tab-nav a').on('click', function (e) {
//     e.preventDefault();
//     const dataValue = $(this).attr('data-tab');
//     if ($(this).hasClass('active')) return;
//     $('.tab-nav a').removeClass('active');
//     $('.tab-item').removeClass('active');
//     $(this).addClass('active');
//     $('[data-tab="' + dataValue + '"]').addClass('active');
// });
// jQuery(document).ready(function ($) {
//     function pauseAllVideos() {
//         $('video.js-dynamic-video').each(function () {
//             this.pause();
//         });
//     }
//
//     function showAllPlayButtons() {
//         $('.play').removeClass('hidden');
//     }
//
//     function bindVideoEvents(video, $playBtn) {
//         video.addEventListener('play', function () {
//             $playBtn.addClass('hidden');
//         });
//
//         video.addEventListener('pause', function () {
//             $playBtn.removeClass('hidden');
//         });
//
//         video.addEventListener('ended', function () {
//             $playBtn.removeClass('hidden');
//         });
//     }
//
//     function createVideo($videoBox, videoSrc, $playBtn) {
//         const poster = $videoBox.find('img').first().attr('src') || '';
//
//         const $video = $(`
//             <video class="js-dynamic-video" playsinline preload="metadata" controls>
//                 <source src="${videoSrc}" type="video/mp4">
//             </video>
//         `);
//
//         if (poster) {
//             $video.attr('poster', poster);
//         }
//
//         $videoBox.find('img').first().remove();
//         $videoBox.append($video);
//
//         const video = $video[0];
//         bindVideoEvents(video, $playBtn);
//
//         return video;
//     }
//
//     $(document).on('click', '.play', function (e) {
//         e.preventDefault();
//
//         const $playBtn = $(this);
//         let $videoBox = $playBtn.closest('[data-video]');
//
//         if (!$videoBox.length) {
//             $videoBox = $playBtn.closest('.video-section__controls').prev('[data-video]');
//         }
//
//         if (!$videoBox.length) return;
//
//         const videoSrc = $videoBox.data('video');
//         if (!videoSrc) return;
//
//         pauseAllVideos();
//         showAllPlayButtons();
//
//         let video = $videoBox.find('video.js-dynamic-video').get(0);
//
//         if (!video) {
//             video = createVideo($videoBox, videoSrc, $playBtn);
//         }
//
//         video.play();
//     });
// });
//
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        disable: 'mobile',
        once: true,
    });
    requestAnimationFrame(() => AOS.refresh());
    setTimeout(() => AOS.refresh(), 200);
});