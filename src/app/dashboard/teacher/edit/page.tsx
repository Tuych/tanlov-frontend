// src/app/dashboard/teacher/edit/page.tsx

'use client';
import React, { useRef, useEffect } from 'react';
import { Save, MapPin, Trash2, Upload, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useTeacherEdit } from './hooks/useTeacherEdit';
import { SOCIAL_CONFIG, SocialMediaType } from '@/constants/socials';
import FormSkeleton from '@/components/ui/skeletons/FormSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';

export default function TeacherEditProfilePage() {
  const { data, actions } = useTeacherEdit();
  const {
    formData,
    currentAvatarUrl,
    loading,
    initialLoading,
    errors,
    regions,
    districts,
    globalError,
    fetchError,
  } = data;

  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (globalError) {
      setTimeout(() => {
        topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [globalError]);

  return (
    <div className="mx-auto max-w-4xl" ref={topRef}>
      <div className="mb-4 flex items-center gap-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-800">Profilni Tahrirlash</h3>
        </div>
      </div>

      {initialLoading ? (
        <FormSkeleton fieldCount={6} />
      ) : fetchError ? (
        <AlertMessage message={fetchError} onRetry={actions.refetch} />
      ) : globalError ? (
        <AlertMessage
          title="Xatolik yuz berdi"
          message={globalError}
          onRetry={actions.clearGlobalError}
        />
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
          {(errors.non_field_errors || errors.detail) && (
            <div className="mb-6 flex animate-pulse items-start gap-3 rounded-r-lg border-l-4 border-red-500 bg-red-50 p-4 shadow-sm">
              <AlertCircle className="mt-0.5 flex-shrink-0 text-red-500" size={20} />
              <div>
                <h3 className="text-sm font-bold text-red-800">Diqqat!</h3>
                <p className="mt-1 text-sm text-red-700">
                  {errors.non_field_errors || errors.detail}
                </p>
              </div>
            </div>
          )}

          <form onSubmit={actions.handleSubmit} className="space-y-8">
            {/* 1. Shaxsiy Ma'lumotlar */}
            <div>
              <h4 className="mb-4 border-b pb-2 text-lg font-semibold text-gray-900">
                Shaxsiy Ma'lumotlar
              </h4>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <Input
                    label="To'liq ism (F.I.Sh)"
                    name="full_name"
                    value={formData.full_name || ''}
                    onChange={actions.handleChange}
                    error={errors.full_name}
                    disabled={loading}
                  />
                </div>
                <Input
                  label="Email"
                  name="email"
                  value={formData.email || ''}
                  onChange={actions.handleChange}
                  error={errors.email}
                  disabled={loading}
                />
                <Input
                  label="Telefon raqam"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={actions.handleChange}
                  placeholder="+998..."
                  error={errors.phone}
                  disabled={loading}
                />
              </div>
            </div>

            {/* 2. Manzil Ma'lumotlari */}
            <div>
              <h4 className="mb-4 flex items-center gap-2 border-b pb-2 text-lg font-semibold text-gray-900">
                <MapPin size={20} className="text-indigo-600" />
                Manzil Ma'lumotlari
              </h4>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Viloyat</label>
                  <select
                    name="region_id"
                    value={formData.region_id || ''}
                    onChange={actions.handleRegionChange}
                    disabled={loading}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">-- Tanlanmagan (O'chirish) --</option>
                    {regions.map((region) => (
                      <option key={region.id} value={region.id}>
                        {region.name}
                      </option>
                    ))}
                  </select>
                  {errors.region_id && <p className="text-xs text-red-500">{errors.region_id}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">Tuman / Shahar</label>
                  <select
                    name="district_id"
                    value={formData.district_id || ''}
                    onChange={actions.handleDistrictChange}
                    disabled={loading || !formData.region_id}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100 disabled:text-gray-400"
                  >
                    <option value="">-- Tanlanmagan (O'chirish) --</option>
                    {districts.map((district) => (
                      <option key={district.id} value={district.id}>
                        {district.name}
                      </option>
                    ))}
                  </select>
                  {errors.district_id && (
                    <p className="text-xs text-red-500">{errors.district_id}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <Input
                    label="Aniq manzil (Ko'cha, uy, mo'ljal)"
                    name="address"
                    value={formData.address || ''}
                    onChange={actions.handleChange}
                    placeholder="Masalan: Mustaqillik ko'chasi, 5-uy"
                    error={errors.address}
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            {/* 3. Kasbiy Ma'lumotlar */}
            <div>
              <h4 className="mb-4 border-b pb-2 text-lg font-semibold text-gray-900">
                Kasbiy Ma'lumotlar
              </h4>
              <div className="space-y-5">
                <Input
                  label="Mutaxassislik (Title)"
                  name="title"
                  value={formData.title || ''}
                  onChange={actions.handleChange}
                  placeholder="Masalan: IELTS Instructor"
                  error={errors.title}
                  disabled={loading}
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    O'zingiz haqingizda (Bio)
                  </label>
                  <textarea
                    name="bio"
                    rows={5}
                    value={formData.bio || ''}
                    onChange={actions.handleChange}
                    className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
                    placeholder="Tajribangiz, yutuqlaringiz va o'qitish metodikangiz haqida yozing..."
                    disabled={loading}
                  />
                  {errors.bio && <p className="text-xs text-red-500">{errors.bio}</p>}
                </div>

                <div className="md:w-1/3">
                  <Input
                    label="Tajriba (yil)"
                    type="number"
                    name="experience_years"
                    placeholder="3"
                    value={formData.experience_years || 0}
                    onChange={actions.handleChange}
                    error={errors.experience_years}
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            {/* 4. Profil Rasmi */}
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-5">
              <h4 className="mb-3 text-sm font-bold text-indigo-800">Profil Rasmi</h4>
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                <div className="group relative">
                  {currentAvatarUrl ? (
                    <div className="relative">
                      <img
                        src={currentAvatarUrl}
                        alt="Avatar"
                        className={`h-24 w-24 rounded-full border-4 object-cover shadow-md ${
                          errors.avatar ? 'border-red-500' : 'border-white'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={actions.handleDeleteAvatar}
                        className="absolute -right-1 -bottom-1 rounded-full border border-white bg-red-100 p-1.5 text-red-600 shadow-sm transition hover:bg-red-200"
                        title="Rasmni o'chirish"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`flex h-24 w-24 items-center justify-center rounded-full border-4 text-2xl font-bold shadow-md ${
                        errors.avatar
                          ? 'border-red-200 bg-red-50 text-red-500'
                          : 'border-white bg-indigo-200 text-indigo-600'
                      }`}
                    >
                      {formData.full_name?.charAt(0) || 'U'}
                    </div>
                  )}
                </div>

                <div className="w-full flex-1 sm:w-auto">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-200 bg-white px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm transition hover:bg-indigo-50">
                    <Upload size={16} />
                    Rasm yuklash
                    <input
                      type="file"
                      name="avatar"
                      accept="image/*"
                      onChange={actions.handleFileChange}
                      className="hidden"
                    />
                  </label>
                  <p className="mt-2 text-xs text-gray-500">
                    JPG, PNG yoki WEBP formatida (maks. 5MB).
                    <br />
                    Kvadrat rasm (1:1) tavsiya etiladi.
                  </p>

                  {errors.avatar && (
                    <div className="mt-3 flex animate-pulse items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2">
                      <AlertCircle size={16} className="mt-0.5 min-w-[16px] text-red-600" />
                      <span className="text-xs leading-tight font-medium text-red-600">
                        {errors.avatar}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 5. Ijtimoiy Tarmoqlar */}
            <div>
              <h4 className="mb-4 border-b pb-2 text-lg font-semibold text-gray-900">
                Aloqa Malumotlari
              </h4>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {(Object.keys(SOCIAL_CONFIG) as SocialMediaType[]).map((key) => {
                  const config = SOCIAL_CONFIG[key];
                  return (
                    <Input
                      key={key}
                      label={config.label}
                      name={key}
                      value={(formData[key as keyof typeof formData] as string) || ''}
                      onChange={actions.handleChange}
                      placeholder={config.placeholder}
                      error={errors[key]}
                      disabled={loading}
                    />
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex items-center justify-end gap-4 border-t pt-6">
              <button
                type="button"
                onClick={actions.goBack}
                className="rounded-xl border border-gray-300 bg-white px-6 py-2.5 font-medium text-gray-700 transition hover:bg-gray-50"
                disabled={loading}
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-2.5 font-medium text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>Saqlanmoqda...</>
                ) : (
                  <>
                    <Save size={18} /> Saqlash
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
