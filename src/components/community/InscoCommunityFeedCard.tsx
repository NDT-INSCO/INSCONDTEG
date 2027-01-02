import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Flag,
  Lightbulb,
  MessageSquare,
  Pin,
  Send,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import type { Language } from '../../types';
import { normaliseSafeExternalUrl, type AgentCitation } from '../../ai/agentsContract';
import type {
  CommunityPost,
  CommunityPostComment,
  CommunityPostReaction,
  CommunityReactionType,
} from '../../client/types';
import {
  addCommunityPostComment,
  deleteCommunityPost,
  setCommunityPostReaction,
  subscribePostComments,
  subscribePostReactions,
  updateCommunityPostModeration,
} from '../../client/firestoreClientService';
import { runCommunityAssist, submitAiFeedback } from '../../ai/agentsClient';
import { formatClientProfileError } from '../../client/errorFormatting';
import { MarkdownCanvasRenderer } from '../ai/MarkdownCanvasRenderer';
import { RichMediaEmbed } from '../content/RichMediaEmbed';

interface InscoCommunityFeedCardProps {
  language: Language;
  post: CommunityPost;
  user: User | null;
  currentAuthorName: string;
  currentAuthorHeadline?: string;
  isAdmin: boolean;
  onRequireSignIn?: () => void;
}

const POST_TYPE_LABEL: Record<
  CommunityPost['postType'],
  { ar: string; en: string }
> = {
  technical_case: { ar: 'دراسة حالة فنية', en: 'Technical Case' },
  job_tender: { ar: 'وظيفة / مناقصة', en: 'Job / Tender' },
  discussion: { ar: 'نقاش هندسي', en: 'Discussion' },
  equipment_review: { ar: 'تقييم معدات', en: 'Equipment Review' },
  announcement: { ar: 'إعلان إداري', en: 'Official Announcement' },
};

const REACTION_OPTIONS: Array<{
  type: CommunityReactionType;
  labelAr: string;
  labelEn: string;
  Icon: typeof ThumbsUp;
}> = [
  { type: 'like', labelAr: 'أعجبني', labelEn: 'Like', Icon: ThumbsUp },
  { type: 'insightful', labelAr: 'رؤية هندسية', labelEn: 'Insightful', Icon: Lightbulb },
  { type: 'verified', labelAr: 'دقيق كودياً', labelEn: 'Tech Verified', Icon: ShieldCheck },
  { type: 'celebrate', labelAr: 'تهنئة', labelEn: 'Celebrate', Icon: Award },
];

export const InscoCommunityFeedCard: React.FC<InscoCommunityFeedCardProps> = ({
  language,
  post,
  user,
  currentAuthorName,
  currentAuthorHeadline,
  isAdmin,
  onRequireSignIn,
}) => {
  const isAr = language === 'ar';
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comments, setComments] = useState<CommunityPostComment[]>([]);
  const [reactions, setReactions] = useState<CommunityPostReaction[]>([]);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(post.aiSummary ?? null);
  const [aiCitations, setAiCitations] = useState<AgentCitation[]>([]);
  const [aiFeedback, setAiFeedback] = useState<'helpful' | 'not_helpful' | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [reacting, setReacting] = useState(false);
  const [interactionError, setInteractionError] = useState<string | null>(null);
  const [commentsError, setCommentsError] = useState<string | null>(null);

  useEffect(() => {
    setAiAnalysis(post.aiSummary ?? null);
    setAiCitations([]);
    setInteractionError(null);
    setCommentsError(null);
  }, [post.aiSummary, post.id]);

  useEffect(() => {
    if (!post.id) return;
    const unsubReactions = subscribePostReactions(post.id, setReactions, () => {
      // Keep UI usable even if live reaction count fails to stream.
    });
    let unsubComments: () => void = () => {};
    if (commentsOpen) {
      setCommentsError(null);
      unsubComments = subscribePostComments(
        post.id,
        rows => {
          setComments(rows);
          setCommentsError(null);
        },
        err => {
          setCommentsError(formatClientProfileError(err, language));
        }
      );
    }
    return () => {
      unsubReactions();
      unsubComments();
    };
  }, [post.id, commentsOpen, language]);

  const myReaction = user ? reactions.find(r => r.uid === user.uid) ?? null : null;
  const displayLikesCount = Math.max(post.likesCount ?? 0, reactions.length);
  const attachmentUrl = normaliseSafeExternalUrl(post.documentUrl || post.linkUrl || post.externalLink);
  const isAuthor = Boolean(user && user.uid === post.authorUid);

  const handleReact = async (reactionType: CommunityReactionType) => {
    if (!user) {
      onRequireSignIn?.();
      return;
    }
    if (reacting) return;
    setReacting(true);
    setInteractionError(null);
    try {
      await setCommunityPostReaction(user, post.id, reactionType, myReaction, post.likesCount ?? 0);
    } catch (err) {
      setInteractionError(formatClientProfileError(err, language));
    } finally {
      setReacting(false);
    }
  };

  const handleAddComment = async (e: React.FormEvent, isAiAssisted = false) => {
    e.preventDefault();
    if (!user) {
      onRequireSignIn?.();
      return;
    }
    const clean = commentText.trim();
    if (!clean || submittingComment) return;
    const safeAuthorName = currentAuthorName.trim();
    if (safeAuthorName.length < 2) {
      setInteractionError(
        isAr
          ? 'أكمل اسمك في بطاقتك المهنية قبل إضافة تعليق.'
          : 'Complete your display name in your profile before commenting.'
      );
      return;
    }
    setSubmittingComment(true);
    setInteractionError(null);
    try {
      await addCommunityPostComment(user, post.id, {
        authorName: safeAuthorName,
        ...(currentAuthorHeadline?.trim() ? { authorHeadline: currentAuthorHeadline.trim() } : {}),
        body: clean,
        isAiAssisted,
      });
      setCommentText('');
      setCommentsOpen(true);
    } catch (err) {
      setInteractionError(formatClientProfileError(err, language));
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleAiSummarizeOrCheck = async (action: 'summarize_post' | 'code_check') => {
    setAiLoading(true);
    setAiError(null);
    setAiFeedback(null);
    try {
      const res = await runCommunityAssist({
        action,
        language,
        ndtMethod: post.ndtMethod,
        title: post.title,
        body: post.body,
      });
      setAiAnalysis(res.reply);
      setAiCitations(res.citations ?? []);
      if (isAdmin && !post.aiSummary) {
        void updateCommunityPostModeration(post.id, { aiSummary: res.reply }).catch(() => {});
      }
    } catch (err) {
      setAiError(err instanceof Error ? err.message : String(err));
    } finally {
      setAiLoading(false);
    }
  };

  const handleSuggestReply = async () => {
    if (!user) {
      onRequireSignIn?.();
      return;
    }
    setAiLoading(true);
    setAiError(null);
    setCommentsOpen(true);
    try {
      const res = await runCommunityAssist({
        action: 'suggest_reply',
        language,
        ndtMethod: post.ndtMethod,
        title: post.title,
        body: post.body,
      });
      setCommentText(res.body || res.reply);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : String(err));
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <article
      data-testid={`community-post-${post.id}`}
      className={`rounded-xl border p-4 sm:p-5 space-y-3 transition ${
        post.isPinnedAnnouncement
          ? 'border-amber-500/45 bg-slate-900/90'
          : post.aiModerationStatus === 'flagged'
            ? 'border-rose-500/45 bg-slate-900/80'
            : 'border-slate-800 bg-slate-900/70'
      }`}
    >
      {/* Header: LinkedIn Identity + Metadata */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-black text-white">{post.authorName}</span>
            {post.isPinnedAnnouncement && (
              <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                <Pin className="w-3 h-3" aria-hidden="true" />
                <span>{isAr ? 'مثبت إدارياً' : 'Pinned'}</span>
              </span>
            )}
            {post.aiModerationStatus === 'flagged' && (
              <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-300">
                <Flag className="w-3 h-3" aria-hidden="true" />
                <span>{isAr ? 'قيد المراجعة' : 'Flagged'}</span>
              </span>
            )}
          </div>
          <div className="text-xs text-slate-400">
            {post.authorHeadline ? `${post.authorHeadline} · ` : ''}
            <span className="text-slate-300 font-semibold">{post.authorOrg}</span>
            {post.authorCompanyCode ? ` · ${post.authorCompanyCode}` : ''}
          </div>
          <div className="text-[11px] font-mono text-cyan-400">
            {POST_TYPE_LABEL[post.postType]?.[isAr ? 'ar' : 'en'] ?? post.postType}
            {' · '}
            {post.ndtMethod}
          </div>
        </div>

        {(isAdmin || isAuthor) && (
          <div className="flex items-center gap-1 shrink-0">
            {isAdmin && (
              <>
                <button
                  type="button"
                  title={isAr ? 'تثبيت / إلغاء تثبيت الإعلان' : 'Toggle Pinned Announcement'}
                  onClick={() => {
                    setInteractionError(null);
                    void updateCommunityPostModeration(post.id, {
                      isPinnedAnnouncement: !post.isPinnedAnnouncement,
                    }).catch(err => setInteractionError(formatClientProfileError(err, language)));
                  }}
                  className="p-1.5 rounded-lg border border-slate-800 bg-slate-950 text-slate-300 hover:text-amber-300 cursor-pointer"
                >
                  <Pin className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  title={isAr ? 'تمييز للمراجعة / اعتماد' : 'Toggle Moderation Flag'}
                  onClick={() => {
                    setInteractionError(null);
                    void updateCommunityPostModeration(post.id, {
                      aiModerationStatus:
                        post.aiModerationStatus === 'flagged' ? 'approved' : 'flagged',
                    }).catch(err => setInteractionError(formatClientProfileError(err, language)));
                  }}
                  className="p-1.5 rounded-lg border border-slate-800 bg-slate-950 text-slate-300 hover:text-rose-300 cursor-pointer"
                >
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              title={isAr ? 'حذف المنشور' : 'Delete Post'}
              onClick={() => {
                setInteractionError(null);
                void deleteCommunityPost(post.id).catch(err =>
                  setInteractionError(formatClientProfileError(err, language))
                );
              }}
              className="p-1.5 rounded-lg border border-slate-800 bg-slate-950 text-slate-400 hover:text-rose-400 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="space-y-2">
        <h3 className="text-base font-black text-white leading-snug">{post.title}</h3>
        <MarkdownCanvasRenderer content={post.body} isAr={isAr} />

        {post.mediaUrl ? <RichMediaEmbed url={post.mediaUrl} alt={post.title} isAr={isAr} /> : null}

        {post.technicalSnippet && (
          <div className="rounded-lg border border-slate-800 bg-slate-950/90 p-3 text-[11px] text-emerald-300 overflow-x-auto">
            <MarkdownCanvasRenderer content={post.technicalSnippet} isAr={isAr} />
          </div>
        )}

        {attachmentUrl ? (
          <a
            href={attachmentUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-300 underline underline-offset-2"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{post.attachmentLabel || (isAr ? 'فتح المرجع المرفق' : 'Open attached reference')}</span>
          </a>
        ) : null}

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 text-[11px] font-mono text-cyan-400">
            {post.tags.map(tag => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
        )}
      </div>

      {/* Inline AI Copilot Tools on Each Post */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => void handleAiSummarizeOrCheck('summarize_post')}
          disabled={aiLoading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/10 hover:bg-cyan-500/20 px-2.5 py-1 text-[11px] font-bold text-cyan-300 cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          <Sparkles className="w-3 h-3" aria-hidden="true" />
          <span>{isAr ? 'تلخيص AI' : 'AI Summary'}</span>
        </button>
        <button
          type="button"
          onClick={() => void handleAiSummarizeOrCheck('code_check')}
          disabled={aiLoading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300 cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          <span>{isAr ? 'تحقق من الكود AI' : 'AI Code Check'}</span>
        </button>
        <button
          type="button"
          onClick={() => void handleSuggestReply()}
          disabled={aiLoading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 hover:border-amber-400 px-2.5 py-1 text-[11px] font-semibold text-slate-300 cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          <Sparkles className="w-3 h-3 text-amber-400" aria-hidden="true" />
          <span>{isAr ? 'اقترح تعليقاً هندسياً' : 'Draft Technical Reply'}</span>
        </button>
      </div>

      {aiError && (
        <div role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {aiError}
        </div>
      )}

      {aiAnalysis && (
        <div className="rounded-lg border border-cyan-500/30 bg-slate-950/80 p-3 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? 'تحليل المساعد الذكي INSCO' : 'INSCO AI Technical Brief'}</span>
          </div>
          <MarkdownCanvasRenderer content={aiAnalysis} isAr={isAr} />
          {aiCitations.length > 0 && (
            <div className="space-y-1 border-t border-slate-800 pt-2" aria-label={isAr ? 'مصادر التحليل' : 'Analysis sources'}>
              <div className="text-[10px] font-bold text-cyan-300">{isAr ? 'المصادر المستخدمة' : 'Sources used'}</div>
              {aiCitations.map(citation => {
                const url = normaliseSafeExternalUrl(citation.url);
                const sourceLabel = citation.sourceType === 'academy-library'
                  ? (isAr ? 'مادة تعليمية' : 'study material')
                  : citation.sourceType === 'private-drive'
                    ? (isAr ? 'Drive خاص' : 'private Drive')
                    : citation.sourceType === 'web-search'
                      ? (isAr ? 'بحث ويب' : 'web search')
                      : citation.sourceType === 'university-live'
                        ? (isAr ? 'جامعة INSCO · قيد المراجعة' : 'INSCO University · pending review')
                        : citation.sourceType === 'university-seed'
                          ? (isAr ? 'جامعة INSCO' : 'INSCO University')
                          : (isAr ? 'مكتبة INSCO' : 'INSCO library');
                return (
                  <div key={citation.id} className="text-[10px] leading-relaxed text-slate-400">
                    {url ? <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="text-cyan-300 underline">{citation.title}</a> : <span>{citation.title}</span>}
                    {citation.section ? ` · ${citation.section}` : ''}
                    {citation.page ? ` · ${isAr ? 'ص' : 'p.'}${citation.page}` : ''}
                    {` · ${sourceLabel}`}
                  </div>
                );
              })}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 pt-2 text-[10px] text-slate-500">
            <span>{isAr ? 'الرد استرشادي وليس اعتماداً أو قرار قبول؛ التقييم المجهول لا يرسل نص المنشور.' : 'Guidance only—not an approval or acceptance decision. Anonymous rating does not send the post text.'}</span>
            <button type="button" aria-label={isAr ? 'مفيد' : 'Helpful'} onClick={() => { setAiFeedback('helpful'); void submitAiFeedback('community_assist', 'helpful'); }} className={aiFeedback === 'helpful' ? 'text-emerald-400' : ''}><ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" /></button>
            <button type="button" aria-label={isAr ? 'غير مفيد' : 'Not helpful'} onClick={() => { setAiFeedback('not_helpful'); void submitAiFeedback('community_assist', 'not_helpful', 'accuracy'); }} className={aiFeedback === 'not_helpful' ? 'text-rose-400' : ''}><ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" /></button>
          </div>
        </div>
      )}

      {/* Facebook / LinkedIn Social Action Bar */}
      <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {REACTION_OPTIONS.map(opt => {
            const active = myReaction?.reactionType === opt.type;
            const Icon = opt.Icon;
            return (
              <button
                key={opt.type}
                type="button"
                onClick={() => void handleReact(opt.type)}
                disabled={reacting}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                    : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-600'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAr ? opt.labelAr : opt.labelEn}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400 font-mono tabular-nums">
          <span>
            {displayLikesCount} {isAr ? 'تفاعل' : 'reactions'}
          </span>
          <button
            type="button"
            onClick={() => setCommentsOpen(o => !o)}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 font-sans font-semibold cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {Math.max(post.commentsCount ?? 0, comments.length)}{' '}
              {isAr ? 'تعليقات' : 'Comments'}
            </span>
          </button>
        </div>
      </div>

      {interactionError && (
        <div role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {interactionError}
        </div>
      )}

      {/* Expandable Comments Thread */}
      {commentsOpen && (
        <div className="pt-3 border-t border-slate-800/60 space-y-3">
          {commentsError ? (
            <p role="alert" className="text-xs text-rose-300">
              {commentsError}
            </p>
          ) : comments.length === 0 ? (
            <p className="text-xs text-slate-400">
              {isAr
                ? 'لا توجد تعليقات بعد. كن أول من يشارك برأيه الفني.'
                : 'No comments yet. Start the engineering discussion.'}
            </p>
          ) : (
            <div className="space-y-2">
              {comments.map(c => (
                <div
                  key={c.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-white">{c.authorName}</span>
                    {c.isAiAssisted && (
                      <span className="font-mono text-[10px] text-cyan-400">AI-Assisted</span>
                    )}
                  </div>
                  {c.authorHeadline && (
                    <div className="text-[10px] text-slate-400">{c.authorHeadline}</div>
                  )}
                  <MarkdownCanvasRenderer content={c.body} isAr={isAr} />
                </div>
              ))}
            </div>
          )}

          <form onSubmit={e => void handleAddComment(e)} className="flex items-center gap-2">
            <input
              type="text"
              value={commentText}
              maxLength={1500}
              onChange={e => setCommentText(e.target.value)}
              placeholder={
                user
                  ? isAr
                    ? 'اكتب تعليقاً أو استفساراً هندسياً...'
                    : 'Write a technical comment or question...'
                  : isAr
                    ? 'سجّل الدخول لإضافة تعليق'
                    : 'Sign in to post a comment'
              }
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
            />
            <button
              type="submit"
              disabled={submittingComment || !commentText.trim()}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 px-3 py-2 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'إرسال' : 'Reply'}</span>
            </button>
          </form>
        </div>
      )}
    </article>
  );
};
