# AI CORE — Website Package (aicore.one)

Pliki w paczce:
- index.html
- styles.css
- script.js
- assets/ (logo, hero banner, ikony, favicon)
- README.md (ten plik)

## Jak szybko sprawdzić lokalnie (Windows)
1. Rozpakuj `AI_CORE_Website_Final.zip` do folderu (np. C:\Users\TwojUzytkownik\Downloads\AI_CORE_Website_Final).
2. Otwórz PowerShell i uruchom prosty serwer (Python musi być zainstalowany):
   ```powershell
   cd "C:\ścieżka\do\AI_CORE_Website_Final"
   python -m http.server 8000
   ```
3. Otwórz przeglądarkę: http://localhost:8000

## Wdrożenie (rekomendowane): Netlify (szybko + HTTPS automatyczne)
1. Zarejestruj się na https://app.netlify.com i zaloguj.
2. W Netlify: Sites → Add new site → Deploy manually → przeciągnij cały rozpakowany folder (lub wybierz repozytorium GitHub).
3. Po wdrożeniu: Site settings → Domain management → Add custom domain → wpisz `aicore.one`.
4. Netlify poda rekordy DNS (CNAME/A). Skopiuj je i dodaj w panelu rejestratora domeny (tam, gdzie kupiłeś `aicore.one`).
5. Po propagacji DNS w Netlify włącz certyfikat HTTPS (Let's Encrypt) — Netlify zrobi to automatycznie.
6. Test: https://aicore.one

## Alternatywa: GitHub Pages
1. Utwórz repo: https://github.com/new (np. `aicore-website`).
2. W katalogu projektu na Windows:
   ```powershell
   cd "C:\ścieżka\do\AI_CORE_Website_Final"
   git init
   git add .
   git commit -m "Initial AI CORE website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/aicore-website.git
   git push -u origin main
   ```
3. Na GitHub: Settings → Pages → Branch: `main` → folder: `/ (root)` → Save.
4. W polu Custom domain wpisz `aicore.one`. GitHub doda plik `CNAME` do repo.
5. W panelu rejestratora ustaw DNS (A rekordy):
   - 185.199.108.153
   - 185.199.109.153
   - 185.199.110.153
   - 185.199.111.153
   i `CNAME` dla `www` kierujący na `YOUR_USERNAME.github.io`.
6. Po propagacji włącz "Enforce HTTPS" (GitHub Pages) i sprawdź stronę.

## Tradycyjny hosting (cPanel / FTP)
1. W panelu hostingu dodaj domenę `aicore.one` lub ustaw nameservery rejestratora na te od hostingu.
2. Prześlij pliki do folderu `public_html` (lub wskazanego dla domeny) przy pomocy File Manager lub FTP (FileZilla).
3. Włącz darmowy SSL (Let's Encrypt / AutoSSL) w panelu hostingu.
4. Sprawdź https://aicore.one

## Cloudflare + Cloudflare Pages (CDN + ochrona)
1. Dodaj domenę `aicore.one` w panelu Cloudflare.
2. Zmień nameservery w panelu rejestratora na podane przez Cloudflare.
3. Możesz użyć Cloudflare Pages (połączyć repo GitHub) lub ustawić DNS tak, by wskazywać na Netlify/GitHub/hosting.
4. Cloudflare zapewni certyfikat HTTPS i ochronę DDoS.

## Dodatkowe wskazówki
- Podmień linki social (Twitter/Telegram/Discord/GitHub) w index.html na rzeczywiste konta.
- Zamień `AI_CORE_Whitepaper.pdf` na prawdziwy dokument (upewnij się, że plik znajduje się w katalogu głównym strony).
- Dodaj plik `robots.txt` oraz sitemap.xml dla SEO.
- Jeżeli chcesz automatyczne deploye z GitHub → połącz repo z Netlify lub Cloudflare Pages.
- Jeżeli potrzebujesz favicon w formacie .ico, możesz wygenerować go z `assets/favicon.svg` (np. w https://favicon.io).

---
Jeśli chcesz, mogę:
- wygenerować plik `CNAME` dla GitHub Pages z zawartością `aicore.one` i dodać do paczki, 
- przygotować prosty skrypt `.bat` który uruchamia lokalny serwer i otwiera przeglądarkę,
- podpiąć stronę do Netlify (jeśli dasz dostęp do konta) lub przygotować instrukcję z obrazkami.
