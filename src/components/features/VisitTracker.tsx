'use client';

import { useEffect } from 'react';
import { commonService } from '@/services/commonService';

// Brauzerda oxirgi ping vaqti saqlanadigan kalit va oyna (backend bilan bir xil: 30 daqiqa).
const LAST_PING_KEY = 'tanlov_last_visit_ping';
const PING_INTERVAL_MS = 30 * 60 * 1000;

/**
 * Saytga tashrifni backendga bildiradigan ko'rinmas komponent.
 *
 * Layoutda joylashgani uchun foydalanuvchi qaysi sahifaga kirsa ham (masalan
 * to'g'ridan-to'g'ri /courses) bir marta ishlaydi. localStorage orqali 30 daqiqada
 * ko'pi bilan bitta so'rov yuboriladi — bu serverga keraksiz yuklama tushirmaydi.
 * Yakuniy dedup va identifikatsiya baribir backendda (Redis) qat'iy bajariladi.
 */
export default function VisitTracker() {
  useEffect(() => {
    try {
      const now = Date.now();
      const last = Number(localStorage.getItem(LAST_PING_KEY) || 0);

      if (now - last > PING_INTERVAL_MS) {
        // Optimistik yozamiz: parallel tab/qayta renderlarda takroriy so'rov bo'lmasin.
        localStorage.setItem(LAST_PING_KEY, String(now));
        void commonService.trackVisit();
      }
    } catch {
      // localStorage yopiq bo'lsa (privat rejim va h.k.) — jimgina o'tkazamiz.
    }
  }, []);

  return null;
}
