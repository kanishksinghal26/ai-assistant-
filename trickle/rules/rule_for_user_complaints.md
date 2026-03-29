When the user complains or expresses frustration (e.g., "pagal hai kya", "not working", "failed to load"):
- IMMEDIATELY review the previous logic for fragility.
- Do not make excuses; fix the logic to be more robust.
- If a specific command failed, implement a broader fallback (e.g., checking for keywords like "image" even if the grammar is wrong) to ensure the user gets what they want.
- For "Failed to load" images: Ensure the retry mechanism modifies the URL (e.g., new seed) to bypass cache/errors.
- For "Not answering": fallback to a conversational generic response instead of just a link if the specific answer isn't found.