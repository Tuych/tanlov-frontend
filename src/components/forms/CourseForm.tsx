'use client';

import React from 'react';
import { Input } from '@/components/ui/Input';
import { useCourseForm } from '@/hooks/useCourseForm';
import {
  ChevronDown,
  MapPin,
  UserPlus,
  Image as ImageIcon,
  Phone,
  Globe,
  Linkedin,
  MessageCircle,
  AlertCircle,
  Save,
  X,
  CheckCircle,
  Check,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import FormSkeleton from '@/components/ui/skeletons/FormSkeleton';
import AlertMessage from '@/components/ui/AlertMessage';

interface CourseFormProps {
  role: 'teacher' | 'center';
}

const LANGUAGES = [
  { code: 'uz', label: "O'zbek tili" },
  { code: 'ru', label: 'Rus tili' },
  { code: 'en', label: 'Ingliz tili' },
  { code: 'other', label: 'Boshqa' },
];

export const CourseForm: React.FC<CourseFormProps> = ({ role }) => {
  const {
    formData,
    errors,
    loading,
    generalError,
    uploadProgress,
    regionsList,
    districtsList,
    teachersList,
    isRegionOpen,
    setIsRegionOpen,
    isDistrictOpen,
    setIsDistrictOpen,
    previews,
    handleChange,
    handleFileChange,
    handleRegionToggle,
    handleDistrictToggle,
    handleInstructorSelect,
    handleSubmit,
    successMessage,
    handleLanguageToggle,
    isLanguageOpen,
    setIsLanguageOpen,
    initialLoading,
    fetchError,
    isMentorOpen,
    setIsMentorOpen,
    handleMentorToggle,
  } = useCourseForm({ role });

  if (initialLoading) {
    return <FormSkeleton />;
  }

  if (fetchError) {
    return (
      <div className="mx-auto mt-20 max-w-2xl px-4">
        <AlertMessage message={fetchError} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
      {/* Sarlavha */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-medium text-gray-800">Kurs Reklamasini joylashtirish</h1>
      </div>

      {/* --- MUVAFFAQIYAT XABARI --- */}
      {successMessage && (
        <div className="mb-6 flex animate-pulse items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
          <CheckCircle className="flex-shrink-0 text-green-600" size={24} />
          <div>
            <h3 className="text-lg font-bold">Muvaffaqiyatli!</h3>
            <p className="text-sm">{successMessage}</p>
          </div>
        </div>
      )}

      {/* --- UMUMIY XATOLIK BLOKI --- */}
      {generalError && (
        <div className="mb-8 flex animate-pulse items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle className="mt-0.5 flex-shrink-0" size={20} />
          <div>
            <h3 className="text-sm font-bold">Diqqat, xatolik mavjud!</h3>
            <p className="mt-1 text-sm">{generalError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* --- 1-QATOR: KURS NOMI va REKLAMA TURI --- */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="w-full">
            <Input
              id="title"
              name="title"
              label="Kurs nomi *"
              placeholder="Masalan: Frontend React BootCamp"
              value={formData.title}
              onChange={handleChange}
              error={errors.title || undefined}
            />
          </div>

          <div className="w-full">
            <label className="mb-1.5 ml-1 block text-sm font-semibold text-gray-700">
              Reklama turi *
            </label>
            <div className="relative z-60">
              <select
                name="advertisement_type"
                value={formData.advertisement_type}
                onChange={handleChange}
                className="w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 py-2.5 transition-all outline-none"
              >
                <option value="course">Kurs reklamasi</option>
                <option value="center_promo">Umumiy reklama</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-3 right-3 text-gray-400"
                size={18}
              />
            </div>
          </div>
        </div>


        {/* --- 3-QATOR: TO'LIQ TAVSIF --- */}
        <Input
          id="description"
          name="description"
          label="To'liq tavsif (Ixtiyoriy)"
          placeholder="Kurs dasturi, kimlar uchun..."
          isTextarea
          value={formData.description}
          onChange={handleChange}
          error={errors.description || undefined}
        />

        {/* --- 4-QATOR: NARX va KURS TURI --- */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Input
            id="price"
            name="price"
            label="Kurs narxi (So'mda)"
            type="number"
            placeholder="Masalan: 800000, Bepul bulsa 0 kiriting"
            value={formData.price}
            onChange={handleChange}
            min={0}
            onWheel={(e) => e.currentTarget.blur()}
            helperText="Narxni kursatishni hohlamasangiz bo'sh qoldiring"
          />
          <div>
            <label className="mb-1.5 ml-1 block text-sm font-semibold text-gray-700">
              Kurs turi (Format) *
            </label>
            <div className="relative z-50">
              <select
                name="location_type"
                value={formData.location_type}
                onChange={handleChange}
                className="w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 py-2.5 transition-all outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              >
                <option value="offline">Offline (An'anaviy)</option>
                <option value="online">Online</option>
                <option value="hybrid">Gibrid (Aralash)</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-3 right-3 text-gray-400"
                size={18}
              />
            </div>
          </div>
        </div>

        {/* LANGUAGE MULTI-SELECT */}
        <div className="relative z-40">
          <label className="mb-1.5 ml-1 block text-sm font-semibold text-gray-700">
            Kurs tillari *
          </label>

          <button
            type="button"
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="flex w-full items-center justify-between rounded-xl border border-gray-300 bg-white px-4 py-2.5 transition-all hover:border-blue-400 focus:ring-4 focus:ring-blue-50"
          >
            <div className="flex items-center gap-2 truncate">
              <Globe size={18} className="text-gray-500" />
              <span className="text-gray-700">
                {formData.language.length > 0
                  ? LANGUAGES.filter((l) => formData.language.includes(l.code))
                      .map((l) => l.label)
                      .join(', ')
                  : 'Tilni tanlang'}
              </span>
            </div>
            <ChevronDown
              size={18}
              className={`transition-transform ${isLanguageOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isLanguageOpen && (
            <div className="animate-in fade-in slide-in-from-top-2 absolute z-20 mt-2 w-full rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
              {LANGUAGES.map((lang) => {
                const isSelected = formData.language.includes(lang.code);
                return (
                  <div
                    key={lang.code}
                    onClick={() => handleLanguageToggle(lang.code)}
                    className={`flex cursor-pointer items-center justify-between rounded-lg p-2.5 transition-colors ${isSelected ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <span className="text-sm font-medium">{lang.label}</span>
                    {isSelected && <Check size={16} className="text-blue-600" />}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* --- 5-QATOR: KALIT SO'ZLAR --- */}
        <Input
          id="tags"
          name="tags"
          label="Qidiruv kalit so'zlari *"
          placeholder="Matematika, DTM, Ingliz tili (Vergul bilan)"
          value={formData.tags}
          onChange={handleChange}
          error={errors.tags || undefined}
        />

        {/* --- 6-QATOR: MANZIL VA HUDUD --- */}
        <section
          className={`space-y-6 rounded-2xl border border-gray-200 bg-gray-50 p-6 ${formData.location_type === 'online' ? 'opacity-60 grayscale' : ''}`}
        >
          <div className="mb-2 flex items-center gap-2">
            <MapPin className="text-red-500" size={20} />
            <h3 className="text-lg font-bold text-gray-800">
              Manzil va Hudud{' '}
              {formData.location_type === 'online' && (
                <span className="text-sm font-normal text-gray-500">
                  (Online kurs uchun ixtiyoriy)
                </span>
              )}
            </h3>
          </div>
          {errors.regions && <p className="text-sm font-medium text-red-500">{errors.regions}</p>}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Viloyatlar */}
            <div className="relative z-30">
              <label className="mb-1.5 ml-1 text-sm font-semibold text-gray-700">
                Viloyatlar *
              </label>
              <button
                type="button"
                onClick={() => setIsRegionOpen(!isRegionOpen)}
                className={`flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 transition-all ${
                  errors.region_ids ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              >
                <span className="truncate text-gray-700">
                  {formData.selected_regions.length > 0
                    ? `${formData.selected_regions.length} ta viloyat tanlandi`
                    : "Ro'yxatni ochish"}
                </span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${isRegionOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isRegionOpen && (
                <div className="absolute z-20 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
                  {regionsList.map((region) => (
                    <label
                      key={region.id}
                      className="flex cursor-pointer items-center rounded-lg p-2 hover:bg-blue-50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.selected_regions.includes(region.id)}
                        onChange={() => handleRegionToggle(region.id)}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-3 text-sm text-gray-700">{region.name}</span>
                    </label>
                  ))}
                </div>
              )}
              {/* Xatolik matni dropdown tagida chiqadi */}
              {errors.region_ids && (
                <p className="mt-1 ml-1 text-xs font-medium text-red-500">{errors.region_ids}</p>
              )}
            </div>

            {/* Tumanlar */}
            <div className="relative z-30">
              <label className="mb-1.5 ml-1 text-sm font-semibold text-gray-700">
                Tuman/Shaharlar
              </label>
              <button
                type="button"
                disabled={formData.selected_regions.length === 0}
                onClick={() => setIsDistrictOpen(!isDistrictOpen)}
                className={`flex w-full items-center justify-between rounded-xl border border-gray-300 bg-white px-4 py-3 shadow-sm transition-all ${formData.selected_regions.length === 0 ? 'cursor-not-allowed bg-gray-100 opacity-50' : 'hover:border-blue-400'} ${errors.district_ids ? 'border-red-500 bg-red-50' : 'border-gray-300'} `}
              >
                <span className="truncate text-gray-700">
                  {formData.selected_districts.length > 0
                    ? `${formData.selected_districts.length} ta tuman tanlandi`
                    : 'Tumanlarni tanlash'}
                </span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${isDistrictOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isDistrictOpen && formData.selected_regions.length > 0 && (
                <div className="absolute z-20 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
                  {districtsList.map((district) => (
                    <label
                      key={district.id}
                      className="flex cursor-pointer items-center rounded-lg p-2 hover:bg-green-50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.selected_districts.includes(district.id)}
                        onChange={() => handleDistrictToggle(district.id)}
                        className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                      />
                      <span className="ml-3 text-sm text-gray-700">{district.name}</span>
                    </label>
                  ))}
                </div>
              )}
              {/* Backendda "district_ids" deb nomlaganmiz */}
              {errors.district_ids && (
                <p className="mt-1 ml-1 text-xs font-medium text-red-500">{errors.district_ids}</p>
              )}
            </div>
          </div>

          <Input
            id="address"
            name="address"
            label="Aniq manzil / Mo'ljal"
            placeholder="Masalan: Chilonzor 9-kvartal, IT-Park yonida"
            value={formData.address}
            onChange={handleChange}
            error={errors.address || undefined}
          />
        </section>

        {/* --- 7-QATOR: O'QITUVCHI BIRIKTIRISH (Markazlar uchun) --- */}
        {role === 'center' && (
          <section className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus className="text-indigo-600" size={20} />
                <h3 className="text-lg font-bold text-gray-800">
                  O'qituvchi Biriktirish{' '}
                  <span className="text-xs font-normal text-gray-500">(0 dan 3 tagacha)</span>
                </h3>
              </div>
              <Link
                href="/dashboard/center/teachers/add"
                className="text-sm font-bold text-indigo-600 hover:underline"
              >
                + Yangi qo'shish
              </Link>
            </div>

            <div className="relative z-20">
              <button
                type="button"
                onClick={() => setIsMentorOpen(!isMentorOpen)}
                className={`flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 transition-all ${
                  errors.mentor_ids
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                <span className="truncate text-gray-700">
                  {formData.mentor_ids.length > 0
                    ? `${formData.mentor_ids.length} ta o'qituvchi tanlandi`
                    : "-- Markaz nomidan (O'qituvchisiz) --"}
                </span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${isMentorOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isMentorOpen && (
                <div className="absolute z-20 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
                  {teachersList.length === 0 ? (
                    <p className="p-2 text-center text-sm text-gray-500">
                      Tasdiqlangan o'qituvchilar mavjud emas.
                    </p>
                  ) : (
                    teachersList.map((t) => {
                      const isSelected = formData.mentor_ids.includes(t.id);
                      const isDisabled = !isSelected && formData.mentor_ids.length >= 3;
                      return (
                        <label
                          key={t.id}
                          className={`flex cursor-pointer items-center rounded-lg p-2 transition-colors ${isDisabled ? 'cursor-not-allowed opacity-50' : 'hover:bg-indigo-50'}`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleMentorToggle(t.id)}
                            disabled={isDisabled}
                            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
                          />
                          <span className="ml-3 text-sm font-medium text-gray-700">
                            {t.full_name}{' '}
                            {t.subject ? (
                              <span className="text-xs text-gray-400">({t.subject})</span>
                            ) : (
                              ''
                            )}
                          </span>
                        </label>
                      );
                    })
                  )}
                </div>
              )}
              {/* Xatolik matni */}
              {errors.mentor_ids && (
                <p className="mt-1 ml-1 text-xs font-medium text-red-500">{errors.mentor_ids}</p>
              )}
            </div>
          </section>
        )}

        {/* --- 8-QATOR: MEDIA --- */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Rasm */}
          <div
            className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors ${errors.image ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-gray-50 hover:border-blue-400'}`}
          >
            <label className="block text-sm font-bold text-gray-700">Asosiy Rasm *</label>
            <p className="mb-2 text-[11px] text-gray-500">
              Kurs kartochkasida ko'rinadi (Max: 5MB)
              16:9 (YouTube formati)
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileChange(e, 'image')}
              className="block w-full text-xs text-gray-500 file:mr-2 file:rounded-full file:border-0 file:bg-blue-100 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-blue-700 hover:file:bg-blue-200"
            />
            {errors.image && <p className="mt-1 text-xs text-red-500">{errors.image}</p>}
          </div>

          {/* Video */}
          <div
            className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors ${errors.video ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-gray-50 hover:border-purple-400'}`}
          >
            <label className="block text-sm font-bold text-gray-700">Video Lavha *</label>
            <p className="mb-2 text-[11px] text-gray-500">
                Qisqa video (MP4, Max: 100MB)
                Format 16:9 (YouTube formati)
            </p>

            <input
              type="file"
              accept="video/*"
              onChange={(e) => handleFileChange(e, 'video')}
              className="block w-full text-xs text-gray-500 file:mr-2 file:rounded-full file:border-0 file:bg-purple-100 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-purple-700 hover:file:bg-purple-200"
            />

            {errors.video && <p className="mt-1 text-xs text-red-500">{errors.video}</p>}
          </div>
        </section>

        {/* --- 9-QATOR: ALOQA --- */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Phone className="text-green-600" size={20} />
            {/* Sarlavhaga yulduzcha qo'shamiz */}
            <h3 className="text-lg font-bold text-gray-800">
              Aloqa vositalari <span className="text-red-500">*</span>
            </h3>
            <span className="ml-2 text-xs text-gray-500">(Kamida bittasi to'ldirilishi shart)</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Input
              id="phone"
              name="phone"
              label="Telefon raqam"
              placeholder="+998 90 123 45 67"
              value={formData.phone}
              type="tel"
              onChange={handleChange}
              error={errors.phone || undefined}
            />
            <Input
              id="telegram"
              name="telegram"
              label="Telegram Username"
              placeholder="@username"
              value={formData.telegram}
              onChange={handleChange}
              error={errors.telegram || undefined}
            />
            <Input
              id="instagram"
              name="instagram"
              label="Instagram"
              placeholder="username"
              value={formData.instagram}
              onChange={handleChange}
              error={errors.instagram || undefined}
            />
            <Input
              id="whatsapp"
              name="whatsapp"
              label="WhatsApp"
              placeholder="+998 90 123 45 67 Yoki Xalqaro Raqam"
              value={formData.whatsapp}
              type="tel"
              onChange={handleChange}
              error={errors.whatsapp || undefined}
            />
            <Input
              id="linkedin"
              name="linkedin"
              label="LinkedIn"
              placeholder="Profile Link"
              value={formData.linkedin}
              onChange={handleChange}
              error={errors.linkedin || undefined}
            />
            <Input
              id="website"
              name="website"
              label="Havola (Web sayt, ruyhatdan o'tish yoki ...)"
              placeholder="https://42.uz/python-kursi/"
              value={formData.website}
              onChange={handleChange}
              error={errors.website || undefined}
            />
          </div>
        </section>

        {/* --- 10-QATOR: TUGMALAR va PROGRESS BAR --- */}
        <div className="border-t border-gray-100 pt-8">

          {loading && uploadProgress > 0 && (
            <div className="mb-6 w-full rounded-xl bg-gray-50 p-5 border border-gray-100 shadow-sm transition-all duration-300">
              <div className="mb-3 flex items-center justify-between text-sm font-semibold">
                <span className="text-gray-600">
                  {uploadProgress < 75 ? 'Rasm va Video  Serverga ga yuklanmoqda...' : uploadProgress < 100 ? 'Ma\'lumotlar Bazaga saqlanmoqda...' : 'Muvaffaqiyatli saqlandi!'}
                </span>
                <span className="text-indigo-600 font-bold">{uploadProgress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-300 ease-out"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse justify-end gap-4 sm:flex-row">
            <button type="button" disabled={loading} onClick={() => window.history.back()} className="flex items-center justify-center gap-2 rounded-xl bg-gray-100 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-200 disabled:opacity-50">
              <X size={20} /> Bekor qilish
            </button>
            <button type="submit" disabled={loading} className="flex min-w-[200px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3 font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70">
              {loading ? (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                  {uploadProgress < 100 ? `Kuting ${uploadProgress}%` : 'Yakunlanmoqda...'}
                </>
              ) : (
                <>
                  <Save size={20} /> E'lonni Saqlash
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
