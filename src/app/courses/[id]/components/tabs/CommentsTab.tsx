'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Loader2, X, SendHorizontal } from 'lucide-react';
import { Review } from '@/types/review';
import { formatDateTime } from '@/utils/formatters';
import { useAuth } from '@/context/AuthContext';

interface CommentsTabProps {
  reviews: Review[];
  hasMore: boolean;
  loadingMore: boolean;
  commentText: string;
  setCommentText: (text: string) => void;
  commentError: string | null;
  setCommentError: (msg: string | null) => void;
  replyText: { [key: number]: string };
  setReplyText: (
    text:
      | { [key: number]: string }
      | ((prev: { [key: number]: string }) => { [key: number]: string })
  ) => void;
  replyError: { [key: number]: string };
  setReplyError: (
    error:
      | { [key: number]: string }
      | ((prev: { [key: number]: string }) => { [key: number]: string })
  ) => void;
  openReplyId: number | null;
  setOpenReplyId: (id: number | null) => void;
  openRepliesListId: number | null;
  setOpenRepliesListId: (id: number | null) => void;
  onPostComment: (e: React.FormEvent) => Promise<void>;
  onPostReply: (parentId: number, e: React.FormEvent) => Promise<void>;
  onDeleteReview: (reviewId: number, parentId?: number) => Promise<void>;
  onClose: () => void;
  onLoadMore: () => void;
  isPostingComment: boolean;
  postingReplyId: number | null;
}

const getRoleLabel = (role: string) => {
  const roles: Record<string, string> = {
    ADMIN: 'admin',
    TEACHER: "o'qituvchi",
    CENTER: 'markaz',
    STUDENT: 'kurs izlovchi',
  };
  return roles[role] || role.toLowerCase();
};


// Profil linkini generatsiya qilish uchun toza yordamchi funksiya
const getProfileUrl = (user: Review['user']) => {
  if (!user.profile_id) return '#';
  switch (user.role) {
    case 'TEACHER':
      return `/teacher/${user.profile_id}`;
    case 'CENTER':
      return `/center/${user.profile_id}`;
    case 'STUDENT':
    default:
      return `/student/${user.profile_id}`;
  }
};


// Avatar faqat ismning birinchi harfini qaytaradigan qilib soddalashtirildi
const Avatar = ({ user, size = 32 }: { user: Review['user']; size?: number }) => {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full border border-gray-200  hover:text-blue-600 font-semibold text-gray-900 uppercase"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {user?.full_name ? user.full_name.charAt(0) : '?'}
    </div>
  );
};

export const CommentsTab: React.FC<CommentsTabProps> = (props) => {
  const {
    reviews,
    hasMore,
    loadingMore,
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
    onClose,
    onLoadMore,
    isPostingComment,
    postingReplyId,
  } = props;

  const { user } = useAuth(); // Hozirgi foydalanuvchini olish

  // O'chirish modali uchun state'lar
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [targetToDelete, setTargetToDelete] = useState<{ id: number; parentId?: number } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // O'chirish huquqini tekshirish funksiyasi
  const canDelete = (reviewUserId: number) => {
    if (!user) return false;
    // TypeScript xato bermasligi uchun user.role ni string sifatida o'qiymiz
    const userRole = user.role as string;
    return user.id === reviewUserId || userRole === 'ADMIN' || userRole === 'admin';
  };

  const handleDeleteClick = (id: number, parentId?: number) => {
    setTargetToDelete({ id, parentId });
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (targetToDelete) {
      setIsDeleting(true);
      try {
        await onDeleteReview(targetToDelete.id, targetToDelete.parentId);
      } finally {
        setIsDeleting(false);
        setDeleteModalOpen(false);
        setTargetToDelete(null);
      }
    }
  };

  return (
    <>
      <div className="relative mt-6 flex max-h-[700px] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {/* 1. Sarlavha qismi (Qotirilgan - Fixed top) */}
        <div className="z-10 flex shrink-0 items-center justify-between border-b border-gray-100 bg-white p-4 sm:p-5">
          <h3 className="text-base font-semibold text-gray-900">Izohlar</h3>
          <button onClick={onClose} className="text-gray-400 transition-colors hover:text-gray-900">
            <X size={20} />
          </button>
        </div>

        {/* 2. Asosiy Izoh yozish qismi */}
        <div className="z-10 shrink-0 border-b border-gray-500 bg-white p-4 sm:px-5">
          <form onSubmit={onPostComment} className="relative">
            <div className="flex items-center gap-3">
              <input
                value={commentText}
                onChange={(e) => {
                  setCommentText(e.target.value);
                  if (commentError) setCommentError(null);
                }}
                placeholder="Fikringizni bildiring..."
                className="flex-1 bg-transparent py-1.5 text-sm outline-none placeholder:text-gray-400 disabled:opacity-50"
                disabled={isPostingComment}
              />
              <button
                type="submit"
                disabled={!commentText.trim() || isPostingComment}
                className={`flex h-9 w-9 shrink-0 items-center justify-center mr-2 rounded-full transition-all duration-200 ${
                  !commentText.trim() || isPostingComment
                    ? 'bg-transparent text-gray-600'
                    : 'bg-blue-500 text-white shadow-sm hover:scale-105 hover:bg-blue-600'
                }`}
              >
                {isPostingComment ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <SendHorizontal size={18} strokeWidth={2} />
                )}
              </button>
            </div>
            {commentError && (
              <p className="absolute -bottom-3 left-11 text-[11px] text-red-500">{commentError}</p>
            )}
          </form>
        </div>

        {/* 3. Izohlar ro'yxati (Faqat shu qism scroll bo'ladi) */}
        <div className="custom-scrollbar flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
          {reviews.length === 0 && !loadingMore && (
            <p className="py-10 text-center text-sm text-gray-400">
              Hali hech kim izoh qoldirmagan. Birinchi bo'lib fikr bildiring!
            </p>
          )}

          {reviews.map((review) => (
            <div key={review.id} className="flex items-start gap-3">
              <Link
                  href={getProfileUrl(review.user)}
                  className="shrink-0">
                  <Avatar user={review.user} size={32} />
              </Link>

              <div className="min-w-0 flex-1">
                {/* Matn: Ism, Rol, Izoh bir qatorda */}
                <div className="mb-0.5 flex flex-wrap items-center gap-2">
                  <Link
                    href={getProfileUrl(review.user)}
                    className="text-sm font-semibold text-gray-900 transition-colors hover:text-blue-600"
                  >
                    {review.user.full_name}
                  </Link>
                  <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-600">
                      {getRoleLabel(review.user.role)}
                  </span>

                </div>
                <p className="ml-1.5 sm:ml-2 text-[12px] leading-snug break-words text-gray-900">
                  {review.comment}
                </p>

                {/* Amallar: Vaqt, Javob, O'chirish (Doim qizil) */}
                <div className="mt-1.5 flex items-center gap-3.5 text-[11px] font-medium text-gray-900">
                  <span className="font-normal text-gray-800">
                    {formatDateTime(review.created_at)}
                  </span>
                  <button
                    onClick={() => setOpenReplyId(openReplyId === review.id ? null : review.id)}
                    className="hover:text-gray-900"
                  >
                    {openReplyId === review.id ? 'Bekor qilish' : 'Javob berish'}
                  </button>
                  {/* Faqat ruxsati borlarga O'chirish tugmasini ko'rsatish */}
                  {canDelete(review.user.id) && (
                    <button
                      onClick={() => handleDeleteClick(review.id)}
                      className="text-red-500 transition-colors hover:text-red-600"
                    >
                      O'chirish
                    </button>
                  )}
                </div>

                {/* Javob yozish (Inline Input) */}
                {openReplyId === review.id && (
                  <form
                    onSubmit={(e) => onPostReply(review.id, e)}
                    className="mt-2.5 flex items-center gap-2"
                  >
                    <input
                      value={replyText[review.id] || ''}
                      onChange={(e) => {
                        setReplyText((prev) => ({ ...prev, [review.id]: e.target.value }));
                        if (replyError[review.id])
                          setReplyError((prev) => ({ ...prev, [review.id]: '' }));
                      }}
                      placeholder={`@${review.user.full_name} ga javob...`}
                      className="flex-1 border-b border-gray-200 bg-transparent py-1 text-sm transition-colors outline-none placeholder:text-gray-400 focus:border-gray-400"
                      autoFocus
                      enterKeyHint="send"
                    />
                    <button
                      type="submit"
                      disabled={!(replyText[review.id] || '').trim() || postingReplyId === review.id}
                      className="flex items-center justify-center p-1 text-blue-600 disabled:opacity-50"
                    >
                      {postingReplyId === review.id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <SendHorizontal size={14} strokeWidth={2} />
                      )}
                    </button>
                  </form>
                )}
                {replyError[review.id] && (
                  <p className="mt-1 text-[11px] text-red-500">{replyError[review.id]}</p>
                )}

                {/* Javoblarni ko'rsatish/yashirish tugmasi */}
                {review.replies && review.replies.length > 0 && (
                  <button
                    onClick={() =>
                      setOpenRepliesListId(openRepliesListId === review.id ? null : review.id)
                    }
                    className="mt-2.5 flex items-center gap-2 text-[11px] font-semibold text-gray-900 hover:text-gray-800"
                  >
                    <span className="inline-block h-[1px] w-6"></span>
                    {openRepliesListId === review.id
                      ? 'Javoblarni yashirish'
                      : `${review.replies.length} ta javobni ko'rish`}
                  </button>
                )}

                {/* Javoblar ro'yxati (Ichma-ich) */}
                {openRepliesListId === review.id && review.replies && review.replies.length > 0 && (
                  <div className="mt-3 space-y-3">
                    {review.replies.map((reply) => (
                      <div key={reply.id} className="flex items-start gap-2.5">
                        <Link
                          href={getProfileUrl(reply.user)}
                          className="shrink-0">
                          <Avatar user={reply.user} size={24} />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <div className="mb-0.5 flex flex-wrap items-center gap-2">
                            <Link
                              href={getProfileUrl(reply.user)}
                              className="text-sm font-semibold text-gray-900 transition-colors hover:text-blue-600"
                            >
                              {reply.user.full_name}
                            </Link>
                            <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-600">
                                {getRoleLabel(reply.user.role)}
                            </span>
                          </div>
                          <p className=" ml-1.5 sm:ml-2 text-[12px] leading-snug break-words text-gray-900">
                            {reply.comment}
                          </p>
                          <div className="mt-1 flex items-center gap-3.5 text-[11px] font-medium">
                            <span className="font-normal text-gray-800">
                              {formatDateTime(reply.created_at)}
                            </span>
                            {/* Faqat ruxsati borlarga ichki javoblar uchun O'chirish tugmasini ko'rsatish */}
                            {canDelete(reply.user.id) && (
                              <button
                                onClick={() => handleDeleteClick(reply.id, review.id)}
                                className="text-red-500 transition-colors hover:text-red-600"
                              >
                                O'chirish
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* 4. Eski izohlarni ko'rsatish tugmasi (Ro'yxatning eng oxirida) */}
          {hasMore && (
            <div className="flex justify-center pt-2 pb-4">
              <button
                onClick={onLoadMore}
                disabled={loadingMore}
                className="text-xs font-semibold text-gray-900 transition-colors hover:text-gray-800"
              >
                {loadingMore ? (
                  <Loader2 size={14} className="mx-auto animate-spin" />
                ) : (
                  'Yana  yuklash...'
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 5. O'chirishni tasdiqlovchi qism (Modal) */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm transition-opacity">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900">Izohni o'chirish</h3>
            <p className="mt-2 text-sm text-gray-500">
              Haqiqatdan ham ushbu izohni uchirmoqchimisiz?
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                disabled={isDeleting}
                className="rounded-xl px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
              >
                Bekor qilish
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50"
              >
                {isDeleting && <Loader2 size={16} className="animate-spin" />}
                O'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};