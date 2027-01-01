    // Download / Conversion Tracking (TikTok Pixel + GA4)
    (function () {
      var storeLinks = document.querySelectorAll('a[href*="play.google.com"], a[href*="apps.apple.com"]');
      storeLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          var isIOS = link.href.indexOf('apps.apple.com') !== -1;
          var platform = isIOS ? 'ios_app_store' : 'android_google_play';
          if (window.ttq) {
            ttq.track('ClickButton', {
              contents: [{ content_id: 'caltracker_app', content_name: 'CalTracker App Download' }],
              content_type: 'product',
              description: platform
            });
          }
          if (typeof gtag === 'function') {
            gtag('event', 'download_click', { app_platform: platform, link_url: link.href });
            // Google Ads Conversion-Label aus Google Ads > Conversions eintragen; leer = keine Conversion
            var awLabel = 'B8t2COyun6McEPuI9bZD';
            if (awLabel) gtag('event', 'conversion', { send_to: 'AW-18100339835/' + awLabel });
          }
        });
      });
    })();
