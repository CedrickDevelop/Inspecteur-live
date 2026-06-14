// Création de l'élément tooltip (caché par défaut)
const tooltip = document.createElement('div');
tooltip.className = 'custom-inspector-tooltip';
tooltip.style.display = 'none';
document.body.appendChild(tooltip);

let lastElement = null;
let inspectorEnabled = false; // Désactivé par défaut au chargement de la page

// Écouteur de mouvements de souris
document.addEventListener('mousemove', (e) => {
  if (!inspectorEnabled) return; // Si désactivé, on ne fait rien !

  const el = e.target;
  if (el === tooltip || tooltip.contains(el)) return;

  if (lastElement !== el) {
    if (lastElement) lastElement.classList.remove('custom-inspector-highlight');
    el.classList.add('custom-inspector-highlight');
    lastElement = el;
  }

  const tagName = el.tagName.toLowerCase();
  const id = el.id ? `#${el.id}` : '';
  const classes = el.className && typeof el.className === 'string' 
    ? `.${el.className.trim().split(/\s+/).join('.')}` 
    : '';
  
  const rect = el.getBoundingClientRect();
  const width = Math.round(rect.width);
  const height = Math.round(rect.height);

  const computedStyle = window.getComputedStyle(el);
  const color = computedStyle.color;
  const backgroundColor = computedStyle.backgroundColor;
  const fontFamily = computedStyle.fontFamily.split(',')[0];
  const fontSize = computedStyle.fontSize;
  const margin = `${computedStyle.marginTop} ${computedStyle.marginRight} ${computedStyle.marginBottom} ${computedStyle.marginLeft}`;
  const padding = `${computedStyle.paddingTop} ${computedStyle.paddingRight} ${computedStyle.paddingBottom} ${computedStyle.paddingLeft}`;

  tooltip.innerHTML = `
    <strong style="color: #f472b6; font-size: 14px;">${tagName}</strong><span style="color: #60a5fa; font-size: 14px;">${id}${classes}</span>
    <br><span style="color: #9ca3af;">Dimensions :</span> ${width}px × ${height}px
    <hr style="border: 0; border-top: 1px solid #4b5563; margin: 8px 0;">
    <strong style="color: #4ade80;">Styles CSS :</strong><br>
    <span style="color: #9ca3af;">Couleur :</span> <span style="border-bottom: 2px solid ${color};">${color}</span><br>
    <span style="color: #9ca3af;">Fond :</span> <span style="border-bottom: 2px solid ${backgroundColor};">${backgroundColor}</span><br>
    <span style="color: #9ca3af;">Texte :</span> ${fontSize} (${fontFamily})<br>
    <span style="color: #9ca3af;">Padding :</span> ${padding}<br>
    <span style="color: #9ca3af;">Margin :</span> ${margin}
  `;

  tooltip.style.display = 'block';
  tooltip.style.left = `${e.clientX + 15}px`;
  tooltip.style.top = `${e.clientY + 15}px`;
});

// Fonction pour tout nettoyer/cacher
function disableInspector() {
  tooltip.style.display = 'none';
  if (lastElement) {
    lastElement.classList.remove('custom-inspector-highlight');
    lastElement = null;
  }
}

document.addEventListener('mouseleave', disableInspector);

// IMPORTANT : On écoute le signal envoyé par background.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "toggleInspector") {
    inspectorEnabled = request.status;
    if (!inspectorEnabled) {
      disableInspector(); // On nettoie l'écran si on vient de couper l'extension
    }
  }
});