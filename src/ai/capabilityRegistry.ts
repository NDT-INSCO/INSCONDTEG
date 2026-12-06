/**
 * INSCO's shared, provider-neutral capability map.
 *
 * This registry describes what the current application can actually do; it
 * does not claim that a browser tab is a continuously training neural model.
 * Keep entries aligned with implemented routes and knowledge stores.
 */
export type InscoCapabilityId =
  | 'ndt'
  | 'welding'
  | 'codes-standards'
  | 'materials'
  | 'quality'
  | 'simulation'
  | 'learning'
  | 'community'
  | 'operations';

export interface InscoCapability {
  id: InscoCapabilityId;
  keywords: readonly RegExp[];
  knowledge: 'site-corpus' | 'university-archive' | 'site-data' | 'none';
  requiresHumanApproval: boolean;
}

export const INSCO_CAPABILITIES: readonly InscoCapability[] = [
  { id: 'ndt', keywords: [/\b(?:NDT|RT|UT|PAUT|TOFD|MT|PT|VT|radiograph|ultrasonic)\b/i, /(?:فحص غير اتلافي|فحص لا اتلافي|اشعه|أشعة|موجات فوق صوتيه|موجات فوق صوتية)/i], knowledge: 'site-corpus', requiresHumanApproval: true },
  { id: 'welding', keywords: [/\b(?:weld|welding|WPS|PQR|welder|PWHT|HAZ)\b/i, /(?:لحام|اللحام|معالجة حرارية بعد اللحام)/i], knowledge: 'site-corpus', requiresHumanApproval: true },
  { id: 'codes-standards', keywords: [/\b(?:ASME|AWS|API|ASTM|ISO|EN\s?\d+)\b/i, /(?:كود|اكواد|أكواد|معيار|معايير|مواصفة|مواصفات)/i], knowledge: 'site-corpus', requiresHumanApproval: true },
  { id: 'materials', keywords: [/\b(?:material|metallurgy|corrosion|steel|alloy|hardness)\b/i, /(?:مواد|معادن|تآكل|صلادة|صلابه|صلابة|فولاذ)/i], knowledge: 'university-archive', requiresHumanApproval: true },
  { id: 'quality', keywords: [/\b(?:QA|QC|quality|inspection|audit|ITP|NCR)\b/i, /(?:جوده|جودة|ضبط الجودة|توكيد الجودة|تفتيش|مراجعه|مراجعة)/i], knowledge: 'site-corpus', requiresHumanApproval: true },
  { id: 'simulation', keywords: [/\b(?:simulation|simulator|virtual lab)\b/i, /(?:محاكاه|محاكاة|معمل افتراضي|مختبر افتراضي)/i], knowledge: 'site-data', requiresHumanApproval: false },
  { id: 'learning', keywords: [/\b(?:course|lesson|textbook|academy|training)\b/i, /(?:دوره|دورة|درس|كتاب|الأكاديمية|اكاديميه|تدريب)/i], knowledge: 'site-corpus', requiresHumanApproval: false },
  { id: 'community', keywords: [/\b(?:community|post|discussion|forum)\b/i, /(?:المجتمع|منشور|مناقشه|مناقشة)/i], knowledge: 'site-data', requiresHumanApproval: false },
  { id: 'operations', keywords: [/\b(?:request|company|client|operations|dashboard|RFQ)\b/i, /(?:طلب|شركة|عميل|تشغيل|لوحه التحكم|لوحة التحكم)/i], knowledge: 'site-data', requiresHumanApproval: true },
] as const;

export function detectInscoCapabilities(query: string): InscoCapability[] {
  const value = query.trim();
  if (!value) return [];
  return INSCO_CAPABILITIES.filter(capability =>
    capability.keywords.some(pattern => pattern.test(value)),
  );
}

export function getInscoCapability(id: InscoCapabilityId): InscoCapability | undefined {
  return INSCO_CAPABILITIES.find(capability => capability.id === id);
}

/** Knowledge stores selected by the matched capabilities, in stable order. */
export function getInscoKnowledgeSources(query: string): InscoCapability['knowledge'][] {
  return [...new Set(detectInscoCapabilities(query).map(capability => capability.knowledge))];
}
