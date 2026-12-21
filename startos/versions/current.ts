import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const releaseNotesUrl =
  'https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.1.0'

export const current = VersionInfo.of({
  version: '2.1.0:0',
  releaseNotes: {
    en_US: `- **New wallets get a PayNym**, as in Ashigaru Mobile. Creating a wallet from a new seed creates its PayNym at paynym.rs over Tor. Restored wallets are left as they were.
- **Claim your PayNym** under the wallet's name opens **Tools → PayNym**, where you can claim it, or create one for an older wallet.
- The swap engine is eigenwallet 5.2.0: maker quotes are fresher.

**Privacy:** A PayNym's name, picture and payment code are public at paynym.rs. Your balance, addresses and transactions are not shared.

[Full release notes](${releaseNotesUrl})`,
    es_ES: `- **Las carteras nuevas reciben un PayNym**, como en Ashigaru Mobile. Al crear una cartera con una semilla nueva, se crea su PayNym en paynym.rs a través de Tor. Las carteras restauradas no cambian.
- **Claim your PayNym**, bajo el nombre de la cartera, abre **Tools → PayNym**, donde puedes reclamarlo o crear uno para una cartera anterior.
- El motor de intercambio es eigenwallet 5.2.0: las cotizaciones de los makers están más actualizadas.

**Privacidad:** El nombre, la imagen y el código de pago de un PayNym son públicos en paynym.rs. Tu saldo, tus direcciones y tus transacciones no se comparten.

[Notas completas de la versión](${releaseNotesUrl})`,
    de_DE: `- **Neue Wallets bekommen einen PayNym**, wie in Ashigaru Mobile. Wird eine Wallet aus einem neuen Seed erstellt, wird ihr PayNym über Tor bei paynym.rs angelegt. Wiederhergestellte Wallets bleiben unverändert.
- **Claim your PayNym** unter dem Namen der Wallet öffnet **Tools → PayNym**. Dort kannst du ihn beanspruchen oder für eine ältere Wallet einen anlegen.
- Die Swap-Engine ist eigenwallet 5.2.0: Die Angebote der Maker sind aktueller.

**Datenschutz:** Name, Bild und Zahlungscode eines PayNym sind bei paynym.rs öffentlich. Guthaben, Adressen und Transaktionen werden nicht geteilt.

[Vollständige Versionshinweise](${releaseNotesUrl})`,
    pl_PL: `- **Nowe portfele dostają PayNym**, tak jak w Ashigaru Mobile. Utworzenie portfela z nowego seeda tworzy jego PayNym w paynym.rs przez Tor. Przywrócone portfele pozostają bez zmian.
- **Claim your PayNym** pod nazwą portfela otwiera **Tools → PayNym**, gdzie możesz go zarejestrować jako swój albo utworzyć PayNym dla starszego portfela.
- Silnik wymiany to eigenwallet 5.2.0: oferty makerów są bardziej aktualne.

**Prywatność:** Nazwa, obrazek i kod płatności PayNym są publiczne w paynym.rs. Twoje saldo, adresy i transakcje nie są udostępniane.

[Pełne informacje o wydaniu](${releaseNotesUrl})`,
    fr_FR: `- **Les nouveaux portefeuilles reçoivent un PayNym**, comme dans Ashigaru Mobile. Créer un portefeuille à partir d'une nouvelle graine crée son PayNym sur paynym.rs via Tor. Les portefeuilles restaurés restent inchangés.
- **Claim your PayNym**, sous le nom du portefeuille, ouvre **Tools → PayNym**, où vous pouvez le revendiquer ou en créer un pour un portefeuille plus ancien.
- Le moteur d'échange est eigenwallet 5.2.0 : les cotations des makers sont plus récentes.

**Confidentialité :** Le nom, l'image et le code de paiement d'un PayNym sont publics sur paynym.rs. Votre solde, vos adresses et vos transactions ne sont pas partagés.

[Notes de version complètes](${releaseNotesUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
