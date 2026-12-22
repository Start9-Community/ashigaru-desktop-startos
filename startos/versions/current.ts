import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const releaseNotesUrl =
  'https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.1.0'

export const current = VersionInfo.of({
  version: '2.1.0:0',
  releaseNotes: {
    en_US: `- **New wallets get a PayNym**, as in Ashigaru Mobile. When online with Tor, Ashigaru automatically registers a PayNym at paynym.rs for wallets made from a new seed. Restoring a wallet does not create one.
- If your wallet has no PayNym, open **Tools → PayNym** and choose **Create PayNym**. The **Claim your PayNym** shortcut under the wallet's name only appears for an existing, unclaimed PayNym.
- The swap engine is eigenwallet 5.2.0: maker quotes are fresher.
- The browser desktop defaults to 15 frames per second to reduce CPU use. You can raise it to 30 in the sidebar. Audio starts off on the main desktop, and gamepads are disabled.

**Privacy:** A PayNym's name, picture and payment code are public at paynym.rs as soon as it's created, even before you claim it. Ashigaru does not send your balance, addresses or transactions to that directory when creating or claiming a PayNym.

[Full release notes](${releaseNotesUrl})`,
    es_ES: `- **Las carteras nuevas reciben un PayNym**, como en Ashigaru Mobile. Cuando Ashigaru está en línea y puede usar Tor, registra automáticamente un PayNym en paynym.rs para las carteras creadas con una semilla nueva. Al restaurar una cartera, no se crea un PayNym.
- Si tu cartera aún no tiene un PayNym, abre **Tools → PayNym** y selecciona **Create PayNym**. El enlace **Claim your PayNym** bajo el nombre de la cartera solo aparece si ya existe un PayNym sin reclamar.
- El motor de intercambio es eigenwallet 5.2.0: las cotizaciones de los makers están más actualizadas.
- El escritorio en el navegador usa 15 fotogramas por segundo de forma predeterminada para reducir el uso de CPU. Puedes subir el valor a 30 en la barra lateral. El audio del escritorio principal está desactivado al inicio y los mandos están deshabilitados.

**Privacidad:** El nombre, la imagen y el código de pago de un PayNym son públicos en paynym.rs desde que se crea, incluso antes de reclamarlo. Ashigaru no envía tu saldo, tus direcciones ni tus transacciones al directorio al crear o reclamar un PayNym.

[Notas completas de la versión](${releaseNotesUrl})`,
    de_DE: `- **Neue Wallets bekommen einen PayNym**, wie in Ashigaru Mobile. Sobald Ashigaru online ist und Tor nutzen kann, registriert es bei paynym.rs automatisch einen PayNym für Wallets mit einem neu erzeugten Seed. Beim Wiederherstellen einer Wallet wird kein PayNym angelegt.
- Öffne **Tools → PayNym** und wähle **Create PayNym**, falls deine Wallet noch keinen PayNym hat. Der Link **Claim your PayNym** unter dem Wallet-Namen erscheint nur bei einem bereits angelegten, noch nicht beanspruchten PayNym.
- Die Swap-Engine ist eigenwallet 5.2.0: Die Angebote der Maker sind aktueller.
- Der Desktop im Browser streamt standardmäßig mit 15 Bildern pro Sekunde, um die CPU zu entlasten. In der Seitenleiste kannst du den Wert auf bis zu 30 erhöhen. Auf dem Hauptdesktop ist der Ton beim Start aus. Gamepads sind deaktiviert.

**Datenschutz:** Name, Bild und Zahlungscode eines PayNym sind ab der Erstellung auf paynym.rs öffentlich, auch bevor du ihn beanspruchst. Beim Erstellen oder Beanspruchen eines PayNym übermittelt Ashigaru weder dein Guthaben noch deine Adressen oder Transaktionen an das Verzeichnis.

[Vollständige Versionshinweise](${releaseNotesUrl})`,
    pl_PL: `- **Nowe portfele dostają PayNym**, tak jak w Ashigaru Mobile. Gdy Ashigaru jest online i może korzystać z sieci Tor, automatycznie rejestruje PayNym w paynym.rs dla portfeli utworzonych z nową frazą odzyskiwania. Przywrócenie portfela nie tworzy PayNymu.
- Jeśli portfel nie ma jeszcze PayNymu, otwórz **Tools → PayNym** i wybierz **Create PayNym**. Odnośnik **Claim your PayNym** pod nazwą portfela pojawia się tylko wtedy, gdy PayNym już istnieje, ale jego własność nie została jeszcze potwierdzona.
- Silnik wymiany to eigenwallet 5.2.0: oferty makerów są bardziej aktualne.
- Pulpit w przeglądarce domyślnie wyświetla 15 klatek na sekundę, aby zmniejszyć obciążenie procesora. W panelu bocznym możesz zwiększyć tę wartość do 30. Dźwięk na głównym pulpicie jest początkowo wyłączony, a kontrolery do gier nie są obsługiwane.

**Prywatność:** Nazwa, obrazek i kod płatności PayNym są publiczne w paynym.rs od chwili utworzenia, jeszcze przed potwierdzeniem własności. Przy tworzeniu PayNymu lub potwierdzaniu jego własności Ashigaru nie wysyła do katalogu Twojego salda, adresów ani transakcji.

[Pełne informacje o wydaniu](${releaseNotesUrl})`,
    fr_FR: `- **Les nouveaux portefeuilles reçoivent un PayNym**, comme dans Ashigaru Mobile. Quand Ashigaru est en ligne et peut utiliser Tor, il inscrit automatiquement un PayNym sur paynym.rs pour les portefeuilles créés à partir d'une nouvelle phrase de récupération. La restauration d'un portefeuille ne crée pas de PayNym.
- Si votre portefeuille n'a pas de PayNym, ouvrez **Tools → PayNym** et choisissez **Create PayNym**. Le lien **Claim your PayNym** sous le nom du portefeuille apparaît seulement si le PayNym existe et n'a pas encore été revendiqué.
- Le moteur d'échange est eigenwallet 5.2.0 : les cotations des makers sont plus récentes.
- Le bureau dans le navigateur diffuse par défaut 15 images par seconde pour réduire la charge du processeur. Vous pouvez monter jusqu'à 30 dans le panneau latéral. Le son du bureau principal est coupé au démarrage et les manettes sont désactivées.

**Confidentialité :** Le nom, l'image et le code de paiement d'un PayNym sont publics sur paynym.rs dès sa création, avant même que vous le revendiquiez. Ashigaru ne transmet ni votre solde, ni vos adresses, ni vos transactions à l'annuaire lorsqu'il crée ou revendique un PayNym.

[Notes de version complètes](${releaseNotesUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
