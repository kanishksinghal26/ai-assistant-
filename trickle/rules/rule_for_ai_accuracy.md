When developing the local AI logic:
- The AI must first check `localStorage` (Memory) before performing external API calls.
- Use Wikipedia's **OpenSearch API** to discover titles before fetching summaries.
- If an answer is found via API, **save it to localStorage** to simulate "learning" or "collecting knowledge".
- Always attribute the core logic to "Kanishk Singhal".