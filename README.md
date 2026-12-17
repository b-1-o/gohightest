# HighLevel Practice Lab

An unofficial, browser-based CRM practice simulator inspired by the general layout and workflows of a modern CRM platform. It is **not** GoHighLevel, does not use HighLevel code/assets, and does not connect to any real business accounts.

## What is included

- Dashboard with sample CRM and campaign metrics
- Contacts: create, edit, search, duplicate checks, source, status, owner and communication-consent fields
- Opportunities: deal cards, pipeline stages, drag-and-drop stage changes and linked contacts
- Workflow Builder: add and configure triggers/actions, connect steps, run a test contact through a simulated workflow and inspect execution logs
- Conversations: simulated SMS/email threads, consent checks and STOP/unsubscribe practice
- Calendars: create and review sample appointments
- Forms: preview and submit a lead form, match an existing contact, and create an opportunity
- Campaign planning and sample Google/Meta attribution
- Reporting: CPL, CAC and ROAS calculations with sample data
- API/Webhook lab: mock REST methods, JSON payloads, duplicate prevention, inbound lead webhook simulation, conversion-event tests, Make/Zapier connector toggles and FieldPulse job handoff
- Training Center with practical modules
- Browser-local persistence through localStorage

## Safety and data boundaries

Everything is fictional and runs in the browser. No real SMS, email, calls, ads, OAuth, API requests, webhooks, or FieldPulse jobs are sent or created. Do not enter real customer information, API keys, passwords, or account credentials. The app is for learning system design and practicing interface concepts; it is not an official HighLevel product and does not replace access to the actual platform.

## Run locally

Open `index.html` in a browser. There is no build step and no external dependency.

For a local web server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## GitHub Pages deployment

1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push to `main`. The included Pages workflow publishes the static app.
4. The project URL will follow the pattern `https://<github-username>.github.io/<repository-name>/`.

## Automated check

The GitHub Actions workflow extracts the inline JavaScript and asks Node.js to parse it. It does not install app dependencies.
