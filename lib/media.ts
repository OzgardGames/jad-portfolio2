// Media served from public/ by default. Set NEXT_PUBLIC_MEDIA_BASE_URL
// (e.g. https://media.example.com, no trailing slash) to serve the same
// paths from external storage instead. Next inlines this at build time.
const MEDIA_BASE_URL = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "").replace(
  /\/+$/,
  ""
);

export function mediaUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${MEDIA_BASE_URL}${path}`;
}

// Every compressed video has a sibling poster: clip.mp4 -> clip.poster.webp
export function posterUrl(videoPath: string): string {
  return mediaUrl(videoPath.replace(/\.mp4$/i, ".poster.webp"));
}
