/* ═══════════════════════════════════════════
   index.js — JavaScript da página principal
═══════════════════════════════════════════ */

/* ─────────────────────────────────────────
   1. PRELOADER
───────────────────────────────────────── */
(function iniciarPreloader() {
  var fill   = document.getElementById('loader-fill');
  var loader = document.getElementById('preloader');
  var pct    = 0;

  var interval = setInterval(function () {
    pct += Math.random() * 18 + 4;

    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
    }

    fill.style.width = pct + '%';

    if (pct === 100) {
      setTimeout(function () {
        loader.classList.add('done');
      }, 300);
    }
  }, 80);
})();

/* ─────────────────────────────────────────
   2. CURSOR CUSTOMIZADO
───────────────────────────────────────── */
(function iniciarCursor() {
  var cursor = document.getElementById('cursor');
  var ring   = document.getElementById('cursor-ring');
  var mx = 0, my = 0;
  var rx = 0, ry = 0;

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX;
    my = e.clientY;
  });

  function animarCursor() {
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';

    /* O anel segue com suavidade (lerp) */
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;

    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    requestAnimationFrame(animarCursor);
  }

  animarCursor();
})();

/* ─────────────────────────────────────────
   3. HEADER — muda ao rolar
───────────────────────────────────────── */
(function iniciarHeader() {
  var header = document.getElementById('header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    atualizarNavAtivo();
  });
})();

/* ─────────────────────────────────────────
   4. NAV — destaca o link da seção visível
───────────────────────────────────────── */
var sections  = document.querySelectorAll('section[id]');
var navLinks  = document.querySelectorAll('.nav-link');

function atualizarNavAtivo() {
  var scrollY = window.scrollY + 120;

  sections.forEach(function (sec) {
    var top    = sec.offsetTop;
    var bottom = top + sec.offsetHeight;
    var id     = sec.getAttribute('id');

    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach(function (a) {
        a.classList.remove('active');

        if (a.getAttribute('href') === '#' + id) {
          a.classList.add('active');
        }
      });
    }
  });
}

/* ─────────────────────────────────────────
   5. EFEITO DE DIGITAÇÃO NO HERO
───────────────────────────────────────── */
(function iniciarDigitacao() {
  var roles = [
    'Desenvolvedor Web',
    'Transformando código em soluções reais',
    'Criador de interfaces',
    'Código limpo, resultados claros'
  ];

  var roleEl  = document.getElementById('hero-role');
  var idx     = 0;
  var charIdx = 0;
  var deletando = false;

  function digitar() {
    var texto = roles[idx];
    var exibido = deletando
      ? texto.substring(0, charIdx--)
      : texto.substring(0, charIdx++);

    roleEl.innerHTML = exibido + '<span class="cursor-blink"></span>';

    var velocidade = deletando ? 60 : 110;

    if (!deletando && charIdx > texto.length) {
      velocidade = 1800;
      deletando  = true;
    } else if (deletando && charIdx < 0) {
      deletando = false;
      charIdx   = 0;
      idx       = (idx + 1) % roles.length;
      velocidade = 400;
    }

    setTimeout(digitar, velocidade);
  }

  /* Aguarda o preloader terminar antes de começar */
  setTimeout(digitar, 1800);
})();

/* ─────────────────────────────────────────
   6. SCROLL REVEAL (animação ao rolar)
───────────────────────────────────────── */
(function iniciarReveal() {
  var elementos = document.querySelectorAll('.reveal');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        /* Anima as barras de linguagem quando entram na tela */
        var barras = entry.target.querySelectorAll('.bar-fill');
        barras.forEach(function (barra) {
          barra.style.width = barra.getAttribute('data-width') + '%';
        });

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elementos.forEach(function (el) {
    observer.observe(el);
  });

  /* Garante que as barras animem ao entrar na seção "Sobre" */
  var sobreSection = document.getElementById('sobre');
  if (sobreSection) {
    var sobreObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          document.querySelectorAll('.bar-fill').forEach(function (barra) {
            barra.style.width = barra.getAttribute('data-width') + '%';
          });
          sobreObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    sobreObserver.observe(sobreSection);
  }
})();

/* ─────────────────────────────────────────
   7. CONTADORES ANIMADOS
───────────────────────────────────────── */
(function iniciarContadores() {
  function animarContador(elemento) {
    var alvo  = parseInt(elemento.getAttribute('data-target'));
    var span  = elemento.querySelector('span');
    var atual = 0;
    var passo = Math.ceil(alvo / (1500 / 30));

    var timer = setInterval(function () {
      atual += passo;

      if (atual >= alvo) {
        atual = alvo;
        clearInterval(timer);
      }

      span.textContent = atual;
    }, 30);
  }

  var statsArea = document.querySelector('.hero-stats');

  if (statsArea) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          document.querySelectorAll('.stat-num').forEach(animarContador);
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsArea);
  }
})();

/* ─────────────────────────────────────────
   8. FILTRO DE PROJETOS
───────────────────────────────────────── */
(function iniciarFiltro() {
  var botoes = document.querySelectorAll('.filter-btn');
  var cards  = document.querySelectorAll('.proj-card');

  botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
      /* Atualiza botão ativo */
      botoes.forEach(function (b) {
        b.classList.remove('active');
      });
      botao.classList.add('active');

      var filtro = botao.getAttribute('data-filter');

      cards.forEach(function (card) {
        var categoria = card.getAttribute('data-cat');

        if (filtro === 'all' || categoria === filtro) {
          /* Mostra o card com animação */
          card.classList.remove('hidden');
          card.style.opacity   = '0';
          card.style.transform = 'translateY(20px)';

          setTimeout(function () {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease, border-color 0.3s, box-shadow 0.3s';
            card.style.opacity    = '1';
            card.style.transform  = 'none';
          }, 20);
        } else {
          /* Esconde o card */
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* ─────────────────────────────────────────
   9. PARTÍCULAS ANIMADAS NO HERO (Canvas)
───────────────────────────────────────── */
(function iniciarParticulas() {
  var canvas = document.getElementById('particles-canvas');
  if (!canvas) { return; }

  var ctx        = canvas.getContext('2d');
  var particulas = [];
  var quantidade = 55;

  function redimensionar() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  redimensionar();
  window.addEventListener('resize', redimensionar);

  /* Cria partículas com posições e velocidades aleatórias */
  for (var i = 0; i < quantidade; i++) {
    particulas.push({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.5 + 0.3,
      vx:    (Math.random() - 0.5) * 0.35,
      vy:    (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.1
    });
  }

  function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /* Desenha cada partícula */
    particulas.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(123, 140, 222, ' + p.alpha + ')';
      ctx.fill();

      /* Move a partícula */
      p.x += p.vx;
      p.y += p.vy;

      /* Teleporta para o lado oposto ao sair da tela */
      if (p.x < 0)             { p.x = canvas.width;  }
      if (p.x > canvas.width)  { p.x = 0;             }
      if (p.y < 0)             { p.y = canvas.height; }
      if (p.y > canvas.height) { p.y = 0;             }
    });

    /* Desenha linhas entre partículas próximas */
    for (var a = 0; a < particulas.length; a++) {
      for (var b = a + 1; b < particulas.length; b++) {
        var dx   = particulas[a].x - particulas[b].x;
        var dy   = particulas[a].y - particulas[b].y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particulas[a].x, particulas[a].y);
          ctx.lineTo(particulas[b].x, particulas[b].y);
          ctx.strokeStyle = 'rgba(74, 108, 247, ' + (0.08 * (1 - dist / 100)) + ')';
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(desenhar);
  }

  desenhar();
})();

/* ─────────────────────────────────────────
   10. SMOOTH SCROLL para âncoras
───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var alvo = document.querySelector(this.getAttribute('href'));

    if (alvo) {
      e.preventDefault();
      alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─────────────────────────────────────────
   11. ANO AUTOMÁTICO NO FOOTER
───────────────────────────────────────── */
var spanAno = document.getElementById('ano');
if (spanAno) {
  spanAno.textContent = new Date().getFullYear();
}
