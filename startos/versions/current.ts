import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.0.1:0',
  releaseNotes: {
    en_US:
      'Ashigaru Desktop 2.0: swap Bitcoin to Monero from a Badbank or Postmix change coin (off until you turn it on in Settings → Swaps), choose a BIP47-verified Dojo from Dojo Bay or your own server, wallets reopen at launch so mixing resumes after a restart, a guided tour, and Tools → Sign and Pair with Sentinel. Runs on Arm servers too. Back up your wallet and seed words before updating. [Full release notes](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
    es_ES:
      'Ashigaru Desktop 2.0: intercambia Bitcoin por Monero desde una moneda de cambio de Badbank o Postmix (desactivado hasta que lo actives en Settings → Swaps), elige un Dojo verificado con BIP47 en Dojo Bay o tu propio servidor, las carteras se reabren al iniciar para que el mezclado continúe tras un reinicio, un recorrido guiado y Tools → Sign y Pair with Sentinel. También funciona en servidores Arm. Haz una copia de seguridad de tu cartera y de tus palabras semilla antes de actualizar. [Notas completas de la versión](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
    de_DE:
      'Ashigaru Desktop 2.0: Tausch von Bitcoin gegen Monero aus einer Badbank- oder Postmix-Wechselgeldmünze (aus, bis du es unter Settings → Swaps einschaltest), Auswahl eines BIP47-verifizierten Dojo aus Dojo Bay oder deines eigenen Servers, Wallets öffnen sich beim Start wieder, sodass das Mixen nach einem Neustart weiterläuft, eine geführte Tour sowie Tools → Sign und Pair with Sentinel. Läuft auch auf Arm-Servern. Sichere vor dem Update deine Wallet und deine Seed-Wörter. [Vollständige Versionshinweise](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
    pl_PL:
      'Ashigaru Desktop 2.0: wymiana Bitcoina na Monero z monety reszty Badbank lub Postmix (wyłączona, dopóki nie włączysz jej w Settings → Swaps), wybór Dojo zweryfikowanego przez BIP47 z Dojo Bay lub własnego serwera, portfele otwierają się ponownie przy starcie, więc miksowanie wznawia się po restarcie, przewodnik po aplikacji oraz Tools → Sign i Pair with Sentinel. Działa też na serwerach Arm. Przed aktualizacją zrób kopię zapasową portfela i słów seed. [Pełne informacje o wydaniu](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
    fr_FR:
      "Ashigaru Desktop 2.0 : échange de Bitcoin contre du Monero depuis une pièce de monnaie rendue Badbank ou Postmix (désactivé tant que vous ne l'activez pas dans Settings → Swaps), choix d'un Dojo vérifié par BIP47 dans Dojo Bay ou de votre propre serveur, les portefeuilles se rouvrent au lancement pour que le mixage reprenne après un redémarrage, une visite guidée, et Tools → Sign et Pair with Sentinel. Fonctionne aussi sur les serveurs Arm. Sauvegardez votre portefeuille et vos mots de récupération avant la mise à jour. [Notes de version complètes](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
