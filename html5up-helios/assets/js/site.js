/* Global custom interactions for Ferrari theme */
(function() {
	var dot = document.createElement('div');
	var ring = document.createElement('div');
	dot.id = 'fCursorDot';
	dot.className = 'f-cursor-dot';
	ring.id = 'fCursorRing';
	ring.className = 'f-cursor-ring';
	document.body.appendChild(dot);
	document.body.appendChild(ring);

	var mx = 0, my = 0, rx = 0, ry = 0;
	document.addEventListener('mousemove', function(e) {
		mx = e.clientX;
		my = e.clientY;
		dot.style.left = mx + 'px';
		dot.style.top = my + 'px';
	});

	(function animateRing() {
		rx += (mx - rx) * 0.11;
		ry += (my - ry) * 0.11;
		ring.style.left = rx + 'px';
		ring.style.top = ry + 'px';
		requestAnimationFrame(animateRing);
	})();

	document.querySelectorAll('a, button, .button, .carousel .forward, .carousel .backward').forEach(function(el) {
		el.addEventListener('mouseenter', function() { document.body.classList.add('cursor-hover'); });
		el.addEventListener('mouseleave', function() { document.body.classList.remove('cursor-hover'); });
	});

	var nav = document.getElementById('nav');
	if (nav) {
		window.addEventListener('scroll', function() {
			nav.classList.toggle('f-nav-scrolled', window.scrollY > 80);
		}, { passive: true });
	}

	var banner = document.getElementById('banner');
	if (banner) {
		var items = [
			'16 Constructor Championships',
			'242 Formula 1 Victories',
			'15 Driver World Titles',
			'Maranello Since 1947',
			'The Prancing Horse',
			'SF90 · 812 · 296 GTB · Purosangue',
			'Hamilton & Leclerc — 2025',
			'Forza Ferrari 🏎'
		];
		var inner = '';
		for (var r = 0; r < 2; r++) {
			items.forEach(function(item) {
				inner += '<span class="f-m-item">' + item + '</span>' + '<span class="f-m-dot">◆</span>';
			});
		}
		banner.innerHTML = '<div class="f-marquee-track">' + inner + '</div>';
	}

	var els = document.querySelectorAll('.f-fade, .f-fade-left, .f-fade-right');
	if ('IntersectionObserver' in window && els.length) {
		var io = new IntersectionObserver(function(entries) {
			entries.forEach(function(entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('f-visible');
					io.unobserve(entry.target);
				}
			});
		}, { threshold: 0.12 });
		els.forEach(function(el) { io.observe(el); });
	} else {
		els.forEach(function(el) { el.classList.add('f-visible'); });
	}
})();
