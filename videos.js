// ✏️ عدّل هون بس.

const SITE = {
  name: 'Ayoub',
  role: 'Video editor & ad creator',
  headline: 'Video ads that *stop the scroll*.',   // الكلمات بين * * بتطلع بالبرتقالي المائل
  tagline: 'Product ads, UGC, brand films and long-form edits, in Arabic and English. Built for Reels, TikTok and YouTube.',
  whatsapp: '212630172627', // فضّيه ('') عشان يختفي الزر
  hero: ['img/hero-01.jpg', 'img/hero-02.jpg', 'img/hero-03.jpg'], // صور البطاقات الثلاث فوق. فضّيها [] عشان ترجع صور أول 3 فيديوهات
  // الأقسام بالترتيب. category لازم يطابق category تبع الفيديو. title: الكلمات بين * * بتطلع بالبرتقالي
  sections: [
    { category: 'Brand Films', title: 'Brand *films*', note: 'Spec campaigns and awareness films, in English and Arabic.' },
    { category: 'Product Ads & UGC', title: 'Product ads & *UGC*', note: 'Direct-response ads for e-commerce brands: hooks, stories, testimonials.' },
    { category: 'AI Ads', title: 'AI-generated *ads*', note: 'Ads made with AI actors and scenes, from script to final cut.' },
    { category: 'Short-form & Reels', title: 'Short-form & *reels*', note: 'Fast edits for Reels, Shorts and TikTok.' },
    { category: 'Long-form & Podcast', title: 'Long-form & *podcast*', note: 'YouTube films, documentaries and podcast edits.' },
    { category: 'Publishing', title: 'Publishing *promos*', note: 'Book trailers and a marketing plan film for a publisher.' },
  ],
};

// كل فيديو سطر. url بيقبل:
//   - ملف من مجلد media (مثلاً media/xxx.mp4)، والصورة لازم تكون بنفس الاسم xxx.jpg
//   - يوتيوب (watch?v= و youtu.be و shorts/)
//   - درايف (file/d/...) مفتوح لأي حدا معه الرابط
// الفيديو بيطلع طولي 9:16. للعرضي حط vertical: false (شورتس يوتيوب طولية لحالها، ويوتيوب العادي عرضي).
// السطور اللي بتبدأ بـ // {"url": "media/...} مخفية لحد ما ينرفع مجلد media. امسح // من أولها عشان ترجع.
const VIDEOS = [
  // {"url": "media/got-milk-us.mp4", "title": "Got Milk? — US cut", "category": "Brand Films", "client": "Spec campaign"},
  // {"url": "media/got-milk-me.mp4", "title": "Got Milk? — Middle East cut", "category": "Brand Films", "client": "Spec campaign · Arabic"},
  // {"url": "media/meridian-real-estate.mp4", "title": "The Meridian — Real estate", "category": "Brand Films", "client": "Spec campaign"},
  // {"url": "media/smoking-us.mp4", "title": "Quit Smoking — US", "category": "Brand Films", "client": "Health awareness"},
  // {"url": "media/smoking-ar.mp4", "title": "Quit Smoking — Arabic", "category": "Brand Films", "client": "Health awareness · Arabic"},
  // {"url": "media/civela-ugc.mp4", "title": "Civela — UGC ad", "category": "Product Ads & UGC", "client": "Skincare"},
  // {"url": "media/heating-jacket.mp4", "title": "Heated jacket — cinematic", "category": "Product Ads & UGC", "client": "Apparel"},
  // {"url": "media/red-acv-before-after.mp4", "title": "Red apple cider — before & after", "category": "Product Ads & UGC", "client": "Supplement"},
  // {"url": "media/foot-patches-story.mp4", "title": "Foot patches — story ad", "category": "Product Ads & UGC", "client": "Wellness"},
  // {"url": "media/biody-story.mp4", "title": "Biody — story ad", "category": "Product Ads & UGC", "client": "Supplement"},
  // {"url": "media/acv-ugc.mp4", "title": "Apple cider vinegar — UGC", "category": "Product Ads & UGC", "client": "Supplement"},
  // {"url": "media/magnesium-athlete.mp4", "title": "Magnesium oil — the athlete", "category": "Product Ads & UGC", "client": "Wellness"},
  // {"url": "media/magnesium-doctor.mp4", "title": "Magnesium oil — the doctor", "category": "Product Ads & UGC", "client": "Wellness"},
  // {"url": "media/wrinkle-cream-38-58.mp4", "title": "Wrinkle cream — 38 or 58?", "category": "Product Ads & UGC", "client": "Skincare"},
  // {"url": "media/wrinkle-cream-salon.mp4", "title": "Wrinkle cream — the salon", "category": "Product Ads & UGC", "client": "Skincare"},
  // {"url": "media/wrinkle-pack-age.mp4", "title": "Anti-wrinkle pack — how old are you?", "category": "Product Ads & UGC", "client": "Skincare"},
  // {"url": "media/acv-gummies-doctor.mp4", "title": "ACV gummies — the doctor", "category": "Product Ads & UGC", "client": "Supplement"},
  // {"url": "media/youth-pack-raouf.mp4", "title": "Youth pack — Raouf & Maria", "category": "Product Ads & UGC", "client": "Skincare"},
  // {"url": "media/pump-plumber.mp4", "title": "Pump device — the plumber", "category": "Product Ads & UGC", "client": "Home"},
  // {"url": "media/blue-wizard.mp4", "title": "Blue Wizard drops", "category": "Product Ads & UGC", "client": "Wellness"},
  {"url": "https://drive.google.com/file/d/1uYdb01WVqQDZizbVlEe2vxiueqD9tJbc/view", "title": "Ad film 01", "category": "Product Ads & UGC", "vertical": true},
  {"url": "https://drive.google.com/file/d/1YxIDUC9cylV9Y1TEhlE_CwGQiahnkhvJ/view", "title": "Ultex ad", "category": "Product Ads & UGC", "vertical": true},
  {"url": "https://drive.google.com/file/d/1Nq4fhT_9sJ1jLupymq1_kbtnqlM2m0TN/view", "title": "Back pain relief", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1JaQ3vXMbJw8CcgvAyNSxduHPYaaped9i/view", "title": "Back pain relief II", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1XIu2ysxozVslte2Wu3dUiPOMrUedMRf9/view", "title": "Lower back pain", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1Rsw9pCMNGlo8wmwvVYKcghoNp7u9bmVF/view", "title": "Lower back pain II", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1Y_LLMyAFphW_tIx7XW9kNovjBEH-8St4/view", "title": "Lower back pain III", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1PRy4FjE-HupP1w_lz98xgvVg3LgXDexa/view", "title": "Slimming", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1Tph2JhFlE83vfyepYLrAlXEO_uCvmk0J/view", "title": "Foot patches", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1TasmGoGUpxjZGTNvWsqyZC1P6h8fwPZ0/view", "title": "Product spot", "category": "AI Ads", "vertical": true},
  {"url": "https://drive.google.com/file/d/1QocPW-BpSM5edg0uwxChBRr7tXTyj-Ja/view", "title": "Product reel", "category": "AI Ads", "vertical": true},
  // {"url": "media/gta-reel.mp4", "title": "GTA reel", "category": "Short-form & Reels", "client": "Gaming"},
  // {"url": "media/gta-reel-angry.mp4", "title": "GTA reel — angry cut", "category": "Short-form & Reels", "client": "Gaming"},
  // {"url": "media/racing-reel.mp4", "title": "Racing reel — 30s", "category": "Short-form & Reels", "client": "Gaming"},
  {"url": "https://youtube.com/shorts/dWVUtXAc7b8", "title": "27 أكتوبر 2026", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/_eEkz7UlaFo", "title": "بطل من هذا الزمن", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/Bb1R_sfks-4", "title": "جزيرة الدكتور مورو", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/QsAdvtVMIjQ", "title": "الضحك الأحمر", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/AAaF3Hk1R7E", "title": "22 أكتوبر 2026", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/zET5Hee4b9g", "title": "حلم", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/0kV6lrHOsWc", "title": "الكذبة", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/wvpQ53XAAUw", "title": "الحقيقة", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/insKzf1Wg0U", "title": "صورة دوريان غراي", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/qYr_-LL1LUs", "title": "العدو الوهمي", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/vpEibODhwwk", "title": "الإسم", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/izqOsEaWXjg", "title": "20 شتنبر 2026", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://youtube.com/shorts/FVEdq_X_emI", "title": "الرسالة", "category": "Short-form & Reels", "client": "pristivox · YouTube Shorts"},
  {"url": "https://drive.google.com/file/d/1eV9WmGFn1xSJ8FeieQMHMU0jzVCbqA1L/view", "title": "Reel 02", "category": "Short-form & Reels", "vertical": true, "client": "Short-form edit"},
  {"url": "https://drive.google.com/file/d/1qM06ryVS2wj_g5Q3_ShK22BSYFi-op8r/view", "title": "Reel 03", "category": "Short-form & Reels", "vertical": true, "client": "Short-form edit"},
  {"url": "https://drive.google.com/file/d/1BQsd6P8pvKQeqwYcSpdaVHmkUMQTJTEo/view", "title": "Reel 04", "category": "Short-form & Reels", "vertical": true, "client": "Short-form edit"},
  {"url": "https://drive.google.com/file/d/1SoEEz7duqo2mPOJ3DqQavIbcvh2iidoA/view", "title": "Reel 05", "category": "Short-form & Reels", "vertical": true, "client": "Short-form edit"},
  // {"url": "media/podcast-ai-story.mp4", "title": "Podcast edit — AI story", "category": "Long-form & Podcast", "client": "Creator", "vertical": false},
  // {"url": "media/american-memes.mp4", "title": "American memes compilation", "category": "Long-form & Podcast", "client": "Creator", "vertical": false},
  {"url": "https://www.youtube.com/watch?v=42Fj_bcEt14", "title": "حوكم لأنه لم يبكِ في جنازة أمه || الغريب – ألبير كامو", "category": "Long-form & Podcast", "client": "pristivox · literary film"},
  {"url": "https://www.youtube.com/watch?v=6ThYoJt5X9Q", "title": "حاكم العالم باسم دموع الأطفال || إيفان كرامازوف", "category": "Long-form & Podcast", "client": "pristivox · literary film"},
  {"url": "https://www.youtube.com/watch?v=Oi9wpO8JdVI", "title": "كان طيباً أكثر من اللازم… فسمّاه العالم أبلهاً || الأبله – دوستويفسكي", "category": "Long-form & Podcast", "client": "pristivox · literary film"},
  {"url": "https://www.youtube.com/watch?v=CFJ9CYFD0Rk", "title": "حارب طواحين الهواء ظناً أنها عمالقة… فمن المجنون حقاً؟ || دون كيشوت", "category": "Long-form & Podcast", "client": "pristivox · literary film"},
  {"url": "https://drive.google.com/file/d/1VFSbRQwjF0V83XncsNNHzHmtUfBDoAlb/view", "title": "Long-form YouTube video", "category": "Long-form & Podcast"},
  {"url": "https://drive.google.com/file/d/1dznAB8Nc6qH4w-mvdM6PdjEfdxc-1j4O/view", "title": "Documentary", "category": "Long-form & Podcast"},
  {"url": "https://drive.google.com/file/d/1gsHgfLEYmI717R89HnKeEZ3_Y9D8GgRu/view", "title": "Publisher promo 01", "category": "Publishing", "vertical": true, "client": "Publishing house"},
  {"url": "https://drive.google.com/file/d/14tteHqU0SL3lp3WiPCpXCgOp3kcsKrUs/view", "title": "Publisher plan", "category": "Publishing", "vertical": true, "client": "Publishing house"},
];
