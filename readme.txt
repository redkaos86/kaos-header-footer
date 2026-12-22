=== KaosH&F ===
Contributors: drkaos86
Tags: header, footer, elementor, sticky header, scroll effects
Requires at least: 6.8
Tested up to: 7.2
Requires PHP: 7.4
Requires Plugins: elementor
Stable tag: 0.10.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Headers and footers for Elementor: emotional presets or layouts designed in Elementor, with sticky, glass and reveal effects.

== Description ==

KaosH&F builds the header and the footer of your site in two ways: pick an emotional preset and customize it, or design the layout yourself in Elementor and let the plugin add the scroll effects.

**Headers**

* Six layouts: classic, split (menu, centered logo, menu), custom arrangement, centered, minimal (burger + full-screen menu) and a floating glass pill.
* Over 20 moods that set background, text and accent in one click, or your own colors and multi-color gradients.
* Scroll effects: fixed or smart sticky (hides when you scroll down), transparent over the hero, shrinking, a different logo after the scroll, colors that adapt to the section underneath, liquid glass, a reading progress bar and animated entrances and exits.
* More than a dozen hover effects for the menu (including particles that scatter away from the pointer), a mega menu, dropdown styles, separators and 7 burger icon styles.
* A full-screen menu you can size and place, with images or short videos that change as you hover the items, plus contacts, social links and a legal link.
* Text alignment (left, center, right) and background image for the full-screen menu.

**Footers**

* Layouts: columns, big emotional call to action, minimal one-liner and a custom grid where you choose rows and columns and what each cell contains (text, menu, contacts, social links, image, logo or button).
* Nine top divider shapes with adjustable height, color and transparency.
* A bottom bar with logo, menus, social links and copyright arranged in zones.
* Entrance modes: normal, reveal (the content slides away and uncovers the footer) and reveal with parallax, plus zoom and fade entrance effects.
* A "back to top" arrow you can place, restyle or hide for each footer.
* Clickable address: on a phone it asks whether to open it with Maps or Google Maps.

**Everywhere**

* Show a template on the entire site, only on some pages, or everywhere except some pages. Switch it off on a single page from the editor screen.
* Choose among 24 fonts, hosted on your own site by default (nothing is loaded from third parties).
* A "KaosH&F" shortcut in the admin bar leads straight to the header and footer active on the page you are viewing.
* Export and import templates as JSON.
* A "Kaos Sticky" panel in the Advanced tab of Elementor sections and containers, to add the scroll effects to any single element.
* Works with the theme you already use: it hides the theme header and footer automatically (Hello Elementor, Astra, GeneratePress, Kadence, OceanWP, Blocksy and block themes).
* Light: plain JavaScript with no dependencies, loaded only where an effect needs it.
* The interface is in English with a complete Italian translation, and it can be translated into other languages.

== External services ==

By default the plugin makes no requests to third parties from your visitors' browsers. The services below are used only as described:

* **Google Fonts** (fonts.googleapis.com, fonts.gstatic.com): with the default "Hosted on this site" font mode, the font files you choose are downloaded once to your server when you save a template, and visitors never contact Google. With the "Google Fonts" mode the stylesheet is loaded directly from Google. Privacy policy: https://policies.google.com/privacy
* **Bunny Fonts** (fonts.bunny.net): only when selected in the plugin settings, and to preview fonts in the editor before they are downloaded. Privacy policy: https://bunny.net/privacy
* **GitHub** (api.github.com and its download servers): to check for and download signed plugin updates, at most every few hours. No site data is sent. Privacy policy: https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement
* **Apple Maps and Google Maps** (maps.apple.com, www.google.com/maps): the address in a footer or menu can be a link. Nothing is loaded in advance: the map app opens only if the visitor taps the address, and only then are the address and the visitor's device exposed to the service they choose. You can turn the link off for each template. Privacy policies: https://www.apple.com/legal/privacy/ and https://policies.google.com/privacy

== Installation ==

1. Install and activate Elementor (free version).
2. Upload the `kaos-header-footer` folder to `/wp-content/plugins/`, or install the zip from Plugins → Add New.
3. Activate the plugin.
4. Open the KaosH&F menu, press "New", and choose a header or a footer.

== Frequently Asked Questions ==

= Do I need Elementor? =

Yes, the plugin requires Elementor (free version) to be installed and active. You can build a header or footer from the emotional presets without touching Elementor, or design the layout in Elementor and use the plugin for the display rules and the scroll effects.

= The theme header or footer is still visible =

The plugin hides the header and footer of the most common themes. If yours is not recognized, open KaosH&F → Settings and type the CSS selector of your theme header or footer. When a page shows no header, the "KaosH&F" menu in the admin bar tells you whether the template is switched off or excluded by its display rules.

= Why does the footer not slide away on some pages? =

The "reveal" mode needs to know the container of your page content. If the effect does not work with your theme, set the container selector in KaosH&F → Settings.

= Does it work with page caching? =

Yes. The output only depends on the page being viewed, and the fonts are static files on your site.

= Is anything sent to a third party? =

See the External services section above. With the default settings, nothing is loaded from third parties on the front end.

= Can I translate it? =

Yes. The interface is in English with a complete Italian translation, and the strings use the `kaos-header-footer` text domain.

== Screenshots ==

1. The dashboard: live previews of every header and footer.
2. The header editor with the live preview next to the settings.
3. The custom grid footer, with glass cells and a cloud divider.
4. A floating glass header over a hero section.
5. The full-screen menu with images that change on hover.

== Changelog ==

= 0.10.1 =
* Tested with WordPress 7.2.

= 0.10.0 =
* New menu item effect "Particles": the words are drawn with particles that scatter away from the pointer and flow back. You can set the particle size, speed, number and the scatter radius.

= 0.9.8 =
* The footer copyright line no longer uses a function deprecated since WordPress 6.7.

= 0.9.7 =
* The copyright line of the footer now accepts links (and bold, italic and line breaks), so you can link your privacy and cookie policy pages.

= 0.9.6 =
* Italian translation: corrected "Header e Footer", "Crema e oro" and "intestazione".
* The "View details" window of the plugin list now shows the description, installation, FAQ, screenshots and changelog, with the banner, and in Italian when the site language is Italian.

= 0.9.5 =
* Full-screen menu: the text alignment (left, center, right) now applies on every screen size, not only on phones.
* Full-screen menu: the address now shows with the contacts, and opens the maps when it is clickable.

= 0.9.4 =
* Styles and scripts are now added through the WordPress enqueue functions instead of being printed directly in the page.

= 0.9.3 =
* Footer cells with the glass style: the frosted glass is now drawn on its own layer, so hovering the links inside no longer causes dark bands or flicker on some browsers and graphics cards.

= 0.9.2 =
* The editor preview now updates reliably when you change the layout or any setting: the draft is sent straight to the preview page instead of being stored first, which could be skipped by some hosts and caches.

= 0.9.1 =
* The menu button no longer takes the look of the theme's own buttons: with some themes it could turn blue when tapped, or show up on desktop.
* The "reveal" footer no longer shows at the sides of the content with themes that have a narrow content column, such as Hello Elementor.
* GeneratePress: the theme footer is now hidden when a KaosH&F footer is active.
* If the font download fails, it is retried at most every 30 minutes instead of on every page view.

= 0.9.0 =
* Fonts are now hosted on your own site by default, so visitors never contact a third party. Bunny Fonts and Google Fonts remain available in the settings.
* The interface is now in English with a complete Italian translation.
* The footer has entrance effects: zoom in, zoom out, zoom from the top, bottom, left or right, and fade up.
* Footer text alignment on smartphones, a clickable address that opens the maps, and a big headline with its own font and alignment.
* Gradients are available for backgrounds throughout the plugin.
* The full-screen menu shows its image as a background on smartphones, with the text aligned as you choose.
* A new "Entire site" choice in the display rules, and a message in the admin bar that explains why a header or footer is not shown on a page.

= 0.7.0 =
* Footer parity with the header: custom grid, top dividers, bottom bar, link effects, back-to-top arrow and an admin bar shortcut.

== Upgrade Notice ==

= 0.10.1 =
Tested with WordPress 7.2.

= 0.10.0 =
Adds the "Particles" hover effect for menu items.

= 0.9.8 =
Removes a deprecation notice from the footer copyright line.

= 0.9.7 =
Links are now clickable in the footer copyright line.

= 0.9.6 =
Complete "View details" window and Italian translation fixes.

= 0.9.5 =
Adds text alignment for the full-screen menu and shows the address in it.

= 0.9.4 =
Code cleanup: styles and scripts now use the WordPress enqueue functions.

= 0.9.3 =
Fixes dark bands on footer glass cells when hovering links.

= 0.9.2 =
Fixes the editor preview not following the changes on some sites.

= 0.9.1 =
Fixes the menu button and the reveal footer with some themes.

= 0.9.0 =
Fonts are now downloaded to your site the next time you save a template. Until then the preview may load them from Bunny Fonts.
