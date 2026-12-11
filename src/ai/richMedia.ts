import { normaliseSafeExternalUrl } from './agentsContract';

export type RichMediaSource =
  | { kind: 'youtube' | 'vimeo'; src: string; href: string }
  | { kind: 'video'; src: string; href: string }
  | { kind: 'image'; src: string; href: string };

function httpsUrl(raw: unknown): URL | null {
  const safe = normaliseSafeExternalUrl(raw);
  if (!safe) return null;
  try {
    const url = new URL(safe);
    return url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

/**
 * Turn only well-known video providers into iframe URLs. Never pass an arbitrary
 * user/model-provided host to an iframe.
 */
export function resolveVideoSource(raw: unknown): RichMediaSource | null {
  const url = httpsUrl(raw);
  if (!url) return null;
  const host = url.hostname.toLowerCase().replace(/^www\./, '');

  if (host === 'youtu.be' || host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    const pathId = /^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})(?:\/|$)/.exec(url.pathname)?.[1];
    const id = host === 'youtu.be'
      ? url.pathname.split('/').filter(Boolean)[0]
      : pathId || (url.pathname === '/watch' ? url.searchParams.get('v') : null);
    if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
    return {
      kind: 'youtube',
      src: `https://www.youtube-nocookie.com/embed/${id}`,
      href: url.toString(),
    };
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = url.pathname.split('/').filter(Boolean).find(part => /^\d{6,12}$/.test(part));
    if (!id) return null;
    return {
      kind: 'vimeo',
      src: `https://player.vimeo.com/video/${id}`,
      href: url.toString(),
    };
  }

  if (/\.(?:mp4|webm|ogg|m4v|mov)$/i.test(url.pathname)) {
    return { kind: 'video', src: url.toString(), href: url.toString() };
  }
  return null;
}

/** Images are embedded only from HTTPS; arbitrary HTML/data URLs are never accepted. */
export function resolveImageSource(raw: unknown): RichMediaSource | null {
  const url = httpsUrl(raw);
  if (!url) return null;
  return { kind: 'image', src: url.toString(), href: url.toString() };
}

/**
 * Community `mediaUrl` historically meant an image URL. Keep that behavior while
 * recognizing direct video files and safe YouTube/Vimeo links as video.
 */
export function resolveCommunityMediaSource(raw: unknown): RichMediaSource | null {
  return resolveVideoSource(raw) ?? resolveImageSource(raw);
}
