export interface AcademicSymbol {
  symbol: string;
  meaningAr: string;
  meaningEn: string;
  unit: string;
}

export interface AcademicEquation {
  titleAr: string;
  titleEn: string;
  latex: string;
  assumptionsAr: string;
  assumptionsEn: string;
  symbols: AcademicSymbol[];
}

export interface AcademicDeepTopic {
  id: string;
  titleAr: string;
  titleEn: string;
  priority: 'core' | 'advanced' | 'applied';
  summaryAr: string;
  summaryEn: string;
  formulaLatex?: string;
}

export interface AcademicWorkedExample {
  titleAr: string;
  titleEn: string;
  problemAr: string;
  problemEn: string;
  stepsAr: string[];
  stepsEn: string[];
  resultAr: string;
  resultEn: string;
}

export interface AcademicPracticeProblem {
  level: 'basic' | 'intermediate' | 'advanced';
  promptAr: string;
  promptEn: string;
  hintAr: string;
  hintEn: string;
  solutionAr: string;
  solutionEn: string;
}

export interface AcademicLabProtocol {
  titleAr: string;
  titleEn: string;
  objectiveAr: string;
  objectiveEn: string;
  equipmentAr: string[];
  equipmentEn: string[];
  stepsAr: string[];
  stepsEn: string[];
  interpretationAr: string;
  interpretationEn: string;
  acceptanceNoteAr: string;
  acceptanceNoteEn: string;
}

export interface AcademicStandardScope {
  code: string;
  scopeAr: string;
  scopeEn: string;
  editionNoteAr: string;
  editionNoteEn: string;
}

export interface AcademicReference {
  title: string;
  authorOrBody: string;
  relevanceAr: string;
  relevanceEn: string;
}

export interface AcademicGlossaryItem {
  termEn: string;
  termAr: string;
  definitionAr: string;
  definitionEn: string;
}

export interface AcademicCapstoneProject {
  titleAr: string;
  titleEn: string;
  briefAr: string;
  briefEn: string;
  deliverablesAr: string[];
  deliverablesEn: string[];
}

export interface AcademicExamQuestion {
  type: 'mcq' | 'numeric' | 'essay';
  promptAr: string;
  promptEn: string;
  optionsAr?: string[];
  optionsEn?: string[];
  correctIndex?: number;
  answerAr: string;
  answerEn: string;
}

export interface AcademicBookEnrichment {
  bookId: string;
  priorityTier: 1 | 2 | 3;
  auditGapLabelAr: string;
  auditGapLabelEn: string;
  targetStudyHours: number;
  learningObjectivesAr: string[];
  learningObjectivesEn: string[];
  deepTopics: AcademicDeepTopic[];
  equations: AcademicEquation[];
  workedExamples: AcademicWorkedExample[];
  practiceProblems: AcademicPracticeProblem[];
  labProtocol: AcademicLabProtocol;
  standardsScope: AcademicStandardScope[];
  references: AcademicReference[];
  glossary: AcademicGlossaryItem[];
  capstoneProject: AcademicCapstoneProject;
  examQuestions: AcademicExamQuestion[];
  technicalReviewNoteAr: string;
  technicalReviewNoteEn: string;
}
