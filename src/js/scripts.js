/**
 * @file
 */


(function ($, Drupal, once, gsap, ScrollTrigger) {
  'use strict';

  gsap.registerPlugin(ScrollTrigger);

  /**
   * General behaviours.
   */
  Drupal.behaviors.themeServerGeneral = {
    attach: function (context, settings) {
      $(once('theme-server-general', 'body')).each(function(){
        gsap.utils.toArray("h1 u, h2 u, h3 u, h4 u, h5 u, h6 u").forEach((highlight) => {
          ScrollTrigger.create({
            trigger: highlight,
            start: "top 70%",
            // markers: true,
            onEnter: () => highlight.classList.add("active"),
          });
        });
      });
    },
  };

})(jQuery, Drupal, once, gsap, ScrollTrigger);
