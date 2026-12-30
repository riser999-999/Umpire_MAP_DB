# Umpire Map

Zeigt Baseball- und Softball-Spiele auf einer Karte an, inkl.
Schiedsrichter-Zuteilungen. Umschalter "Alle / Baseball / Softball"
oberhalb der Tagesauswahl.

## Woher kommen die Daten?

Aus dem Supabase-Projekt **Ump_Map**, das zum Repository
[UMP_MAP](https://github.com/riser999-999/UMP_MAP) gehoert. Diese Datenbank
gleicht sich selbst alle zwei Stunden mit BSM ab (`pg_cron`). Dieses
Repository liest nur und hat **keinen eigenen Sync-Job** mehr: kein GitHub
Actions Workflow, kein BSM-API-Key, kein Service-Role-Key.

- Schema und Abgleich werden ausschliesslich in UMP_MAP gepflegt
  (`supabase/migrations/`). Aendern sich dort Spalten von `matches`,
  `leagues` oder `fields`, muss `pages/api/matches.ts` angepasst werden.
- Enthalten sind Spiele ab Saison 2027.
- Von Umpires sind nur Vorname, erster Buchstabe des Nachnamens und
  Lizenzstufe gespeichert, keine Position und kein Crew Chief.

## Umgebungsvariablen

Lokal in `.env.local`, auf Vercel unter **Settings -> Environment Variables**:

| Variable | Wert |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL des Supabase-Projekts Ump_Map |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable Key dieses Projekts (nur Lesezugriff) |

Nach einer Aenderung auf Vercel ist ein neues Deployment noetig. Der
Service-Role-/Secret-Key gehoert weder hierher noch nach Vercel.

## Lokale Entwicklung

```bash
npm install
cp .env.local.example .env.local   # Werte eintragen
npm run dev
```

Jeder Push auf den main-Branch loest auf Vercel ein neues Deployment aus.
