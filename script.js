// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70,
        behavior: 'smooth'
      });
    }
  });
});

// Add active class to nav links on scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = `#${section.id}`;
    }
  });
  
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === current) {
      item.classList.add('active');
    }
  });
});

// Gaming animations and effects
document.addEventListener('DOMContentLoaded', () => {
  // Add typing effect to hero subtitle
  const subtitle = document.querySelector('.hero-subtitle');
  if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let index = 0;
    
    const typeWriter = () => {
      if (index < text.length) {
        subtitle.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 50);
      }
    };
    
    setTimeout(typeWriter, 1000);
  }

  // Animate stats numbers
  const animateNumbers = () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
      const target = stat.textContent;
      const isNumber = /^\d/.test(target);
      
      if (isNumber) {
        const finalNumber = parseInt(target.replace(/[^\d]/g, ''));
        const suffix = target.replace(/[\d,]/g, '');
        let currentNumber = 0;
        const increment = finalNumber / 50;
        
        const updateNumber = () => {
          currentNumber += increment;
          if (currentNumber < finalNumber) {
            stat.textContent = Math.floor(currentNumber).toLocaleString() + suffix;
            requestAnimationFrame(updateNumber);
          } else {
            stat.textContent = target;
          }
        };
        
        // Start animation when element is in view
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              updateNumber();
              observer.unobserve(entry.target);
            }
          });
        });
        
        observer.observe(stat);
      }
    });
  };

  animateNumbers();

  // Add hover sound effect simulation (visual feedback)
  const gameCards = document.querySelectorAll('.game-card');
  gameCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Play button animations
  const playButtons = document.querySelectorAll('.play-btn');
  playButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Create ripple effect
      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.width = '100%';
      ripple.style.height = '100%';
      ripple.style.background = 'rgba(255, 255, 255, 0.5)';
      ripple.style.borderRadius = '50%';
      ripple.style.transform = 'scale(0)';
      ripple.style.animation = 'ripple 0.6s ease-out';
      ripple.style.pointerEvents = 'none';
      
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Leaderboard hover effects
  const leaderboardItems = document.querySelectorAll('.leaderboard-item');
  leaderboardItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
    item.style.animation = 'slideIn 0.5s ease-out forwards';
    item.style.opacity = '0';
    
    setTimeout(() => {
      item.style.opacity = '1';
    }, index * 100);
  });

  // Add cyberpunk loading effect
  const loadingScreen = document.createElement('div');
  loadingScreen.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #0a0a0a;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    font-family: 'Orbitron', monospace;
    color: #ff006e;
    font-size: 2rem;
    letter-spacing: 3px;
  `;
  loadingScreen.innerHTML = 'LOADING...';
  document.body.appendChild(loadingScreen);

  // Remove loading screen after content loads
  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.style.transition = 'opacity 0.5s ease';
      loadingScreen.style.opacity = '0';
      setTimeout(() => loadingScreen.remove(), 500);
    }, 1500);
  });

  // Add particle effects on mouse move
  let mouseX = 0;
  let mouseY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create trailing particle effect
    if (Math.random() > 0.9) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: #00f5ff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${mouseX}px;
        top: ${mouseY}px;
        box-shadow: 0 0 10px #00f5ff;
        animation: particleFade 1s ease-out forwards;
      `;
      document.body.appendChild(particle);
      
      setTimeout(() => particle.remove(), 1000);
    }
  });
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(-50px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes particleFade {
    to {
      transform: translateY(20px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Console easter egg
console.log('%c🎮 GAMEZONE LOADED 🎮', 'color: #ff006e; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #ff006e;');
console.log('%cWelcome to the Gaming Portal!', 'color: #00f5ff; font-size: 14px;');
console.log('%cReady to dominate the game?', 'color: #ffbe0b; font-size: 14px;');
