/**
 * Browser side of the training corpus.
 *
 * The corpus touches the textbooks (~400 KB), the NDE-Ed courses (~436 KB) and the
 * University seed — none of which belongs in the first payload. They are imported
 * lazily, one click away, so opening the Academy does not pay for a feature the
 * reader may never touch. `src/ai/trainingCorpus.ts` itself stays pure and small.
 */
import {
  buildCorpus,
  CORPUS_FORMAT,
  toCorpusJsonl,
  type CorpusManifest,
  type CorpusSample,
} from './trainingCorpus.js';

export interface CorpusResult {
  samples: CorpusSample[];
  trainable: CorpusSample[];
  manifest: CorpusManifest;
  /** The review bundle as JSONL, built only when it is actually downloaded. */
  samplesJsonl: () => string;
  trainableJsonl: () => string;
}

/**
 * Builds the corpus from the site's own committed data. A failure is returned as an
 * error, never as an empty corpus: "0 samples" and "could not load" are different
 * facts and the page must not confuse them.
 */
export async function loadTrainingCorpus(include?: Parameters<typeof buildCorpus>[0]['include']): Promise<
  | { ok: true; result: CorpusResult }
  | { ok: false; error: string }
> {
  try {
    const [books, courses, university] = await Promise.all([
      import('../data/ndeTextbooksData.js'),
      import('../data/ndeEd/index.js'),
      import('../data/universitySeed.js'),
    ]);
    const built = buildCorpus({
      books: include?.includes('textbook-page') === false ? [] : books.NDT_TEXTBOOKS,
      courses: include?.includes('nde-ed-lesson') === false ? [] : courses.NDE_ED_COURSES,
      records: university.SEED_KNOWLEDGE,
      include,
    });
    if (built.manifest.format !== CORPUS_FORMAT) throw new Error('corpus format changed unexpectedly');
    if (built.samples.length === 0) throw new Error('the committed sources produced no samples');
    return {
      ok: true,
      result: {
        samples: built.samples,
        trainable: built.trainable,
        manifest: built.manifest,
        samplesJsonl: () => toCorpusJsonl(built.samples),
        trainableJsonl: () => toCorpusJsonl(built.trainable),
      },
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'unknown loader error' };
  }
}
