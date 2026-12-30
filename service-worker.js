// La permission "background" du manifeste garde Vivaldi actif sans fenêtre.
// Ce script active le dernier onglet épinglé (le plus à droite) quand la première fenêtre s'ouvre.

const PAUSE_MS = 250;
const ESSAIS_MAX = 40; // environ 10 s, le temps que la session soit restaurée
const STABLE_MIN = 6; // 1,5 s sans changement : les onglets sont tous revenus
const enCours = new Set();

async function allerSurOngletEpingle(windowId) {
  if (enCours.has(windowId)) return;
  enCours.add(windowId);
  try {
    let stable = 0;
    // On attend que l'onglet reste actif, car la restauration peut en changer.
    for (let i = 0; i < ESSAIS_MAX && stable < STABLE_MIN; i++) {
      const epingles = await chrome.tabs.query({ windowId, pinned: true });
      const onglet = epingles.sort((a, b) => a.index - b.index).at(-1);
      if (onglet?.active) {
        stable++;
      } else if (onglet) {
        stable = 0;
        await chrome.tabs.update(onglet.id, { active: true });
      }
      await new Promise((r) => setTimeout(r, PAUSE_MS));
    }
  } catch (e) {
    console.warn("Onglet épinglé non activé :", e);
  } finally {
    enCours.delete(windowId);
  }
}

async function siFenetreUnique() {
  const fenetres = await chrome.windows.getAll({ windowTypes: ["normal"] });
  if (fenetres.length === 1) await allerSurOngletEpingle(fenetres[0].id);
}

// Vivaldi tournait en arrière-plan et on rouvre une fenêtre.
chrome.windows.onCreated.addListener(siFenetreUnique, { windowTypes: ["normal"] });
// Vivaldi était complètement arrêté.
chrome.runtime.onStartup.addListener(siFenetreUnique);
