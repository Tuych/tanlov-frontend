import { redirect } from 'next/navigation';

// Saytga kirilganda foydalanuvchi darhol Kurslar sahifasiga o'tadi —
// chunki u odatda kurs qidirish uchun keladi.
// Eski bosh sahifa /home manzilida saqlanib qoladi.
export default function RootPage() {
  redirect('/courses');
}
