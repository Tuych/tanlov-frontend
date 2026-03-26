'use client';

import React, { useState } from 'react';
import { SearchFacets } from '@/types/search';
import { FilterState } from '../hooks/useSearchLogic';
import { useFilterSidebar } from './hooks/useFilterSidebar';
import { X, ChevronDown, RefreshCcw } from 'lucide-react';
import { District, Region } from '@/types/common'; //
interface Props {
  facets: SearchFacets;
  activeFilters: FilterState;
  setActiveFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  isOpen: boolean;
  onClose: () => void;
}

const LOCATION_TYPES = [
  { key: 'online', label: 'Online' },
  { key: 'offline', label: 'Offline' },
  { key: 'hybrid', label: 'Gibrid' },
];

const LANGUAGES = [
  { key: 'uz', label: "O'zbek" },
  { key: 'ru', label: 'Rus' },
  { key: 'en', label: 'Ingliz' },
];

export const FilterSidebar: React.FC<Props> = ({
  facets,
  activeFilters,
  setActiveFilters,
  isOpen,
  onClose,
}) => {
  const { regionsData } = useFilterSidebar();
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);

  const handleArrayFilter = (category: keyof FilterState, value: string) => {
    setActiveFilters((prev) => {
      const current = prev[category] as string[];
      if (current.includes(value))
        return { ...prev, [category]: current.filter((v) => v !== value) };
      return { ...prev, [category]: [...current, value] };
    });
  };

  const handleRegionChange = (regionName: string) => {
    setActiveFilters((prev) => ({
      ...prev,
      region: regionName === '' ? null : regionName,
      districts: [],
    }));
    setIsDistrictDropdownOpen(false);
  };

  const handlePriceChange = (type: 'priceMin' | 'priceMax', value: string) => {
    setActiveFilters((prev) => ({
      ...prev,
      [type]: value === '' ? '' : Number(value),
    }));
  };

  const handleClearFilters = () => {
    setActiveFilters({
      language: [],
      location_type: [],
      region: null,
      districts: [],
      priceMin: '',
      priceMax: '',
      isFree: false,
      isNotSpecified: false,
    });
  };

  const currentRegionDistricts =
    regionsData.find((r) => r.name === activeFilters.region)?.districts || [];

  return (
    <>
      {/* 1. O'ZGARISH: Qoraytirilgan fon faqat mobil versiyada chiqadi (sm:hidden qo'shildi) */}
      {isOpen && <div className="fixed z-40" onClick={onClose} />}

      {/* 2. O'ZGARISH: w-full o'rniga w-[80vw] ishlatildi. Mobilda ekranning 80% qismini qoplaydi */}
      <div
        className={`fixed top-0 right-0 z-50 flex h-full w-[70vw] transform flex-col border-l border-gray-100 bg-white p-5 shadow-2xl transition-transform duration-300 ease-in-out sm:w-[350px] sm:p-6 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
          <h3 className="text-xl font-bold text-gray-800">Filterlar</h3>

          <div className="flex items-center gap-3">
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-1.5 rounded-lg bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
              title="Filtrlarni tozalash"
            >
              <RefreshCcw size={16} />
              <span className="hidden sm:inline">Tozalash</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-full bg-gray-100 p-2 text-gray-600 transition hover:bg-gray-200"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scroll Bo'ladigan Asosiy Qism */}
        <div className="custom-scrollbar flex-grow overflow-y-auto pr-2">
          {/* 1. NARX */}
          <div className="mb-8">
            <h4 className="mb-3 text-sm font-semibold tracking-wider text-gray-800 uppercase">
              Narx (so'm)
            </h4>

            {/* Min-Max Inputlar */}
            <div className="mb-4 flex items-center gap-3">
              <input
                type="number"
                placeholder="Dan"
                value={activeFilters.priceMin}
                onChange={(e) => handlePriceChange('priceMin', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm transition-all outline-none hover:bg-white focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200"
              />
              <span className="font-medium text-gray-400">-</span>
              <input
                type="number"
                placeholder="Gacha"
                value={activeFilters.priceMax}
                onChange={(e) => handlePriceChange('priceMax', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm transition-all outline-none hover:bg-white focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            {/* Qo'shimcha narx holatlari (Checkboxlar) */}
            <div className="flex flex-col gap-3">
              <label className="group -mx-2 flex cursor-pointer items-center rounded-lg p-2 transition-colors hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={activeFilters.isFree}
                    onChange={(e) =>
                      setActiveFilters((prev) => ({ ...prev, isFree: e.target.checked }))
                    }
                    className="h-4 w-4 cursor-pointer rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700 transition-colors group-hover:text-indigo-600">
                    Bepul kurslar
                  </span>
                </div>
              </label>

              <label className="group -mx-2 flex cursor-pointer items-center rounded-lg p-2 transition-colors hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={activeFilters.isNotSpecified}
                    onChange={(e) =>
                      setActiveFilters((prev) => ({ ...prev, isNotSpecified: e.target.checked }))
                    }
                    className="h-4 w-4 cursor-pointer rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm font-medium text-gray-700 transition-colors group-hover:text-indigo-600">
                    Narx ko'rsatilmagan (Umumiy)
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* 2. FORMAT */}
          <div className="mb-8">
            <h4 className="mb-3 text-sm font-semibold tracking-wider text-gray-800 uppercase">
              Format
            </h4>
            <div className="flex flex-col gap-3">
              {LOCATION_TYPES.map(({ key, label }) => {
                const count = facets.location_type?.[key] || 0;
                return (
                  <label
                    key={key}
                    className="group -mx-2 flex cursor-pointer items-center justify-between rounded-lg p-2 transition-colors hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={activeFilters.location_type.includes(key)}
                        onChange={() => handleArrayFilter('location_type', key)}
                        className="h-4 w-4 cursor-pointer rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-sm font-medium text-gray-700 transition-colors group-hover:text-indigo-600">
                        {label}
                      </span>
                    </div>
                    {count > 0 && (
                      <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-500">
                        {count}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>

          {/* 3. TILI */}
          <div className="mb-8">
            <h4 className="mb-3 text-sm font-semibold tracking-wider text-gray-800 uppercase">
              Tili
            </h4>
            <div className="flex flex-col gap-3">
              {LANGUAGES.map(({ key, label }) => {
                const count = facets.language?.[key] || 0;
                return (
                  <label
                    key={key}
                    className="group -mx-2 flex cursor-pointer items-center justify-between rounded-lg p-2 transition-colors hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={activeFilters.language.includes(key)}
                        onChange={() => handleArrayFilter('language', key)}
                        className="h-4 w-4 cursor-pointer rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-sm font-medium text-gray-700 transition-colors group-hover:text-indigo-600">
                        {label}
                      </span>
                    </div>
                    {count > 0 && (
                      <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-500">
                        {count}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>

          {/* 4. VILOYAT */}
          <div className="mb-8">
            <h4 className="mb-3 text-sm font-semibold tracking-wider text-gray-800 uppercase">
              Viloyat
            </h4>
            <div className="relative">
              <select
                value={activeFilters.region || ''}
                onChange={(e) => handleRegionChange(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-gray-50 p-3 pr-10 text-sm font-medium text-gray-700 transition-all outline-none hover:bg-white focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200"
              >
                <option value="">Barcha viloyatlar</option>
                {regionsData.map((reg) => (
                  <option key={reg.id} value={reg.name}>
                    {reg.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>

          {/* 5. TUMAN / SHAHAR */}
          {activeFilters.region && currentRegionDistricts.length > 0 && (
            <div className="mb-6">
              <h4 className="mb-3 text-sm font-semibold tracking-wider text-gray-800 uppercase">
                Tuman / Shahar
              </h4>

              <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition-all">
                <button
                  onClick={() => setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
                  className="flex w-full items-center justify-between p-3 text-left text-sm font-medium text-gray-700 transition-colors outline-none hover:bg-white"
                >
                  <span className="truncate">
                    {activeFilters.districts.length > 0
                      ? `${activeFilters.districts.length} ta tuman tanlandi`
                      : 'Tumanlarni tanlang'}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-gray-500 transition-transform duration-200 ${isDistrictDropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Dropdown Content */}
                {isDistrictDropdownOpen && (
                  <div className="custom-scrollbar flex max-h-56 flex-col gap-2 overflow-y-auto border-t border-gray-200 bg-white p-3">
                    {currentRegionDistricts.map((dist: District) => {
                      const count = facets.districts?.[dist.name] || 0;
                      return (
                        <label
                          key={dist.id}
                          className="group flex cursor-pointer items-center justify-between rounded-lg p-2 transition-colors hover:bg-gray-50"
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={activeFilters.districts.includes(dist.name)}
                              onChange={() => handleArrayFilter('districts', dist.name)}
                              className="h-4 w-4 cursor-pointer rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="text-sm text-gray-700 transition-colors group-hover:text-indigo-600">
                              {dist.name}
                            </span>
                          </div>
                          {count > 0 && (
                            <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-500">
                              {count}
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
