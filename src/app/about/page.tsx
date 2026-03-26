'use client';

import React from 'react';
import { useRouter } from 'next/navigation';


export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="px-5 pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="mx-auto max-w-3xl">
        {/* Sarlavha qismi */}
        <header className="mb-12 text-center">
          <h1 className="mb-4 text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
             Sifatli ta'limni biz bilan boshlang
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-800">
            Maqsadimiz — bilim olmoqchi bo'lganlar va professional ta'lim beruvchilarni ishonchli
            muhitda birlashtirish.
          </p>
        </header>

        <div className="mb-12 space-y-6">
          {/* 1. Muammo (Qizil karta) */}
          <div className="flex flex-col gap-5 rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:flex-row md:p-8">
            <div className="flex flex-col justify-center">
              <h2 className="mb-2 text-xl font-semibold tracking-tight text-red-600">
                Muammo: Ishonchsizlik va sifatsiz ta'lim
              </h2>
              <p className="text-base leading-relaxed font-light text-gray-700">
                Bo'rttirilgan reklamalar va tajribasiz mutaxassislar sababli
                ko'pchilik o'zining vaqti va pulini yo'qotishadi.
              </p>
            </div>
          </div>

          {/* 2. Yechim (Yashil karta) */}
<div className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:flex-row md:p-8">
  <div className="flex flex-col justify-center w-full">
    <h2 className="mb-4 text-xl font-semibold tracking-tight text-emerald-600">
      Yechim: Xolis izohlar tizimi
    </h2>

    <div className="space-y-4 text-base font-light leading-relaxed text-gray-800">
      <p className="text-lg font-medium text-gray-800">
        Qarorni reklama emas, real tajriba belgilaydi.
      </p>

      <p>
        Bizning platformada har bir kurs, o'qituvchi yoki o'quv markazi haqidagi eng ishonchli ma'lumotni — aynan shu kursda o'qigan insonlar beradi.
      </p>

      <p>
        Agar siz <span className="font-medium text-gray-700"> tanlov.app </span>
        orqali kurs topib o'qigan bo'lsangiz, albatta o'z izohingizni qoldiring:
      </p>

      <ul className="space-y-2 pl-5 list-disc marker:text-emerald-500">
        <li>
          <span className="font-medium text-gray-700">Tavsiya eting:</span> Agar darslar sifatli va o'qituvchilar professional bo'lsa, yaxshi izohingiz bilan boshqalarga to'g'ri tanlov qilishga yordam bering.
        </li>
        <li>
          <span className="font-medium text-gray-700">Ogohlantiring:</span> Agar dars sifati, o'qituvchi tajribasi yoki dastur sizni qoniqtirmasa, bu haqida o'z fikringizni yozib, keyingi izlovchilarni xatodan asrab qoling.
        </li>
      </ul>

      <p className="pt-2">
        Bu tizim to'laqonli ishlashi uchun vaqt kerakligini tushunamiz. Ammo sizning xolis izohlaringiz orqali biz yillar davomida shaffof, ishonchli va sifatli ta'lim muhitini birgalikda yarata olamiz.
      </p>
    </div>
  </div>
</div>

          {/* 3. Himoya (Ko'k/Binafsha karta) */}
          <div className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:flex-row md:p-8">
            <div className="flex flex-col justify-center">
              <h2 className="mb-2 text-xl font-semibold tracking-tight text-indigo-600">
                Himoya: Qat'iy nazorat
              </h2>
              <p className="text-base leading-relaxed font-light text-gray-800">
                Yolg'on ma'lumotlarga duch kelsangiz, tizim orqali shikoyat qiling. Biz har bir
                murojaatni o'rganib chiqamiz va ishonchsiz e'lonlarni chetlatamiz. Platforma
                tozaligini birgalikda saqlaymiz.
              </p>
            </div>
          </div>
        </div>

        {/* Hamkorlik chaqiruvi (Maxsus karta) */}
        <div className="mb-10 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 text-center shadow-sm md:p-10">
          <h3 className="mb-4 text-xl font-semibold text-gray-900 md:text-2xl">
            Katta o'zgarishlarni yolg'iz amalga oshirib bo'lmaydi
          </h3>
          <p className="mx-auto max-w-xl text-base leading-relaxed font-light text-gray-800">
            Biz shaffof platformani yaratdik, ammo uning haqiqiy kuchi — sizsiz. O'z tajribangiz
            bilan o'rtoqlashish va ishonchsiz e'lonlarga befarq bo'lmaslik orqali ta'lim sifatini
            birgalikda himoya qilamiz. Kelajak uchun ishonchli tanlov maydonini yaratishda bizga
            qo'shiling.
          </p>
        </div>

        {/* Orqaga tugmasi */}
        <div className="flex justify-center md:justify-start">
          <button
            onClick={() => router.back()}
            className="group flex items-center rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 shadow-sm transition-all hover:bg-gray-50 hover:text-gray-900"
          >
            <svg
              className="mr-2 h-4 w-4 transform transition-transform group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Ortga qaytish
          </button>
        </div>
      </div>
    </div>
  );
}
