(function(){
  'use strict';


  // Preferência de tema (claro/escuro) com suporte a armazenamento local
  var rootEl = document.documentElement;
  var storedTheme = null;
  try{
    storedTheme = window.localStorage.getItem('theme-preference');
  }catch(e){
    storedTheme = null;
  }

  function applyTheme(theme){
    if(theme === 'dark'){
      rootEl.setAttribute('data-theme','dark');
    }else{
      rootEl.setAttribute('data-theme','light');
    }
    var toggleBtn = document.querySelector('.theme-toggle');
    if(toggleBtn){
      var isDark = theme === 'dark';
      toggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', isDark ? 'Desativar modo escuro' : 'Ativar modo escuro');
    }
  }

  // Caso não haja preferência salva, respeita o sistema operacional
  if(!storedTheme){
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }else{
    applyTheme(storedTheme);
  }

  var toggleBtn = document.querySelector('.theme-toggle');
  if(toggleBtn){
    toggleBtn.addEventListener('click', function(){
      var current = rootEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try{
        window.localStorage.setItem('theme-preference', next);
      }catch(e){}
    });
  }


  // Acessibilidade: quando o usuário usa o link de pular para conteúdo, move o foco para a região principal
  var skipLink = document.querySelector('.skip-link');
  var main = document.getElementById('main');
  if(skipLink && main){
    skipLink.addEventListener('click', function(event){
      // aguarda scroll antes de focar
      setTimeout(function(){
        main.focus();
      }, 50);
    });
  }

  var form = document.getElementById('signup');
  form.addEventListener('submit', function(event){
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault();
      var submitBtn = document.getElementById('submitBtn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
      setTimeout(function(){
        // confirmação acessível usando região com aria-live e alerta complementar
        var statusEl = document.getElementById('formStatus');
        if(statusEl){
          statusEl.textContent = 'Inscrição enviada com sucesso. Em breve você receberá novidades no seu e-mail.';
        }
        alert('Obrigado! Sua inscrição foi recebida.');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Quero participar';
        form.reset();
        document.getElementById('nome').focus();
      }, 900);
    }
    form.classList.add('was-validated');
  }, false);


  var header = document.querySelector('.site-header');
  var toTop = document.getElementById('toTop');

  window.addEventListener('scroll', function(){
    var scrolled = window.scrollY > 10;
    if(header){
      if(scrolled) header.classList.add('is-scrolled'); else header.classList.remove('is-scrolled');
    }
    if(toTop){
      if(window.scrollY > 200) toTop.classList.add('is-active'); else toTop.classList.remove('is-active');
    }
  });

  if(toTop){
    toTop.addEventListener('click', function(){
      window.scrollTo({top:0, behavior:'smooth'});
    });
  }

  // Revelar elementos ao rolar a página
  var revealEls = document.querySelectorAll('.reveal-on-scroll');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(reduceMotion){
    // Usuárias e usuários que preferem menos movimento veem tudo estático
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }else if('IntersectionObserver' in window){
    var observer = new IntersectionObserver(function(entries, obs){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {threshold:0.2});
    revealEls.forEach(function(el){ observer.observe(el); });
  }else{
    // fallback simples: mostra tudo
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

})();