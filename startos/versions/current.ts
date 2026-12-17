import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const releaseNotesUrl =
  'https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1'

export const current = VersionInfo.of({
  version: '2.0.1:0',
  releaseNotes: {
    en_US: `**Before updating:** Back up your wallet and seed words. If you used an old unsigned mainnet preset, select a verified Dojo in Dojo Bay or enter your own Private Electrum server after updating.

- With **Load recent wallets** on, wallets left open can reopen on launch. Unlock protected wallets when prompted to resume mixing.
- Swap Bitcoin for Monero from a Badbank coin or Postmix change. Swaps are off by default (**Settings → Swaps**).
- A guided tour, **Tools → Sign**, and **Pair with Sentinel**.
- Runs natively on 64-bit Arm servers.

**Privacy:** Fetching a wallet's avatar sends its PayNym payment code to paynym.rs over Tor.

[Full release notes](${releaseNotesUrl})`,
    es_ES: `**Antes de actualizar:** Haz una copia de seguridad de tu cartera y de tus palabras semilla. Si usabas un servidor predefinido sin firma de la red principal, elige después un Dojo verificado en Dojo Bay o configura tu propio servidor Electrum privado.

- Con **Load recent wallets** activado, las carteras que dejaste abiertas pueden reabrirse al iniciar. Desbloquea las carteras protegidas cuando se te pida para reanudar la mezcla.
- Intercambia bitcoin por monero desde una moneda de Badbank o de cambio de Postmix. Los intercambios están desactivados por defecto (**Settings → Swaps**).
- Visita guiada, **Tools → Sign** y **Pair with Sentinel**.
- Funciona de forma nativa en servidores Arm de 64 bits.

**Privacidad:** Al obtener el avatar de una cartera, se envía su código de pago PayNym a paynym.rs a través de Tor.

[Notas completas de la versión](${releaseNotesUrl})`,
    de_DE: `**Vor dem Update:** Sichere deine Wallet und deine Seed-Wörter. Hast du eine unsignierte Mainnet-Voreinstellung genutzt, wähle danach ein verifiziertes Dojo in Dojo Bay oder gib deinen eigenen privaten Electrum-Server an.

- Ist **Load recent wallets** aktiviert, können beim Start die zuletzt offen gelassenen Wallets wieder geöffnet werden. Entsperre geschützte Wallets bei Aufforderung, um das Mixen fortzusetzen.
- Tausche Bitcoin aus Badbank oder Postmix-Wechselgeld in Monero. Swaps sind standardmäßig ausgeschaltet (**Settings → Swaps**).
- Eine geführte Tour, **Tools → Sign** und **Pair with Sentinel**.
- Läuft nativ auf 64-Bit-Arm-Servern.

**Datenschutz:** Beim Abruf des Wallet-Avatars geht der PayNym-Zahlungscode der Wallet über Tor an paynym.rs.

[Vollständige Versionshinweise](${releaseNotesUrl})`,
    pl_PL: `**Przed aktualizacją:** Zrób kopię zapasową portfela i słów odzyskiwania. Jeśli korzystasz z jednego z dawnych niepodpisanych serwerów sieci głównej, po aktualizacji wybierz zweryfikowane Dojo w Dojo Bay lub skonfiguruj własny prywatny serwer Electrum.

- Gdy opcja **Load recent wallets** jest włączona, portfele pozostawione otwarte mogą otworzyć się ponownie przy starcie. Odblokuj chronione portfele, gdy aplikacja o to poprosi, aby wznowić miksowanie.
- Wymieniaj bitcoiny z Badbank lub resztę z Postmix na monero. Wymiana jest domyślnie wyłączona (**Settings → Swaps**).
- Przewodnik po aplikacji, **Tools → Sign** i **Pair with Sentinel**.
- Działa natywnie na 64-bitowych serwerach Arm.

**Prywatność:** Pobranie awatara portfela wysyła jego kod płatności PayNym do paynym.rs przez Tor.

[Pełne informacje o wydaniu](${releaseNotesUrl})`,
    fr_FR: `**Avant la mise à jour :** Sauvegardez votre portefeuille et vos mots de récupération. Si vous utilisiez un ancien serveur prédéfini non signé du réseau principal, choisissez ensuite un Dojo vérifié dans Dojo Bay ou configurez votre propre serveur Electrum privé.

- Lorsque **Load recent wallets** est activé, les portefeuilles laissés ouverts peuvent se rouvrir au démarrage. Déverrouillez les portefeuilles protégés lorsque l'application vous le demande pour reprendre le mixage.
- Échangez des bitcoins de Badbank ou de la monnaie de Postmix contre du monero. Les échanges sont désactivés par défaut (**Settings → Swaps**).
- Visite guidée, **Tools → Sign** et **Pair with Sentinel**.
- Fonctionne nativement sur les serveurs Arm 64 bits.

**Confidentialité :** La récupération de l'avatar d'un portefeuille envoie son code de paiement PayNym à paynym.rs via Tor.

[Notes de version complètes](${releaseNotesUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
