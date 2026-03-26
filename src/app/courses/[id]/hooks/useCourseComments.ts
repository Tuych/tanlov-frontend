'use client';

import { useState, useCallback, useEffect } from 'react';
import { AxiosError } from 'axios';
import toast from 'react-hot-toast';
import { courseDetailService } from '@/services/courseDetailService';
import { Review } from '@/types/review';

interface UseCourseCommentsProps {
  courseId?: number;
  isActive: boolean;
  onRequireAuth: () => void;
  onUpdateCommentCount: (delta: number) => void;
}

export function useCourseComments({
  courseId,
  isActive,
  onRequireAuth,
  onUpdateCommentCount,
}: UseCourseCommentsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewPage, setReviewPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState<string | null>(null);

  const [replyText, setReplyText] = useState<{ [key: number]: string }>({});
  const [replyError, setReplyError] = useState<{ [key: number]: string }>({});

  const [openReplyId, setOpenReplyId] = useState<number | null>(null);
  const [openRepliesListId, setOpenRepliesListId] = useState<number | null>(null);

  const [isPostingComment, setIsPostingComment] = useState(false);
  const [postingReplyId, setPostingReplyId] = useState<number | null>(null);

  const extractErrorMessage = (error: unknown): string | null => {
    const axiosError = error as AxiosError<any>;
    const status = axiosError.response?.status;
    const data = axiosError.response?.data;
    const errorDetail = data?.detail || '';

    if (status === 401 || status === 403) {
      onRequireAuth();
      return null;
    }

    let errorMessage = 'Kutilmagan xatolik yuz berdi.';
    if (status === 429) {
      if (errorDetail.includes('Request was throttled') || errorDetail.includes('seconds')) {
        const match = errorDetail.match(/\d+/);
        errorMessage = `Spamdan ximoya: Iltimos, ${match ? match[0] : 'bir necha'} soniyadan so'ng urinib ko'ring.`;
      } else {
        errorMessage = errorDetail || 'Juda tez bosdingiz! Iltimos biroz kuting.';
      }
    } else if (status === 400) {
      errorMessage =
        errorDetail ||
        data?.non_field_errors?.[0] ||
        data?.comment?.[0] ||
        "Ma'lumot xato kiritildi.";
    }

    return errorMessage.trim();
  };

  const loadReviews = useCallback(
    async (page: number) => {
      if (!courseId) return;
      setLoadingMore(true);
      try {
        const data = await courseDetailService.getReviews(courseId, page);
        setReviews((prev) => (page === 1 ? data.results : [...prev, ...data.results]));
        setHasMore(!!data.next);
        setReviewPage(page);
      } catch (error) {
        toast.error('Izohlarni yuklashda xatolik yuz berdi.');
      } finally {
        setLoadingMore(false);
      }
    },
    [courseId]
  );

  useEffect(() => {
    if (isActive && courseId && reviews.length === 0) {
      loadReviews(1);
    }
  }, [isActive, courseId, reviews.length, loadReviews]);

  // Frontend komponent argumentsiz chaqirishi uchun
  const onLoadMore = () => {
    if (hasMore && !loadingMore) {
      loadReviews(reviewPage + 1);
    }
  };

  const onPostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    setCommentError(null);
    if (!commentText.trim()) {
      return setCommentError("Izoh bo'sh bo'lishi mumkin emas.");
    }
    if (!courseId) return;

    setIsPostingComment(true);

    try {
      const newReview = await courseDetailService.postReview(courseId, commentText);
      setReviews((prev) => [newReview, ...prev]);
      setCommentText('');
      onUpdateCommentCount(1);
      toast.success("Izohingiz qo'shildi!");
    } catch (error) {
      const msg = extractErrorMessage(error);
      if (msg) setCommentError(msg);
    } finally {
      setIsPostingComment(false);
    }
  };

  const onPostReply = async (parentId: number, e: React.FormEvent) => {
    e.preventDefault();
    setReplyError((prev) => ({ ...prev, [parentId]: '' }));

    const text = replyText[parentId];
    if (!text?.trim()) {
      return setReplyError((prev) => ({
        ...prev,
        [parentId]: "Javob matni bo'sh bo'lishi mumkin emas.",
      }));
    }
    if (!courseId) return;
    setPostingReplyId(parentId);
    try {
      const newReply = await courseDetailService.postReview(courseId, text, parentId);
      setReviews((prev) =>
        prev.map((r) =>
          r.id === parentId ? { ...r, replies: [...(r.replies || []), newReply] } : r
        )
      );
      setReplyText((prev) => ({ ...prev, [parentId]: '' }));
      setOpenReplyId(null);
      setOpenRepliesListId(parentId);
      onUpdateCommentCount(1);
      toast.success("Javobingiz qo'shildi!");
    } catch (error) {
      const msg = extractErrorMessage(error);
      if (msg) setReplyError((prev) => ({ ...prev, [parentId]: msg }));
    } finally {
      setPostingReplyId(null);
    }
  };

  const onDeleteReview = async (reviewId: number, parentId?: number) => {
    try {
      await courseDetailService.deleteReview(reviewId);
      if (parentId) {
        setReviews((prev) =>
          prev.map((r) =>
            r.id === parentId
              ? { ...r, replies: r.replies.filter((rep) => rep.id !== reviewId) }
              : r
          )
        );
        onUpdateCommentCount(-1);
      } else {
        const reviewToDelete = reviews.find((r) => r.id === reviewId);
        const deletedCount = 1 + (reviewToDelete?.replies?.length || 0);
        setReviews((prev) => prev.filter((r) => r.id !== reviewId));
        onUpdateCommentCount(-deletedCount);
      }
      toast.success("Izoh o'chirildi.");
    } catch (error) {
      const msg = extractErrorMessage(error);
      if (msg) toast.error(msg);
    }
  };

  return {
    reviews,
    hasMore,
    loadingMore,
    onLoadMore,
    commentText,
    setCommentText,
    commentError,
    setCommentError,
    replyText,
    setReplyText,
    replyError,
    setReplyError,
    openReplyId,
    setOpenReplyId,
    openRepliesListId,
    setOpenRepliesListId,
    onPostComment,
    onPostReply,
    onDeleteReview,
    isPostingComment,
    postingReplyId,
  };
}
