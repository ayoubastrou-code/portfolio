// ✏️ عدّل هون بس.

const SITE = {
  name: 'Ayoub',
  headline: 'Video ads that *stop the scroll*.',   // الكلمات بين * * بتطلع بالبرتقالي المائل
  tagline: 'Product and brand video ads for Reels, TikTok and YouTube, with Arabic voice-over.',
  whatsapp: '212630172627', // نفس رقم Lumiclap. غيّره أو فضّيه ('') عشان يختفي الزر
  marquee: [],              // كلمات إضافية للشريط المتحرك (اختياري)
};

// كل فيديو سطر. بيقبل روابط عادية (watch?v=)، وقصيرة (youtu.be)، وشورتس (shorts/).
// الشورتس بتطلع طولية 9:16 لحالها، والباقي عرضي 16:9. لو بدك تجبر واحد طولي حط vertical: true
// client اختياري (اسم الزبون أو البراند).
const VIDEOS = [
  // { url: 'https://youtube.com/shorts/XXXXXXXXXXX', title: 'إعلان عطر', category: 'إعلانات منتجات', client: 'براند العطور' },
  // { url: 'https://www.youtube.com/watch?v=XXXXXXXXXXX', title: 'فيديو براند', category: 'يوتيوب' },
  {"url": "https://youtube.com/shorts/dWVUtXAc7b8", "title": "27 أكتوبر 2026", "category": "Reels"},
  {"url": "https://youtube.com/shorts/_eEkz7UlaFo", "title": "بطل من هذا الزمن", "category": "Reels"},
  {"url": "https://youtube.com/shorts/Bb1R_sfks-4", "title": "جزيرة الدكتور مورو", "category": "Reels"},
  {"url": "https://youtube.com/shorts/QsAdvtVMIjQ", "title": "الضحك الأحمر", "category": "Reels"},
  {"url": "https://youtube.com/shorts/AAaF3Hk1R7E", "title": "22 أكتوبر 2026", "category": "Reels"},
  {"url": "https://youtube.com/shorts/zET5Hee4b9g", "title": "حلم", "category": "Reels"},
  {"url": "https://www.youtube.com/watch?v=42Fj_bcEt14", "title": "حوكم لأنه لم يبكِ في جنازة أمه || الغريب – ألبير كامو", "category": "YouTube"},
  {"url": "https://www.youtube.com/watch?v=6ThYoJt5X9Q", "title": "حاكم العالم باسم دموع الأطفال || إيفان كرامازوف", "category": "YouTube"},
  {"url": "https://www.youtube.com/watch?v=Oi9wpO8JdVI", "title": "كان طيباً أكثر من اللازم… فسمّاه العالم أبلهاً || الأبله – دوستويفسكي", "category": "YouTube"},
  {"url": "https://www.youtube.com/watch?v=CFJ9CYFD0Rk", "title": "حارب طواحين الهواء ظناً أنها عمالقة… فمن المجنون حقاً؟ || دون كيشوت", "category": "YouTube"},
];
