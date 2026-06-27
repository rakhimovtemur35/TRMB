
export const BOOKS_DATA = [
  {
    id: 1,
    title: "React & Next.js Pro Master",
    author: "John Doe",
    category: "Dasturlash",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60",
    description: "Zamonaviy JavaScript freymvorklari yordamida mukammal va yuqori tezlikda ishlovchi web-ilova yaratish sirlari.",
    content: "1-Bob: React Asoslari. React — bu foydalanuvchi interfeyslarini yaratish uchun mo'ljallangan JavaScript kutubxonasidir. Komponentlar asosida ishlash kodni qayta ishlatish imkonini beradi. Next.js esa SSR (Server-Side Rendering) yordamida loyihani SEO uchun mukammal qiladi. Kod yozishda doimo state va props tushunchalarini to'g'ri ajratish lozim...",
    pages: 420,
    language: "O'zbekcha",
    rating: 5
  },
  {
    id: 2,
    title: "UI/UX Dizayn Asoslari",
    author: "Jane Smith",
    category: "Dizayn",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=500&auto=format&fit=crop&q=60",
    description: "Foydalanuvchilarga qulay, chiroyli va zamonaviy interfeyslar loyihalashni noldan boshlab o'rganing.",
    content: "1-Bob: Foydalanuvchi Psixologiyasi. UI/UX dizaynda eng muhim qoida — foydalanuvchining ishini osonlashtirish. Dizayn faqat chiroyli vizual ko'rinish emas, balki elementlarning qanchalik to'g'ri joylashganligidir. Ranglar psixologiyasi va tipografika loyihaning muvaffaqiyatini belgilaydi...",
    pages: 310,
    language: "Inglizcha",
    rating: 4
  }
  // Qolgan pastdagi for loop ichiga ham avtomatik content qo'shib yuboramiz:
];


const extraCategories = ["Dasturlash", "Biznes", "Psixologiya", "Badiiy", "Tarix"];
const extraImages = [
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=500&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1463320360370-4658eb727a6c?w=500&auto=format&fit=crop&q=60"
];

for (let i = 27; i <= 65; i++) {
  const catIdx = i % extraCategories.length;
  BOOKS_DATA.push({
    id: i,
    title: `${extraCategories[catIdx]} Yo'nalishidagi Durdona Kitob №${i - 26}`,
    author: `Muallif Alisheriy ${i}`,
    category: extraCategories[catIdx],
    image: extraImages[catIdx],
    description: `Ushbu mukammal qo'llanma professional soha vakillari uchun maxsus tayyorlangan bo'lib, o'z ichiga eng sara ma'lumotlarni qamrab oladi.`,
    content: "Ushbu kitobning to'liq matni tez orada tizimga yuklanadi. Hozircha siz ushbu bo'limda platformaning yangi Reader funksiyasini sinab ko'rishingiz mumkin. Bilim olishdan to'xtamang!",
    pages: 200 + (i * 3),
    language: "O'zbekcha",
    rating: (i % 2 === 0) ? 5 : 4
  });
}