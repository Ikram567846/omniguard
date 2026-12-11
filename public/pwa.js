let installPrompt = null;

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  showInstallButton();
});

function showInstallButton() {
  if (document.getElementById('omniguardInstallApp')) return;
  const button = document.createElement('button');
  button.id = 'omniguardInstallApp';
  button.type = 'button';
  button.textContent = '⬇ OmniGuard Install';
  button.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999;padding:.75rem 1rem;border:0;border-radius:10px;background:#2563eb;color:white;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer';
  button.addEventListener('click', async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    button.remove();
  });
  document.body.appendChild(button);
}

window.addEventListener('appinstalled', () => {
  const button = document.getElementById('omniguardInstallApp');
  if (button) button.remove();
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').catch(() => {});
  });
}
