const SETTINGS = {
  email: 'timiadenipekun@outlook.com',
  linkedin: 'https://www.linkedin.com/in/timilehinadenipekun/',
  resumeFile: 'assets/resume.pdf'
};

const projects = {
  vr: {
    kicker: 'VIRTUAL REALITY · 2026',
    title: 'Immersive Exploration of the Brain’s Arteries in VR',
    subtitle: 'Exploring vascular anatomy through immersive technology.',
    overview: 'A collaborative Unity VR application for exploring patient-specific cerebral arteries on the Meta Quest 3.',
    details: [
      'Set up the repository and collaborative development workflow.',
      'Contributed to VR configuration and application deployment.',
      'Conducted testing on the Meta Quest 3 headset.'
    ],
    tech: ['Unity', 'C#', 'XR', 'Meta Quest 3']
  },

  video: {
    kicker: 'COMPUTER VISION · 2026',
    title: 'Restoring Low-Quality Video While Preserving Fine Detail and Temporal Consistency',
    subtitle: 'Investigating the influence of restoration operation ordering.',
    overview: 'A comparative study evaluating three restoration pipelines across ten degradation conditions and thirty restored video sequences.',
    details: [
      'Implemented PSNR, SSIM, GMSD and temporal difference error metrics.',
      'Developed automated tests and frame-alignment validation.',
      'Contributed to experimental analysis and interpretation.'
    ],
    tech: ['Python', 'OpenCV', 'NumPy', 'scikit-image']
  },

  coachme: {
    kicker: 'MOBILE APPLICATION · 2025',
    title: 'COACHMe',
    subtitle: 'An IoT-based athlete monitoring application.',
    overview: 'An application developed with .NET MAUI to collect, process and present simulated athlete performance data.',
    details: [
      'Developed mobile application functionality using C# and .NET MAUI.',
      'Integrated performance data visualisation using Microcharts.',
      'Incorporated machine learning functionality using ML.NET.'
    ],
    tech: ['.NET MAUI', 'C#', 'IoT', 'ML.NET', 'Microcharts'],
    github: 'https://github.com/timilehinadenipekun/COACHMe-Application'
  },

  imagine: {
    kicker: 'FULL-STACK DEVELOPMENT',
    title: 'IMAGINE',
    subtitle: 'An interactive storytelling platform.',
    overview: 'A database-backed interactive storytelling application supported by a .NET backend and PostgreSQL.',
    details: [
      'Designed a database-backed interactive experience.',
      'Worked with .NET backend logic and PostgreSQL storage.',
      'Combined storytelling interactions with application architecture.'
    ],
    tech: ['.NET', 'PostgreSQL', 'Web Development']
  },

  roll: {
    kicker: 'GAME DEVELOPMENT · 2026',
    title: 'Roll-a-Lemon',
    subtitle: 'A 3D interactive game developed in Unity.',
    overview: 'A lemon character navigates obstacles, collects items and avoids an autonomous bee enemy.',
    details: [
      'Implemented player movement and collectible mechanics.',
      'Developed obstacles, collision feedback and win/loss conditions.',
      'Built enemy navigation using Unity NavMesh.'
    ],
    tech: ['Unity', 'C#', 'NavMesh', 'Game AI']
  },

  hummingbird: {
    kicker: 'REINFORCEMENT LEARNING · 2026',
    title: 'Hummingbird Reinforcement Learning',
    subtitle: 'Exploring intelligent behaviour through interactive simulation.',
    overview: 'A Unity simulation developed using ML-Agents to train hummingbird behaviour through reinforcement learning.',
    details: [
      'Configured PPO training.',
      'Worked with agent observations and reward functions.',
      'Integrated trained inference models into Unity.'
    ],
    tech: ['Unity', 'C#', 'ML-Agents', 'PPO', 'ONNX']
  }
};

const $ = (selector) => document.querySelector(selector);

const init = () => {

  // Footer year
  const year = $('#year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Contact links
  const emailLink = $('#emailLink');
  const linkedInLink = $('#linkedInLink');

  if (emailLink && SETTINGS.email) {
    emailLink.href = `mailto:${SETTINGS.email}`;
  }

  if (linkedInLink && SETTINGS.linkedin) {
    linkedInLink.href = SETTINGS.linkedin;
    linkedInLink.target = '_blank';
    linkedInLink.rel = 'noopener noreferrer';
    linkedInLink.removeAttribute('aria-disabled');
    linkedInLink.removeAttribute('title');
  }

  // Résumé links
  document.querySelectorAll('[data-resume]').forEach(link => {
    link.href = SETTINGS.resumeFile;
  });

  // Mobile navigation
  const menu = $('#menuToggle');
  const nav = $('#navLinks');

  if (menu && nav) {

    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');

      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? '✕' : '☰';
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.textContent = '☰';
      });
    });
  }

  // Theme switcher — light mode by default
  const themeToggle = $('#themeToggle');
  const themeIcon = $('#themeIcon');

  let storedTheme = 'light';

  try {
    storedTheme =
      localStorage.getItem('portfolio-theme-v3') || 'light';
  } catch (error) {
    console.warn('Theme preference unavailable.');
  }

  document.documentElement.classList.remove('light');

  document.documentElement.classList.toggle(
    'dark',
    storedTheme === 'dark'
  );

  function updateTheme() {

    const dark =
      document.documentElement.classList.contains('dark');

    if (themeIcon) {
      themeIcon.textContent = dark ? '☀' : '☾';
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        dark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  updateTheme();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {

      const dark =
        document.documentElement.classList.toggle('dark');

      try {
        localStorage.setItem(
          'portfolio-theme-v3',
          dark ? 'dark' : 'light'
        );
      } catch (error) {
        console.warn('Unable to save theme preference.');
      }

      updateTheme();
    });
  }

  // Project dialogs
  const dialog = $('#projectDialog');
  const dialogContent = $('#dialogContent');
  const dialogClose = $('#dialogClose');

  const openProject = (key) => {

    const project = projects[key];

    if (!project || !dialog || !dialogContent) {
      return;
    }

    dialogContent.innerHTML = `
      <p class="eyebrow">${project.kicker}</p>

      <h2 id="dialogTitle">${project.title}</h2>

      <p class="dialog-subtitle">
        ${project.subtitle}
      </p>

      <p>${project.overview}</p>

      <h3>Technical Contributions</h3>

      <ul>
        ${project.details.map(detail => `
          <li>${detail}</li>
        `).join('')}
      </ul>

      <div class="technology-list">
        ${project.tech.map(technology => `
          <span>${technology}</span>
        `).join('')}
      </div>

      ${project.github ? `
        <a class="project-link"
           href="${project.github}"
           target="_blank"
           rel="noopener noreferrer">
          View GitHub Repository ↗
        </a>
      ` : ''}
    `;

    if (!dialog.open) {
      dialog.showModal();
    }
  };

  document.querySelectorAll('[data-project]').forEach(card => {

    card.addEventListener('click', () => {
      openProject(card.dataset.project);
    });

    if (!card.matches('button, a')) {
      card.addEventListener('keydown', event => {

        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openProject(card.dataset.project);
        }
      });
    }
  });

  if (dialog && dialogClose) {
    dialogClose.addEventListener('click', () => {
      dialog.close();
    });

    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  // Interactive terminal
  const output = $('#terminalOutput');
  const input = $('#terminalInput');
  const terminalForm = $('#terminalForm');
  const terminalClear = $('#terminalClear');

  const commands = {

    help: [
      'Available commands:',
      'help       — Show available commands',
      'about      — Get to know me',
      'projects   — Explore my projects',
      'skills     — View my technical toolkit',
      'education  — Academic background',
      'experience — Professional experience',
      'certs      — Professional certifications',
      'interests  — Life outside engineering',
      'contact    — Ways to reach me',
      'resume     — Access my résumé',
      'clear      — Clear the terminal'
    ],

    about: [
      "Hello! I'm Timilehin Adenipekun.",
      'Software developer and MSc Computing Science student.',
      'Based in Alberta, Canada.',
      'Interested in software engineering, multimedia,',
      'computer vision and immersive technology.',
      'Currently seeking Summer 2027 co-op opportunities.'
    ],

    projects: Object.values(projects).map(project =>
      `${project.title} — ${project.tech.join(' / ')}`
    ),

    skills: [
      'LANGUAGES',
      'Python · C++ · C# · Java · JavaScript · SQL',
      '',
      'FRAMEWORKS & DEVELOPMENT',
      '.NET · .NET MAUI · Django · Unity',
      '',
      'AI & MULTIMEDIA',
      'PyTorch · OpenCV · NumPy · ML.NET · Blender',
      '',
      'TOOLS & DATABASES',
      'Git · GitHub · PostgreSQL · MySQL'
    ],

    education: [
      'University of Alberta',
      'MSc Computing Science (Multimedia)',
      '2026–2028 (Expected)',
      '',
      'University of Buckingham',
      'BSc Computing, First Class Honours',
      '2022–2025'
    ],

    experience: [
      'Graduate Teaching Assistant',
      'University of Alberta | September–December 2026',
      '',
      'Academic Representative',
      'University of Buckingham',
      '',
      'Student Ambassador',
      'University of Buckingham',
      '',
      'Computer Science Society Social Secretary',
      'University of Buckingham',
      '',
      'MK STEM Awards — Advancing Women in STEM',
      'Overall Champion'
    ],

    certs: [
      'CompTIA Security+',
      'CompTIA Network+',
      'Level 3 First Aid'
    ],

    interests: [
      'Reading',
      'Among Us',
      'Genshin Impact',
      'Dress To Impress',
      'Board games',
      'Technology and creative projects'
    ],

    contact: [
      `Email: ${SETTINGS.email}`,
      `LinkedIn: ${SETTINGS.linkedin}`,
      'GitHub: github.com/timilehinadenipekun'
    ],

    resume: [
      'Use the View Résumé button at the top of the page.'
    ]
  };

  function appendTerminal(text, className = '') {

    if (!output) return;

    const line = document.createElement('p');

    if (className) {
      line.className = className;
    }

    line.textContent = text;

    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  function clearTerminal() {

    if (!output) return;

    output.replaceChildren();

    appendTerminal(
      'Terminal cleared. Type help to start again.',
      'term-muted'
    );
  }

  if (terminalClear && input) {
    terminalClear.addEventListener('click', () => {
      clearTerminal();
      input.focus();
    });
  }

  if (terminalForm && input && output) {

    terminalForm.addEventListener('submit', event => {

      event.preventDefault();

      const raw = input.value.trim();

      input.value = '';

      if (!raw) return;

      appendTerminal(
        'visitor@timilehin:~$ ' + raw,
        'term-command'
      );

      const command = raw.toLowerCase();

      if (command === 'clear') {
        clearTerminal();
        return;
      }

      if (Object.hasOwn(commands, command)) {

        commands[command].forEach(line => {
          appendTerminal(line);
        });

      } else {

        appendTerminal(
          'Command not found: ' + raw +
          '. Type help for available commands.',
          'term-error'
        );
      }

      input.focus();
    });
  }

  // Section visibility
  if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });

    }, { threshold: 0.09 });

    document.querySelectorAll('.reveal').forEach(element => {
      observer.observe(element);
    });

  } else {

    document.querySelectorAll('.reveal').forEach(element => {
      element.classList.add('visible');
    });
  }

};

document.addEventListener('DOMContentLoaded', init);