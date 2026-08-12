/* ---- mobile nav ---- */
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle.addEventListener('click', () => navList.classList.toggle('open'));
  document.querySelectorAll('[data-nav]').forEach(a => a.addEventListener('click', () => navList.classList.remove('open')));

  /* ---- active nav link on scroll ---- */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section, .home');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(l => l.classList.remove('active'));
        const match = document.querySelector(`.nav-link[href="#${id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => navObserver.observe(s));

  /* ---- scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---- scroll-up button ---- */
  const scrollUp = document.getElementById('scrollUp');
  window.addEventListener('scroll', () => {
    scrollUp.classList.toggle('show', window.scrollY > 500);
  });
  scrollUp.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- typed rotating role text ---- */
  const roles = ['Cybersecurity Enthusiast.', 'Ethical Hacking Student.', 'Problem Solver.'];
  const typedEl = document.getElementById('typed');
  let roleIndex = 0, charIndex = 0, deleting = false;
  function typeLoop(){
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) { deleting = true; setTimeout(typeLoop, 1400); return; }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }
  typeLoop();

  /* ---- circular rotating text ---- */
  const orbText = document.getElementById('orbText');
  const orbEl = document.querySelector('.home-orb');
  const circleWords = "OPEN TO WORK  •  VIEW PROJECTS  •  SAY HELLO  •  ";
  const chars = circleWords.split('');
  const angleStep = 360 / chars.length;
  const radius = (orbEl.getBoundingClientRect().width / 2) - 6;
  chars.forEach((ch, i) => {
    const span = document.createElement('span');
    span.textContent = ch;
    span.style.transform = `rotate(${i * angleStep}deg) translate(-50%, -${radius}px)`;
    orbText.appendChild(span);
  });
  let orbRotation = 0;
  function spinOrb(){
    orbRotation += 0.05;
    orbText.style.transform = `rotate(${orbRotation}deg)`;
    requestAnimationFrame(spinOrb);
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) spinOrb();

  /* ---- work list interactivity ---- */
  const workData = [
    {
      year: '2024', name: 'Web Security Analysis Tool', stack: ['Python', 'Security Testing'],
      desc: 'A Python-based scanner that detects common web vulnerabilities, including SQL injection and cross-site scripting (XSS). Automates the vulnerability-scanning workflow and generates detailed security assessment reports for any target web application.'
    },
    {
      year: '2025', name: 'Task Automation Framework', stack: ['Python', 'Scripting'],
      desc: 'Modular Python scripts that streamline repetitive system administration and file-management tasks, built with a maintainable, extensible architecture. Cut manual, day-to-day operational work by 70% through automation.'
    },
    {
      year: '2026', name: 'Student Management System', stack: ['Java', 'MySQL', 'OOP'],
      desc: 'A full-stack application for managing student records, courses, and grade tracking, built with clean OOP principles (inheritance, encapsulation, polymorphism) and complete CRUD functionality backed by MySQL.'
    }
  ];
  const workRows = document.querySelectorAll('.work-row');
  const workPanel = document.getElementById('workPanel');
  function renderWork(i){
    const d = workData[i];
    workPanel.innerHTML = `
      <div class="wp-year">${d.year}</div>
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
      <div class="wp-tags">${d.stack.map(s => `<span>${s}</span>`).join('')}</div>
    `;
  }
  workRows.forEach(row => {
    row.addEventListener('click', () => {
      workRows.forEach(r => r.classList.remove('active'));
      row.classList.add('active');
      renderWork(parseInt(row.dataset.index));
    });
  });
  renderWork(0);

  /* ---- accordion ---- */
  document.querySelectorAll('[data-acc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---- india time ---- */
function updateIndiaTime() {
  const now = new Date();

  const time = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });

  document.getElementById("indiaTime").textContent = time;
}

updateIndiaTime();
setInterval(updateIndiaTime, 1000);

  /* ---- contact form -> mailto ---- */
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cname').value;
    const email = document.getElementById('cemail').value;
    const message = document.getElementById('cmessage').value;
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:pulkitpandit9151@gmail.com?subject=${subject}&body=${body}`;
  });

