# Sito FC CDS

Sito ufficiale del FC CDS. Statico (HTML, CSS, JS), ospitato su Cloudflare Pages.

## Aggiornamento settimanale
Si modifica **solo** `public/data/dati.js`:
1. `prossimaPartita` – data, avversario, campo
2. `ultimaPartita` – risultato e marcatori
3. `ultimoVlog` – ID del video YouTube dell'ultimo vlog (le dirette sono nascoste e non vanno sul sito)
4. `calendario`, `classifica`, `marcatori`, `assist` – da Tuttocampo
5. `riepilogo` – posizione, punti, vittorie, gol fatti

## Foto
- Gallery (pagina `foto.html` + striscia "Dal campo" in home): album in `galleria` dentro `public/data/dati.js`; file in `public/assets/img/foto/<cartella>/` come `nome.jpg` (lato lungo 1600 px) e `nome-m.jpg` (miniatura 640 px)
- Giocatori: `public/assets/img/giocatori/cognome-nome.jpg` (600×800)
- Staff: `public/assets/img/staff/`
