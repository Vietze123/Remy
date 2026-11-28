# Remy-Konten aktivieren

1. In Cloudflare D1 eine Datenbank für Remy anlegen und worker/accounts.sql ausführen.
2. Die Datenbank am Worker als D1-Binding REMY_ACCOUNTS hinzufügen.
3. Den Worker mit der Konfiguration aus wrangler.toml und der D1-Datenbank-ID bereitstellen. Die Accounts-Routen benötigen nodejs_compat und den Rate-Limiter ACCOUNT_LIMIT. PLAN_LIMIT und die bestehenden KI-Secrets weiterhin hinterlegen. Vor dem öffentlichen Start Registrierung, Passwort-Reset und Synchronisierung mit zwei Browserprofilen in Cloudflare testen. Prüfen, dass das CPU-Budget des Cloudflare-Tarifs für die Passwortprüfung ausreicht.
4. Frontend und Worker erlauben Konten für https://vietze123.github.io. Sobald /api/account/status die Datenbank erreicht, blendet Remy die Anmeldung ein.

Gastdaten werden beim ersten Anmelden in ein leeres Konto auf Wunsch kopiert. Wenn bereits Kontodaten vorliegen, bleiben die Gastdaten separat erhalten. Die Synchronisierung schützt per Revision vor Überschreiben durch ein zweites Gerät. Bei Konflikten lässt sich der Stand dieses Tabs als JSON sichern. Die KI prüft dieselbe Kontositzung. Je Konto stehen täglich 10 KI-Anfragen zur Verfügung, gemeinsam höchstens 100. Der Tag richtet sich nach Europe/Berlin. Der Worker erstellt remy_ai_daily bei der ersten Kontingentabfrage automatisch. Anfragen zählen, sobald sie für den Aufruf an OpenAI reserviert wurden.
