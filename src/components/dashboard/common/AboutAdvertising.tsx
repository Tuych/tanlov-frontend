import React from 'react';
import {
  Megaphone,
  Image as ImageIcon,
  CheckCircle,
  BadgeDollarSign,
  Tags,
  Rocket,
  Info,
  Target,
  PlayCircle,
  AlertCircle,
  ShieldCheck,
  Eye,
  Heart,
  UserX
} from 'lucide-react';

export default function AboutAdvertising() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 animate-in fade-in duration-500 pb-10">
      {/* Sarlavha qismi */}
      <div className="border-b pb-5">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
          <Megaphone className="text-blue-600" size={28} />
          Kurs reklamasini qanday qilib to'g'ri joylash mumkin?
        </h2>
        <p className="mt-2 text-gray-600 pt-5">
          Ushbu sahifada platformamizga kurslaringizni to'g'ri, chiroyli va o'quvchilarni tez jalb qiladigan tarzda joylashtirish bo'yicha professional tavsiyalar keltirilgan.
        </p>
      </div>

      {/* 0-qism: Loyiha mazmuni */}
      <section className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
            <Target size={24} />
          </div>
          <h3 className="text-xl font-semibold text-blue-950">Platformamiz qanday ishlaydi?</h3>
        </div>
        <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
          <p>
            Bizning loyihamiz kurs izlayotgan o'quvchilar va kurs egalarini (o'qituvchilar va o'quv markazlari) birlashtiruvchi ko'prik vazifasini bajaradi.
          </p>

          <div className="rounded-lg border-l-4 border-blue-500 bg-white p-4 shadow-sm">
            <p className="text-blue-900">
              <strong>Loyihaning asosiy mantiqi:</strong> Kurs izlovchilar bu yerda o'zlariga kerakli Kurslarni izlab topadi va kurs egalari bilan bevosita bog'lanadi. O'qituvchi va o'quv markazlari esa o'z Kurslarini keng omma e'tiboriga havola qilib, reklama qiladi.
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-red-600">
              <AlertCircle size={16} />
              Saytimizda hech qanday dars jarayonlari o'qitilmaydi, faqatgina kurslar reklama qilinadi!
            </p>
          </div>

          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Izlash va Topish:</strong> O'quvchilar saytga kirib, o'zlariga kerakli yo'nalishdagi kurslarni  qidirib  topishadi.</li>
            <li><strong>Bog'lanish:</strong> Ma'qul kelgan kurs reklamasini ko'rgach, kurs sahifasida yoki profilingizda qoldirilgan aloqa ma'lumotlari orqali to'g'ridan-to'g'ri siz bilan bog'lanishadi.</li>
          </ul>

          <div className="mt-4 flex items-start gap-3 rounded-lg bg-blue-50/50 p-4 border border-blue-100">
            <PlayCircle className="mt-0.5 shrink-0 text-blue-500" size={24} />
            <div>
              <p className="font-medium text-blue-900">Eng asosiy qurolingiz – bu Video va Rasm!</p>
              <p className="mt-1 text-sm text-gray-600">
                Kursingiz asosan <strong>video orqali reklama qilinadi</strong>. Kurs rasmi esa videoni boshlashdan oldin ko'rinib turadigan jozibali muqova (thumbnail) bo'lib xizmat qiladi. Shu sababli, sifatli rasm va tushunarli video tayyorlashga ko'proq e'tibor qaratsangiz, reklamangizni ko'ruvchilar va sizga aloqaga chiquvchilar soni keskin oshadi.
              </p>
            </div>
          </div>

          <p className="pt-2 font-medium text-gray-900">
            Biz siz uchun zamonaviy va professional tizim yaratmoqdamiz. Sizdan ham kurs reklamalaringizni shunga mos ravishda, yuqori sifatda va professional tarzda joylashtirishingizni so'rab qolamiz. O'z reklamangizni yaratish uchun yon paneldagi <strong>"Kurslarim"</strong> bo'limiga o'ting va <strong>"Kurs qo'shish"</strong> tugmasini bosing!
          </p>
        </div>
      </section>

      {/* 1-qism: Rasm va media */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-gray-100 p-2 text-gray-700">
            <ImageIcon size={24} />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">1. Rasm va Videolar formati (16:9)</h3>
        </div>
        <div className="ml-14 space-y-3 text-gray-600">
          <p>
            Platformamizdagi kurs kartochkalari va batafsil sahifalar zamonaviy dizayn standartlariga moslangan. Saytda reklamangiz to'liq va jozibali ko'rinishi uchun yuklanadigan rasm va videolar <strong>16:9 (YouTube formati)</strong> da bo'lishi qat'iy tavsiya etiladi.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Tavsiya etiladigan o'lchamlar:</strong> 1920x1080 (Full HD), 1280x720 (HD) yoki 854x480.</li>
            <li><strong>Nega bu muhim?</strong> Agar kvadrat (1:1) yoki vertikal (9:16) rasm yuklasangiz, tizim dizaynni buzmaslik uchun uni kesishga majbur bo'ladi yoki chetlarida xunuk oq bo'shliqlar qolib ketadi. 16:9 formatidagi materiallar e'tiborni tortadi va professionallikni bildiradi.</li>
          </ul>
        </div>
      </section>

      {/* 2-qism: Majburiy va Ixtiyoriy maydonlar */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-green-50 p-2 text-green-600">
            <CheckCircle size={24} />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">2. Majburiy va Ixtiyoriy maydonlar</h3>
        </div>
        <div className="ml-14 space-y-4 text-gray-600">
          <p>
            Reklama joylashda barcha maydonlarni to'ldirish maqsadga muvofiq, biroq jarayonni qulaylashtirish uchun biz ularni ikkiga ajratdik:
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-red-100 bg-red-50/50 p-4">
              <h4 className="mb-2 font-medium text-red-800">Majburiy maydonlar</h4>
              <p className="text-sm text-gray-600">Kurs nomi, asosiy rasm, kurs videosi, tillar, o'tish turi (Online/Offline) va kamida bitta aloqa ma'lumoti. Bularsiz kursni saqlab bo'lmaydi, chunki mijozga eng muhim bazaviy ma'lumotlar yetib borishi shart.</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50/50 p-4">
              <h4 className="mb-2 font-medium text-gray-800">Ixtiyoriy maydonlar</h4>
              <p className="text-sm text-gray-600">Batafsil matn (description), promo, kursga tegishli viloyat, tuman va shaharlar, manzil, mentorlar va qo'shimcha kontaktlar.</p>
              <p className="text-sm text-gray-600">Viloyat va shaharlar ixtiyoriy bo'lsa ham,
              Lekin siz darslarni offline rejimda o'tsangiz hududingizdagi kurs izlovchilarga sizni topishni
              osonlashtiradi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-qism: Narx logikasi */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
            <BadgeDollarSign size={24} />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">3. Narx belgilash va "Bepul" yorlig'i</h3>
        </div>
        <div className="ml-14 space-y-3 text-gray-600">
          <p>Tizimimiz narxlar bilan ishlashda marketing strategiyalariga moslashgan:</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 flex h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-400"></span>
              <span><strong>Narxni ko'rsatmaslik:</strong> Agar narxni ochiqlashni istamasangiz yoki narx o'zgaruvchan (kelishuv asosida) bo'lsa, narx maydonini umuman <strong>bo'sh qoldiring</strong>. Saytda kurs narxi ko'rsatilmaydi va foydalanuvchi siz bilan bog'lanishga undaladi.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 flex h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-500"></span>
              <span><strong>Bepul kurslar:</strong> Agar darsingiz bepul bo'lsa (ochiq darslar, sinov darslari, grantlar), narx maydoniga <strong>0 (nol)</strong> yozing. Tizim buni avtomatik o'qiydi va reklama kartasida chiroyli <strong>"Bepul"</strong> yozuvi chiqadi. Bu konversiyani (kursga kirishlar sonini) keskin oshiradi.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 4-qism: Qidiruv teglari */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
            <Tags size={24} />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">4. Qidiruv teglari (Tags) va ularning kuchi</h3>
        </div>
        <div className="ml-14 space-y-3 text-gray-600">
          <p>
            Platformamiz o'quvchilarga kerakli kursni soniyalar ichida topib beruvchi aqlli qidiruv tizimi bilan jihozlangan.
            E'loningiz qidiruv natijalarida yuqori o'rinlarda va kerakli o'quvchilarga tezroq ko'rsatilishi uchun
             <strong>qidiruv teglarini (tags)</strong> to'g'ri kiritish juda muhim. Har bir kalit suzni (vergul) bilan yozing
             Shudan tizim ularni vergul orqali ajratib oladi va qidiruv jadvaliga qushib quyadi
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong> Umumiylikdan qochib,Aniq va lo'nda yozing:</strong></li>
            <li>Ingliz tili kursi uchun  <span className="text-blue-600 font-semibold"> Ingliz Tili, IELTS, CEFR </span> kabi aniq yo'nalishlarni teg sifatida qo'shing </li>
            <li> Dasturlash bo'lsa: <span className="text-blue-600 font-semibold"> Backend, Python, Dasturlash </span></li>
            <li>Kimyo va biologiya fanidan DTMga yoki Milliy sertifikatga tayyorlovchi kurs bulsa
                 <span className="text-blue-600 font-semibold"> Kimyo, Biologiya, Milliy Sertifikat, DTM </span>
                 kabi kalit suzlarni tags sifatida qushing
            </li>



            <li><strong>O'quvchi o'rniga o'zingizni qo'yib ko'ring:</strong> Sizning kursingizni izlayotgan o'quvchi qidiruv tizimiga qanday so'z yozadi? Aynan o'sha so'zlarni teg sifatida kiritsangiz, reklamangiz to'g'ridan-to'g'ri maqsadli auditoriyaga yetib boradi.</li>
          </ul>
        </div>
      </section>

      {/* 5-qism: Shaffof statistika va xavfsizlik (YANGI BLOK) */}
      <section className="rounded-xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-teal-100 p-2 text-teal-700">
            <ShieldCheck size={24} />
          </div>
          <h3 className="text-xl font-semibold text-teal-950">5. Shaffof statistika, xolis izohlar va xavfsizlik</h3>
        </div>
        <div className="ml-14 space-y-5 text-gray-700 leading-relaxed">
          <p>
            Biz uchun platformadagi adolat va o'zaro ishonch juda muhim. Shuning uchun kurslaringizdagi statistika sun'iy o'stirilishdan to'liq himoyalangan:
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-lg border border-teal-100 bg-white p-4 shadow-sm">
              <Eye className="mt-1 shrink-0 text-teal-500" size={20} />
              <div>
                <h4 className="font-semibold text-teal-900">Haqiqiy ko'rishlar soni</h4>
                <p className="mt-1 text-sm text-gray-600">Soxta raqamlarning oldini olish maqsadida, bitta foydalanuvchi kurs sahifasiga qayta-qayta kirsa ham, bitta IP manzil orqali <strong>1 soat ichida faqat 1 ta ko'rish</strong> hisoblanadi.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-rose-100 bg-white p-4 shadow-sm">
              <Heart className="mt-1 shrink-0 text-rose-500" size={20} />
              <div>
                <h4 className="font-semibold text-rose-900">Bitta foydalanuvchi – Bitta layk</h4>
                <p className="mt-1 text-sm text-gray-600">Yoqtirishlar (Like) soni ham qat'iy nazoratda. Bitta ro'yxatdan o'tgan foydalanuvchi kursingizga faqatgina <strong>1 marta layk</strong> bosa oladi. Bu sizning real reytingingizni belgilaydi.</p>
              </div>
            </div>
          </div>

          <div className="mt-2 rounded-lg border-l-4 border-amber-400 bg-amber-50/50 p-4">
            <div className="flex items-center gap-2 mb-2">
              <UserX className="text-amber-600" size={18} />
              <strong className="text-amber-900">Izohlar ustidan nazorat va shikoyat qilish</strong>
            </div>
            <p className="text-sm text-amber-800">
              Kursingizga yozilgan barcha fikrlarni Kurs haqida sahifasidagi <strong>"Izohlar"</strong> bo'limida kuzatib borishingiz mumkin. Agar qaysidir foydalanuvchi kurs haqida yolg'on, adolatsiz yoki noo'rin izoh qoldirgan bo'lsa:
            </p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-amber-900/80 font-medium">
              <li>O'sha foydalanuvchining ismi (F.I.O) ustiga bosing;</li>
              <li>Siz uning Ommaviy profiliga (Public Profile) yo'naltirilasiz;</li>
              <li>Sahifa oxiridagi <strong>"Shikoyat qilish"</strong> tugmasini bosib, adminlarga xabar bering!</li>
            </ol>
            <p className="text-sm text-amber-800 pt-2" >Biz har bir shikoyatni o'rganib chiqishga va loyhani toza va ishonchli saqlashga harakat qilamiz</p>
          </div>
        </div>
      </section>

      {/* 6-qism: Startap va bepul reklama haqida */}
      <section className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-indigo-100 p-2 text-indigo-600">
            <Rocket size={24} />
          </div>
          <h3 className="text-xl font-semibold text-indigo-900">Hamkorlik va Loyihamiz kelajagi haqida</h3>
        </div>
        <div className="ml-14 space-y-4 leading-relaxed text-indigo-800/90">
          <p>
            Hurmatli ustoz va markaz rahbarlari! Biz ta'lim sohasida bilim izlovchilar va uni ulashuvchilarni qulay tarzda birlashtirishni o'z oldiga ulkan maqsad qilib qo'ygan yangi loyihamiz.
          </p>
          <p>
            Har qanday yirik va global loyihalar kabi, bizning platformamiz ham o'z o'rnini topishi, keng tarqalishi va minglab foydalanuvchilarni o'ziga jalb qilishi uchun ma'lum vaqt talab etadi. Dastlabki <strong>5-6 oy davomida</strong> loyihamiz to'liq masshtabga chiqqunga qadar, siz joylashtirgan reklamalar darhol katta natija bermasligi yoki siz kutgancha ko'p o'quvchi olib kelmasligi ehtimoli mavjud. Bu bosqich yangi loyihalar uchun mutlaqo tabiiy jarayon hisoblanadi.
          </p>
          <div className="mt-4 flex items-start gap-3 rounded-lg border border-indigo-200 bg-white/70 p-4 shadow-sm">
            <Info className="mt-0.5 shrink-0 text-indigo-500" size={20} />
            <p className="text-sm font-medium text-indigo-900">
              Aynan shu sababli, loyihamiz to'liq oyoqqa turib, faol foydalanuvchilar oqimi kengaygunga qadar platformamizda reklama berish va kurslarni joylashtirish <strong>mutlaqo BEPUL</strong> bo'lib qoladi.
            </p>
          </div>
          <p className="pt-2 font-medium">
            Ilk qadamlarimizdayoq bizga ishonch bildirib, ta'lim sifati rivojiga hissa qo'shayotganingiz uchun tashakkur bildiramiz. Biz albatta birgalikda o'samiz!
          </p>
        </div>
      </section>

      {/* Xotima qismi (YANGILANGAN DIZAYN) */}
      <div className="mt-12 flex flex-col items-center justify-center space-y-3 rounded-2xl  py-10 ">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-blue-200 md:w-20"></span>
          <p className="text-lg md:text-xl font-medium text-gray-800">
            Hurmat bilan, <span className="font-bold text-2xl text-gray-900">tanlov.app</span> jamoasi
          </p>
          <span className="h-px w-12 bg-blue-200 md:w-20"></span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Biz bilan ta'lim yanada qulay va ishonchli!</p>
      </div>
    </div>
  );
}