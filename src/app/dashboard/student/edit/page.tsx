// src/app/dashboard/student/edit/page.tsx
'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useStudentSettings } from './hooks/useStudentSettings';
import { Input } from '@/components/ui/Input';
import FormSkeleton from '@/components/ui/skeletons/FormSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';
import { Save, Camera, User, RefreshCw, ArrowLeft, AlertCircle, Trash2 } from 'lucide-react';

export default function StudentSettingsPage() {
  const {
    formData,
    loading,
    saving,
    fetchError,
    generalError,
    errors,
    avatarPreview,
    handleChange,
    handleFileChange,
    handleSubmit,
    loadData,
    handleRemoveAvatar,
    errorScrollTrigger,
  } = useStudentSettings();

  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (errorScrollTrigger > 0) {
      errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [errorScrollTrigger]);

  return (
    <div className="mx-auto max-w-4xl pb-12">
      {fetchError ? (
        <AlertMessage title={fetchError.title} message={fetchError.message} onRetry={loadData} />
      ) : loading ? (
        <FormSkeleton fieldCount={6} />
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          {/* Umumiy Xatoliklar Bloki (Auto-scroll uchun maqsad) */}
          <div ref={errorRef}>
            {generalError && (
              <div className="animate-fade-in mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                <AlertCircle size={20} className="flex-shrink-0 text-red-500" />
                <span className="text-sm font-medium">{generalError}</span>
              </div>
            )}
          </div>

          {/* Avatar Yuklash Qismi */}
          <div className="flex flex-col items-center gap-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:flex-row">
            <div className="group relative">
              <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-gray-100 bg-gray-50 shadow-inner">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-gray-300">
                    <User size={48} />
                  </div>
                )}
              </div>
              <label className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-black/50 opacity-0 backdrop-blur-[2px] transition-all group-hover:opacity-100">
                <Camera className="text-white drop-shadow-md" size={28} />
                <input
                  type="file"
                  className="hidden"
                  accept="image/jpeg, image/png, image/webp"
                  onChange={handleFileChange}
                />
              </label>
            </div>

            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-lg font-bold text-gray-900">Profil rasmi</h3>
              <p className="max-w-xs text-sm leading-relaxed text-gray-500">
                JPG, PNG yoki WEBP format. Maksimal hajmi 5MB.
              </p>

              <div className="flex flex-wrap justify-center gap-3 pt-2 sm:justify-start">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100">
                  <Camera size={16} />
                  Yangi rasm
                  <input
                    type="file"
                    className="hidden"
                    accept="image/jpeg, image/png, image/webp"
                    onChange={handleFileChange}
                  />
                </label>

                {/* Agar rasm bor bo'lsa, O'chirish tugmasi chiqadi */}
                {avatarPreview && (
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                  >
                    <Trash2 size={16} />
                    Rasmni o'chirish
                  </button>
                )}
              </div>

              {errors.avatar && (
                <p className="mt-2 text-xs font-medium text-red-500">{errors.avatar}</p>
              )}
            </div>
          </div>

          {/*  Asosiy Ma'lumotlar */}
          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="mb-6 border-b border-gray-100 pb-2 text-lg font-bold text-gray-900">
              Shaxsiy ma'lumotlar
            </h3>

            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <Input
                id="full_name"
                name="full_name"
                label="To'liq ism (F.I.SH)"
                placeholder="Baxtiyor Tuychiyev"
                value={formData.full_name}
                onChange={handleChange}
                error={errors.full_name}
              />
              <Input
                id="email"
                name="email"
                type="email"
                label="Email manzil"
                placeholder="Email manzil"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
            </div>

            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <Input
                id="phone"
                name="phone"
                type="tel"
                label="Telefon raqam"
                placeholder="+998901234567"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <Input
                id="birth_date"
                name="birth_date"
                type="date"
                label="Tug'ilgan sana"
                value={formData.birth_date}
                onChange={handleChange}
                error={errors.birth_date}
              />
            </div>

            <Input
              id="bio"
              name="bio"
              label="O'zingiz haqingizda (Bio)"
              placeholder="Qiziqishlaringiz va maqsadlaringiz haqida qisqacha..."
              isTextarea
              value={formData.bio}
              onChange={handleChange}
              error={errors.bio}
            />
          </div>

          {/*  Ijtimoiy Tarmoqlar */}
          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-2 text-lg font-bold text-gray-900">
              <span>📱</span> Ijtimoiy tarmoqlar
            </h3>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Input
                id="telegram"
                name="telegram"
                label="Telegram"
                placeholder="@username"
                value={formData.telegram}
                onChange={handleChange}
                error={errors.telegram}
              />
              <Input
                id="instagram"
                name="instagram"
                label="Instagram"
                placeholder="username"
                value={formData.instagram}
                onChange={handleChange}
                error={errors.instagram}
              />
              <Input
                id="linkedin"
                name="linkedin"
                label="LinkedIn"
                placeholder="profile link"
                value={formData.linkedin}
                onChange={handleChange}
                error={errors.linkedin}
              />
              <Input
                id="facebook"
                name="facebook"
                label="Facebook"
                placeholder="username"
                value={formData.facebook}
                onChange={handleChange}
                error={errors.facebook}
              />
              <Input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                label="WhatsApp"
                placeholder="+998 95 800 46 05"
                value={formData.whatsapp}
                onChange={handleChange}
                error={errors.whatsapp}
              />
            </div>
          </div>

          {/* Tugmalar */}
          <div className="flex items-center justify-end gap-4 pt-4">
            <Link
              href="/dashboard/student"
              className="rounded-xl bg-gray-100 px-6 py-2.5 font-medium text-gray-700 transition hover:bg-gray-200"
            >
              Bekor qilish
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-2.5 font-medium text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {saving ? (
                <>
                  <RefreshCw size={20} className="animate-spin" /> Saqlanmoqda...
                </>
              ) : (
                <>
                  <Save size={20} /> Saqlash
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
