/* KaosH&F — mobile menu and "reveal" footer (vanilla JS) */
(function () {
	'use strict';

	var doc = document;
	var root = doc.documentElement;
	var cfg = window.khfHf || {};

	function ready(fn) {
		if (doc.readyState !== 'loading') { fn(); } else { doc.addEventListener('DOMContentLoaded', fn); }
	}

	function scrollY() {
		return window.pageYOffset || root.scrollTop || 0;
	}

	/* ---------------------------------------------------------------- */
	/* Menu mobile / a schermo intero                                    */
	/* ---------------------------------------------------------------- */
	function initMenu(h) {
		var burger = h.querySelector('.khf-burger');
		if (!burger) { return; }

		h.querySelectorAll('.khf-menu > li').forEach(function (li, i) {
			li.style.setProperty('--i', i);
		});

		var label = burger.querySelector('.khf-bl');

		function setOpen(open) {
			h.classList.toggle('is-open', open);
			doc.body.classList.toggle('khf-nav-open', open);
			burger.setAttribute('aria-expanded', open ? 'true' : 'false');
			if (label) { label.textContent = label.getAttribute(open ? 'data-open' : 'data-closed'); }
			h.dispatchEvent(new CustomEvent('khf:toggle', { detail: { open: open } }));
		}

		burger.addEventListener('click', function () { setOpen(!h.classList.contains('is-open')); });
		h.addEventListener('click', function (e) {
			if (!h.classList.contains('is-open')) { return; }
			// Menu link, or a click on the dimmed background (the header pseudo-element).
			if ((e.target.closest && e.target.closest('.khf-nav a')) || e.target === h) { setOpen(false); }
		});
		doc.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && h.classList.contains('is-open')) { setOpen(false); burger.focus(); }
		});
	}

	/* ---------------------------------------------------------------- */
	/* Images that change on hover over the menu items                  */
	/* ---------------------------------------------------------------- */
	function initHoverImages(h) {
		var nav = h.querySelector('.khf-nav');
		var media = h.querySelector('.khf-menu-media');
		var mode = nav && nav.getAttribute('data-hi');
		if (!media || !mode || mode === 'none') { return; }

		var imgs = [].slice.call(media.querySelectorAll('[data-u]'));
		var menus = h.querySelectorAll('.khf-menu');
		var cursor = mode === 'cursor';
		var x = 0, y = 0, tx = 0, ty = 0, raf = 0;

		if (cursor) {
			// Outside the header: an ancestor with backdrop-filter would break the coordinates of "fixed".
			doc.body.appendChild(media);
			media.classList.add('khf-menu-media--cursor');
		}

		function show(url) {
			imgs.forEach(function (img) {
				var on = img.getAttribute('data-u') === url;
				img.classList.toggle('is-on', on);
				if (img.tagName === 'VIDEO') {
					if (on) { var pr = img.play(); if (pr && pr.catch) { pr.catch(function () {}); } } else { img.pause(); }
				}
			});
			if (cursor && !media.classList.contains('is-shown')) { x = tx; y = ty; place(); }
			media.classList.add('is-shown');
		}
		function hide() {
			// In the full-screen menu the last media stays visible, like a gallery.
			if (h.classList.contains('is-open') && !cursor) { return; }
			media.classList.remove('is-shown');
		}
		// On open it shows the first media as the starting image.
		h.addEventListener('khf:toggle', function (e) {
			if (e.detail.open && !cursor && imgs.length) { show(imgs[0].getAttribute('data-u')); }
		});
		function place() {
			var w = media.offsetWidth;
			var px = x + 28 + w > window.innerWidth ? x - w - 28 : x + 28;
			media.style.transform = 'translate3d(' + Math.round(px) + 'px,' + Math.round(y + 20) + 'px,0)';
		}
		function loop() {
			x += (tx - x) * 0.2;
			y += (ty - y) * 0.2;
			place();
			raf = Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? window.requestAnimationFrame(loop) : 0;
		}

		h.querySelectorAll('.khf-menu a[data-khf-img]').forEach(function (a) {
			var url = a.getAttribute('data-khf-img');
			a.addEventListener('mouseenter', function () { show(url); });
			a.addEventListener('focus', function () { show(url); });
		});
		menus.forEach(function (menu) {
			menu.addEventListener('mouseleave', hide);
			menu.addEventListener('focusout', function (e) { if (!menu.contains(e.relatedTarget)) { hide(); } });
		});
		if (cursor) {
			h.addEventListener('mousemove', function (e) {
				tx = e.clientX;
				ty = e.clientY;
				if (!raf) { raf = window.requestAnimationFrame(loop); }
			});
		}
	}

	/* ---------------------------------------------------------------- */
	/* Footer                                                            */
	/* ---------------------------------------------------------------- */
	function pageBackground() {
		var els = [doc.body, root];
		for (var i = 0; i < els.length; i++) {
			var c = getComputedStyle(els[i]).backgroundColor;
			if (c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') { return c; }
		}
		return '#ffffff';
	}

	function findRevealTargets(f) {
		var selectors = cfg.content ? [cfg.content] : [];
		selectors = selectors.concat(['#page-container', '#page', '#wrapper', '#main-wrapper', '#outer-wrap', '#site-wrapper', '.wp-site-blocks', '.site']);
		for (var i = 0; i < selectors.length; i++) {
			var el = null;
			try { el = doc.querySelector(selectors[i]); } catch (e) { el = null; }
			if (el && !el.contains(f) && !f.contains(el)) { return [el]; }
		}
		// No container: we use the direct children of the body that are part of the flow.
		var skip = /^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE|SVG)$/i;
		var list = [];
		Array.prototype.forEach.call(doc.body.children, function (el) {
			var cls = String(el.getAttribute('class') || '');
			if (skip.test(el.tagName) || el === f || el.id === 'wpadminbar' || /(^|\s)khf-/.test(cls)) { return; }
			var cs = getComputedStyle(el);
			if (cs.display === 'none' || cs.position === 'fixed' || cs.position === 'absolute') { return; }
			list.push(el);
		});
		return list;
	}

	function initFooter(f) {
		var mode = f.getAttribute('data-mode') || 'normal';
		root.style.setProperty('--khf-page-bg', pageBackground());

		function inView() { f.classList.add('is-in'); }

		// With an entrance effect the footer follows the scroll even in normal mode.
		var hasFx = f.hasAttribute('data-fx') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		function enterProgress() {
			var r = f.getBoundingClientRect();
			var span = Math.max(1, Math.min(r.height, window.innerHeight * 0.9));
			var p = Math.min(Math.max((window.innerHeight - r.top) / span, 0), 1);
			f.style.setProperty('--khf-p', p.toFixed(3));
		}

		if (mode.indexOf('reveal') !== 0) {
			f.classList.add('is-ready');
			if (hasFx) {
				var tick = false;
				var run = function () { if (!tick) { tick = true; window.requestAnimationFrame(function () { enterProgress(); tick = false; }); } };
				window.addEventListener('scroll', run, { passive: true });
				window.addEventListener('resize', run);
				enterProgress();
			}
			if ('IntersectionObserver' in window) {
				var io = new IntersectionObserver(function (entries) {
					if (entries[0].isIntersecting) { inView(); io.disconnect(); }
				}, { threshold: 0.12 });
				io.observe(f);
			} else {
				inView();
			}
			return;
		}

		var targets = findRevealTargets(f);
		var spacer = doc.createElement('div');
		spacer.className = 'khf-reveal-spacer';
		spacer.setAttribute('aria-hidden', 'true');
		var active = false;
		var H = 0;

		function activate() {
			if (active) { return; }
			active = true;
			targets.forEach(function (el) {
				el.classList.add('khf-reveal-content');
				var c = getComputedStyle(el).backgroundColor;
				if (!c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)') { el.classList.add('khf-need-bg'); }
			});
			f.parentNode.insertBefore(spacer, f);
			f.classList.add('is-reveal');
		}

		function deactivate() {
			if (!active) { return; }
			active = false;
			targets.forEach(function (el) { el.classList.remove('khf-reveal-content', 'khf-need-bg'); });
			if (spacer.parentNode) { spacer.parentNode.removeChild(spacer); }
			f.classList.remove('is-reveal');
			f.style.removeProperty('--khf-p');
		}

		function progress() {
			if (!active) { return; }
			var distance = root.scrollHeight - (scrollY() + window.innerHeight);
			var p = 1 - Math.min(Math.max(distance / (H || 1), 0), 1);
			f.style.setProperty('--khf-p', p.toFixed(3));
			if (p > 0.18) { inView(); }
		}

		function layout() {
			// A footer taller than the screen cannot be "revealed": it goes back to the normal behavior.
			var natural = f.classList.contains('is-reveal') ? f.offsetHeight : f.getBoundingClientRect().height;
			if (natural > window.innerHeight * 0.92) { deactivate(); inView(); return; }
			activate();
			H = f.offsetHeight;
			spacer.style.height = H + 'px';
			progress();
		}

		var ticking = false;
		window.addEventListener('scroll', function () {
			if (!ticking) {
				ticking = true;
				window.requestAnimationFrame(function () { progress(); ticking = false; });
			}
		}, { passive: true });
		window.addEventListener('resize', layout);
		window.addEventListener('load', layout);
		if (window.ResizeObserver) {
			new ResizeObserver(function () { if (active && f.offsetHeight !== H) { layout(); } }).observe(f);
		}

		layout();
		f.classList.add('is-ready');
	}

	/* ---------------------------------------------------------------- */
	/* Address: choice of the maps app (on phones and Mac)                */
	/* ---------------------------------------------------------------- */
	function initMaps() {
		var ua = navigator.userAgent || '';
		var apple = /iPhone|iPad|iPod|Macintosh/.test(ua);
		var android = /Android/.test(ua);
		if (!apple && !android) { return; } // on a computer the link opens Google Maps directly.

		function close(sheet) { if (sheet.parentNode) { sheet.parentNode.removeChild(sheet); } doc.removeEventListener('keydown', sheet._esc); }

		function open(url, q, L) {
			var enc = encodeURIComponent(q);
			var sheet = doc.createElement('div');
			sheet.className = 'khf-mapsheet';
			sheet.setAttribute('role', 'dialog');
			sheet.setAttribute('aria-label', q);
			var box = doc.createElement('div');
			box.className = 'khf-mapsheet__box';
			var title = doc.createElement('p');
			title.textContent = q;
			box.appendChild(title);
			function add(label, href) {
				var a = doc.createElement('a');
				a.href = href; a.textContent = label;
				if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
				a.addEventListener('click', function () { close(sheet); });
				box.appendChild(a);
			}
			add(L.maps, apple ? 'https://maps.apple.com/?q=' + enc : 'geo:0,0?q=' + enc);
			add(L.google, url);
			var cancel = doc.createElement('button');
			cancel.type = 'button'; cancel.textContent = L.cancel;
			cancel.addEventListener('click', function () { close(sheet); });
			box.appendChild(cancel);
			sheet.appendChild(box);
			sheet.addEventListener('click', function (e) { if (e.target === sheet) { close(sheet); } });
			sheet._esc = function (e) { if (e.key === 'Escape') { close(sheet); } };
			doc.addEventListener('keydown', sheet._esc);
			doc.body.appendChild(sheet);
		}

		doc.addEventListener('click', function (e) {
			var a = e.target.closest ? e.target.closest('.khf-addr') : null;
			if (!a) { return; }
			e.preventDefault();
			open(a.href, a.getAttribute('data-q') || a.textContent, {
				maps: a.getAttribute('data-l-maps') || 'Maps',
				google: a.getAttribute('data-l-google') || 'Google Maps',
				cancel: a.getAttribute('data-l-cancel') || 'Cancel'
			});
		});
	}

	/* ---------------------------------------------------------------- */
	/* "Particles" menu effect: the words are drawn with particles that  */
	/* scatter away from the pointer and then flow back                  */
	/* ---------------------------------------------------------------- */
	function initParticles(h) {
		if (!h.classList.contains('khf-mfx-particles') || !window.requestAnimationFrame) { return; }
		if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }

		var cs = getComputedStyle(h);
		function num(name, fallback) {
			var v = parseFloat(cs.getPropertyValue(name));
			return isNaN(v) ? fallback : v;
		}
		var size = num('--khf-pfx-size', 2);
		var speed = num('--khf-pfx-speed', 5);
		var amount = num('--khf-pfx-amount', 6);
		var radius = num('--khf-pfx-radius', 90);
		var accent = (cs.getPropertyValue('--khf-mfx-c') || '').trim();

		var spring = 0.012 + speed * 0.008;
		var drag = 0.9 - speed * 0.012;
		var dpr = Math.min(window.devicePixelRatio || 1, 2);
		var pad = Math.min(radius, 140);
		var items = [];
		var running = false;

		function color(a) { return getComputedStyle(a).color; }

		function build(it) {
			var a = it.a;
			var ml = it.ml;
			var w = ml.offsetWidth;
			var hgt = ml.offsetHeight;
			if (!w || !hgt) { return false; }
			var st = getComputedStyle(ml);
			var text = ml.textContent.replace(/\s+/g, ' ').trim();
			if ('uppercase' === st.textTransform) { text = text.toUpperCase(); }
			if ('lowercase' === st.textTransform) { text = text.toLowerCase(); }
			// Distance between particles: more "amount" = closer together, scaled to the letter size so thin text stays readable.
			var gap = Math.max(1, (parseFloat(st.fontSize) || 16) * (0.22 - amount * 0.018));
			var cw = w + pad * 2;
			var ch = hgt + pad * 2;

			// Sample the pixels of the word drawn on an offscreen canvas.
			var off = doc.createElement('canvas');
			off.width = Math.ceil(w * dpr);
			off.height = Math.ceil(hgt * dpr);
			var octx = off.getContext('2d');
			octx.scale(dpr, dpr);
			octx.font = st.fontStyle + ' ' + st.fontWeight + ' ' + st.fontSize + ' ' + st.fontFamily;
			if ('letterSpacing' in octx && st.letterSpacing !== 'normal') { octx.letterSpacing = st.letterSpacing; }
			octx.textBaseline = 'middle';
			octx.fillStyle = '#000';
			octx.fillText(text, 0, hgt / 2 + 1);
			var data = octx.getImageData(0, 0, off.width, off.height).data;
			var step = Math.max(1, Math.round(gap * dpr));
			var pts = [];
			for (var y = 0; y < off.height; y += step) {
				for (var x = 0; x < off.width; x += step) {
					if (data[(y * off.width + x) * 4 + 3] > 70) {
						var hx = pad + x / dpr;
						var hy = pad + y / dpr;
						pts.push({ hx: hx, hy: hy, x: hx, y: hy, vx: 0, vy: 0, r: size * (0.8 + Math.random() * 0.35) });
					}
				}
			}
			if (pts.length > 3000) { pts.length = 3000; }

			if (!it.canvas) {
				it.canvas = doc.createElement('canvas');
				it.canvas.className = 'khf-pfx-c';
				it.canvas.setAttribute('aria-hidden', 'true');
				a.appendChild(it.canvas);
				it.ctx = it.canvas.getContext('2d');
			}
			it.canvas.width = Math.ceil(cw * dpr);
			it.canvas.height = Math.ceil(ch * dpr);
			it.canvas.style.width = cw + 'px';
			it.canvas.style.height = ch + 'px';
			it.canvas.style.left = (ml.offsetLeft - pad) + 'px';
			it.canvas.style.top = (ml.offsetTop - pad) + 'px';
			it.pts = pts;
			it.cw = cw;
			it.ch = ch;
			it.col = color(a);
			it.mx = null;
			a.classList.add('khf-pfx-on');
			draw(it);
			return true;
		}

		function draw(it) {
			var ctx = it.ctx;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, it.cw, it.ch);
			var near = false;
			ctx.fillStyle = it.col;
			for (var pass = 0; pass < 2; pass++) {
				if (pass === 1) {
					if (!accent || !near) { break; }
					ctx.fillStyle = accent;
				}
				for (var i = 0; i < it.pts.length; i++) {
					var p = it.pts[i];
					var moved = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy) > 1.2;
					if (pass === 0) {
						if (moved && accent) { near = true; continue; }
					} else if (!moved) { continue; }
					ctx.fillRect(p.x - p.r / 2, p.y - p.r / 2, p.r, p.r);
				}
			}
		}

		function step(it) {
			var busy = false;
			for (var i = 0; i < it.pts.length; i++) {
				var p = it.pts[i];
				if (it.mx !== null) {
					var dx = p.x - it.mx;
					var dy = p.y - it.my;
					var d2 = dx * dx + dy * dy;
					if (d2 < radius * radius) {
						var d = Math.sqrt(d2) || 1;
						var f = (1 - d / radius) * (3 + speed * 0.7);
						p.vx += dx / d * f + (Math.random() - 0.5) * f * 0.5;
						p.vy += dy / d * f + (Math.random() - 0.5) * f * 0.5;
					}
				}
				p.vx = (p.vx + (p.hx - p.x) * spring) * drag;
				p.vy = (p.vy + (p.hy - p.y) * spring) * drag;
				p.x += p.vx;
				p.y += p.vy;
				if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02 || Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy) > 0.2) { busy = true; }
			}
			if (!busy) {
				for (var k = 0; k < it.pts.length; k++) { it.pts[k].x = it.pts[k].hx; it.pts[k].y = it.pts[k].hy; it.pts[k].vx = 0; it.pts[k].vy = 0; }
			}
			draw(it);
			return busy || it.mx !== null;
		}

		function loop() {
			var any = false;
			items.forEach(function (it) {
				if (it.pts && it.active) {
					if (step(it)) { any = true; } else { it.active = false; }
				}
			});
			if (any) { window.requestAnimationFrame(loop); } else { running = false; }
		}
		function wake(it) {
			it.active = true;
			if (!running) { running = true; window.requestAnimationFrame(loop); }
		}

		h.querySelectorAll('.khf-menu a').forEach(function (a) {
			var ml = a.querySelector('.khf-ml');
			if (!ml) { return; }
			var it = { a: a, ml: ml, pts: null, active: false, mx: null, my: null };
			items.push(it);
			function move(e) {
				if (!it.pts && !build(it)) { return; }
				var r = it.canvas.getBoundingClientRect();
				it.mx = e.clientX - r.left;
				it.my = e.clientY - r.top;
				wake(it);
			}
			a.addEventListener('pointerenter', function (e) { if (it.pts) { it.col = color(a); } move(e); });
			a.addEventListener('pointermove', move);
			a.addEventListener('pointerleave', function () { it.mx = null; if (it.pts) { wake(it); } });
		});
		if (!items.length) { return; }

		function buildAll() {
			items.forEach(function (it) {
				it.active = false;
				if (!build(it)) { it.a.classList.remove('khf-pfx-on'); it.pts = null; }
			});
		}
		var timer;
		window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(buildAll, 200); });
		h.addEventListener('khf:toggle', function () { setTimeout(buildAll, 60); });

		// Colors can change while scrolling (adaptive colors): redraw only when they do.
		var queued = false;
		window.addEventListener('scroll', function () {
			if (queued) { return; }
			queued = true;
			window.requestAnimationFrame(function () {
				queued = false;
				items.forEach(function (it) {
					if (it.pts && !it.active) {
						var c = color(it.a);
						if (c !== it.col) { it.col = c; draw(it); }
					}
				});
			});
		}, { passive: true });

		var go = function () { buildAll(); };
		if (doc.fonts && doc.fonts.ready) { doc.fonts.ready.then(go); } else { go(); }
	}

	ready(function () {
		initMaps();
		var header = doc.querySelector('.khf-header');
		var footer = doc.querySelector('.khf-footer');
		if (header) { initMenu(header); initHoverImages(header); initParticles(header); }
		if (footer) { initFooter(footer); }
	});
})();
