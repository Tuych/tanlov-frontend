// src/app/dashboard/center/teachers/add/page.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import { useTeacherAddLogic } from './hooks/useTeacherAddLogic';
import { TeacherSearch } from './components/TeacherSearch';
import { TeacherList } from './components/TeacherList';
import { Pagination } from './components/Pagination';

import AlertMessage from '@/components/ui/AlertMessage';
import FormSkeleton from '@/components/ui/skeletons/FormSkeleton';

export default function AddTeacherPage() {
  const {
    step,
    setStep,
    teachersData,
    loading,
    fetchError,
    fetchTeachers,
    query,
    selectedTeacherId,
    subject,
    subjectError,
    setSubjectError,
    searchError,
    otpCode,
    submitting,
    page,
    handleSearchChange,
    handleManualSearch,
    handlePageChange,
    setSelectedTeacherId,
    setSubject,
    setOtpCode,
    handleSendInvite,
    handleVerifyOtp,
    otpError,
    setOtpError,
    inviteFatalError,
    setInviteFatalError,
    verifyFatalError,
    setVerifyFatalError,
    selectedTeacherEmail,
  } = useTeacherAddLogic();

  return (
    <div className="pb-6">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">
            O'qituvchi taklifi yuborish
          </h1>
          <p className="text-center text-sm  text-gray-900">
            Siz markazingizga qo'shmoqchi bo'lgan o'qituvchilar saytdan
           o'qituvchi sifatida ruyhatdan o'tgan bo'lishi kerak.
          </p>
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg backdrop-blur-xl transition-shadow duration-300 hover:shadow-xl">
            {/* --- 1-QADAM: QIDIRUV VA TAKLIF YUBORISH --- */}
            {step === 1 && (
              <>
                {inviteFatalError ? (
                  <div className="mb-6">
                    <AlertMessage
                      title={
                        inviteFatalError.includes('Spam') ? 'Limitdan oshildi' : 'Xatolik yuz berdi'
                      }
                      message={inviteFatalError}
                      onRetry={() => setInviteFatalError(null)}
                    />
                  </div>
                ) : loading && !teachersData ? (
                  <FormSkeleton fieldCount={2} />
                ) : fetchError ? (
                  <AlertMessage
                    title="Aloqa uzildi"
                    message="Server bilan bog'lanishda xatolik yuz berdi. Internet tarmog'ingizni tekshirib, qayta urinib ko'ring."
                    onRetry={() => fetchTeachers('', 1)}
                  />
                ) : (
                  <>
                    <TeacherSearch
                      value={query}
                      onChange={handleSearchChange}
                      onSearch={handleManualSearch}
                      error={searchError}
                    />

                    <form onSubmit={handleSendInvite}>
                      <TeacherList
                        teachers={teachersData?.results || []}
                        selectedId={selectedTeacherId}
                        onSelect={setSelectedTeacherId}
                        loading={loading}
                      />

                      {teachersData && teachersData.total_pages > 1 && (
                        <Pagination
                          currentPage={page}
                          totalPages={teachersData.total_pages}
                          onPageChange={handlePageChange}
                        />
                      )}

                      <div className="mt-6">
                        <label className="mb-2 block font-bold text-gray-900">Yo'nalish</label>
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => {
                            setSubject(e.target.value);
                            if (subjectError) setSubjectError('');
                          }}
                          placeholder="Masalan: Rus tili o'qituvchisi"
                          className={`w-full rounded-xl border px-4 py-3 transition-all ${
                            subjectError
                              ? 'border-red-300 bg-red-50 text-gray-900 focus:ring-red-500'
                              : 'border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-indigo-500'
                          }`}
                        />
                        {subjectError && (
                          <p className="mt-2 animate-pulse text-sm font-medium text-red-600">
                            {subjectError}
                          </p>
                        )}
                      </div>

                      {/* Yuborish tugmasi */}
                      <button
                        type="submit"
                        disabled={submitting || !selectedTeacherId}
                        className={`mt-6 w-full rounded-xl py-3 font-bold shadow-md transition ${
                          submitting || !selectedTeacherId
                            ? 'cursor-not-allowed bg-gray-100 text-gray-500'
                            : 'bg-gray-800 text-white hover:bg-gray-900'
                        }`}
                      >
                        {submitting ? 'Yuborilmoqda...' : 'Taklif yuborish'}
                      </button>
                    </form>
                  </>
                )}
              </>
            )}

            {/* --- 2-QADAM: KODNI TASDIQLASH --- */}
            {step === 2 && (
              <div className="py-4 text-center">
                <h2 className="mb-2 text-2xl font-bold text-gray-900">Kodni tasdiqlash</h2>
                {/* MATN O'ZGARGAN JOYI */}
                <p className="mx-auto mb-8 max-w-sm text-[13px] leading-relaxed text-gray-800">
                  O'qituvchining{' '}
                  <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-600">
                    {selectedTeacherEmail}
                  </span>{' '}
                  pochtasiga 6 xonali tasdiqlash kodi yuborildi. Iltimos, u bilan bog'lanib, kodni
                  bu yerga kiriting.
                </p>

                {/* Tasdiqlash jarayonidagi KATTA XATOLIKLAR (Spam / Server / Internet) */}
                {verifyFatalError ? (
                  <div className="mb-6">
                    <AlertMessage
                      title={
                        verifyFatalError.includes('Spam') ? 'Limitdan oshildi' : 'Aloqa uzildi'
                      }
                      message={verifyFatalError}
                      onRetry={() => setVerifyFatalError(null)}
                    />
                  </div>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="mx-auto max-w-xs">
                    <div className="mb-6">
                      <input
                        type="text"
                        maxLength={6}
                        value={otpCode}
                        onChange={(e) => {
                          setOtpCode(e.target.value.replace(/[^0-9]/g, ''));
                          if (otpError) setOtpError('');
                        }}
                        placeholder="123456"
                        className={`w-full rounded-xl border px-4 py-3 text-center text-2xl font-bold tracking-[0.5em] transition-all focus:outline-none ${
                          otpError
                            ? 'border-red-300 bg-red-50 text-gray-900 focus:ring-red-500'
                            : 'border-gray-300 text-gray-900 focus:ring-indigo-500'
                        }`}
                      />
                      {otpError && (
                        <p className="mt-2 animate-pulse text-center text-sm font-medium text-red-600">
                          {otpError}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || otpCode.length !== 6}
                      className={`w-full rounded-xl py-3 font-bold shadow-md transition ${
                        submitting || otpCode.length !== 6
                          ? 'cursor-not-allowed bg-gray-100 text-gray-500'
                          : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                    >
                      {submitting ? 'Tekshirilmoqda...' : 'Tasdiqlash'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setOtpError('');
                        setOtpCode('');
                      }}
                      className="mt-4 text-sm text-red-400 transition-colors hover:text-red-600"
                    >
                      Bekor qilish va ortga qaytish
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
