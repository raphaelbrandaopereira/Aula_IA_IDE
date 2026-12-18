(() => {
  const DEFAULT_PROFILE = {
    fullName: 'Seu Nome',
    role: 'Produto & Desenvolvimento Web',
    location: 'São Paulo, Brasil',
    email: 'ola@seunome.com',
    tagline:
      'Designer e desenvolvedor focado em criar experiências digitais claras, rápidas e memoráveis — unindo estética editorial e engenharia cuidadosa.'
  };

  const PROJECTS = {
    caderno: {
      category: 'Web App',
      year: '2026',
      title: 'Caderno Minimal',
      description:
        'Um espaço de escrita sem distrações que funciona diretamente no navegador. Permite organizar ideias com tags simples, pesquisar notas em milissegundos e manter tudo salvo localmente com exportação para Markdown.',
      tags: ['HTML5', 'CSS Grid', 'LocalStorage', 'Acessibilidade']
    },
    atelier: {
      category: 'Design System',
      year: '2025',
      title: 'Ateliê UI',
      description:
        'Sistema visual criado para acelerar a entrega de páginas editoriais e painéis de produto. Inclui paleta semântica claro/escuro, escalas tipográficas responsivas e padrões testados de contraste.',
      tags: ['Tokens CSS', 'Figma', 'Tipografia', 'Tema Claro/Escuro']
    },
    panorama: {
      category: 'Web',
      year: '2025',
      title: 'Panorama Finanças',
      description:
        'Dashboard leve para visualizar orçamento pessoal, categorizar gastos recorrentes e projetar metas mensais sem planilhas complicadas.',
      tags: ['JavaScript', 'Visualização de Dados', 'Responsivo', 'UX']
    },
    ensaio: {
      category: 'Fotografia',
      year: '2024',
      title: 'Galeria Urbana',
      description:
        'Site portfólio focado em velocidade de carregamento e enquadramento fotográfico, destacando contrastes de luz e sombra na arquitetura cotidiana.',
      tags: ['Direção de Arte', 'Performance', 'Editorial', 'Grid']
    }
  };

  const STORAGE_THEME = 'personal-page-theme';
  const STORAGE_PROFILE = 'personal-page-profile';

  const html = document.documentElement;
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'SN';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function loadProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PROFILE) || 'null');
      return { ...DEFAULT_PROFILE, ...(saved || {}) };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  }

  function applyProfile(profile) {
    document.querySelectorAll('[data-profile="fullName"]').forEach((el) => {
      el.textContent = profile.fullName;
    });
    document.querySelectorAll('[data-profile="shortName"]').forEach((el) => {
      el.textContent = profile.fullName;
    });
    document.querySelectorAll('[data-profile="initials"]').forEach((el) => {
      el.textContent = getInitials(profile.fullName);
    });
    document.querySelectorAll('[data-profile="role"]').forEach((el) => {
      el.textContent = profile.role;
    });
    document.querySelectorAll('[data-profile="location"]').forEach((el) => {
      el.textContent = profile.location;
    });
    document.querySelectorAll('[data-profile="email"]').forEach((el) => {
      el.textContent = profile.email;
    });
    document.querySelectorAll('[data-profile="tagline"]').forEach((el) => {
      el.textContent = profile.tagline;
    });
    document.title = `${profile.fullName} — Página Pessoal`;
  }

  // Tema claro/escuro
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem(STORAGE_THEME);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  html.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggleBtn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_THEME, next);
  });

  // Relógio local e ano
  const localClock = document.getElementById('localClock');
  const currentYear = document.getElementById('currentYear');
  currentYear.textContent = String(new Date().getFullYear());

  function updateClock() {
    const now = new Date();
    const formatted = now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
    localClock.textContent = `${formatted} local`;
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Perfil inicial
  let currentProfile = loadProfile();
  applyProfile(currentProfile);

  // Filtros de projetos
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const match = filter === 'todos' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Modais
  const projectModal = document.getElementById('projectModal');
  const editModal = document.getElementById('editModal');

  function openModal(modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    projectModal.hidden = true;
    editModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [projectModal, editModal].forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAllModals();
  });

  // Abrir detalhes do projeto
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalYear = document.getElementById('modalYear');

  projectCards.forEach((card) => {
    const trigger = card.querySelector('.project-link');
    trigger.addEventListener('click', () => {
      const data = PROJECTS[card.dataset.project];
      if (!data) return;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;
      modalYear.textContent = data.year;
      modalHighlights.innerHTML = '';
      data.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        modalHighlights.appendChild(span);
      });
      openModal(projectModal);
    });
  });

  // Modal de edição rápida de perfil
  const editProfileBtn = document.getElementById('editProfileBtn');
  const profileForm = document.getElementById('profileForm');
  const resetProfileBtn = document.getElementById('resetProfileBtn');

  editProfileBtn.addEventListener('click', () => {
    document.getElementById('inputFullName').value = currentProfile.fullName;
    document.getElementById('inputRole').value = currentProfile.role;
    document.getElementById('inputLocation').value = currentProfile.location;
    document.getElementById('inputEmail').value = currentProfile.email;
    document.getElementById('inputTagline').value = currentProfile.tagline;
    openModal(editModal);
  });

  profileForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const updated = {
      fullName: document.getElementById('inputFullName').value.trim() || DEFAULT_PROFILE.fullName,
      role: document.getElementById('inputRole').value.trim() || DEFAULT_PROFILE.role,
      location: document.getElementById('inputLocation').value.trim() || DEFAULT_PROFILE.location,
      email: document.getElementById('inputEmail').value.trim() || DEFAULT_PROFILE.email,
      tagline: document.getElementById('inputTagline').value.trim() || DEFAULT_PROFILE.tagline
    };
    currentProfile = updated;
    localStorage.setItem(STORAGE_PROFILE, JSON.stringify(updated));
    applyProfile(updated);
    closeAllModals();
    showToast('Dados atualizados nesta página!');
  });

  resetProfileBtn.addEventListener('click', () => {
    currentProfile = { ...DEFAULT_PROFILE };
    localStorage.removeItem(STORAGE_PROFILE);
    applyProfile(currentProfile);
    closeAllModals();
    showToast('Dados padrão restaurados.');
  });

  // Copiar e-mail
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  copyEmailBtn.addEventListener('click', async () => {
    const email = currentProfile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast('E-mail copiado!');
    } catch {
      const temp = document.createElement('textarea');
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      showToast('E-mail copiado!');
    }
  });

  // Formulário de contato demonstrativo
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const message = document.getElementById('senderMessage').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Preencha todos os campos antes de enviar.';
      formStatus.className = 'form-note is-error';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = 'Informe um endereço de e-mail válido.';
      formStatus.className = 'form-note is-error';
      return;
    }

    contactForm.reset();
    formStatus.textContent = `Obrigado, ${name}! Sua mensagem foi validada (modo demonstrativo local).`;
    formStatus.className = 'form-note is-success';
    showToast('Mensagem registrada (demo)');
  });

  // Animação suave ao rolar
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
