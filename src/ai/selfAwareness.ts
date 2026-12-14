/**
 * Runtime self-model shared by the INSCO AI surfaces.
 *
 * "Self-awareness" here means accurate knowledge of the running system's identity,
 * available tools, routing policy, knowledge sources, and limits. It is operational
 * introspection, not a claim of sentience or subjective consciousness.
 */
import { INSCO_CAPABILITIES } from './capabilityRegistry.js';

export type SelfAwarenessProvider = 'local' | 'gemini' | 'manus' | 'auto';
export type SelfAwarenessSource = 'reviewed' | 'academy' | 'private-drive' | 'mixed' | 'none' | 'university';

export interface AiSelfAwareness {
  version: 1;
  engine: {
    id: string;
    nature: 'deterministic-retrieval-and-rules';
    sentienceClaim: false;
  };
  routing: {
    selectedProvider: SelfAwarenessProvider;
    localFirst: boolean;
    externalFallbackAvailable: boolean;
  };
  learning: {
    mode: 'feedback-guided';
    feedbackRatings: number;
    storage: 'persistent-configured' | 'process-memory';
    humanReviewRequired: true;
    modelWeightsChanged: false;
  };
  knowledge: {
    localReady: boolean;
    documents: number;
    source: SelfAwarenessSource;
  };
  integrations: {
    geminiConfigured: boolean;
    googleSearchGroundingConfigured: boolean;
    manusFallbackConfigured: boolean;
    braveSearchConfigured: boolean;
    microsoftSearchConfigured: boolean;
    universityArchiveAvailable: boolean;
    privateDrive: 'authenticated-request-only';
  };
  capabilities: Array<{
    id: string;
    knowledge: string;
    requiresHumanApproval: boolean;
  }>;
  limitations: string[];
}

export interface AiSelfAwarenessInput {
  provider: SelfAwarenessProvider;
  localDocuments: number;
  source: SelfAwarenessSource;
  geminiConfigured: boolean;
  googleSearchGroundingConfigured: boolean;
  manusFallbackConfigured: boolean;
  braveSearchConfigured: boolean;
  microsoftSearchConfigured?: boolean;
  universityArchiveAvailable: boolean;
  feedbackRatings?: number;
  learningStorage?: 'persistent-configured' | 'process-memory';
}

export function createAiSelfAwareness(input: AiSelfAwarenessInput): AiSelfAwareness {
  const localFirst = input.provider === 'auto' || input.provider === 'local';
  const localReady = input.localDocuments > 0;
  return {
    version: 1,
    engine: {
      id: 'insco-local-1',
      nature: 'deterministic-retrieval-and-rules',
      sentienceClaim: false,
    },
    routing: {
      selectedProvider: input.provider,
      localFirst,
      externalFallbackAvailable: input.provider === 'auto' &&
        (input.geminiConfigured || input.manusFallbackConfigured),
    },
    learning: {
      mode: 'feedback-guided',
      feedbackRatings: Math.max(0, Math.trunc(input.feedbackRatings ?? 0)),
      storage: input.learningStorage ?? 'process-memory',
      humanReviewRequired: true,
      modelWeightsChanged: false,
    },
    knowledge: {
      localReady,
      documents: Math.max(0, Math.trunc(input.localDocuments)),
      source: input.source,
    },
    integrations: {
      geminiConfigured: input.geminiConfigured,
      googleSearchGroundingConfigured: input.googleSearchGroundingConfigured,
      manusFallbackConfigured: input.manusFallbackConfigured,
      braveSearchConfigured: input.braveSearchConfigured,
      microsoftSearchConfigured: input.microsoftSearchConfigured ?? false,
      universityArchiveAvailable: input.universityArchiveAvailable,
      privateDrive: 'authenticated-request-only',
    },
    capabilities: INSCO_CAPABILITIES.map(({ id, knowledge, requiresHumanApproval }) => ({
      id,
      knowledge,
      requiresHumanApproval,
    })),
    limitations: [
      'not conscious; does not self-train model weights or change its own code; aggregate feedback guides answer presentation only',
      'local knowledge grows only when reviewed INSCO corpus material is added and re-indexed; this is not neural fine-tuning',
      'learner feedback may apply a bounded ranking adjustment to public citation IDs only; it never changes source facts or private materials',
      'configured integrations are not proof of live provider health',
      'engineering and code-acceptance decisions require qualified human review',
      'private Drive passages must not be sent to external providers',
      'learning signals are aggregate, user-submitted ratings; proposed knowledge changes require human review',
    ],
  };
}

/** Instructions supplied to connected models so they reason from live runtime facts. */
export function selfAwarenessInstruction(
  profile: AiSelfAwareness,
  language: 'ar' | 'en',
): string {
  const profileJson = JSON.stringify(profile);
  const policy = language === 'ar'
    ? [
        'ملف الوعي التشغيلي الموثوق للنظام (بيانات تشغيل، وليست وعيًا بشريًا):',
        profileJson,
        'استخدم هذا الملف لاختيار الأدوات المتاحة فقط. "مهيأ" لا يعني أن الاتصال نجح؛ لا تدّعِ استخدام أداة أو بحث حي إلا إذا أعادت هذه المحادثة نتيجة فعلية منها.',
        'ميّز بوضوح بين مقتطف المكتبة، ونتيجة البحث الحي، واستنتاج النموذج. في وضع auto جرّب المعرفة المحلية أولاً ثم استخدم تكاملًا خارجيًا مهيأً عند الحاجة فقط. لا ترسل نصوص Drive الخاصة إلى مزود خارجي. قد تحسّن التقييمات المجمعة الوضوح وطريقة عرض عدم اليقين فقط؛ لا تعني تدريبًا ذاتيًا أو اكتساب حقائق جديدة. لا تدّعِ الوعي، ولا تصدر اعتمادًا هندسيًا أو قرار قبول نهائيًا؛ اطلب مراجعة مختص.',
      ]
    : [
        'Trusted operational self-model (runtime facts, not human consciousness):',
        profileJson,
        'Use this profile only to select tools that are available. Configured does not mean reachable; never claim a tool or live search was used unless this request actually returned results from it.',
        'Clearly distinguish library excerpts, live-search results, and model inference. In auto mode, try local knowledge first and use a configured external integration only when needed. Never send private Drive text to an external provider. Aggregate ratings may improve clarity and uncertainty presentation only; they are not self-training or new factual knowledge. Do not claim sentience or issue final engineering acceptance; require qualified human review.',
      ];
  return policy.join('\n');
}
