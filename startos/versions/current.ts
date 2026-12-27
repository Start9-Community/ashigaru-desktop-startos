import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const releaseNotesUrl =
  'https://github.com/linkinparkrulz/ashigaru-desktop/releases/tag/v2.1.1'

export const current = VersionInfo.of({
  version: '2.1.1:0',
  releaseNotes: {
    en_US: `**If you use swaps, update now.** Versions 2.0.0, 2.0.1 and 2.1.0 have a bug that could make a swap miss its refund and lose the BTC in it.

- **The bug:** if one of the public Monero nodes you ticked stopped answering, the swap waited for it without limit and stopped watching the refund deadline. Ashigaru now keeps watching, and cancels and refunds the swap when the deadline passes. Swaps that use only your own Monero node were not affected.
- **If a swap is stuck now** after the maker locked its Monero, install this update, then check that the service is running and that swaps are on in **Settings → Swaps**. Ashigaru picks the swap up again and, about 5 hours after your BTC was locked, can cancel and refund it.
- **If you can't update yet,** wait until about 5 hours after your BTC was locked, then restart the service in StartOS with swaps left on. Closing the browser tab does not restart Ashigaru.

**Don't leave a stuck swap:** the maker can cancel it too, and about 24 hours after that the maker can claim your BTC.

[Full release notes](${releaseNotesUrl})`,
    es_ES: `**Si usas los intercambios (swaps), actualiza ahora.** Las versiones 2.0.0, 2.0.1 y 2.1.0 tienen un error que podía hacer que un intercambio perdiera su plazo de reembolso y, con él, los BTC.

- **El error:** si uno de los nodos públicos de Monero que marcaste dejaba de responder, el intercambio lo esperaba sin límite y dejaba de vigilar el plazo de reembolso. Ahora Ashigaru sigue vigilándolo y, cuando vence el plazo, cancela el intercambio y te reembolsa. Los intercambios que solo usan tu propio nodo de Monero no estaban afectados.
- **Si tienes un intercambio atascado** después de que el maker bloqueara su Monero, instala esta actualización y comprueba que el servicio está en marcha y que los intercambios están activados en **Settings → Swaps**. Ashigaru retoma el intercambio y, unas 5 horas después del bloqueo de tus BTC, puede cancelarlo y reembolsarte.
- **Si aún no puedes actualizar,** espera a que pasen unas 5 horas desde el bloqueo de tus BTC y reinicia el servicio en StartOS, con los intercambios activados. Cerrar la pestaña del navegador no reinicia Ashigaru.

**No dejes un intercambio atascado:** el maker también puede cancelarlo y, unas 24 horas después de esa cancelación, puede quedarse con tus BTC.

[Notas completas de la versión](${releaseNotesUrl})`,
    de_DE: `**Wenn du Swaps nutzt, aktualisiere jetzt.** Die Versionen 2.0.0, 2.0.1 und 2.1.0 haben einen Fehler, durch den ein Swap seine Rückerstattung verpassen konnte. Die BTC darin konnten dann verloren gehen.

- **Der Fehler:** Wenn eine der ausgewählten öffentlichen Monero-Nodes nicht mehr antwortete, wartete der Swap unbegrenzt auf sie und achtete nicht mehr auf die Frist für die Rückerstattung. Ashigaru behält die Frist jetzt im Blick, bricht den Swap nach ihrem Ablauf ab und erstattet dir die BTC zurück. Swaps, die nur deine eigene Monero-Node nutzen, waren nicht betroffen.
- **Wenn gerade ein Swap feststeckt,** nachdem der Maker seine Monero gesperrt hat, installiere dieses Update. Prüfe danach, ob der Dienst läuft und Swaps unter **Settings → Swaps** eingeschaltet sind. Ashigaru nimmt den Swap wieder auf und kann ihn etwa 5 Stunden nach dem Sperren deiner BTC abbrechen und dir die BTC zurückerstatten.
- **Wenn du noch nicht aktualisieren kannst,** warte, bis deine BTC etwa 5 Stunden gesperrt sind, und starte dann den Dienst in StartOS neu. Lass Swaps dabei eingeschaltet. Das Schließen des Browser-Tabs startet Ashigaru nicht neu.

**Lass einen feststeckenden Swap nicht liegen:** Auch der Maker kann ihn abbrechen und etwa 24 Stunden danach deine BTC beanspruchen.

[Vollständige Versionshinweise](${releaseNotesUrl})`,
    pl_PL: `**Jeśli korzystasz z wymian (swapów), zaktualizuj teraz.** Wersje 2.0.0, 2.0.1 i 2.1.0 mają błąd, przez który wymiana mogła przegapić termin zwrotu, co groziło utratą znajdujących się w niej BTC.

- **Na czym polegał błąd:** gdy jeden z zaznaczonych publicznych węzłów Monero przestawał odpowiadać, wymiana czekała na niego bez ograniczeń i przestawała pilnować terminu zwrotu. Teraz Ashigaru nadal go pilnuje, a po jego upływie anuluje wymianę i zwraca środki. Błąd nie dotyczył wymian korzystających wyłącznie z własnego węzła Monero.
- **Jeśli wymiana utknęła** po tym, jak maker zablokował swoje Monero, zainstaluj tę aktualizację, a potem sprawdź, czy usługa działa i czy wymiany są włączone w **Settings → Swaps**. Ashigaru wznowi wymianę i około 5 godzin po zablokowaniu Twoich BTC będzie mógł ją anulować i zwrócić Ci środki.
- **Jeśli nie możesz jeszcze zaktualizować,** poczekaj, aż minie około 5 godzin od zablokowania Twoich BTC, a następnie uruchom ponownie usługę w StartOS, pozostawiając wymiany włączone. Zamknięcie karty przeglądarki nie uruchamia Ashigaru ponownie.

**Nie zostawiaj wymiany, która utknęła:** maker też może ją anulować, a około 24 godzin później może przejąć Twoje BTC.

[Pełne informacje o wydaniu](${releaseNotesUrl})`,
    fr_FR: `**Si vous utilisez les échanges (swaps), mettez à jour maintenant.** Les versions 2.0.0, 2.0.1 et 2.1.0 contiennent un bug qui pouvait faire manquer son remboursement à un échange et entraîner la perte des BTC engagés.

- **Le bug :** si l'un des nœuds Monero publics que vous aviez cochés ne répondait plus, l'échange l'attendait sans limite et ne surveillait plus la date limite de remboursement. Désormais, Ashigaru continue de la surveiller et, une fois ce délai écoulé, annule l'échange et vous rembourse. Les échanges qui utilisent uniquement votre propre nœud Monero n'étaient pas concernés.
- **Si un échange est bloqué en ce moment** alors que le maker a verrouillé ses Monero, installez cette mise à jour, puis vérifiez que le service est en marche et que les échanges sont activés dans **Settings → Swaps**. Ashigaru reprend l'échange et, environ 5 heures après le verrouillage de vos BTC, peut l'annuler et vous rembourser.
- **Si vous ne pouvez pas encore mettre à jour,** attendez qu'environ 5 heures se soient écoulées depuis le verrouillage de vos BTC, puis redémarrez le service dans StartOS en laissant les échanges activés. Fermer l'onglet du navigateur ne redémarre pas Ashigaru.

**Ne laissez pas un échange bloqué :** le maker peut aussi l'annuler et, environ 24 heures après cette annulation, il peut réclamer vos BTC.

[Notes de version complètes](${releaseNotesUrl})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
