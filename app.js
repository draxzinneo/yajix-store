const $ = (selector) => document.querySelector(selector);

// GitHub Pages serves static files only. This build intentionally has no API
// client, Firebase calls, local-storage persistence, or fabricated responses.
const unavailable = 'Indisponível nesta cópia estática: conecte o backend seguro para usar este recurso.';

$('#year').textContent = new Date().getFullYear();
$('#mod-count').textContent = 'API OFFLINE';
$('#mod-list').replaceChildren();
const catalogMessage = document.createElement('div');
catalogMessage.className = 'empty-card';
catalogMessage.textContent = 'Catálogo não carregado: esta hospedagem estática não tem acesso à API.';
$('#mod-list').append(catalogMessage);
$('#profiles-list').replaceChildren();
const profilesMessage = document.createElement('p');
profilesMessage.className = 'hint';
profilesMessage.textContent = 'Perfis e seguidores não carregados: backend/API indisponível.';
$('#profiles-list').append(profilesMessage);

for (const form of document.querySelectorAll('form')) {
  for (const control of form.querySelectorAll('input, textarea, select, button')) control.disabled = true;
}
for (const selector of ['#register-message', '#user-login-message', '#complete-profile-message', '#login-message', '#mod-message']) {
  const message = $(selector);
  if (message) message.textContent = unavailable;
}

const adminLink = document.querySelector('a[href="#admin"]');
const dialog = $('#admin-dialog');
adminLink?.addEventListener('click', (event) => {
  event.preventDefault();
  if (!dialog.open) dialog.showModal();
  $('#login-message').textContent = unavailable;
});
$('#close-admin')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
