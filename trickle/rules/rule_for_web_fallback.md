When the AI cannot answer a question from its local knowledge base:
- First, attempt to fetch a summary from public APIs (like Wikipedia) to provide a direct answer.
- Only if the API fetch fails or returns no results, provide the Google Search link.
- Keep the user informed ("Searching global database...") while fetching.