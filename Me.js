// ========== LOADING — CEPET (±1.2 detik) ==========
    (function() {
      const bar = document.getElementById('loaderBar');
      const pct = document.getElementById('loaderPercent');
      const loader = document.getElementById('loader');
      const particles = document.getElementById('loaderParticles');

      // cuma 12 partikel (sebelumnya 30)
      for (let i = 0; i < 12; i++) {
        const p = document.createElement('div');
        p.className = 'loader-particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 2 + 's';
        p.style.animationDuration = (1.5 + Math.random() * 2) + 's';
        const c = ['rgba(244,63,94,0.4)','rgba(168,85,247,0.3)','rgba(99,102,241,0.3)'];
        p.style.background = c[Math.floor(Math.random() * c.length)];
        const s = (1 + Math.random() * 2) + 'px';
        p.style.width = s; p.style.height = s;
        particles.appendChild(p);
      }

      // langsung loncat cepat
      const steps = [0, 25, 50, 75, 90, 100];
      let i = 0;
      const go = setInterval(() => {
        bar.style.width = steps[i] + '%';
        pct.textContent = 'Loading ' + steps[i] + '%';
        i++;
        if (i >= steps.length) {
          clearInterval(go);
          setTimeout(() => {
            loader.classList.add('hidden');
            // munculin hero
            const hero = document.getElementById('heroContent');
            hero.style.animation = 'fadeInUp 0.8s ease forwards';
          }, 200);
        }
      }, 180);
    })();

    // ========== SCROLL REVEAL ==========
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el => obs.observe(el));

    // ========== COPY ==========
    function copyText(t) {
      navigator.clipboard.writeText(t).then(() => showToast('✓ "' + t + '" copied!')).catch(() => {
        const ta = document.createElement('textarea'); ta.value = t;
        document.body.appendChild(ta); ta.select(); document.execCommand('copy');
        document.body.removeChild(ta); showToast('✓ "' + t + '" copied!');
      });
    }
    function showToast(m) {
      const t = document.getElementById('toast'); t.textContent = m;
      t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2000);
    }

    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function(e) {
        e.preventDefault();
        const t = document.querySelector(this.getAttribute('href'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // ========== NAV SCROLL ==========
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
      nav.style.background = window.scrollY > 50 ? 'rgba(13,12,18,0.9)' : 'rgba(13,12,18,0.7)';
      nav.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.3)' : 'none';
    });

    // ========== CURSOR GLOW ==========
    if (window.matchMedia('(pointer: fine)').matches) {
      const g = document.createElement('div');
      g.style.cssText = 'position:fixed;width:300px;height:300px;border-radius:50%;pointer-events:none;z-index:0;background:radial-gradient(circle,rgba(244,63,94,0.06) 0%,transparent 70%);transition:transform 0.15s ease;';
      document.body.appendChild(g);
      document.addEventListener('mousemove', e => {
        g.style.transform = 'translate(' + (e.clientX-150) + 'px,' + (e.clientY-150) + 'px)';
      });
    }