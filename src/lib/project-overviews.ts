// Project-specific details kept in parallel so both editions describe the same scope.
export const projectOverviews: Record<string, readonly [string, string]> = {
    "mahjong-tide": [
        "Clear layered boards by matching tiles with a four-slot tray. The Android game spans eight worlds and can be played offline. The trailer shows how the board, tray, score and combos work together during a round.",
        "تزيل القطع من ألواح متعددة الطبقات بمطابقتها ضمن صينية تتّسع لأربع قطع. تضم اللعبة ثمانية عوالم وتعمل دون اتصال. يوضح الفيديو كيف يتفاعل اللوح والصينية والنقاط والمطابقات المتتالية خلال الجولة.",
    ],
    "mahjong-tide-website": [
        "The site gives visitors a browser preview before they download the game. It includes rules, a how-to-play guide and localized pages, including Arabic and English.",
        "يتيح الموقع تجربة طريقة اللعب في المتصفح قبل تنزيل اللعبة. ويضم شرح القواعد ودليلًا للعب وصفحات بلغات متعددة تشمل العربية والإنجليزية.",
    ],
    "scanner-plus-x": [
        "The app brings scanning and document work into one flow. Capture papers, passports or whiteboards, keep the layout in a PDF or extract editable text with OCR, then use tools for signing, merging or compressing files.",
        "يجمع التطبيق المسح ومعالجة المستندات في خطوات مترابطة. صوّر الأوراق أو جواز السفر أو السبورة، واحفظ تنسيقها في PDF أو استخرج النص القابل للتحرير باستخدام OCR، ثم استخدم أدوات التوقيع أو الدمج أو الضغط.",
    ],
    "scanner-plus-x-website": [
        "I built the site to explain the Android app’s scanning and PDF workflows before installation. It includes localized support and privacy pages across six languages, with navigation that keeps visitors on the same type of page when they switch languages.",
        "طوّرت الموقع لشرح طريقة المسح والعمل مع ملفات PDF قبل تثبيت تطبيق أندرويد. يضم صفحات للدعم والخصوصية بست لغات، ويحافظ مبدّل اللغة على نوع الصفحة التي يتصفحها الزائر.",
    ],
    "brick-breaker-ball": [
        "Aim the cannon, launch a volley and use rebounds to clear brick formations. The published game focuses on Volley play, with themed worlds, obstacles, unlockable balls and items that change how you plan a shot. I worked on ball movement, touch controls and stage progression.",
        "صوّب المدفع وأطلق دفعة من الكرات واستفد من الارتداد لتكسير تشكيلات الطوب. تركز النسخة المنشورة على نمط Volley، وتضم عوالم وعوائق وكرات قابلة للفتح وعناصر تغيّر طريقة التخطيط للرمية. عملت على حركة الكرات والتحكم باللمس وتدرج المراحل.",
    ],
    "brick-breaker-ball-website": [
        "Visitors can browse the themed worlds, read the game rules, or try a small Volley preview. The bilingual site also includes a stage editor for exploring level layouts in the browser.",
        "يمكن للزائر تصفح العوالم وقراءة قواعد اللعبة أو تجربة نسخة مصغّرة من Volley. ويضم الموقع العربي والإنجليزي محررًا لاستكشاف تصميم المراحل من المتصفح.",
    ],
    "brick-breaker-ball-backend": [
        "The backend receives Google Play purchase notifications through Pub/Sub and supports purchase-event review in an authenticated dashboard. It stores event data in MongoDB and shares its deployment with the ForgePulse MCP gateway.",
        "تستقبل الخدمة إشعارات مشتريات Google Play عبر Pub/Sub، وتتيح مراجعة أحداث الشراء من لوحة تتطلب تسجيل الدخول. تُحفظ بيانات الأحداث في MongoDB، وتعمل بوابة ForgePulse MCP في الاستضافة نفسها.",
    ],
    "brick-breaker-mcp": [
        "The gateway brings Google Play, Firebase Analytics, Crashlytics, Google Cloud, AdMob and AdSense into an authorized MCP workflow. It supports reading operational data and diagnosing service connections. Supported write operations require separate OAuth permissions and explicit confirmation.",
        "تربط البوابة Google Play وFirebase Analytics وCrashlytics وGoogle Cloud وAdMob وAdSense بسير عمل مصرح به عبر MCP. تتيح قراءة بيانات التشغيل وتشخيص اتصالات الخدمات. وتتطلب عمليات الكتابة المدعومة صلاحيات OAuth مخصصة وتأكيدًا صريحًا.",
    ],
    "cinema-player": [
        "The player accepts local files and browser-compatible sources. It supports SRT and VTT subtitles, playback speed, quality selection, picture-in-picture and remembered playback progress.",
        "يشغّل المشغل الملفات المحلية والمصادر المتوافقة مع المتصفح. ويدعم ترجمات SRT وVTT والتحكم في سرعة التشغيل والجودة والصورة داخل صورة وحفظ موضع المشاهدة.",
    ],
    "any-movie-android": [
        "The public catalog is served from MongoDB, while each user’s library lives in Firebase and has a local copy. The app connects playback progress, ratings and watchlists to the user’s library and accesses TMDB through the server.",
        "يأتي الكتالوج العام من MongoDB، بينما تُحفظ مكتبة كل مستخدم في Firebase مع نسخة محلية. يربط التطبيق تقدم المشاهدة والتقييمات وقوائم المشاهدة بمكتبة المستخدم، ويصل إلى TMDB عبر الخادم.",
    ],
    "movies-search-server": [
        "The server handles movie discovery for client applications. It uses Gemini and Tavily in the search workflow and returns structured results the player can present to the viewer.",
        "يتولى الخادم البحث عن الأفلام نيابةً عن التطبيقات. يستخدم Gemini وTavily في مراحل البحث ويعيد نتائج منظّمة يستطيع المشغّل عرضها للمستخدم.",
    ],
    "hls-mongodb-backend": [
        "This Vercel service persists the HLS collector’s state in MongoDB and exposes a protected synchronization interface for its client.",
        "تحفظ هذه الخدمة على Vercel حالة أداة تجميع HLS في MongoDB، وتوفر واجهة مزامنة محمية للعميل الذي يتصل بها.",
    ],
    "quran-website": [
        "The reading interface organizes the Quran by surah and pairs Arabic text with recitation. Visitors can navigate directly to a surah and continue between reading and listening in the same interface.",
        "ترتّب واجهة القراءة القرآن حسب السور وتجمع النص العربي مع التلاوات. يمكن الانتقال مباشرة إلى السورة المطلوبة والتبديل بين القراءة والاستماع في الواجهة نفسها.",
    ],
    "quran-api": [
        "The API organizes Quran content for clients that need surah navigation, verse retrieval or recitation audio. The repository publishes data in JSON, CSV and SQLite, and the live documentation lets developers inspect example requests and responses.",
        "تنظّم واجهة البرمجة محتوى القرآن للتطبيقات التي تحتاج إلى تصفح السور واسترجاع الآيات أو تشغيل التلاوات. يوفّر المستودع البيانات بصيغ JSON وCSV وSQLite، وتتيح الوثائق المباشرة استعراض أمثلة للطلبات والاستجابات.",
    ],
    "mero-e-commerce": [
        "The storefront connects the product catalog to the cart and checkout. The admin interface covers product management, while Stripe handles the payment integration.",
        "يربط المتجر كتالوج المنتجات بالسلة وإتمام الطلب. وتتيح لوحة الإدارة إدارة المنتجات، مع دمج Stripe في خطوات الدفع.",
    ],
    collactions: [
        "Collactions organizes shared resources into collections that a team can browse and work on together. Its interface uses animated interactions alongside Firebase-backed team workflows.",
        "تنظّم Collactions الموارد المشتركة في مجموعات يستطيع الفريق تصفحها والعمل عليها معًا. تجمع الواجهة بين التفاعلات المتحركة وسير العمل الجماعي المدعوم بـ Firebase.",
    ],
    "amwaj-resorts": [
        "The resort site brings chalet details, photos, property policies and booking into one responsive experience for guests looking for accommodation in Amwaj.",
        "يجمع الموقع تفاصيل الشاليهات والصور وسياسات الإقامة والحجز في واجهة متجاوبة للضيوف الباحثين عن إقامة في أمواج.",
    ],
    almuadhin: [
        "The Android source uses Kotlin and Jetpack Compose. The project brings prayer times, Qibla direction, daily remembrances and the Hijri calendar together in one application.",
        "يستخدم مشروع أندرويد Kotlin وJetpack Compose. يجمع التطبيق مواعيد الصلاة واتجاه القبلة والأذكار والتقويم الهجري في واجهة واحدة.",
    ],
    "all-weather": [
        "The web app gathers current weather and forecast information in a responsive interface. The project combines a Next.js front end with forecast data from an API.",
        "يجمع تطبيق الويب بيانات الطقس الحالية والتوقعات في واجهة متجاوبة، ويعرض بيانات التوقعات القادمة من واجهة برمجة عبر Next.js.",
    ],
    "world-map-3d": [
        "The project combines a three-dimensional globe with address and place lookup, connecting interactive map exploration to Google map information.",
        "يجمع المشروع كرة أرضية ثلاثية الأبعاد مع البحث عن العناوين والأماكن، ويربط استكشاف الخريطة التفاعلية بمعلومات الخرائط من Google.",
    ],
    "dalily-bahrain": [
        "I used open data to build a searchable directory for finding places and shops in Bahrain. The website gives visitors a starting point when they know what they need and want to find a place that offers it.",
        "استخدمت البيانات المفتوحة لبناء دليل قابل للبحث عن الأماكن والمحلات في البحرين. يساعد الموقع الزائر على الانتقال من معرفة ما يحتاجه إلى العثور على المكان الذي يقدّمه.",
    ],
    "media-detector-pro": [
        "The browser extension identifies media available to the current page. The project website and source repository are separate entry points for exploring the tool.",
        "تتعرف إضافة المتصفح على الوسائط المتاحة في الصفحة الحالية. يتيح موقع المشروع ومستودع الكود طريقتين للاطلاع على الأداة.",
    ],
    "marbella-tan": [
        "The site presents the Marbella Tan brand and storefront through a responsive website. The gallery shows both the main presentation and the accompanying page view.",
        "يعرض الموقع هوية Marbella Tan ومتجرها في واجهة متجاوبة. يضم معرض المشروع صورة العرض الأساسية ولقطة للصفحة المرافقة.",
    ],
    "dream-interpretation": [
        "The project uses retrieval-augmented generation to look up relevant material before generating an Arabic response. The two screenshots show the entry screen and the fuller website layout.",
        "يستخدم المشروع التوليد المعزّز بالاسترجاع للبحث عن مواد مرتبطة بالنص قبل توليد إجابة عربية. تعرض الصورتان شاشة البداية وتصميم الموقع بصورة أشمل.",
    ],
    "scientific-calculator": [
        "The web calculator uses a scientific keypad inspired by handheld calculators, with common arithmetic and scientific functions available in the browser.",
        "تستخدم حاسبة الويب لوحة مفاتيح علمية مستوحاة من الحاسبات المحمولة، وتتيح العمليات الحسابية والدوال العلمية الشائعة من المتصفح.",
    ],
    "world-clock": [
        "The clock displays current time across time zones in one view. It is designed for comparing local times without switching between separate clock pages.",
        "تعرض الساعة الوقت الحالي عبر مناطق زمنية مختلفة في واجهة واحدة لمقارنة التوقيت المحلي دون التنقل بين صفحات منفصلة.",
    ],
    "ai-resume-builder": [
        "The project brings three outputs into one workflow: a CV, a portfolio website and a public profile. AI-assisted writing helps draft the content that goes into these outputs.",
        "يجمع المشروع ثلاثة مخرجات في سير عمل واحد: السيرة الذاتية وموقع عرض الأعمال والملف الشخصي العام. تساعد أدوات الكتابة بالذكاء الاصطناعي في إعداد مسودات المحتوى.",
    ],
    "guess-the-word": [
        "Guess the hidden English word one letter at a time. The game tracks remaining attempts and previously entered letters, provides a hint, and lets you start another round from the same screen.",
        "خمّن الكلمة الإنجليزية المخفية حرفًا بحرف. تعرض اللعبة عدد المحاولات المتبقية والحروف التي جرّبتها، وتقدّم تلميحًا وتتيح بدء جولة أخرى من الشاشة نفسها.",
    ],
    "law-office": [
        "The site gives the law office a dedicated presence under its own name, where visitors can learn about the practice and find its contact information.",
        "يقدّم الموقع حضورًا إلكترونيًا باسم المكتب، ويتيح للزائر الاطلاع على عمل المكتب والعثور على معلومات التواصل.",
    ],
    "pms-lite": [
        "The dashboard connects units, availability, bookings and expenses. It accepts iCal feeds for calendar synchronization and includes reports that organize booking income and property costs.",
        "تجمع لوحة التحكم بين الوحدات والتوفر والحجوزات والمصروفات. تستقبل خلاصات iCal لمزامنة التقويم، وتضم تقارير لتنظيم إيرادات الحجوزات وتكاليف العقارات.",
    ],
    "chat-ui": [
        "The conversation interface is the focus of this project. The screenshot shows the visual layout, and the live page lets you explore the interface directly.",
        "تتمحور فكرة المشروع حول واجهة المحادثة. توضّح الصورة توزيع عناصرها، ويمكن استكشاف الواجهة من الموقع المباشر.",
    ],
};
