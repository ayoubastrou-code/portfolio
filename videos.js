// ✏️ عدّل هون بس.

const SITE = {
  name: 'Ayoub',
  headline: 'Video ads that *stop the scroll*.',   // الكلمات بين * * بتطلع بالبرتقالي المائل
  tagline: 'Product and brand video ads for Reels, TikTok and YouTube, with Arabic voice-over.',
  whatsapp: '212630172627', // نفس رقم Lumiclap. غيّره أو فضّيه ('') عشان يختفي الزر
  hero: ['img/hero-01.jpg', 'img/hero-02.jpg', 'img/hero-03.jpg'], // صور البطاقات الثلاث فوق (عملناهم بـ Flow). فضّيها [] عشان ترجع صور أول 3 فيديوهات
  marquee: [],              // كلمات إضافية للشريط المتحرك (اختياري)
};

// كل فيديو سطر. بيقبل يوتيوب (watch?v= و youtu.be و shorts/) وروابط درايف (file/d/...) المفتوحة لأي حدا معه الرابط.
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
  {"url": "https://youtube.com/shorts/0kV6lrHOsWc", "title": "الكذبة", "category": "Reels"},
  {"url": "https://youtube.com/shorts/wvpQ53XAAUw", "title": "الحقيقة", "category": "Reels"},
  {"url": "https://youtube.com/shorts/insKzf1Wg0U", "title": "صورة دوريان غراي", "category": "Reels"},
  {"url": "https://youtube.com/shorts/qYr_-LL1LUs", "title": "العدو الوهمي", "category": "Reels"},
  {"url": "https://youtube.com/shorts/vpEibODhwwk", "title": "الإسم", "category": "Reels"},
  {"url": "https://youtube.com/shorts/izqOsEaWXjg", "title": "20 شتنبر 2026", "category": "Reels"},
  {"url": "https://youtube.com/shorts/FVEdq_X_emI", "title": "الرسالة", "category": "Reels"},
  {"url": "https://drive.google.com/file/d/1uYdb01WVqQDZizbVlEe2vxiueqD9tJbc/view", "title": "Ad film 01", "category": "Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1YxIDUC9cylV9Y1TEhlE_CwGQiahnkhvJ/view", "title": "Ultex ad", "category": "Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1Nq4fhT_9sJ1jLupymq1_kbtnqlM2m0TN/view", "title": "Back pain relief", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1JaQ3vXMbJw8CcgvAyNSxduHPYaaped9i/view", "title": "Back pain relief II", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1XIu2ysxozVslte2Wu3dUiPOMrUedMRf9/view", "title": "Lower back pain", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1Rsw9pCMNGlo8wmwvVYKcghoNp7u9bmVF/view", "title": "Lower back pain II", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1Y_LLMyAFphW_tIx7XW9kNovjBEH-8St4/view", "title": "Lower back pain III", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1PRy4FjE-HupP1w_lz98xgvVg3LgXDexa/view", "title": "Slimming", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1Tph2JhFlE83vfyepYLrAlXEO_uCvmk0J/view", "title": "Foot patches", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1TasmGoGUpxjZGTNvWsqyZC1P6h8fwPZ0/view", "title": "Product spot", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1QocPW-BpSM5edg0uwxChBRr7tXTyj-Ja/view", "title": "Product reel", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1gsHgfLEYmI717R89HnKeEZ3_Y9D8GgRu/view", "title": "Publisher promo 01", "category": "Publishing", "vertical": true},
  {"url": "https://drive.google.com/file/d/14tteHqU0SL3lp3WiPCpXCgOp3kcsKrUs/view", "title": "Publisher plan", "category": "Publishing", "vertical": true},
  {"url": "https://drive.google.com/file/d/1eV9WmGFn1xSJ8FeieQMHMU0jzVCbqA1L/view", "title": "Reel 02", "category": "Reels", "vertical": true},
  {"url": "https://drive.google.com/file/d/1qM06ryVS2wj_g5Q3_ShK22BSYFi-op8r/view", "title": "Reel 03", "category": "Reels", "vertical": true},
  {"url": "https://drive.google.com/file/d/1BQsd6P8pvKQeqwYcSpdaVHmkUMQTJTEo/view", "title": "Reel 04", "category": "Reels", "vertical": true},
  {"url": "https://drive.google.com/file/d/1SoEEz7duqo2mPOJ3DqQavIbcvh2iidoA/view", "title": "Reel 05", "category": "Reels", "vertical": true},
  {"url": "https://drive.google.com/file/d/1VFSbRQwjF0V83XncsNNHzHmtUfBDoAlb/view", "title": "Long-form YouTube video", "category": "YouTube"},
  {"url": "https://drive.google.com/file/d/1dznAB8Nc6qH4w-mvdM6PdjEfdxc-1j4O/view", "title": "Documentary", "category": "YouTube"},
];
