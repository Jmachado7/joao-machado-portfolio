/* ═══════════════════════════════════════════
   contato.js — JavaScript da página de contato
═══════════════════════════════════════════ */

/* ─────────────────────────────────────────
   1. CURSOR CUSTOMIZADO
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

    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;

    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    requestAnimationFrame(animarCursor);
  }

  animarCursor();
})();

/* ─────────────────────────────────────────
   2. SCROLL REVEAL
───────────────────────────────────────── */
(function iniciarReveal() {
  var elementos = document.querySelectorAll('.reveal');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elementos.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ─────────────────────────────────────────
   3. CONTADOR DE CARACTERES NA MENSAGEM
───────────────────────────────────────── */
(function iniciarContador() {
  var msgArea   = document.getElementById('f-msg');
  var charCount = document.getElementById('char-count');

  if (!msgArea || !charCount) { return; }

  msgArea.addEventListener('input', function () {
    var tamanho = this.value.length;
    charCount.textContent = tamanho;

    /* Muda a cor quando está perto do limite */
    charCount.style.color = tamanho > 550 ? '#f87171' : 'var(--gray)';
  });
})();

/* ─────────────────────────────────────────
   4. UTILITÁRIOS DE VALIDAÇÃO
───────────────────────────────────────── */
function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

function mostrarErro(idCampo, idErro) {
  var campo = document.getElementById(idCampo);
  var erro  = document.getElementById(idErro);

  if (campo) { campo.classList.add('error'); }
  if (erro)  { erro.classList.add('show');   }
}

function limparErro(idCampo, idErro) {
  var campo = document.getElementById(idCampo);
  var erro  = document.getElementById(idErro);

  if (campo) { campo.classList.remove('error'); }
  if (erro)  { erro.classList.remove('show');   }
}

/* ─────────────────────────────────────────
   5. LIMPA ERROS ENQUANTO O USUÁRIO DIGITA
───────────────────────────────────────── */
(function iniciarLimpezaErros() {
  var campos = ['f-nome', 'f-email', 'f-assunto', 'f-msg'];

  campos.forEach(function (id) {
    var campo = document.getElementById(id);
    if (!campo) { return; }

    campo.addEventListener('input', function () {
      var idErro = 'err-' + id.replace('f-', '');
      limparErro(id, idErro);
    });
  });
})();

/* ─────────────────────────────────────────
   6. ENVIO DO FORMULÁRIO COM VALIDAÇÃO
───────────────────────────────────────── */
(function iniciarFormulario() {
  var form     = document.getElementById('contact-form');
  var btnSend  = document.getElementById('btn-send');
  var btnText  = document.getElementById('btn-text');
  var spinner  = document.getElementById('send-spinner');
  var success  = document.getElementById('form-success');

  if (!form) { return; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    /* Coleta os valores */
    var nome    = document.getElementById('f-nome').value.trim();
    var email   = document.getElementById('f-email').value.trim();
    var assunto = document.getElementById('f-assunto').value.trim();
    var msg     = document.getElementById('f-msg').value.trim();
    var valido  = true;

    /* Valida cada campo */
    if (nome.length < 2) {
      mostrarErro('f-nome', 'err-nome');
      valido = false;
    } else {
      limparErro('f-nome', 'err-nome');
    }

    if (!validarEmail(email)) {
      mostrarErro('f-email', 'err-email');
      valido = false;
    } else {
      limparErro('f-email', 'err-email');
    }

    if (assunto.length < 3) {
      mostrarErro('f-assunto', 'err-assunto');
      valido = false;
    } else {
      limparErro('f-assunto', 'err-assunto');
    }

    if (msg.length < 10) {
      mostrarErro('f-msg', 'err-msg');
      valido = false;
    } else {
      limparErro('f-msg', 'err-msg');
    }

    /* Se algum campo for inválido, para aqui */
    if (!valido) { return; }

    /* Simula o envio: mostra spinner e desabilita o botão */
    btnSend.disabled       = true;
    btnText.textContent    = 'Enviando...';
    spinner.style.display  = 'block';

    setTimeout(function () {
      form.style.display    = 'none';
      success.style.display = 'block';
    }, 1800);
  });
})();

/* ─────────────────────────────────────────
   7. RESETAR FORMULÁRIO (enviar outra msg)
───────────────────────────────────────── */
(function iniciarReset() {
  var btnReset  = document.getElementById('btn-reset');
  var form      = document.getElementById('contact-form');
  var btnSend   = document.getElementById('btn-send');
  var btnText   = document.getElementById('btn-text');
  var spinner   = document.getElementById('send-spinner');
  var success   = document.getElementById('form-success');
  var charCount = document.getElementById('char-count');

  if (!btnReset) { return; }

  btnReset.addEventListener('click', function () {
    /* Reseta o formulário e a UI */
    form.reset();

    if (charCount)  { charCount.textContent = '0'; }

    btnSend.disabled      = false;
    btnText.textContent   = 'Enviar mensagem';
    spinner.style.display = 'none';
    success.style.display = 'none';
    form.style.display    = 'block';

    /* Limpa todos os erros visuais */
    var campos = ['f-nome', 'f-email', 'f-assunto', 'f-msg'];
    campos.forEach(function (id) {
      var idErro = 'err-' + id.replace('f-', '');
      limparErro(id, idErro);
    });
  });
})();

/* ─────────────────────────────────────────
   8. FEEDBACK VISUAL NO BOTÃO DE DOWNLOAD
───────────────────────────────────────── */
(function iniciarFeedbackDownload() {
  var btnCv = document.getElementById('btn-cv');
  if (!btnCv) { return; }

  btnCv.addEventListener('click', function () {
    var htmlOriginal = this.innerHTML;

    this.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg> Download iniciado!';

    var self = this;
    setTimeout(function () {
      self.innerHTML = htmlOriginal;
    }, 2500);
  });
})();

/* ─────────────────────────────────────────
   9. ANO AUTOMÁTICO NO FOOTER
───────────────────────────────────────── */
var spanAno = document.getElementById('ano');
if (spanAno) {
  spanAno.textContent = new Date().getFullYear();
}
