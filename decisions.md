# Masar Al-Arbaeen - Decision Log

## 2026-12-05 - Version 0.1
- Official name: Masar Al-Arbaeen (short name: Masar). Founder and lead developer: Zaid Ali Muns.
- Free and open source. Web version first (works on phone and computer), Android later after testing.
- Stack: HTML, CSS, JavaScript, Leaflet. Editor: VS Code.
- Languages: Arabic and English active. Other languages planned, each needs human review before activation.
- Map tiles: Esri, for local testing only. Reason: OpenStreetMap blocked requests from a local file (403), CARTO required an API key.
  Before any public release: choose a tile provider with clear terms, or host the site on a real server. Record the choice here.
- Locations: 3 TEST markers in data/locations.js. Fake data, coordinates approximate.
- Search by name works in Arabic and English (tested: TEST, 2, xyz, empty, Arabic).
- No accounts, no AI chat, no real data yet.
- Safety rules: no emergency route is shown as crowd-free without an official source; no crowd map is called "live" without field data.

## Test result 2026-12-05
- Map loads, language switch works, markers and popups work, search works (5 cases passed).
- 
## 2026-12-05 - Team and handover
- Team: Zaid Ali Mones Alyahya (founder and lead developer). Claude (Anthropic) and ChatGPT (OpenAI) are used as AI assistants only. They do not own or maintain the project.
- Intent: the project may be handed to an official institution (e.g. the Holy Shrine). Everything must be documented so another developer can continue.
- Platform: web first, Android after testing.
- Open points: AI chat timing (proposed: v0.5), final language list, Azeri script, Flutter vs web wrapper, ownership agreement before handover.
