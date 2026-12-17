import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.0.1:0',
  releaseNotes: {
    en_US:
      'Updated Ashigaru Desktop to 2.0.1. [Full release notes](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
    es_ES:
      'Ashigaru Desktop actualizado a 2.0.1. [Notas completas de la versión](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
    de_DE:
      'Ashigaru Desktop auf 2.0.1 aktualisiert. [Vollständige Versionshinweise](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
    pl_PL:
      'Zaktualizowano Ashigaru Desktop do wersji 2.0.1. [Pełne informacje o wydaniu](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
    fr_FR:
      'Ashigaru Desktop mis à jour vers la version 2.0.1. [Notes de version complètes](https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.0.1)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
