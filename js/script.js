
(function () {
    var $ = function (i) { return document.getElementById(i) };
    var fmt = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN') };
    function calc() {
        var P = +$('amt').value, r = +$('rate').value / 1200, n = +$('ten').value;
        var e = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
        $('amtv').textContent = fmt(P); $('ratev').textContent = (+$('rate').value).toFixed(2) + '%';
        $('tenv').textContent = n >= 24 ? (n / 12) + ' years' : n + ' months';
        $('emi').textContent = fmt(e); $('int').textContent = fmt(e * n - P); $('tot').textContent = fmt(e * n);
    }
    ['amt', 'rate', 'ten'].forEach(function (i) { $(i).addEventListener('input', calc) }); calc();
    var tr = $('track'), sl = tr.children, dt = $('dots'), cur = 0, tm = null, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    for (var k = 0; k < sl.length; k++) { (function (k) { var d = document.createElement('button'); d.setAttribute('aria-label', 'Go to slide ' + (k + 1)); d.addEventListener('click', function () { go(k); play() }); dt.appendChild(d) })(k) }
    function go(i) {
        cur = (i + sl.length) % sl.length; tr.style.transform = 'translateX(-' + cur * 100 + '%)';
        for (var k = 0; k < sl.length; k++) { sl[k].setAttribute('aria-hidden', k !== cur); dt.children[k].setAttribute('aria-current', k === cur) }
    }
    function play() { if (reduce) return; clearInterval(tm); tm = setInterval(function () { go(cur + 1) }, 5500) }
    $('slp').addEventListener('click', function () { go(cur - 1); play() });
    $('sln').addEventListener('click', function () { go(cur + 1); play() });
    var sv = $('track').parentNode;
    sv.addEventListener('mouseenter', function () { clearInterval(tm) }); sv.addEventListener('mouseleave', play);
    sv.addEventListener('focusin', function () { clearInterval(tm) });
    var tx = null; sv.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX }, { passive: true });
    sv.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); play() } tx = null });
    tr.querySelectorAll('a[data-t]').forEach(function (a) { a.addEventListener('click', function () { $('lt').value = a.getAttribute('data-t') }) });
    function route() {
        var h = location.hash.slice(1), v = (h === 'about' || h === 'contact') ? h : 'home';
        ['home', 'about', 'contact'].forEach(function (n) { $('v-' + n).hidden = n !== v });
        document.querySelectorAll('nav a[data-v]').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-v') === v) });
        var t = (v === 'home' && h) ? $(h) : null; if (t) t.scrollIntoView(); else window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', route); route();
    $('csb').addEventListener('click', function () {
        var nm = $('cn').value.trim(), ph = $('cp').value.replace(/\D/g, ''), ms = $('cm').value.trim();
        if (!nm) { $('cer').textContent = 'Enter your full name.'; return }
        if (ph.length !== 10) { $('cer').textContent = 'Enter a 10-digit mobile number.'; return }
        if (!ms) { $('cer').textContent = 'Tell us how we can help.'; return }
        $('cer').textContent = ''; $('cfm').hidden = true; $('cok').hidden = false;
        $('cokp').textContent = 'Thanks, ' + nm.split(' ')[0] + '. We will get back to you on ' + ph + ' within one working day.'
    });
    go(0); play();
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { threshold: .12 }); document.querySelectorAll('.loan,.steps li,.why>div,.tcard,.sec-h,.cta,.faq details').forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el) }) }
    document.querySelectorAll('.loan button').forEach(function (b) {
        b.addEventListener('click', function () { $('lt').value = b.getAttribute('data-t'); $('apply').scrollIntoView(); $('nm').focus({ preventScroll: true }) });
    });
    $('sb').addEventListener('click', function () {
        var nm = $('nm').value.trim(), ph = $('ph').value.replace(/\D/g, ''), la = +$('la').value;
        if (!nm) { $('er').textContent = 'Enter your full name.'; return }
        if (ph.length !== 10) { $('er').textContent = 'Enter a 10-digit mobile number.'; return }
        if (!la || la < 10000) { $('er').textContent = 'Enter an amount of at least ₹10,000.'; return }
        $('er').textContent = '';
        $('fm').hidden = true; $('ok').hidden = false;
        $('okp').textContent = 'Thanks, ' + nm.split(' ')[0] + '. An advisor will call you on ' + ph + ' about your ' + $('lt').value.toLowerCase() + ' of ' + fmt(la) + ' within one working day.';
    });
})();