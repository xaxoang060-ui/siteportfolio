const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
  });
});

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  status.className = 'form-status';
  if (name.length < 2) {
    status.textContent = 'Пожалуйста, укажите имя (не менее 2 символов).';
    status.classList.add('error');
    form.elements.name.focus();
    return;
  }
  if (!emailPattern.test(email)) {
    status.textContent = 'Проверьте Email: адрес должен содержать корректный формат name@example.com.';
    status.classList.add('error');
    form.elements.email.focus();
    return;
  }
  if (message.length < 5) {
    status.textContent = 'Добавьте сообщение (не менее 5 символов).';
    status.classList.add('error');
    form.elements.message.focus();
    return;
  }

  // Укажите свой настоящий адрес в константе ниже перед публикацией.
  const recipient = 'YOUR_EMAIL@example.com';
  if (recipient === 'YOUR_EMAIL@example.com') {
    status.textContent = 'Проверка пройдена. Для отправки замените YOUR_EMAIL@example.com в файле script.js на свой адрес.';
    status.classList.add('success');
    return;
  }
  const subject = encodeURIComponent('Сообщение с сайта-портфолио');
  const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\n${message}`);
  status.textContent = 'Открываем почтовую программу…';
  status.classList.add('success');
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});