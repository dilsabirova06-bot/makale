import type { ArticleEnrichment } from './types';

export const ENRICHMENT_PART2: Record<string, ArticleEnrichment> = {
  'insan-beyni-nasil-calisir': {
    deepHeading: 'Nöral Ağlar ve Enerji Tüketimi',
    deepParagraphs: [
      'İnsan beyni ortalama 1,4 kilogram ağırlığındadır; yani vücut ağırlığımızın yalnızca yüzde 2’sini oluşturur. Buna rağmen dinlenme hâlinde bile vücudun toplam enerjisinin ve oksijeninin yaklaşık yüzde 20’sini tüketir. Bu olağanüstü tüketim, yaklaşık 86 milyar nöronun saniyede trilyonlarca elektrik ve kimyasal sinyal alışverişi yapmasından kaynaklanır.',
      'Her nöron komşularına sinaps adı verilen mikroskobik boşluklardan mesaj iletir. Bir beceriyi tekrar ettikçe ilgili sinaptik bağlantılar kalınlaşır ve miyelin kılıfıyla kaplanarak hızlanır; buna nöroplastisite denir. Bu nedenle yeni bir dil öğrenmek, enstrüman çalmak veya düzenli okumak beynin fiziksel bağlantısını hayat boyu genç ve esnek tutar.',
    ],
    stats: [
      { label: 'Nöron Sayısı', value: '86 Milyar' },
      { label: 'Enerji Payı', value: '%20 Oksijen' },
      { label: 'Sinyal Hızı', value: '120 m/sn' },
      { label: 'Ortalama Ağırlık', value: '1.4 kg' },
    ],
    sideArticle: {
      title: 'Acı Algısı Yok',
      body: 'Vücuttaki tüm acı sinyallerini işleyen organ beyin olduğu hâlde, beyin dokusunun kendisinde acı reseptörü bulunmaz.',
    },
    secondSideArticle: {
      title: 'Uyurken Temizlik',
      body: 'Beyindeki glifatik sistem özellikle derin uyku sırasında çalışarak gün içinde biriken metabolik atıkları yıkayıp temizler.',
    },
    observationTip: 'Her gün 10 dakika yeni bir konuda sesli okumak, beynin hem görme hem işitme hem de hafıza merkezlerini aynı anda aktive eder.',
  },
  'yapay-zeka-nedir-nasil-calisir': {
    deepHeading: 'Veriden Öğrenen Yapay Sinir Ağları',
    deepParagraphs: [
      'Geleneksel bilgisayar programları insanlar tarafından yazılmış kesin kuralları takip eder. Yapay zekânın modern dalı olan makine öğrenmesi ise bunun tersini yapar: modele milyonlarca örnek gösterilir ve model kendi matematiksel örüntülerini çıkararak tahmin yapmayı öğrenir. Bir kedi fotoğrafını tanımak için artık kural yazmak yerine binlerce kedi ve köpek fotoğrafı gösterilir.',
      'Bugünkü büyük dil ve görüntü modelleri insan beyninden esinlenen katmanlı yapay sinir ağlarıyla çalışır. İlk katmanlar kenar, renk veya harf gibi basit detayları yakalarken, derin katmanlar anlam, bağlam ve duygusal tonu birleştirir. Ancak yapay zekâ bir insan gibi bilinçli düşünmez; istatistiksel olarak en olası ve anlamlı yanıtı üretir.',
    ],
    stats: [
      { label: 'Öğrenme Yöntemi', value: 'Örüntü & Veri' },
      { label: 'Temel Mimari', value: 'Sinir Ağı' },
      { label: 'İlk Kavram Yılı', value: '1956' },
      { label: 'Kullanım Alanı', value: 'Tıp, Dil, Sanat' },
    ],
    sideArticle: {
      title: 'Tıpta Erken Teşhis',
      body: 'Yapay zekâ modelleri röntgen ve MRI görüntülerindeki mikroskobik değişimleri doktorların dikkatine sunarak erken teşhise önemli katkı sağlıyor.',
    },
    secondSideArticle: {
      title: 'Sorumlu Kullanım',
      body: 'Modeller bazen emin görünüp hatalı bilgi üretebilir; bu nedenle önemli verileri her zaman güvenilir kaynaklardan doğrulamak gerekir.',
    },
    observationTip: 'Telefonunuzdaki fotoğraf arama, harita rota önerileri ve anlık çeviri araçları günlük hayatta kullandığınız yapay zekâ örnekleridir.',
  },
  'internet-bilgileri-nasil-iletir': {
    deepHeading: 'Paket Anahtarlama ve Denizaltı Kabloları',
    deepParagraphs: [
      'Bir mesaj veya video gönderdiğinizde dosya tek parça hâlinde gitmez; önce “veri paketi” adı verilen küçük parçalara ayrılır. Her paketin üzerinde gönderen ve alıcı adresleri yazar. Bu paketler yönlendiricilerden (router) geçerek o an en az yoğun olan farklı yollardan ilerler ve alıcının cihazında ışık hızına yakın bir sürede yeniden doğru sırayla birleştirilir.',
      'Çoğu insan internetin yalnızca uydularla taşındığını düşünür; oysa kıtalar arası internet trafiğinin yüzde 98’inden fazlası okyanus tabanına döşenmiş ince fiber optik kablolardan akar. Saç teli kalınlığındaki bu cam liflerin içinden ışık darbeleri geçer ve bir mesajınız birkaç milisaniye içinde bir kıtadan diğerine ulaşır.',
    ],
    stats: [
      { label: 'Kablo Payı', value: '%98 Fiber' },
      { label: 'Toplam Uzunluk', value: '1.4 Milyon km' },
      { label: 'Işık Hızı (Camda)', value: '200.000 km/sn' },
      { label: 'Kullanıcı Sayısı', value: '5.4+ Milyar' },
    ],
    sideArticle: {
      title: 'Köpekbalıkları ve Kablolar',
      body: 'Denizaltı fiber kabloları elektrik alanına tepki veren köpekbalığı ısırıklarına ve gemi çapalarına karşı kalın çelik zırh katmanlarıyla kaplanır.',
    },
    secondSideArticle: {
      title: 'IP Adresi Nedir?',
      body: 'İnternete bağlanan her cihaza verilen sayısal posta adresidir; DNS sistemi ise kolay hatırladığımız site adlarını bu sayılara çevirir.',
    },
    observationTip: 'İki şehir arasındaki canlı görüntülü konuşmada hafif gecikme hissetmenizin nedeni ışığın bile fiziksel bir yolculuk süresine sahip olmasıdır.',
  },
  'robotlar-gelecekte-hayatimizi-nasil-degistirebilir': {
    deepHeading: 'Algılayıcılar, Karar Verme ve İş Birliği',
    deepParagraphs: [
      'Bir makineyi robot yapan temel üçlü şudur: çevreyi algılamak (sensör/kamera), veriyi işleyip karar vermek (yazılım/işlemci) ve fiziksel bir eylem gerçekleştirmek (motor/kol). Uzun yıllar yalnızca fabrikalarda güvenlik kafesleri arkasında çalışan robotlar, artık esnek algılayıcılar sayesinde insanlarla yan yana güvenle hareket edebilen “kobot”lara dönüşüyor.',
      'Gelecekte robotların insanları tamamen işsiz bırakmaktan ziyade tehlikeli, tekrarlayıcı ve yorucu görevleri üstlenmesi bekleniyor. Deprem enkazlarında arama-kurtarma yapan esnek robotlar, tarımda noktasal sulama yapan araçlar ve cerrahlara milimetrik hassasiyet sağlayan tıbbi kollar bu dönüşümün şimdiden görünen örnekleridir.',
    ],
    stats: [
      { label: 'Temel Üçlü', value: 'Algıla-Düşün-Yap' },
      { label: 'İlk Terim Yılı', value: '1920 (R.U.R.)' },
      { label: 'Cerrahi Hassasiyet', value: '< 1 mm' },
      { label: 'Mars Gezginleri', value: 'Perseverance' },
    ],
    sideArticle: {
      title: 'Kelimenin Kökeni',
      body: '“Robot” kelimesi Çek yazar Karel Čapek’in 1920 tarihli oyunundan gelir ve Slav dillerinde “ağır iş / emek” anlamına gelen “robota” kökünden türemiştir.',
    },
    secondSideArticle: {
      title: 'İnsan Dokunuşunun Değeri',
      body: 'Empati, yaratıcı sanat, ahlaki muhakeme ve özgün eğitim gibi insana özgü alanlar teknolojik ilerlemeyle birlikte daha da değerli hâle gelmektedir.',
    },
    observationTip: 'Evlerde kendi kendine harita çıkarıp temizlik yapan robot süpürgeler, modern algılama ve rota planlamanın günlük bir örneğidir.',
  },
  'uzayda-ses-duyulabilir-mi': {
    deepHeading: 'Titreşim, Madde ve Vakum Sessizliği',
    deepParagraphs: [
      'Ses aslında bir enerji dalgasıdır ve ilerlemek için mutlaka bir ortama — hava, su ya da katı bir maddeye — ihtiyaç duyar. Konuştuğumuzda ses tellerimiz havayı sıkıştırıp gevşetir; bu basınç dalgaları kulağımızın zarına ulaşıp onu titreştirir. Uzay boşluğu ise neredeyse kusursuz bir vakumdur; parçacıklar o kadar seyrektir ki titreşimi komşusuna aktaramaz.',
      'Bu nedenle bilim kurgu filmlerindeki patlama efektlerinin aksine, uzayda gerçek bir patlama çıplak kulakla mutlak sessizlik içinde gerçekleşir. Ancak astronotlar kasklarının içindeki hava sayesinde konuşabilir ve telsiz aracılığıyla (radyo dalgaları ışık gibi boşlukta ilerleyebilir) birbirleriyle iletişim kurabilirler.',
    ],
    stats: [
      { label: 'Hava Ses Hızı', value: '343 m/sn' },
      { label: 'Suda Ses Hızı', value: '1.480 m/sn' },
      { label: 'Uzay Ses Hızı', value: '0 m/sn' },
      { label: 'Radyo Hızı', value: '300.000 km/sn' },
    ],
    sideArticle: {
      title: 'Uzay “Sesleri” Nasıl Yapılıyor?',
      body: 'NASA’nın paylaştığı kara delik veya gezegen sesleri, aslında radyo ve plazma dalgalarının insan kulağının duyacağı frekansa dönüştürülmüş (sonifikasyon) hâlidir.',
    },
    secondSideArticle: {
      title: 'Kaskları Birbirine Değdirmek',
      body: 'Telsiz arızalanırsa iki astronot kask camlarını birbirine değdirerek titreşimin katı cam üzerinden iletilmesiyle konuşabilir.',
    },
    observationTip: 'Çelik bir korkuluğa hafifçe vurup kulağınızı metale yaklaştırdığınızda sesin katı maddede havadan katbekat hızlı ve net taşındığını fark edersiniz.',
  },
  'gunes-enerjisi-nasil-elektrige-donusur': {
    deepHeading: 'Fotovoltaik Etki ve Temiz Enerji Geleceği',
    deepParagraphs: [
      'Güneş panelleri yarı iletken bir madde olan silisyumdan yapılır. Güneş’ten gelen ışık parçacıkları (fotonlar) silisyum tabakasına çarptığında atomlardaki elektronları yerinden koparır. Panelin içindeki pozitif ve negatif katmanlar sayesinde bu serbest elektronlar tek bir yöne doğru akar; işte doğru akım (DC) elektriği bu şekilde doğar.',
      'Evlerde kullanılan cihazlar alternatif akım (AC) ile çalıştığı için üretilen enerji “invertör” adı verilen cihazla dönüştürülür. Dünyaya her bir saatte ulaşan güneş enerjisi, tüm insanlığın bir yılda tükettiği toplam enerjiden daha fazladır. Üstelik güneş panelleri çalışırken gürültü çıkarmaz ve sera gazı salmaz.',
    ],
    stats: [
      { label: 'Temel Malzeme', value: 'Silisyum' },
      { label: 'Panel Verimi', value: '%20–24' },
      { label: 'Işık Yolculuğu', value: '8 dk 20 sn' },
      { label: 'Panel Ömrü', value: '25–30 yıl' },
    ],
    sideArticle: {
      title: 'Çöl Potansiyeli',
      body: 'Sahra Çölü’nün yalnızca çok küçük bir bölümüne kurulacak yüksek verimli güneş santralleri, teorik olarak tüm Avrupa’nın elektriğini karşılayabilir.',
    },
    secondSideArticle: {
      title: 'Bulutlu Havada Çalışır mı?',
      body: 'Evet; güneş panelleri doğrudan sıcaklığa değil ışığa duyarlıdır. Serin ve açık kış günleri bazen kavurucu yaz öğlelerinden bile daha verimlidir.',
    },
    observationTip: 'Hesap makinenizin üst kısmındaki koyu renkli küçük cam şerit, aslında minyatür bir fotovoltaik güneş hücresidir.',
  },
  'elektrik-hayatimiza-nasil-girdi': {
    deepHeading: 'Keşiften Aydınlatılmış Şehirlere',
    deepParagraphs: [
      'Elektrik insan tarafından icat edilmedi; doğada şimşeklerde, statik kıvılcımlarda ve hatta kendi sinir sistemimizde hep vardı. 1800’de Alessandro Volta ilk pili yaptı, 1831’de Michael Faraday mıknatısla bobin arasında hareket yaratarak elektrik üretmeyi (indüksiyon) keşfetti. Bu keşif modern jeneratörlerin kapısını araladı.',
      '19. yüzyılın sonunda Thomas Edison’un pratik ampulü ve Nikola Tesla’nın alternatif akım (AC) sistemi sayesinde elektrik uzak şehir ve fabrikalara taşınabildi. Sokak lambalarının yanmasıyla insanlık tarih boyunca ilk kez gün batımından sonra da güvenle okuyup çalışmaya, üretmeye ve seyahat etmeye başladı.',
    ],
    stats: [
      { label: 'İlk Pil (Volta)', value: '1800' },
      { label: 'İndüksiyon (Faraday)', value: '1831' },
      { label: 'Ticari Ampul', value: '1879' },
      { label: 'AC İletim Çağı', value: '1890’lar' },
    ],
    sideArticle: {
      title: 'Kehribar ve “Elektrik”',
      body: '“Elektrik” sözcüğü Yunancada kehribar anlamına gelen “elektron” kelimesinden gelir; Eski Yunanlılar kehribarı yüne sürtünce tüy çektiğini fark etmişti.',
    },
    secondSideArticle: {
      title: 'Akımlar Savaşı',
      body: 'Edison’un doğru akımı kısa mesafelerde etkiliydi; Tesla’nın desteklediği alternatif akım ise yüksek voltajla kilometrelerce uzaktaki şehirlere kolayca taşındı.',
    },
    observationTip: 'Bir kazağı çıkarırken duyduğunuz hafif çıtırtılar ve küçük kıvılcımlar, doğadaki statik elektriğin minik örnekleridir.',
  },
  'telefonlar-nasil-calisir': {
    deepHeading: 'Radyo Dalgalarından Küresel Cep Ağına',
    deepParagraphs: [
      'Bir sesli arama yaptığınızda telefonun mikrofonu ses titreşimlerini elektrik sinyallerine, ardından 0 ve 1’lerden oluşan dijital verilere dönüştürür. Bu dijital paketler cihazın içindeki antenden görünmez radyo dalgaları hâlinde en yakın baz istasyonuna gönderilir. Baz istasyonları şehirleri bal peteği gibi altıgen “hücrelere” (cell) böler; “cep/hücresel telefon” adı buradan gelir.',
      'Ağ, sinyali fiber kablolarla karşıdaki kişinin bulunduğu bölgedeki baz istasyonuna aktarır ve alıcının telefon hoparlörü dijital veriyi yeniden tanıdık bir sese çevirir. Bugün elinizde taşıdığınız sıradan bir akıllı telefon, 1969’da Ay’a insan gönderen Apollo bilgisayarından milyonlarca kat daha güçlü bir işlem kapasitesine sahiptir.',
    ],
    stats: [
      { label: 'İlk Cep Telefonu', value: '1973 (1.1 kg)' },
      { label: 'Frekans Türü', value: 'Radyo Dalgası' },
      { label: 'İlk SMS Yılı', value: '1992' },
      { label: 'Hücre Şekli', value: 'Altıgen Ağ' },
    ],
    sideArticle: {
      title: 'Hareket Hâlinde Kopmayan Arama',
      body: 'Hızlı bir trende konuşurken telefonunuz bir baz istasyonundan diğerine milisaniyeler içinde devredilir (handoff); bu geçişi fark etmezsiniz bile.',
    },
    secondSideArticle: {
      title: 'Uçak Modu Neden Var?',
      body: 'Yüksekte telefonunuz onlarca uzak baz istasyonunu aynı anda tarayıp tam güçle sinyal arar; bu hem pili hızla bitirir hem radyo parazitini artırabilir.',
    },
    observationTip: 'Asansör ve kalın beton duvarlar radyo dalgalarını zayıflattığı için telefon sinyali bu ortamlarda aniden düşebilir.',
  },
  'insanlar-neden-unutur': {
    deepHeading: 'Unutmak Bir Kusur Değil, Akıllı Filtredir',
    deepParagraphs: [
      'Unutmayı çoğu zaman kötü bir şey gibi görürüz; oysa beynimiz her saniye milyonlarca duyu verisiyle karşılaşır. Geçen yıl salı günü öğlen ne yediğinizi hatırlamak yerine önemli kavramları ve yüzleri koruyabilmek için beynimiz kullanılmayan bilgileri nazikçe siler. Sinirbilimde buna “aktif unutma” denir.',
      'Alman psikolog Hermann Ebbinghaus 1885’te ünlü “Unutma Eğrisi”ni keşfetti: yeni öğrenilen bir bilginin büyük kısmı ilk 24 saatte hızla solmaya başlar. Ancak bu bilgiyi 1 gün, 3 gün ve 1 hafta sonra kısaca tekrar ederseniz eğri düzleşir ve bilgi kalıcı uzun süreli hafızaya yerleşir.',
    ],
    stats: [
      { label: 'Unutma Eğrisi', value: '1885' },
      { label: 'İlk Düşüş', value: '24 Saat' },
      { label: 'Aralıklı Tekrar', value: 'Kalıcı Hafıza' },
      { label: 'Kısa Hafıza', value: '4–7 Öğe' },
    ],
    sideArticle: {
      title: 'Duygular ve İzler',
      body: 'Büyük sevinç veya şaşkınlık yaratan anılar amigdala sayesinde çok daha derin izler bırakır ve yıllar sonra bile canlılığını korur.',
    },
    secondSideArticle: {
      title: 'Kapı Eşiği Etkisi',
      body: 'Bir odaya girince neden geldiğinizi unutmanızın sebebi, beynin mekân değişimini yeni bir “bölüm” açılışı gibi algılamasıdır.',
    },
    observationTip: 'Yeni öğrendiğiniz Türkçe kelimeleri tek seferde ezberlemek yerine birkaç gün aralıklarla cümle içinde okumak hatırlama oranını katlar.',
  },
  'uyku-neden-bu-kadar-onemlidir': {
    deepHeading: 'Uyku Evreleri ve Zihinsel Yenilenme',
    deepParagraphs: [
      'Uyku beynin kapandığı pasif bir dinlenme hâli değildir; aksine son derece yoğun bir bakım ve onarım sürecidir. Her gece yaklaşık 90 dakikalık döngüler hâlinde hafif uyku, derin uyku (NREM) ve rüya gördüğümüz REM evresi arasında gidip geliriz. Bir yetişkinin gecede ortalama 4–6 tam uyku döngüsü tamamlaması gerekir.',
      'Derin uyku sırasında büyüme hormonu salgılanır, kas dokuları onarılır ve bağışıklık sistemi güçlenir. REM uykusu ise gün içinde öğrendiğimiz yeni bilgileri düzenler, duygusal yaraları yatıştırır ve yaratıcı bağlantılar kurar. Yetersiz uyku yalnızca yorgunluk değil, dikkat dağınıklığı ve hafıza zayıflamasına da yol açar.',
    ],
    stats: [
      { label: 'Yetişkin İhtiyacı', value: '7–9 saat' },
      { label: 'Bir Döngü Süresi', value: '~90 dk' },
      { label: 'Gece Döngüleri', value: '4–6 Tur' },
      { label: 'Işık Etkisi', value: 'Melatonin' },
    ],
    sideArticle: {
      title: 'Mavi Işık ve Melatonin',
      body: 'Yatmadan önce parlak telefon ekranına bakmak, beyni hâlâ gündüz olduğuna ikna ederek uyku hormonu melatoninin salgılanmasını geciktirir.',
    },
    secondSideArticle: {
      title: 'Kısa Şekerleme Gücü',
      body: 'Öğleden sonra 15–20 dakikalık kısa bir dinlenme (power nap) derin uykuya düşmeden zihinsel tazelik ve odaklanma sağlar.',
    },
    observationTip: 'Her gün aynı saatte yatıp kalkmak ve yatak odasını serin, karanlık tutmak uyku kalitesini en hızlı artıran alışkanlıktır.',
  },
  'ruyalar-nasil-olusur': {
    deepHeading: 'Beynin Gece Tiyatrosu ve Yaratıcılık',
    deepParagraphs: [
      'İnsanların çoğu her gece 4 ila 6 farklı rüya görür; ancak uyandıktan sonraki ilk 5 dakika içinde bunların yüzde 90’ını unutur. Rüyaların en canlı ve hikâyemsi bölümü REM evresinde ortaya çıkar. Bu aşamada görsel ve duygusal beyin bölgeleri son derece aktifken, mantık ve zaman kontrolünden sorumlu prefrontal korteks dinlenir; bu yüzden rüyalardaki tuhaf sahneler o an normal görünür.',
      'Rüyaların kesin işlevi hâlâ araştırılmakla birlikte bilim insanları birkaç temel göreve dikkat çeker: gün içindeki anıları ayıklamak, duygusal stresi dengelemek ve tehlikeli durumları güvenli bir simülasyon ortamında prova etmek. AyrıcaREM sırasında iskelet kasları geçici olarak gevşetilir; böylece rüyada koşarken yataktan fırlamayız.',
    ],
    stats: [
      { label: 'Gecelik Rüya', value: '4–6 Rüya' },
      { label: 'Unutulan Oran', value: '%90 (5 dk)' },
      { label: 'Ömür Boyu Süre', value: '~6 yıl' },
      { label: 'En Yoğun Evre', value: 'REM' },
    ],
    sideArticle: {
      title: 'Tarihe Geçen Rüyalar',
      body: 'Periyodik tablonun fikrini şekillendiren Mendeleyev’den bazı ünlü bestecilere kadar pek çok yaratıcı kişi uyanır uyanmaz rüyasından ilham notları almıştır.',
    },
    secondSideArticle: {
      title: 'Lüsid (Bilinçli) Rüya',
      body: 'Bazı anlarda insan rüya gördüğünün farkına varır ve sahneyi sınırlı biçimde yönlendirebilir; buna bilinçli rüya adı verilir.',
    },
    observationTip: 'Rüyalarınızı hatırlamak istiyorsanız yatağınızın yanına küçük bir defter bırakın ve uyandığınız an kıpırdamadan aklınızda kalan ilk kareyi yazın.',
  },
  'muzik-beynimizi-nasil-etkiler': {
    deepHeading: 'Dopamin, Ritim ve Çoklu Beyin Aktivasyonu',
    deepParagraphs: [
      'Müzik dinlemek beyinde tek bir bölgeyi değil, neredeyse tüm ana ağları aynı anda harekete geçirir. İşitsel korteks sesleri analiz eder, motor korteks ritme ayak uydurur, amigdala duyguyu işler ve hipokampus eski anıları canlandırır. Sevdiğiniz bir melodi yükseldiğinde beyin ödül merkezi dopamin salgılayarak keyif ve huzur hissi yaratır.',
      'Bir enstrüman çalmak ise adeta beyin için tam vücut sporudur. Hem sağ hem sol yarımküreyi birbirine bağlayan korpus kallozum köprüsü müzisyenlerde belirgin biçimde güçlenir. Ayrıca yavaş tempolu (60–80 BPM) enstrümantal müzik, kalp atış hızını ve stres hormonu kortizolü düşürerek odaklanmayı kolaylaştırır.',
    ],
    stats: [
      { label: 'Ödül Kimyasalı', value: 'Dopamin' },
      { label: 'Sakin Tempo', value: '60–80 BPM' },
      { label: 'Stres Hormonu', value: 'Kortizol ↓' },
      { label: 'Hafıza Bağı', value: 'Çok Güçlü' },
    ],
    sideArticle: {
      title: 'Müzik ve Dil Bağı',
      body: 'Ritim ve ezgi duygusunu geliştiren çocuklar, yeni dillerdeki tonlama ve vurgu farklarını çok daha hızlı ayırt eder.',
    },
    secondSideArticle: {
      title: '“Kulak Kurdu” Neden Olur?',
      body: 'Bir şarkı parçasının zihinde sürekli dönmesine müziksel istemsiz bellek denir; genellikle beynin yarım kalan melodiyi tamamlama isteğinden doğar.',
    },
    observationTip: 'Okuma veya ders çalışma sırasında sözlü şarkılar yerine yumuşak enstrümantal müzik seçmek dil işlemleme merkezini yormaz.',
  },
  'hafizamizi-nasil-kullaniriz': {
    deepHeading: 'Üç Aşamalı Hafıza ve Kalıcı Kayıt',
    deepParagraphs: [
      'İnsan hafızası tek bir depo değil, üç aşamalı bir sistemdir. Duyusal hafıza gözünüzün gördüğü bir kareyi saniyenin kesri kadar tutar. Dikkat ettiğiniz bilgiler kısa süreli (çalışma) belleğe geçer; burada aynı anda ortalama 4 ila 7 öğe tutulabilir. Tekrar, anlamlandırma ve duygu bağı kurulan bilgiler ise uzun süreli hafızaya aktarılır.',
      'Belleğimizi güçlendirmenin en eski yöntemi “Hafıza Sarayı” (loci yöntemi) tekniğidir. Antik Yunan hatipleri ezberlemek istedikleri fikirleri zihinlerinde bildikleri bir evin odalarına yerleştirirdi. Görselleştirme ve hikâyeleştirme kullanıldığında beyin soyut bir listeye kıyasla çok daha fazla ayrıntıyı kolayca hatırlar.',
    ],
    stats: [
      { label: 'Aşama Sayısı', value: '3 Katman' },
      { label: 'Kısa Süre', value: '20–30 sn' },
      { label: 'Çalışma Kapasitesi', value: '4–7 Öğe' },
      { label: 'Güçlü Teknik', value: 'Hafıza Sarayı' },
    ],
    sideArticle: {
      title: 'Çizim Etkisi',
      body: 'Bir kelimeyi yalnızca okumak yerine küçük bir taslak veya şema çizerek not etmek hatırlama başarısını önemli ölçüde artırır.',
    },
    secondSideArticle: {
      title: 'Koku ve Anı',
      body: 'Koku alma merkezi beynin duygu ve hafıza bölgelerine doğrudan bağlıdır; eski bir kahve veya yağmur kokusu yıllar öncesine saniyede götürebilir.',
    },
    observationTip: 'Yeni öğrendiğiniz bir bilgiyi kendi cümlelerinizle bir başkasına anlatmak (Feynman tekniği) en etkili pekiştirme yollarından biridir.',
  },
  'insanlar-neden-guler': {
    deepHeading: 'Sosyal Bağ, Endorfin ve Bulaşıcı Kahkaha',
    deepParagraphs: [
      'Gülmenin çoğu zaman yalnızca fıkralardan kaynaklandığını sanırız; oysa araştırmalar kahkahaların yaklaşık yüzde 80’inin günlük sohbetlerdeki sıradan cümlelerden sonra ortaya çıktığını gösteriyor. Çünkü gülümsemek ve kahkaha atmak, her şeyden önce “güvendeyim, dostum ve seninle bağ kuruyorum” anlamına gelen evrensel bir sosyal işarettir.',
      'İçten bir kahkaha attığımızda yüzümüzde ve gövdemizde onlarca kas çalışır, solunum hızlanır ve kanımıza mutluluk veren endorfinler karışır. Aynı zamanda stres hormonu azalır ve ağrı eşiği geçici olarak yükselir. Beynimizdeki ayna nöronlar sayesinde yanımızdaki birinin kahkahasını duymak bize de istemsizce gülme isteği verir.',
    ],
    stats: [
      { label: 'Sosyal Oran', value: '%80 Sohbette' },
      { label: 'Mutluluk Etkisi', value: 'Endorfin ↑' },
      { label: 'Bulaşıcılık', value: 'Ayna Nöron' },
      { label: 'İlk Gülüş', value: '3–4 Aylık Bebek' },
    ],
    sideArticle: {
      title: 'Dünyada Aynı Dil',
      body: 'Kültürler ve diller birbirinden ne kadar farklı olursa olsun, içten bir kahkaha sesi yeryüzündeki tüm insanlar tarafından aynı neşeyle anlaşılır.',
    },
    secondSideArticle: {
      title: 'Stres Kalkanı',
      body: 'Düzenli gülmek ve mizah duygusunu korumak, zorlu dönemlerde duygusal dayanıklılığı ve ekip içi güveni belirgin biçimde artırır.',
    },
    observationTip: 'Yorgun bir günde birkaç dakikalığına sevdiğiniz kısa bir hikâye veya komik bir anıyı paylaşmak zihinsel gerginliği hızla çözer.',
  },
  'aliskanliklar-nasil-olusur': {
    deepHeading: 'İşaret – Rutin – Ödül Döngüsü',
    deepParagraphs: [
      'Günlük davranışlarımızın yaklaşık yüzde 40’ı bilinçli kararlardan değil, otomatikleşmiş alışkanlıklardan oluşur. Beynimiz enerji tasarrufu yapmak için tekrar eden eylemleri bilinçli düşünen alandan bazal gangliyon adlı derin bir merkeze devreder. Bu sayede diş fırçalarken ya da yürürken aynı anda başka düşüncelere odaklanabiliriz.',
      'Her alışkanlık üç parçalı bir döngüyle çalışır: bir işaret (tetikleyici), bir rutin (davranış) ve bir ödül (tatmin hissi). Kötü bir alışkanlığı kırmak için iradeyle sıfırdan savaşmak yerine aynı işarete daha sağlıklı bir rutin bağlamak çok daha etkilidir. Büyük hedefler yerine günde 5 dakikalık küçük adımlar kalıcı değişim yaratır.',
    ],
    stats: [
      { label: 'Günlük Pay', value: '~%40 Otomatik' },
      { label: 'Döngü Parçası', value: '3 Adım' },
      { label: 'Ortalama Süre', value: '66 Gün' },
      { label: 'Başarı Sırrı', value: 'Küçük Adım' },
    ],
    sideArticle: {
      title: '2 Dakika Kuralı',
      body: 'Yeni bir okuma alışkanlığına başlarken “her gün 1 saat okuyacağım” demek yerine “kitabı açıp en az 2 dakika okuyacağım” demek direnci kırar.',
    },
    secondSideArticle: {
      title: 'Çevre Tasarımı',
      body: 'Okuma kitabınızı yastığınızın yanına koymak, iyi bir alışkanlığın tetikleyicisini görünür kılmanın en basit ve etkili yoludur.',
    },
    observationTip: 'Mevcut bir alışkanlığınızın hemen arkasına yeni bir davranış ekleyin: “Sabah kahvemden sonra mutlaka bir makale okuyacağım.”',
  },
  'dil-ogrenmek-beynimizi-nasil-etkiler': {
    deepHeading: 'Çift Dillilik ve Bilişsel Esneklik',
    deepParagraphs: [
      'Yeni bir dil öğrenmek yalnızca kelime ezberlemek değildir; dünyayı yeni bir pencereden, yeni bir kültürün mantığıyla görmektir. İki veya daha fazla dil bilen kişilerin beyinlerinde dikkat kontrolü, planlama ve görevler arası geçiş yapma becerileri daha güçlü çalışır. Çünkü beyin iki dil aktifken her an doğru kelimeyi seçerek zihinsel egzersiz yapar.',
      'Üstelik bilimsel çalışmalar, düzenli olarak yabancı dil öğrenen yetişkinlerde hafızanın ilerleyen yaşlarda daha dirençli kaldığını göstermektedir. Türkçe ile Özbekçe gibi aynı dil ailesinden gelen akraba dilleri öğrenmek özellikle keyiflidir; ortak kökleri keşfetmek bağlantıları hızlandırır ve kalıcı öğrenme sağlar.',
    ],
    stats: [
      { label: 'Dünya Nüfusu', value: '%50+ Çift Dilli' },
      { label: 'Yaşayan Dil', value: '~7.000 Dil' },
      { label: 'Ortak Avantaj', value: 'Bilişsel Esneklik' },
      { label: 'Günlük Öneri', value: '10–15 dk' },
    ],
    sideArticle: {
      title: 'Akraba Dillerin Gücü',
      body: 'Türkçe ve Özbekçe yüzlerce ortak kelime ve benzer ek mantığına sahiptir; dikkatle okuduğunuzda tanıdık kökler size hızlı bir köprü kurar.',
    },
    secondSideArticle: {
      title: 'Bağlam İçinde Öğrenme',
      body: 'Kelimeleri tek başına liste olarak değil, ilginç bir makale ve gerçek cümle içinde görmek anlamı ve kullanımı kalıcı kılar.',
    },
    observationTip: 'Okuduğunuz her makaleden yalnızca 3 favori kelime seçip kendi günlük defterinize yazmak bile bir yılda 1.000’den fazla kelime kazandırır.',
  },
};
