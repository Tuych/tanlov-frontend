'use client';
import { BackButton } from '@/components/ui/BackButton';

import React from 'react';
import Link from 'next/link';
import { useCourseLogic } from './hooks/useCourseLogic';
import { useCourseComments } from './hooks/useCourseComments';
import { CourseMedia, CourseStats, CourseTabsNav } from './components/CourseInfoComponents';
import { SimilarCourses } from './components/SimilarCourses';
import { AboutTab } from './components/tabs/AboutTab';
import { ContactsTab } from './components/tabs/ContactsTab';
import { CommentsTab } from './components/tabs/CommentsTab';
import { ReportModal } from '@/components/modals/ReportModal';
import { AuthModal } from '@/components/modals/AuthModal';
import AlertMessage from '@/components/ui/AlertMessage';
import { CourseDetailSkeleton } from '@/components/ui/skeletons/CourseDetailSkeleton';

export default function CourseDetailPage() {
  const {
    course,
    loading,
    activeTab,
    setActiveTab,
    isReportModalOpen,
    openReportModal,
    closeReportModal,
    isAuthModalOpen,
    closeAuthModal,
    openAuthModal,
    handleLike,
    isLiking,
    updateCommentCount,
    toggleFavorite,
    isFavoriting,
    fetchCourseData,
    error,
  } = useCourseLogic();

  const commentsLogic = useCourseComments({
    courseId: course?.id,
    isActive: activeTab === 'comments',
    onRequireAuth: openAuthModal,
    onUpdateCommentCount: updateCommentCount,
  });

  if (loading) {
    return (
      <div className="py-6">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-5 text-center text-lg font-semibold text-gray-900 md:text-xl">
            <h1>Kurs haqida</h1>
          </div>
          <CourseDetailSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    const isRateLimit = error.status === 429;
    return (
      <div className="py-6">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-5 text-center text-lg font-semibold text-gray-900 md:text-xl">
            <h1>Kurs haqida</h1>
          </div>
          <div className="mt-3 flex justify-center sm:mt-5">
            <AlertMessage
              title={isRateLimit ? 'Spamdan himoya' : 'Aloqa uzildi'}
              message={error.message}
              onRetry={fetchCourseData}
            />
          </div>
        </div>
      </div>
    );
  }

  if (!course) return null;

  return (
    <div className="py-2 md:py-3">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-3">
          <h1 className="px-4 text-center text-base font-semibold text-gray-900 md:text-lg">
            {course.title}
          </h1>
        </div>

        <CourseMedia course={course} onToggleFav={toggleFavorite} isFavoriting={isFavoriting} />
        <CourseStats course={course} onLike={handleLike} isLiking={isLiking} />

        <CourseTabsNav
          activeTab={activeTab}
          reviewsCount={course.comment_count}
          onTabChange={setActiveTab}
        />

        {activeTab === 'comments' && (
          <CommentsTab {...commentsLogic} onClose={() => setActiveTab(null)} />
        )}

        {activeTab === 'about' && (
          <AboutTab
            course={course}
            onClose={() => setActiveTab(null)}
            onReport={openReportModal}
          />
        )}

        {activeTab === 'contacts' && (
          <ContactsTab course={course} onClose={() => setActiveTab(null)} />
        )}
      </div>

      {/* Joriy kursga o'xshash kurslar (Meilisearch, serverga yuksiz) */}
      <SimilarCourses course={course} />

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={closeReportModal}
        targetId={course.id}
        targetName={course.title}
        reportType="course"
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        title="Tizimga kirish talab etiladi"
        message="Kursga layk bosish, izoh qoldirish yoki kursni saqlab quyish uchun tizimga kirishingiz yoki ro'yxatdan o'tishingiz kerak."
      />
    </div>
  );
}