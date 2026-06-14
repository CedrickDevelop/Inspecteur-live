let isActive = false;

chrome.action.onClicked.addListener((tab) => {
  isActive = !isActive;
  
  // Change le texte au survol de l'icône pour indiquer le statut
  chrome.action.setTitle({
    tabId: tab.id,
    title: isActive ? "Inspecteur : ACTIF" : "Inspecteur : INACTIF"
  });

  // Envoie le message à la page web ouverte
  chrome.tabs.sendMessage(tab.id, { action: "toggleInspector", status: isActive });
});