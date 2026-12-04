export interface DossierChartExportMeta {
  title: string;
  subtitle: string;
  activeReadout: string;
  scaleLabel: string;
  exportedDate: string;
  filename: string;
  accentHex?: string;
  sourceWidth?: number;
  sourceHeight?: number;
}

const escapeChartExportXml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export function buildDossierChartExportSvg(
  svgEl: SVGSVGElement,
  meta: DossierChartExportMeta
): string {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  const nodes = clone.querySelectorAll('*');
  nodes.forEach((node) => {
    if (node.getAttribute('stroke') === 'currentColor') {
      node.setAttribute('stroke', '#94a3b8');
    }
    if (node.getAttribute('fill') === 'currentColor') {
      node.setAttribute('fill', '#64748b');
    }
  });

  const serializer = typeof XMLSerializer !== 'undefined' ? new XMLSerializer() : null;
  const innerSvgContent = Array.from(clone.childNodes)
    .map((child) => {
      if (serializer) {
        return serializer.serializeToString(child);
      }
      if (child.nodeType === 1) {
        return (child as Element).outerHTML;
      }
      return child.textContent ?? '';
    })
    .join('');

  const accentHex = meta.accentHex || '#0369a1';
  const sourceWidth = meta.sourceWidth ?? 720;
  const sourceHeight = meta.sourceHeight ?? 200;
  const width = sourceWidth;
  const height = sourceHeight + 74;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 2}" height="${height * 2}" viewBox="0 0 ${width} ${height}">`,
    `<rect x="0" y="0" width="${width}" height="${height}" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />`,
    `<rect x="1" y="1" width="${width - 2}" height="46" rx="11" fill="#f8fafc" />`,
    `<line x1="1" y1="47" x2="${width - 1}" y2="47" stroke="#e2e8f0" stroke-width="1" />`,
    `<text x="16" y="21" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#0f172a">${escapeChartExportXml(meta.title)}</text>`,
    `<text x="16" y="38" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9.5" font-weight="600" fill="#475569">${escapeChartExportXml(`${meta.subtitle} · ${meta.scaleLabel}`)}</text>`,
    `<text x="${width - 16}" y="27" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="700" fill="${escapeChartExportXml(accentHex)}">${escapeChartExportXml(meta.activeReadout)}</text>`,
    `<svg x="0" y="50" width="${sourceWidth}" height="${sourceHeight}" viewBox="0 0 ${sourceWidth} ${sourceHeight}">${innerSvgContent}</svg>`,
    `<line x1="16" y1="${height - 20}" x2="${width - 16}" y2="${height - 20}" stroke="#f1f5f9" stroke-width="1" />`,
    `<text x="16" y="${height - 8}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" fill="#64748b">${escapeChartExportXml(`RT Inspection Dossier · ${meta.exportedDate}`)}</text>`,
    `<text x="${width - 16}" y="${height - 8}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="8.5" fill="#64748b">${escapeChartExportXml(meta.filename)}</text>`,
    '</svg>'
  ].join('');
}

const triggerPngDownloadFromUrl = (url: string, filename: string) => {
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export async function exportDossierChartPng(
  svgEl: SVGSVGElement,
  meta: DossierChartExportMeta
): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const sourceWidth = meta.sourceWidth ?? 720;
  const sourceHeight = meta.sourceHeight ?? 200;
  const svgMarkup = buildDossierChartExportSvg(svgEl, meta);

  const canvas = document.createElement('canvas');
  canvas.width = sourceWidth * 2;
  canvas.height = (sourceHeight + 74) * 2;

  const ctx = canvas.getContext?.('2d');
  if (!ctx) return false;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const hasObjectUrl = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function';
  const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = hasObjectUrl
    ? URL.createObjectURL(svgBlob)
    : `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;

  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to load chart SVG for PNG export'));
      img.src = svgUrl;
    });

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const pngBlob = await new Promise<Blob | null>((resolve) => {
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((blob) => resolve(blob), 'image/png');
      } else {
        resolve(null);
      }
    });

    if (pngBlob) {
      const pngUrl = hasObjectUrl ? URL.createObjectURL(pngBlob) : 'data:image/png;base64,';
      triggerPngDownloadFromUrl(pngUrl, meta.filename);
      if (hasObjectUrl && typeof URL.revokeObjectURL === 'function' && pngUrl.startsWith('blob:')) {
        URL.revokeObjectURL(pngUrl);
      }
      return true;
    }

    if (typeof canvas.toDataURL === 'function') {
      const dataUrl = canvas.toDataURL('image/png');
      triggerPngDownloadFromUrl(dataUrl, meta.filename);
      return true;
    }

    return false;
  } catch {
    return false;
  } finally {
    if (hasObjectUrl && typeof URL.revokeObjectURL === 'function' && svgUrl.startsWith('blob:')) {
      URL.revokeObjectURL(svgUrl);
    }
  }
}
