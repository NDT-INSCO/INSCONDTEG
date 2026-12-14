import React, { useEffect, useState } from 'react';
import { resolveCommunityMediaSource } from '../../ai/richMedia';

interface RichMediaEmbedProps {
  url: string;
  alt?: string;
  isAr?: boolean;
  className?: string;
}

/** Safe rich-media display shared by AI answers and community posts. */
export const RichMediaEmbed: React.FC<RichMediaEmbedProps> = ({
  url,
  alt = '',
  isAr = false,
  className = '',
}) => {
  const source = resolveCommunityMediaSource(url);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => setImageFailed(false), [url]);

  if (!source) return null;
  const frameClass = `my-2 overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 ${className}`.trim();

  if (source.kind === 'youtube' || source.kind === 'vimeo') {
    return (
      <figure className={frameClass} data-testid="rich-media-video">
        <div className="aspect-video w-full">
          <iframe
            src={source.src}
            title={alt || (isAr ? 'فيديو مضمّن' : 'Embedded video')}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <figcaption className="flex items-center justify-between gap-2 px-3 py-2 text-[10px] text-slate-400">
          <span className="truncate">{alt || (isAr ? 'فيديو' : 'Video')}</span>
          <a href={source.href} target="_blank" rel="noopener noreferrer nofollow" className="shrink-0 text-cyan-400 underline">
            {isAr ? 'فتح المصدر' : 'Open source'}
          </a>
        </figcaption>
      </figure>
    );
  }

  if (source.kind === 'video') {
    return (
      <figure className={frameClass} data-testid="rich-media-video">
        <video className="max-h-[min(70vh,32rem)] w-full bg-black" controls preload="metadata" playsInline>
          <source src={source.src} />
          {isAr ? 'المتصفح لا يدعم تشغيل هذا الفيديو.' : 'Your browser cannot play this video.'}
        </video>
        {alt ? <figcaption className="px-3 py-2 text-[10px] text-slate-400">{alt}</figcaption> : null}
      </figure>
    );
  }

  if (imageFailed) {
    return (
      <a
        href={source.href}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className={`${frameClass} inline-flex items-center gap-2 px-3 py-2 text-xs text-cyan-300 underline`}
      >
        {alt || (isAr ? 'فتح الصورة المرفقة' : 'Open attached image')}
      </a>
    );
  }

  return (
    <figure className={frameClass} data-testid="rich-media-image">
      <img
        src={source.src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setImageFailed(true)}
        className="max-h-[min(70vh,36rem)] w-full object-contain bg-black/20"
      />
      {alt ? <figcaption className="px-3 py-2 text-[10px] text-slate-400">{alt}</figcaption> : null}
    </figure>
  );
};
