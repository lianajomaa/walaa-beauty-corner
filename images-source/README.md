# Drop your photos here

Put your original photos and video in this folder using these exact names
(any format — jpg, png, heic — the script converts everything):

| File you add | What it becomes | Used for |
|---|---|---|
| `hero.jpg` (or .png/.heic) | `public/images/hero.webp` | The big photo behind the homepage headline. Portrait works best. |
| `gallery-1.jpg` … `gallery-5.jpg` | `public/images/gallery-1.webp` … `-5.webp` | The 5 tiles on the Gallery page and homepage. |
| `about.jpg` | `public/images/about.webp` | The photo on the About page. |
| `video-poster.jpg` | `public/images/video-poster.webp` | The still frame shown before the video plays / while it loads. |

For the video itself, put the file in `video/` (project root, one level up from
here) named `salon.mp4`. Keep it short — 12 to 25 seconds — so the page stays fast.

## Then run

```bash
npm run images
```

This converts everything above into compressed `.webp` files inside
`public/images/`, at the right sizes, automatically. Nothing in this folder
gets uploaded to the live site — only what lands in `public/` does.

You can re-run `npm run images` any time you swap a photo — just keep the
same file name and it overwrites the old version.
