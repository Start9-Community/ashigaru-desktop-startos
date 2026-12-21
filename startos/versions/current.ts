import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const releaseNotesUrl =
  'https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1'

export const current = VersionInfo.of({
  version: '2.1.0:0',
  releaseNotes: {
    en_US:
      'Updated Ashigaru Desktop to 2.1.0. [Full release notes](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.1.0)',
    es_ES:
      'Ashigaru Desktop actualizado a 2.1.0. [Notas completas de la versión](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.1.0)',
    de_DE:
      'Ashigaru Desktop auf 2.1.0 aktualisiert. [Vollständige Versionshinweise](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.1.0)',
    pl_PL:
      'Zaktualizowano Ashigaru Desktop do wersji 2.1.0. [Pełne informacje o wydaniu](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.1.0)',
    fr_FR:
      'Ashigaru Desktop mis à jour vers la version 2.1.0. [Notes de version complètes](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.1.0)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
