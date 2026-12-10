'use strict';

  // =========================================================================
  // Smooth scrolling 
  // Note: requires Easing plugin - http://gsgd.co.uk/sandbox/jquery/easing/
  // =========================================================================

   jQuery('.sm-scroll').on("click",function() {
      if (location.pathname.replace(/^\//, '') === this.pathname.replace(/^\//, '') && location.hostname === this.hostname) {

         var target = jQuery(this.hash);
         target = target.length ? target : jQuery('[name=' + this.hash.slice(1) + ']');
         if (target.length) {
            jQuery('html,body').animate({
              scrollTop: target.offset().top +1
            }, 1000, 'easeInOutExpo');
            return false;
         }
      }
   });



   // =========================================================================
   // Menu
   // =========================================================================

   jQuery('#menu-trigger').on("click",function() {
      jQuery('body').toggleClass('menu-open');

      // trigger animate
      jQuery("#menu-trigger .str-1").toggleClass("top-animate");
      jQuery("#menu-trigger .str-2").toggleClass("mid-animate");
      jQuery("#menu-trigger .str-3").toggleClass("bottom-animate");

      return false;
   });


   // sub menu (on hover)
   // ====================
   jQuery('#menu .menu-item-has-children > a').on('mouseenter', function(){
      jQuery(this).next('.sub-menu').stop(true).delay(300).slideDown(300);
      jQuery(this).addClass('active');
   });
   jQuery('#menu .menu-item-has-children').on('mouseleave', function(){
      jQuery('.sub-menu').stop(true).delay(300).slideUp(300);
      jQuery('.menu-item-has-children > a').removeClass('active');
   });
   
	 
	 jQuery('.waldo-element .wpb_column > *').unwrap();
	 jQuery('.waldo-element .wpb_wrapper > *').unwrap();
	 jQuery('.waldo-element .wpb_content_element > *').unwrap();
	 jQuery('.waldo-element .vc_column-inner  > *').unwrap();
	 jQuery('.waldo-element .vc_column-inner  > *').unwrap();
	 jQuery('.waldo-element .full_section_inner  > *').unwrap();
	 
   
   


   // sub menu (on click)
   // ====================
   // $('#menu .sub-menu-trigger').on('click', function(){
   //    //slide up all the link lists
   //    $("#menu .sub-menu").slideUp(350);
   //    //slide down the link list below the h3 clicked - only if its closed
   //    if(!$(this).next().is(":visible")){
   //       $(this).next().slideDown(350);
   //    }
   //    return false;
   // })

   // close sub menu on mouse leave
   // $('#menu .menu-list').on('mouseleave', function(){
   //    $('.sub-menu').stop(true).delay(600).slideUp(350);
   // });


   // close menu on outside click
   // ============================
   jQuery(document).on("click",function(e) {
      var jQueryclicked = jQuery(e.target);
      if (!jQueryclicked.parents().hasClass("menu")) {
         // close menu
        jQuery(".menu-open #menu-trigger").click();
      }
   });



   // =======================================================================================
   // Defer videos (Youtube, Vimeo)
   // Note: When you have embed videos in your webpages it causes your page to load slower.
   // Deffering will allow your page to load quickly.
   // Source: https://www.feedthebot.com/pagespeed/defer-videos.html
   // =======================================================================================

   function init() {
   var vidDefer = document.getElementsByTagName('iframe');
   for (var i=0; i<vidDefer.length; i++) {
   if(vidDefer[i].getAttribute('data-src')) {
   vidDefer[i].setAttribute('src',vidDefer[i].getAttribute('data-src'));
   } } }
   window.onload = init;



   // ========================
   // Element parallax effect
   // ========================

   jQuery(window).scroll(function(){
      var bgScroll = jQuery(this).scrollTop();
      if ( jQuery(window).width() > 992) { // disable parallax on small devices.
         // $('.parallax').css('background-position','center -'+ ((bgScroll*0.1)) +'px');
         // $('.parallax').css('top', ''+ ((bgScroll*0.9)) +'px');
         jQuery('.parallax').css('transform', 'translate3d(0, '+ ((bgScroll * 0.4)) +'px, 0)');
      }
   });



   // =============================================
   // If browser is IE (uncomment if needed)
   // Source: http://stackoverflow.com/a/22551342
   // =============================================

   // var ms_ie = false;
   // var ua = window.navigator.userAgent;
   // var old_ie = ua.indexOf('MSIE ');
   // var new_ie = ua.indexOf('Trident/');

   // if ((old_ie > -1) || (new_ie > -1)) {
   //   ms_ie = true;
   // }

   // if ( ms_ie ) {

   //    // Begin IE specific code
   //    // =======================

   //       // Add class "ie" in body tag
   //       $('body').addClass('ie');

   //    // End IE specific code

   // }



   // ==================================
   // Fade out element with page scroll
   // ==================================

   jQuery(window).scroll(function(){
      jQuery(".fade-out-scroll-1").css("opacity", 1 - jQuery(window).scrollTop() / 250);
      jQuery(".fade-out-scroll-2").css("opacity", 1 - jQuery(window).scrollTop() / 350);
      jQuery(".fade-out-scroll-3").css("opacity", 1 - jQuery(window).scrollTop() / 450);
      jQuery(".fade-out-scroll-4").css("opacity", 1 - jQuery(window).scrollTop() / 550);
      jQuery(".fade-out-scroll-5").css("opacity", 1 - jQuery(window).scrollTop() / 650);
      jQuery(".fade-out-scroll-6").css("opacity", 1 - jQuery(window).scrollTop() / 750);
   });



   // ===================================================================================
   // Isotope
   // Source: http://isotope.metafizzy.co
   // Note: "imagesloaded" blugin is required: https://github.com/desandro/imagesloaded
   // ===================================================================================

   // init Isotope
   var jQuerycontainer = jQuery('.isotope-items-wrap');
   jQuerycontainer.imagesLoaded(function() {
      jQuerycontainer.isotope({
         itemSelector: '.isotope-item',
         transitionDuration: '0.5s',
         masonry: {
            columnWidth: '.grid-sizer'
         }
      });
   });

   // Filter
   jQuery('.isotope-filter-links a').on("click",function(){
      var selector = jQuery(this).attr('data-filter');
      jQuerycontainer.isotope({
         filter: selector
      });
      return false;
   });

   // Filter item active
   var filterItemActive = jQuery('.isotope-filter-links a');
   filterItemActive.on('click', function(){
      var jQuerythis = jQuery(this);
      if ( !jQuerythis.hasClass('active')) {
         filterItemActive.removeClass('active');
         jQuerythis.addClass('active');
      }
   });



   // ===============================================
   // OWL Carousel
   // Source: http://www.owlcarousel.owlgraphic.com
   // ===============================================

   jQuery('.owl-carousel').each(function(){
      var jQuerycarousel = jQuery(this);
      jQuerycarousel.owlCarousel({

         items: jQuerycarousel.data("items"),
         loop: jQuerycarousel.data("loop"),
         margin: jQuerycarousel.data("margin"),
         center: jQuerycarousel.data("center"),
         startPosition: jQuerycarousel.data("start-position"),
         animateIn: jQuerycarousel.data("animate-in"),
         animateOut: jQuerycarousel.data("animate-out"),
         autoWidth: jQuerycarousel.data("autowidth"),
         autoHeight: jQuerycarousel.data("autoheight"),
         autoplay: jQuerycarousel.data("autoplay"),
         autoplayTimeout: jQuerycarousel.data("autoplay-timeout"),
         autoplayHoverPause: jQuerycarousel.data("autoplay-hover-pause"),
         autoplaySpeed: jQuerycarousel.data("autoplay-speed"),
         nav: jQuerycarousel.data("nav"),
         navText: ['', ''],
         navSpeed: jQuerycarousel.data("nav-speed"),
         dots: jQuerycarousel.data("dots"),
         dotsSpeed: jQuerycarousel.data("dots-speed"),
         mouseDrag: jQuerycarousel.data("mouse-drag"),
         touchDrag: jQuerycarousel.data("touch-drag"),
         dragEndSpeed: jQuerycarousel.data("drag-end-speed"),
         lazyLoad: jQuerycarousel.data("lazy-load"),
         video: true,
         responsive: {
            0: {
               items: jQuerycarousel.data("mobile-portrait"),
               center: false,
            },
            480: {
               items: jQuerycarousel.data("mobile-landscape"),
               center: false,
            },
            768: {
               items: jQuerycarousel.data("tablet-portrait"),
               center: false,
            },
            992: {
               items: jQuerycarousel.data("tablet-landscape"),
            },
            1200: {
               items: jQuerycarousel.data("items"),
            }
         }

      });

      // Mousewheel plugin
      var owl = jQuery('.owl-mousewheel');
      owl.on('mousewheel', '.owl-stage', function (e) {
         if (e.deltaY>0) {
            owl.trigger('prev.owl');
         } else {
            owl.trigger('next.owl');
         }
         e.preventDefault();
      });
   });



   // ======================================================
   // Magnific Popup
   // Source: http://dimsemenov.com/plugins/magnific-popup/
   // ======================================================

   // Image gallery popup (type image)
   jQuery('.popup-gallery').each(function() { // the containers for all your galleries
      jQuery(this).magnificPopup({
         delegate: '.popup-trigger',
         type: 'image',
         tLoading: 'Loading image #%curr%...',
         mainClass: 'mfp-fadein',
         gallery: {
            enabled: true, // enable or disable gallery (false/true)
            preload: [0,1], // read about this option in next Lazy-loading section
            navigateByImgClick: true,
            arrowMarkup: '<button title="%title%" type="button" class="mfp-arrow mfp-arrow-%dir%"></button>', // markup of an arrow button
            tPrev: 'Previous (Left arrow key)', // title for left button
            tNext: 'Next (Right arrow key)', // title for right button
            tCounter: '<span class="mfp-counter">%curr% of %total%</span>' // markup of counter
         },
         image: {
            titleSrc: 'data-title', // Attribute of the target element that contains caption for the slide.
            tError: '<a href="%url%">The image #%curr%</a> could not be loaded.' // Error message
         }
      });
   });

	jQuery('.popup-video').magnificPopup({
		disableOn: 700,
		type: 'iframe',
		mainClass: 'mfp-fade',
		removalDelay: 160,
		preloader: false,

		fixedContentPos: false
	});

   // =======================================================
   // YTPlayer (Background Youtube video)
   // Source: https://github.com/pupunzi/jquery.mb.YTPlayer
   // =======================================================

   // Disabled on mobile devices, because video background doesn't work on mobile devices (instead the background image is displayed).
   if (!jQuery.browser.mobile) { 
      jQuery(".youtube-bg").mb_YTPlayer();
   }



   // ==============================================================================
   // Add to favorite button
   // Source: http://www.webdesigncrowd.com/demo/circle-reveal-animation-12.23.13/
   // ==============================================================================

   jQuery(".fav-count").on("click",function() {
      var total = parseInt(jQuery(this).html(), 10);
      if ($(this).parent().hasClass("active")) {
         total -= 1;
      } else {
         total += 1;
      }
      jQuery(this).html(total);
      jQuery(this).parent().toggleClass("active");
   });

   jQuery(".icon-heart").on("click",function() {
      var total = parseInt(jQuery(this).parent().siblings(".fav-count").first().html(), 10);
      if (jQuery(this).parent().parent().hasClass("active")) {
         total -= 1;
      } else {
         total += 1;
      }
      jQuery(this).parent().siblings(".fav-count").first().html(total);
      jQuery(this).parent().parent().toggleClass("active");
   });



   // =========================================================================
   // Global search
   // =========================================================================

   jQuery('#global-search-trigger').on("click",function() {
      jQuery('body').toggleClass('global-search-open');

      return false;
   });

   // close button
   jQuery('.global-search-close').on("click",function() {
      jQuery(".global-search-open #global-search-trigger").click();
      return false;
   });

   // close global search on outside click
   jQuery(document).on("click",function(e) {
      var jQueryclicked = jQuery(e.target);
      if (!jQueryclicked.parents().hasClass("gl-s")) {
         // close global search
         jQuery(".global-search-open #global-search-trigger").click();
      }
   });

   // close global search on link click
   jQuery('#menu-trigger, #global-search .tab-content a, #global-search .isotope-filter a').on("click",function() {
      jQuery(".global-search-open #global-search-trigger").click();
   });



   // =========================================================================
   // Top filter
   // =========================================================================

   jQuery('#top-filter-trigger').on("click",function() {
      jQuery('body').toggleClass('top-filter-open');

      return false;
   });

   // close button
   jQuery('.top-filter-close').on("click",function() {
      jQuery(".top-filter-open #top-filter-trigger").click();
      return false;
   });

   // close top filter on outside click
   jQuery(document).on("click",function(e) {
      var jQueryclicked = jQuery(e.target);
      if (!jQueryclicked.parents().hasClass("top-f")) {
         // close top filter
         jQuery(".top-filter-open #top-filter-trigger").click();
      }
   });

   // close top filter on link click
   jQuery('.isotope-filter a').on("click",function() {
      jQuery(".top-filter-open #top-filter-trigger").click();
   });



   // ===============================================
   // Universal PHP Mail Feedback Script
   // Source: https://github.com/agragregra/uniMail
   // ===============================================

   



   // ==============================
   // Portfolio single info toggle
   // ==============================

   jQuery('.psi-toggle-trigger').on("click",function() {
      jQuery('.psi-toggle').toggleClass('psi-toggle-full');
      jQuery('.psi-toggle-hidden').slideToggle( 400 );
   });



   



   // =============================
   // Remove placeholder on focus
   // =============================

   jQuery('input,textarea').focus(function () {
      jQuery(this).data('placeholder', jQuery(this).attr('placeholder'))
         .attr('placeholder', '');
   }).blur(function () {
     jQuery(this).attr('placeholder', jQuery(this).data('placeholder'));
   });



   // ==================================================
   // Shop single product quantity (plus/minus buttons)
   // ==================================================
   
   jQuery(".qtybutton").on("click", function() {
      var jQuerybutton = jQuery(this);
      var oldValue = jQuerybutton.parent().find("input").val();
      if (jQuerybutton.text() == "+") {
        var newVal = parseFloat(oldValue) + 1;
      } else {
         // Don't allow decrementing below 1
         if (oldValue > 1) {
         var newVal = parseFloat(oldValue) - 1;
         } else {
            newVal = 1;
         }
      }
      jQuerybutton.parent().find("input").val(newVal);
   });



   // ====================
   // Shop product filter 
   // ====================

  jQuery('#shop-filter-trigger').on("click",function() {
      jQuery('body').toggleClass('shop-filter-open');
      return false;
   });

   // close button
   jQuery('.shop-filter-close').on("click",function() {
      jQuery(".shop-filter-open #shop-filter-trigger").click();
      return false;
   });

   // close filter on outside click
   jQuery(document).on("click",function(e) {
      var jQueryclicked = jQuery(e.target);
      if (!jQueryclicked.parents().hasClass("s-filter")) {
         // close filter
         jQuery(".shop-filter-open #shop-filter-trigger").click();
      }
   });



   // ===============
   // Window resize 
   // ===============

   jQuery(window).resize(function() {

      // Element percent heights (% of window heigth)
      jQuery('[data-percent-height]').each(function(){ 
         var percent_height = jQuery(this).attr('data-percent-height');
         jQuery(this).innerHeight(jQuery(window).height() * percent_height );
      });

      // Make "#content-container" margin-bottom equal to ".fixed-footer" height
      jQuery('#content-container').css('margin-bottom', jQuery('.fixed-footer').css('height'));

   }).resize();



   // ===============
   // Miscellaneous
   // ===============

   // Bootstrap-3 modal fix
  jQuery('.modal').appendTo("body")

   // Bootstrap tooltip
   jQuery('[data-toggle="tooltip"]').tooltip()

   // Bootstrap popover
   jQuery('[data-toggle="popover"]').popover({
      html: true
   });
   
    jQuery(document).ready(function() {


 var shs = eval(jQuery(".share-container").attr("data-share"));
    jQuery(".share-container").share({
        networks: shs
    });
	
	
});



