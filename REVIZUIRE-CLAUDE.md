# Întreținerea cursului Claude

## Ritm

Revizuiește conținutul despre produs o dată pe lună și după orice schimbare majoră anunțată de Anthropic. Ultima trecere de revizuire în paginile cursului: decembrie 2026.

## Checklist de revizuire

- [ ] Deschide fiecare sursă oficială din secțiunile de surse ale modulelor M1–M7 și verifică dacă pagina există și susține instrucțiunea din curs.
- [ ] Verifică numele și locul funcțiilor din Claude: Proiecte, memorie/căutare, skill-uri, Plugins, conectori, sarcini programate și Agent SDK.
- [ ] Verifică afirmațiile despre planurile Claude și disponibilitatea funcțiilor; oferă o cale gratuită când există.
- [ ] Revizuiește exemplele de siguranță pentru Gmail, Drive, Calendar și sarcini care pot trimite sau modifica date.
- [ ] Compară edițiile RO și EN pentru aceleași module, exerciții, răspunsuri corecte și condiții de absolvire.
- [ ] Actualizează datele „verificat” din pagină și acest jurnal numai după verificarea surselor.
- [ ] Revede canonical, `hreflang`, `og:url` și descrierile când se schimbă adresele sau oferta.

## Surse de verificat

Linkurile de referință sunt păstrate lângă fiecare modul în `curs.js` și `en/curs.js`, în constantele `SRC`. Folosește documentația oficială Anthropic pentru funcțiile Claude și documentația UE pentru AI Act/GDPR. Nu deduce disponibilitatea unei funcții dintr-un articol vechi sau dintr-o captură de ecran.

## Acces și plată

Codul din browser verifică `acces/stare` prin `acces-curs.js` și blochează funcțiile interactive până la confirmarea serverului. Acest control din browser îmbunătățește fluxul utilizatorului, dar nu este o limită de securitate: sursa cursului este livrată browserului. Serverul trebuie să verifice plata pentru orice resursă sau acțiune care trebuie protejată. Implementarea endpointurilor `acces/*` nu este în acest director și trebuie revizuită în proiectul backend înainte de a considera accesul securizat.

## Jurnal

| Data | Acțiune |
| --- | --- |
| 2026-12-09 | Stabilită revizuire lunară și listă de verificare; consolidată verificarea clientului pentru acces în `acces-curs.js`. |
