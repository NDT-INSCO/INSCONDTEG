export interface BookPage {
  pageNumber: number;
  chapterTitleAr: string;
  chapterTitleEn: string;
  pageTitleAr: string;
  pageTitleEn: string;
  contentAr: string;
  contentEn: string;
  learningObjectivesAr?: string[];
  learningObjectivesEn?: string[];
  keyPointsAr?: string[];
  keyPointsEn?: string[];
  formula?: {
    latex: string;
    descriptionAr: string;
    descriptionEn: string;
  };
  experimentId?: string; // Links to interactive lab simulator
  experimentFocus?: string; // Focuses embedded simulator strictly on this page's topic
  relatedReferences?: { bookId: string; pageNumber: number; labelAr: string; labelEn: string }[];
  quizQuestion?: {
    questionAr: string;
    questionEn: string;
    optionsAr: string[];
    optionsEn: string[];
    correctIndex: number;
    explanationAr: string;
    explanationEn: string;
  };
}

export interface NdtTextbook {
  id: string;
  discipline: 'VT' | 'PT' | 'MT' | 'UT' | 'RT' | 'ET' | 'MATERIALS' | 'INTRO' | 'PAUT_TOFD' | 'WELDING_CODES' | 'AE_LT' | 'API_INTEGRITY' | 'COATING_QAQC';
  colorTheme: {
    primary: string;
    gradient: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    accent: string;
  };
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  edition: string;
  authorAr: string;
  authorEn: string;
  totalPages: number;
  estimatedHours: number;
  applicableStandards: string[];
  coverSummaryAr: string;
  coverSummaryEn: string;
  pages: BookPage[];
}

export type NdtTextbookManifestEntry = Omit<NdtTextbook, 'pages'>;
