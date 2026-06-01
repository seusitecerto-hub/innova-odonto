/**
 * Clínica Innova Odontologia - Script Principal
 * Desenvolvido seguindo as diretrizes do AGENTS.md
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. MENU MOBILE (HAMBURGER)
  // ==========================================
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isActive = menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active', isActive);
      
      // Impedir rolagem de fundo quando o menu estiver aberto no mobile
      document.body.style.overflow = isActive ? 'hidden' : '';
    });

    // Fechar menu ao clicar em qualquer link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ==========================================
  // 2. CABEÇALHO ATIVO NA ROLAGEM (STICKY)
  // ==========================================
  const header = document.querySelector('.header');
  
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Executar uma vez no carregamento para caso a página inicie rolada
  handleScroll();

  // ==========================================
  // 3. FAQ ACCORDION (SANFONA)
  // ==========================================
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isAlreadyActive = item.classList.contains('active');
      
      // Fechar todas as outras abas do FAQ (opcional, para uma experiência mais limpa)
      const allItems = document.querySelectorAll('.accordion-item');
      allItems.forEach(i => {
        i.classList.remove('active');
        const content = i.querySelector('.accordion-content');
        if (content) content.style.maxHeight = null;
      });
      
      // Se não estava ativa, abre a atual
      if (!isAlreadyActive) {
        item.classList.add('active');
        const content = item.querySelector('.accordion-content');
        if (content) {
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      }
    });
  });

  // ==========================================
  // 4. ROLAGEM SUAVE CORRIGIDA PARA CABEÇALHO FIXO
  // ==========================================
  // O navegador já faz isso via CSS `scroll-behavior: smooth`, mas adicionamos
  // uma compensação extra via JavaScript para garantir compatibilidade perfeita
  const smoothLinks = document.querySelectorAll('a[href^="#"]');
  
  smoothLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Pega a altura do header dinamicamente
        const headerHeight = document.querySelector('.header').offsetHeight;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
