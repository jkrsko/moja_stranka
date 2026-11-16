# Osobná stránka – Jozef Krško

Statická stránka (čisté HTML + CSS, bez build kroku) s profilom a blogom z odbornej praxe v Unite.

## Štruktúra

- `index.html` – profil
- `blog/` – zoznam článkov a samotné články
- `styles.css` – spoločný vzhľad (svetlý aj tmavý režim)
- `ROZPISKA-NALEZY.md` – priebežný zoznam nálezov z testovania Rozpisky (nie je súčasť webu)

## Lokálne zobrazenie

Stačí otvoriť `index.html` v prehliadači, alebo spustiť jednoduchý server:

```bash
python -m http.server 8000
```

## Nasadenie

Repozitár je prepojený s Vercelom. Každý push do `main` spustí produkčné nasadenie,
push do inej vetvy vytvorí náhľadové (preview) nasadenie.

## Postup práce

1. `git switch -c nazov-zmeny`
2. úpravy, `git add`, `git commit`
3. `git push -u origin nazov-zmeny`
4. na GitHube otvoriť pull request do `main` a po kontrole ho zlúčiť
