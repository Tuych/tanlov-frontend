'use client';

import React from 'react';
import Link from 'next/link';
import { Save, ArrowLeft, AlertCircle, Trash2, Image as ImageIcon } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useEditCenterProfile } from './hooks/useEditCenterProfile';
import FormSkeleton from '@/components/ui/skeletons/FormSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';

export default function EditProfilePage() {
  const { data, actions } = useEditCenterProfile();
  const {
    profile,
    regions,
    availableDistricts,
    errors,
    loading,
    initialLoading,
    fetchError,
    logoPreviewUrl,
    fileInputRef,
  } = data;

  return (
    <div className="mx-auto max-w-3xl pb-20">
      <div className="mb-6 flex items-center gap-4">
        <h3 className="text-2xl font-bold text-gray-800">Profilni Tahrirlash</h3>
      </div>

      {initialLoading ? (
        <FormSkeleton fieldCount={8} />
      ) : fetchError ? (
        <AlertMessage
          title={data.fetchError?.includes('Spam') ? 'Limitdan oshib ketildi' : 'Aloqa uzildi'}
          message={data.fetchError || "Noma'lum xatolik yuz berdi."}
          onRetry={actions.retryFetch}
        />
      ) : (
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <form onSubmit={actions.handleSubmit} noValidate className="space-y-8 p-6 sm:p-8">
            {/* Umumiy Xatoliklar Bloki */}
            <div ref={actions.errorRef} className="scroll-mt-24">
              {errors.global && (
                <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  <AlertCircle size={20} className="mt-0.5 shrink-0" />
                  <span>{errors.global}</span>
                </div>
              )}
            </div>

            {/* 1. Asosiy Ma'lumotlar */}
            <div className="space-y-5">
              <h4 className="mb-2 text-sm font-bold tracking-wider text-indigo-600 uppercase">
                Asosiy ma'lumotlar
              </h4>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Input
                  label="Markaz nomi"
                  name="name"
                  defaultValue={profile?.name}
                  error={errors.name}
                  placeholder="Markaz nomi"
                  disabled={loading}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  defaultValue={profile?.email}
                  error={errors.email}
                  disabled={loading}
                  required
                  placeholder="Email"
                />
                <Input
                  label="Telefon raqam"
                  name="phone"
                  type="tel"
                  placeholder="+998901234567"
                  defaultValue={profile?.phone || ''}
                  error={errors.phone}
                  disabled={loading}
                />
                <div className="space-y-1.5">
                  <Input
                    label="Markaz turi"
                    name="center_type_display"
                    defaultValue={
                      profile?.center_type === 'education_center'
                        ? "O'quv markazi"
                        : profile?.center_type === 'private_school'
                          ? 'Xususiy maktab'
                          : profile?.center_type === 'university'
                            ? "Oliy o'quv yurti"
                            : profile?.center_type || ''
                    }
                    disabled={true}
                    className="cursor-not-allowed bg-gray-50 text-gray-500"
                  />
                  <p className="mt-1 ml-1 text-xs font-medium text-gray-500">
                    Markaz turini o'zgartirish uchun admin bilan bog'laning.
                  </p>
                </div>
              </div>
              <Input
                label="Markaz haqida"
                name="description"
                isTextarea={true}
                rows={4}
                defaultValue={profile?.description}
                placeholder="Markaz haqida to'liq ma'lumot qoldirishingiz mumkin"
                error={errors.description}
                disabled={loading}
              />
            </div>

            {/* 2. Hudud va Manzil */}
            <div className="space-y-5 border-t border-gray-100 pt-6">
              <h4 className="mb-2 text-sm font-bold tracking-wider text-indigo-600 uppercase">
                Manzil
              </h4>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">Viloyat</label>
                  <select
                    name="region_id"
                    defaultValue={profile?.region?.id || ''}
                    onChange={actions.handleRegionChange}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm transition outline-none focus:ring-4 ${errors.region_id ? 'border-red-300 focus:border-red-500 focus:ring-red-50' : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-50'}`}
                    disabled={loading}
                  >
                    <option value="">Viloyatni tanlang</option>
                    {regions.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                  {errors.region_id && (
                    <p className="mt-2 text-xs font-medium text-red-500">{errors.region_id}</p>
                  )}
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Tuman / Shahar
                  </label>
                  <select
                    name="district_id"
                    defaultValue={profile?.district?.id || ''}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm transition outline-none focus:ring-4 ${errors.district_id ? 'border-red-300 focus:border-red-500 focus:ring-red-50' : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-50'}`}
                    disabled={loading}
                  >
                    <option value="">Tumanni tanlang</option>
                    {availableDistricts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                  {errors.district_id && (
                    <p className="mt-2 text-xs font-medium text-red-500">{errors.district_id}</p>
                  )}
                </div>
              </div>
              <Input
                label="Manzil"
                name="address"
                defaultValue={profile?.address}
                placeholder="Aniq manzil (Ko'cha, uy raqami)"
                error={errors.address}
                disabled={loading}
              />
            </div>

            {/* 3. Media */}
            <div className="space-y-5 border-t border-gray-100 pt-6">
              <h4 className="mb-2 text-sm font-bold tracking-wider text-indigo-600 uppercase">
                Media
              </h4>
              <div
                className={`rounded-2xl border bg-gray-50 p-5 ${errors.logo ? 'border-red-300' : 'border-gray-200'}`}
              >
                <label className="mb-4 block text-sm font-bold text-gray-800">Logotip</label>

                <div className="flex items-start gap-6">
                  {/* Rasm Preview yoki Placeholder */}
                  <div className="group relative shrink-0">
                    {logoPreviewUrl ? (
                      <>
                        <img
                          src={logoPreviewUrl}
                          alt="Center Logo Preview"
                          className="h-28 w-28 rounded-2xl border-2 border-white object-cover shadow-md"
                        />
                        <button
                          type="button"
                          onClick={actions.handleDeleteLogo}
                          disabled={loading}
                          className="absolute -top-2 -right-2 rounded-full border border-gray-200 bg-red-100 p-1.5 text-red-500 shadow-sm transition-opacity hover:bg-red-200"
                          title="Logoni o'chirish"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    ) : (
                      <div className="flex h-28 w-28 items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-100 text-gray-400">
                        <ImageIcon size={32} />
                      </div>
                    )}
                  </div>

                  {/* Input qismi */}
                  <div className="flex-1">
                    <input
                      type="file"
                      name="logo"
                      accept="image/png, image/jpeg, image/jpg"
                      ref={fileInputRef}
                      onChange={actions.handleLogoChange}
                      className="block w-full cursor-pointer text-sm text-gray-500 transition file:mr-4 file:rounded-xl file:border-0 file:bg-indigo-100 file:px-5 file:py-2.5 file:text-sm file:font-bold file:text-indigo-700 hover:file:bg-indigo-200"
                      disabled={loading}
                    />
                    <p className="mt-2 text-xs text-gray-700">
                      Tavsiya etilgan o'lcham: 500x500px. Format: JPG, PNG.
                    </p>
                    {errors.logo && (
                      <p className="mt-2 text-xs font-medium text-red-500">{errors.logo}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Ijtimoiy Tarmoqlar */}
            <div className="space-y-5 border-t border-gray-100 pt-6">
              <h4 className="mb-2 text-sm font-bold tracking-wider text-indigo-600 uppercase">
                Ijtimoiy Tarmoqlar va Sayt
              </h4>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Input
                  label="Telegram"
                  name="telegram"
                  defaultValue={profile?.telegram || ""}
                  error={errors.telegram}
                  disabled={loading}
                  placeholder="@username"
                />
                <Input
                  label="Instagram"
                  name="instagram"
                  defaultValue={profile?.instagram || ""}
                  error={errors.instagram}
                  disabled={loading}
                  placeholder="username"
                />
                <Input
                  label="WhatsApp"
                  name="whatsapp"
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  defaultValue={profile?.whatsapp || ""}
                  error={errors.whatsapp}
                  disabled={loading}
                />
                <Input
                  label="Facebook"
                  name="facebook"
                  defaultValue={profile?.facebook || ""}
                  error={errors.facebook}
                  disabled={loading}
                  placeholder="profil-link"
                />
                <Input
                  label="LinkedIn"
                  name="linkedin"
                  defaultValue={profile?.linkedin || ""}
                  error={errors.linkedin}
                  disabled={loading}
                  placeholder="profil-link"
                />
                <Input
                  label="Veb-sayt"
                  name="website"
                  type="url"
                  placeholder="https://42.uz"
                  defaultValue={profile?.website || ""}
                  error={errors.website}
                  disabled={loading}
                />
                <Input
                  label="YouTube"
                  name="youtube"
                  type="text"
                  placeholder="@kanal_nomi"
                  defaultValue={profile?.youtube || ""}
                  error={errors.youtube}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Tugmalar */}
            <div className="flex justify-end gap-3 border-t border-gray-100 pt-6">
              <button
                type="button"
                onClick={actions.goBack}
                disabled={loading}
                className="rounded-xl bg-gray-100 px-6 py-3 font-bold text-gray-700 transition hover:bg-gray-200"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-3 font-bold text-white shadow-md transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  'Saqlanmoqda...'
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
