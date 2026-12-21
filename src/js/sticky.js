/**
 * @file
 */

(function (Drupal, once, gsap, ScrollTrigger) {
  'use strict';

  gsap.registerPlugin(ScrollTrigger);

  const stickyColumnTriggers = new WeakMap();
  const stickyColumnSelector = '.server-theme-column-wrapper--sticky';

  Drupal.behaviors.themeServerStickyColumn = {
    attach: function (context) {
      const columnsToStick = once('sticky-column-wrapper', stickyColumnSelector, context);
      columnsToStick.forEach((column) => {
        const columns = column.closest('.paragraph--type--columns');
        if (!columns) {
          return;
        }

        const scrollTrigger = ScrollTrigger.create({
          trigger: column,
          start: 'bottom bottom',
          endTrigger: columns,
          end: 'bottom bottom',
          pin: column,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        stickyColumnTriggers.set(column, scrollTrigger);
      });

      if (columnsToStick.length) {
        ScrollTrigger.refresh();
      }
    },

    detach: function (context, settings, trigger) {
      if (trigger !== 'unload') {
        return;
      }

      once.remove('sticky-column-wrapper', stickyColumnSelector, context).forEach((column) => {
        const scrollTrigger = stickyColumnTriggers.get(column);
        if (scrollTrigger) {
          scrollTrigger.kill();
          stickyColumnTriggers.delete(column);
        }
      });
    },
  };
})(Drupal, once, gsap, ScrollTrigger);
