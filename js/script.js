document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const menu = document.getElementById('menu');
  const hero = document.querySelector('.capa');
  const video = document.querySelector('.capa-video');
  const seta = document.querySelector('.capa-seta');
  const botaoPrincipal = document.querySelector('.botao-primario');

  const ajustarViewport = () => {
    const altura = window.innerHeight || document.documentElement.clientHeight;
    root.style.setProperty('--vh', `${altura * 0.01}px`);
  };

  const atualizarMenu = () => {
    if (!menu) return;
    menu.classList.toggle('is-scrolled', window.scrollY > 20);
  };

  const mostrarCapaFinal = () => {
    if (!hero) return;
    document.body.classList.add('stage-cover');
    document.body.classList.remove('stage-trailer');
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const mostrarTrailer = (event) => {
    if (event) {
      event.preventDefault();
    }

    document.body.classList.remove('stage-cover');
    document.body.classList.add('stage-trailer');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const rolarParaHistoria = (event) => {
    if (!event) return;
    event.preventDefault();

    const secaoHistoria = document.querySelector('.seçao-historia');
    if (secaoHistoria) {
      secaoHistoria.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  document.body.classList.remove('stage-cover', 'stage-trailer');
  ajustarViewport();
  atualizarMenu();

  window.addEventListener('resize', ajustarViewport, { passive: true });
  window.addEventListener('orientationchange', ajustarViewport, { passive: true });
  window.addEventListener('scroll', atualizarMenu, { passive: true });

  if (video) {
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', 'true');
    video.setAttribute('muted', 'true');
    video.setAttribute('autoplay', 'true');

    const iniciarVideo = () => {
      const promessa = video.play();
      if (promessa && typeof promessa.catch === 'function') {
        promessa.catch(() => {
          mostrarCapaFinal();
        });
      }
    };

    if (video.readyState >= 2) {
      iniciarVideo();
    } else {
      video.addEventListener('canplay', iniciarVideo, { once: true });
      video.addEventListener('loadeddata', iniciarVideo, { once: true });
    }

    video.addEventListener('loadedmetadata', () => {
      const duracao = video.duration || 5;
      const tempo = Math.min(Math.max(duracao, 5), 5);
      setTimeout(() => {
        mostrarCapaFinal();
      }, tempo * 1000);
    }, { once: true });

    video.addEventListener('ended', mostrarCapaFinal, { once: true });
    video.addEventListener('error', mostrarCapaFinal, { once: true });
  }

  if (seta) {
    seta.addEventListener('click', rolarParaHistoria);
    seta.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        rolarParaHistoria(event);
      }
    });
    seta.setAttribute('tabindex', '0');
  }

  if (botaoPrincipal) {
    botaoPrincipal.addEventListener('click', (event) => {
      event.preventDefault();
      const secaoHistoria = document.querySelector('.seçao-historia');
      if (secaoHistoria) {
        secaoHistoria.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  document.querySelectorAll('.card-video-botao, .trailer-botao').forEach((botao) => {
    botao.addEventListener('click', mostrarTrailer);
  });

  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
    });
  });
});
