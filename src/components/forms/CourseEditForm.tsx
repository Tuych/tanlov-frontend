'use client';

import React from 'react';
import { Input } from '@/components/ui/Input';
import { useCourseEdit } from '@/hooks/useCourseEdit';
import {
  ChevronDown,
  MapPin,
  UserPlus,
  Phone,
  RefreshCw,
  FileImage,
  FileUp,
  CheckCircle,
  Video,
  Image as ImageIcon,
  Save,
  XCircle,
  AlertTriangle,
  Globe,
  Check,
} from 'lucide-react';
import AlertMessage from '@/components/ui/AlertMessage';
import FormSkeleton from '@/components/ui/skeletons/FormSkeleton';

interface CourseEditFormProps {
  id: string;
  role: 'teacher' | 'center';
}

const LANGUAGES = [
  { code: 'uz', label: "O'zbek tili" },
  { code: 'ru', label: 'Rus tili' },
  { code: 'en', label: 'Ingliz tili' },
  { code: 'other', label: 'Boshqa' },
];

export const CourseEditForm: React.FC<CourseEditFormProps> = ({ id, role }) => {
  const {
    formData,
    loading,
    fetching,
    errors,
    generalError,
    regionsList,
    districtsList,
    teachersList,
    isRegionOpen,
    setIsRegionOpen,
    isDistrictOpen,
    setIsDistrictOpen,
    existingImageName,
    existingVideoName,
    handleChange,
    handleFileChange,
    handleRegionToggle,
    handleDistrictToggle,
    setFormData,
    handleSubmit,
    isLanguageOpen,
    setIsLanguageOpen,
    handleLanguageToggle,
    refetch,
    uploadProgress,
    successMessage,
    isMentorOpen,
    setIsMentorOpen,
    handleMentorToggle,
  } = useCourseEdit({ slug: id, role });

  if (fetching) {
    return <FormSkeleton />;
  }

  if (fetching) {
    return <FormSkeleton />;
  }

  if (generalError && !formData.title) {
    return <AlertMessage title="Xatolik yuz berdi" message={generalError} onRetry={refetch} />;
  }

  return (
    <div className="mx-auto mb-20 max-w-5xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* --- HEADER --- */}
      <div className="relative overflow-hidden p-8 border-b text-gray-800">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">Kursni Tahrirlash</h1>
        </div>
      </div>

      <div className="p-6 sm:p-10">
        {/* --- 1. MUVAFFAQIYAT XABARI (YANGI QO'SHILDI) --- */}
        {successMessage && (
          <div className="mb-6 flex animate-pulse items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
            <CheckCircle className="flex-shrink-0 text-green-600" size={24} />
            <div>
              <h3 className="text-lg font-bold">Muvaffaqiyatli!</h3>
              <p className="text-sm">{successMessage}</p>
            </div>
          </div>
        )}

        {/* --- UMUMIY XATOLIK BLOKI (Create Form dagi kabi) --- */}
        {generalError && (
          <div className="mb-8 flex animate-pulse items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertTriangle className="mt-0.5 flex-shrink-0" size={20} />
            <div>
              <h3 className="text-sm font-bold">Diqqat, xatolik mavjud!</h3>
              <p className="mt-1 text-sm">{generalError}</p>
            </div>
          </div>
        )}

        {/* --- XATOLIKLAR (Backenddan kelgan non_field_errors uchun ham) --- */}
        {errors.non_field_errors && (
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <AlertTriangle className="mt-0.5 shrink-0 text-red-600" size={20} />
            <div>
              <ul className="mt-1 list-inside list-disc text-sm text-red-700">
                {errors.non_field_errors.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* --- 1. ASOSIY MA'LUMOTLAR --- */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Input
              name="title"
              label="Kurs nomi *"
              value={formData.title}
              onChange={handleChange}
              error={errors.title?.[0]}
              placeholder="Masalan: Python Backend"
            />

            <div>
              <label className="mb-1.5 ml-1 block text-sm font-semibold text-gray-700">
                Reklama turi *
              </label>
              <div className="relative z-60">
                <select
                  name="advertisement_type"
                  value={formData.advertisement_type}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-4 py-2.5 ${errors.advertisement_type ? 'border-red-500' : 'border-gray-300'} cursor-pointer appearance-none bg-white transition-all outline-none focus:ring-2 focus:ring-blue-100`}
                >
                  <option value="course">Kurs reklamasi</option>
                  <option value="center_promo">Umumiy reklama</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-3 right-3 text-gray-400"
                  size={18}
                />
              </div>
              {errors.advertisement_type && (
                <p className="mt-1 ml-1 text-xs text-red-500">{errors.advertisement_type[0]}</p>
              )}
            </div>
          </section>

          {/* --- 2. TAVSIFLAR --- */}
          <section className="space-y-6">


            <div className="col-span-full">
              <Input
                name="description"
                label="To'liq tavsif"
                isTextarea
                rows={6}
                value={formData.description}
                onChange={handleChange}
                error={errors.description?.[0]}
                placeholder="To'liq tavsif"
              />
            </div>
          </section>

          {/* --- 3. NARX VA LOKATSIYA --- */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Input
              name="price"
              label="Kurs narxi (So'mda)"
              type="number"
              value={formData.price}
              onChange={handleChange}
              error={errors.price?.[0]}
              placeholder="Bo'sh qoldirsangiz, narx ko'rinmaydi"
              min={0}
              onWheel={(e) => e.currentTarget.blur()}
            />

            <div>
              <label className="mb-1.5 ml-1 block text-sm font-semibold text-gray-700">
                O'qitish formati *
              </label>
              <div className="relative z-50">
                <select
                  name="location_type"
                  value={formData.location_type}
                  onChange={handleChange}
                  className="w-full cursor-pointer appearance-none rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-100"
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
          </section>

          {/* --- TILLAR --- */}
          <div>
            <label className="mb-1.5 ml-1 block text-sm font-semibold text-gray-700">
              Kurs tillari *
            </label>
            <div className="relative z-40">
              <button
                type="button"
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2.5 transition-all outline-none hover:border-blue-400 focus:ring-2 focus:ring-blue-100"
              >
                <div className="flex items-center gap-2 truncate">
                  <Globe size={18} className="text-gray-500" />
                  <span className="text-sm text-gray-700">
                    {formData.language && formData.language.length > 0
                      ? LANGUAGES.filter((l) => formData.language.includes(l.code))
                          .map((l) => l.label)
                          .join(', ')
                      : 'Tilni tanlang'}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-gray-500 transition-transform ${isLanguageOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {/* Language Dropdown Body (Eski kod bilan bir xil) */}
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
                        <div className="flex items-center gap-2">
                          <div
                            className={`flex h-4 w-4 items-center justify-center rounded border ${isSelected ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}
                          >
                            {isSelected && <Check size={12} className="text-white" />}
                          </div>
                          <span className="text-sm font-medium">{lang.label}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* --- 4. TAGLAR --- */}
          <section>
            <Input
              name="tags"
              label="Qidiruv kalit so'zlari "
              value={formData.tags}
              onChange={handleChange}
              error={errors.tags?.[0]}
              placeholder="IT, Dasturlash, Python"
              helperText="So'zlarni vergul bilan ajratib yozing."
            />
          </section>

          <hr className="border-gray-100" />

          {/* --- 5. HUDUD VA MANZIL --- */}
          <section className="space-y-6 rounded-2xl border border-blue-100 bg-blue-50/30 p-6">
            <div className="mb-2 flex items-center gap-2">
              <MapPin className="text-blue-600" size={22} />
              <h2 className="text-xl font-bold text-gray-800">Manzil va Hudud</h2>
            </div>
            {/* Regions va Districts tugmalari... (Eski kod bilan bir xil, faqat error klassi qo'shish kerak) */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="relative z-30">
                <label className="mb-1.5 ml-1 block text-sm font-semibold text-gray-700">
                  Viloyatlar *
                </label>
                <button
                  type="button"
                  onClick={() => setIsRegionOpen(!isRegionOpen)}
                  className={`flex w-full items-center justify-between rounded-lg border bg-white px-4 py-2.5 transition-all focus:ring-2 focus:ring-blue-100 ${errors.regions ? 'border-red-500' : 'border-gray-300 hover:border-blue-400'}`}
                >
                  <span
                    className={`${formData.selected_regions.length ? 'text-gray-800' : 'text-gray-400'}`}
                  >
                    {formData.selected_regions.length > 0
                      ? `${formData.selected_regions.length} ta viloyat tanlandi`
                      : 'Viloyatni tanlang'}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-gray-500 transition-transform ${isRegionOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isRegionOpen && (
                  <div className="absolute z-20 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
                    {regionsList.map((region) => (
                      <label
                        key={region.id}
                        className="flex cursor-pointer items-center rounded-lg p-2.5 transition-colors hover:bg-blue-50"
                      >
                        <input
                          type="checkbox"
                          checked={formData.selected_regions.includes(region.id)}
                          onChange={() => handleRegionToggle(region.id)}
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm font-medium text-gray-700">
                          {region.name}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
                {errors.regions && (
                  <p className="mt-1 ml-1 text-xs text-red-500">{errors.regions[0]}</p>
                )}
              </div>

              {/* Tumanlar uchun ham xuddi shunday error bloki... */}
              <div className="relative z-30">
                <label className="mb-1.5 ml-1 block text-sm font-semibold text-gray-700">
                  Tuman/Shaharlar
                </label>
                <button
                  type="button"
                  onClick={() => setIsDistrictOpen(!isDistrictOpen)}
                  disabled={formData.selected_regions.length === 0}
                  className={`flex w-full items-center justify-between rounded-lg border bg-white px-4 py-2.5 transition-all ${errors.districts ? 'border-red-500' : 'border-gray-300'} ${formData.selected_regions.length === 0 ? 'bg-gray-50 text-gray-400' : 'hover:border-blue-400'}`}
                >
                  <span>
                    {formData.selected_districts.length > 0
                      ? `${formData.selected_districts.length} ta tuman tanlandi`
                      : 'Tumanni tanlang'}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-gray-500 transition-transform ${isDistrictOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {/* Dropdown body... */}
                {isDistrictOpen && (
                  <div className="absolute z-20 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
                    {districtsList.map((district) => (
                      <label
                        key={district.id}
                        className="flex cursor-pointer items-center rounded-lg p-2.5 transition-colors hover:bg-green-50"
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
                {errors.districts && (
                  <p className="mt-1 ml-1 text-xs text-red-500">{errors.districts[0]}</p>
                )}
              </div>
            </div>

            <Input
              name="address"
              label="Aniq manzil / Mo'ljal"
              value={formData.address}
              onChange={handleChange}
              error={errors.address?.[0]}
              placeholder="Manzil kiriting"
            />
          </section>

          {/* --- 6. O'QITUVCHI (CENTER UCHUN) --- */}
          {role === 'center' && (
            <section className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserPlus className="text-indigo-600" size={20} />
                  <h3 className="text-lg font-bold text-gray-800">
                    O'qituvchi Biriktirish{' '}
                    <span className="text-xs font-normal text-gray-500">(0 dan 3 tagacha)</span>
                  </h3>
                </div>
              </div>

              <div className="relative z-25">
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
                    {formData.mentor_ids && formData.mentor_ids.length > 0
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
                        const isSelected = formData.mentor_ids
                          ? formData.mentor_ids.includes(t.id)
                          : false;
                        const isDisabled = !isSelected && (formData.mentor_ids?.length || 0) >= 3;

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
                {/* Backenddan kelgan errors string[] bo'lgani uchun indeks bilan olinadi */}
                {errors.mentor_ids && (
                  <p className="mt-1 ml-1 text-xs font-medium text-red-500">
                    {errors.mentor_ids[0]}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* --- 7. MEDIA --- */}
          <section className="grid grid-cols-1 gap-8 border-t border-gray-100 pt-4 md:grid-cols-2">
            {/* Rasm */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 font-bold text-gray-700">
                <ImageIcon className="text-blue-500" size={20} /> Kurs Rasmi (Majburiy)
              </label>
              <div
                className={`group relative rounded-xl border-2 border-dashed p-6 transition-all ${
                  errors.image
                    ? 'border-red-400 bg-red-50' // Xatolik bo'lsa qizil
                    : formData.image
                      ? 'border-green-400 bg-green-50'
                      : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'image')}
                  className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
                />
                <div className="flex flex-col items-center justify-center gap-2 text-center">
                  {/* Preview logic... (Oldingi koddagi kabi) */}
                  {formData.image instanceof File ? (
                    <>
                      <CheckCircle size={32} className="text-green-600" />
                      <p className="text-sm font-bold text-green-700">Yangi rasm</p>
                    </>
                  ) : existingImageName ? (
                    <>
                      <ImageIcon size={32} className="text-blue-500" />
                      <p className="text-sm font-bold text-gray-700">Joriy: {existingImageName}</p>
                    </>
                  ) : (
                    <FileUp size={32} className="text-gray-400" />
                  )}
                </div>
              </div>
              {errors.image && <p className="text-xs text-red-500">{errors.image[0]}</p>}
            </div>

            {/* Video */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 font-bold text-gray-700">
                <Video className="text-purple-500" size={20} /> Promo Video (Majburiy)
              </label>
              <div
                className={`group relative rounded-xl border-2 border-dashed p-6 transition-all ${
                  errors.video
                    ? 'border-red-400 bg-red-50'
                    : formData.video
                      ? 'border-green-400 bg-green-50'
                      : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'
                }`}
              >
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => handleFileChange(e, 'video')}
                  className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
                />
                <div className="flex flex-col items-center justify-center gap-2 text-center">
                  {/* Preview logic... */}
                  {formData.video instanceof File ? (
                    <>
                      <CheckCircle size={32} className="text-green-600" />
                      <p className="text-sm font-bold text-green-700">Yangi video</p>
                    </>
                  ) : existingVideoName ? (
                    <>
                      <Video size={32} className="text-purple-500" />
                      <p className="text-sm font-bold text-gray-700">Joriy: {existingVideoName}</p>
                    </>
                  ) : (
                    <FileUp size={32} className="text-gray-400" />
                  )}
                </div>
              </div>
              {errors.video && <p className="text-xs text-red-500">{errors.video[0]}</p>}
            </div>
          </section>

          {/* --- 8. ALOQA --- */}
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Phone className="text-green-600" size={22} />
              <h2 className="text-xl font-bold text-gray-800">Aloqa Ma'lumotlari</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Input
                name="phone"
                label="Telefon raqam *"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone?.[0]}
                type="tel"
                placeholder="+998 90 123 45 67"
              />
              <Input
                name="telegram"
                label="Telegram"
                value={formData.telegram}
                onChange={handleChange}
                error={errors.telegram?.[0]}
                placeholder="@username"
              />
              <Input
                name="instagram"
                label="Instagram"
                value={formData.instagram}
                onChange={handleChange}
                error={errors.instagram?.[0]}
                placeholder="username"
              />
              <Input
                name="whatsapp"
                label="WhatsApp"
                value={formData.whatsapp}
                onChange={handleChange}
                error={errors.whatsapp?.[0]}
                type="tel"
                placeholder="+998 90 123 45 67"
              />
              <Input
                name="linkedin"
                label="LinkedIn"
                value={formData.linkedin}
                onChange={handleChange}
                error={errors.linkedin?.[0]}
                placeholder="Profile Link"
              />
              <Input
                name="website"
                label="Havola (web sayt, ruyhatdan o'tish yoki ...)"
                value={formData.website}
                onChange={handleChange}
                error={errors.website?.[0]}
                placeholder="https://42.uz/python-kursi/"
              />
            </div>
          </section>

          {/* --- 9. TUGMALAR --- */}
          <div className="border-t border-gray-100 pt-8">

            {loading && uploadProgress > 0 && (
              <div className="mb-6 w-full rounded-xl bg-gray-50 p-5 border border-gray-100 shadow-sm transition-all duration-300">
                <div className="mb-3 flex items-center justify-between text-sm font-semibold">
                  <span className="text-gray-600">
                    {uploadProgress < 60 ? 'Rasm va Video serverga yuklanmoqda...' : uploadProgress < 100 ? 'Ma\'lumotlar bazaga yangilanmoqda...' : 'Muvaffaqiyatli saqlandi!'}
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
              <button type="button" disabled={loading} onClick={() => window.history.back()} className="flex items-center justify-center gap-2 rounded-xl bg-gray-100 px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-200 disabled:opacity-50">
                <XCircle size={20} /> Bekor qilish
              </button>

              <button type="submit" disabled={loading} className="flex min-w-[200px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3 font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                    {uploadProgress < 100 ? `Kuting ${uploadProgress}%` : 'Yakunlanmoqda...'}
                  </>
                ) : (
                  <>
                    <Save size={20} /> Saqlash
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
