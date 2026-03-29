When handling image or video requests:
- Detect keywords like "generate", "create", "draw" + "image", "picture".
- Support explicit "Image" and "Video" modes selected by the user.
- For Images: Use `https://image.pollinations.ai/prompt/{encoded_prompt}` to generate images dynamically.
- For Videos: Use a simulated response or a GIF-based generation if available, otherwise fallback to a static preview with a "Video generation beta" notice.
- Do NOT use static placeholders; use the dynamic generation URL to provide a "real" AI experience.