import type { ArticleEnrichment } from './types';

export const ENRICHMENT_PART1: Record<string, ArticleEnrichment> = {
  'gokkusagi-nasil-olusur': {
    deepHeading: 'Kırılma, Çift Gökkuşağı ve Optiği',
    deepParagraphs: [
      'Güneş ışığı dışarıdan bakıldığında beyaz gibi görünse de aslında farklı dalga boylarından oluşan bir renk tayfıdır. Bir yağmur damlası havada sanıldığı gibi gözyaşı şeklinde değil, neredeyse kusursuz bir küre biçimindedir. Işık bu küresel damlaya girdiğinde yavaşlar ve kırılır (refraction); ardından damlanın iç arka yüzeyinden yansıyarak yeniden dışarı çıkar. Kırılma indisi ne kadar yüksekse gökkuşağı o kadar küçük oluşur; bu yüzden tuzlu su okyanuslarında görülen gökkuşakları tatlı su göllerindekinden daha dar bir yay çizer.',
      'Bazı nadir anlarda ışığın damla içinde iki kez yansıması sonucunda ikincil gökkuşağı belirir. Bu dış yay, birincil gökkuşağının yaklaşık 10 derece üzerinde yer alır ve daha soluktur; üstelik renkleri tam ters sıradadır: içte kırmızı, dışta ise mor bulunur. Gökkuşağı oluşabilmesi için Güneş’in ufkun 42 dereceden daha aşağısında olması gerekir; bu yüzden öğle sıcağında değil, genellikle sabah veya ikindi yağmurlarında görülür.',
    ],
    stats: [
      { label: 'Kırmızı Açı', value: '42°' },
      { label: 'Mor Açı', value: '40°' },
      { label: 'Rekor Süre (Taipei)', value: '9 saat' },
      { label: 'İkincil Yay Farkı', value: '+10°' },
    ],
    sideArticle: {
      title: 'Ay Gökkuşakları',
      body: 'Gündüz gökkuşaklarıyla aynı fiziksel süreçle oluşan ay gökkuşakları, Ay’dan yansıyan güneş ışığının yağmur veya sis damlacıklarından geçmesiyle doğar. Ay ışığı çok zayıf olduğu için insan gözü bu yayı genellikle soluk beyaz bir ışık kuşağı olarak algılar.',
    },
    secondSideArticle: {
      title: 'Gökkuşağı Bulutları',
      body: 'Kutup stratosfer bulutları, 14–26 km yükseklikte ve -78°C’nin altındaki sıcaklıklarda doğan veya batan Güneş ışığını dağıtarak büyüleyici bir “inci parlaklığı” görünümü oluşturur.',
    },
    observationTip: 'Güneş arkanızda ve gölge uzunluğunuz boyunuzdan fazlaysa, önünüzdeki yağmur perdesinde gökkuşağı yakalama şansınız en yüksektir.',
  },
  'gokyuzu-neden-mavidir': {
    deepHeading: 'Rayleigh Saçılması ve Gün Batımı Renkleri',
    deepParagraphs: [
      'Dünya atmosferi yaklaşık yüzde 78 azot ve yüzde 21 oksijen moleküllerinden oluşur. Güneş ışığı atmosfere girdiğinde bu görünmez gaz taneciklerine çarpar. Kısa dalga boyuna sahip mavi ve mor ışık, uzun dalga boylu kırmızı ve sarı ışığa kıyasla moleküller tarafından çok daha güçlü biçimde her yöne saçılır. Buna fizikte Rayleigh saçılması denir.',
      'Aslında mor ışık maviden bile daha fazla saçılır; ancak Güneş’in yaydığı mor enerji miktarı biraz daha azdır ve insan gözündeki koni hücreleri mavi renge daha duyarlıdır. Gün batımında ise Güneş ufka yaklaştığı için ışınlar atmosferde çok daha uzun bir yol kat eder. Mavi ışık bu yolculukta çoktan dağılmış olur ve gözümüze geriye kalan kızıl, turuncu ve altın tonlar ulaşır.',
    ],
    stats: [
      { label: 'Azot Oranı', value: '%78' },
      { label: 'Oksijen Oranı', value: '%21' },
      { label: 'Mavi Dalga Boyu', value: '~470 nm' },
      { label: 'Kırmızı Dalga Boyu', value: '~650 nm' },
    ],
    sideArticle: {
      title: 'Mars’ta Gökyüzü Ne Renk?',
      body: 'Mars’ın atmosferi çok incedir ve kırmızımsı demir oksit tozuyla doludur. Bu yüzden gündüzleri gökyüzü soluk şeftali-turuncu, gün batımlarında ise Güneş çevresi şaşırtıcı biçimde mavi görünür.',
    },
    secondSideArticle: {
      title: 'Uzay Neden Siyah?',
      body: 'Atmosferin dışında ışığı saçacak gaz molekülleri bulunmadığından, Güneş parlak biçimde parladığı hâlde uzay boşluğu tamamen karanlık görünür.',
    },
    observationTip: 'Havanın çok temiz olduğu yüksek dağ zirvelerinde atmosfer inceldiği için gökyüzünün mavisi çok daha koyu ve derin bir laciverte dönüşür.',
  },
  'simsek-ve-gok-gurultusu': {
    deepHeading: 'Elektrik Yükü Ayrışması ve Ses Hızı',
    deepParagraphs: [
      'Fırtına bulutları (kümülonimbus) içinde yükselen ve alçalan şiddetli hava akımları buz kristalleri ile su damlacıklarını sürekli çarpıştırır. Bu sürtünme sonucunda hafif pozitif yükler bulutun üst katmanlarına, ağır negatif yükler ise bulutun alt tabanına birikir. Bulutun altındaki bu yoğun negatif yük, yeryüzünde pozitif bir karşılık çeker.',
      'Yük farkı milyonlarca volta ulaştığında hava yalıtkanlığını kaybeder ve saniyenin küçük bir kesrinde dev bir elektrik boşalması gerçekleşir. Şimşek kanalı çevresindeki havayı yaklaşık 30.000 °C’ye, yani Güneş yüzeyinin beş katına kadar ısıtır. Ani genleşme dev bir şok dalgası yaratır; işte duyduğumuz gök gürültüsü bu patlayıcı hava genleşmesidir.',
    ],
    stats: [
      { label: 'Kanal Sıcaklığı', value: '30.000 °C' },
      { label: 'Voltaj Gücü', value: '100 Milyon V' },
      { label: 'Ses Hızı', value: '340 m/sn' },
      { label: 'Günlük Şimşek', value: '~8 Milyon' },
    ],
    sideArticle: {
      title: 'Mesafe Nasıl Hesaplanır?',
      body: 'Şimşek çaktığı an saniyeleri sayın ve gök gürültüsünü duyduğunuzda durun. Çıkan sayıyı 3’e bölerseniz fırtınanın sizden yaklaşık kaç kilometre uzakta olduğunu bulursunuz.',
    },
    secondSideArticle: {
      title: 'Isı Şimşeği Nedir?',
      body: 'Yaz gecelerinde sessizce parlayan şimşekler aslında sesini duyamayacağınız kadar (genellikle 20 km’den daha uzak) fırtınaların yansımasıdır.',
    },
    observationTip: 'Fırtına sırasında gök gürültüsü ile ışık arasındaki süre 30 saniyenin altındaysa güvenli bir kapalı mekâna geçmek en doğru karardır.',
  },
  'kar-taneleri-neden-farklidir': {
    deepHeading: 'Altıgen Kristaller ve Mikro İklim Yolculuğu',
    deepParagraphs: [
      'Her kar tanesi bulut içindeki mikroskobik bir toz, polen veya deniz tuzu zerresi etrafında doğar. Su buharı doğrudan sıvıya dönmeden donarak bu çekirdeğe yapışır. Su moleküllerinin hidrojen bağları birbirine 120 derecelik açılarla kenetlendiği için tüm kar kristalleri temelinde altıgen bir simetri taşır.',
      'Bir kristal buluttan yere düşerken sıcaklık ve nemin sürekli değiştiği farklı hava katmanlarından geçer. Küçük bir sıcaklık farkı bile — örneğin -2°C ile -15°C arası — kolların iğne, plaka ya da eğreltiotu biçiminde uzamasına neden olur. İki tanenin aynı rüzgâr, nem ve sıcaklık geçmişini birebir paylaşma olasılığı astronomik olarak sıfıra yakındır.',
    ],
    stats: [
      { label: 'Temel Simetri', value: '6 Kol' },
      { label: 'Düşüş Hızı', value: '1–2 m/sn' },
      { label: 'Ortalama Büyüklük', value: '2–5 mm' },
      { label: 'Hava Oranı', value: '%90 Hava' },
    ],
    sideArticle: {
      title: 'Kar Neden Beyaz Görünür?',
      body: 'Tek bir buz kristali aslında tamamen şeffaftır. Ancak milyonlarca kristal bir araya geldiğinde gelen güneş ışığını tüm renklerde eşit olarak yansıtıp saçtığı için bembeyaz görünür.',
    },
    secondSideArticle: {
      title: 'Sessiz Kar Geceleri',
      body: 'Taze karın içindeki sayısız hava boşluğu ses dalgalarını yutar; bu nedenle yoğun kar yağışından sonra sokaklar olağanüstü sessiz hissedilir.',
    },
    observationTip: 'Koyu renk bir kâğıt veya eldiveni birkaç dakika soğutup üzerine düşen tanelere büyüteçle bakarsanız altıgen geometrilerini çıplak gözle seçebilirsiniz.',
  },
  'volkanlar-nasil-patlar': {
    deepHeading: 'Levha Tektoniği ve Magma Türleri',
    deepParagraphs: [
      'Dünya’nın dış kabuğu dev yapboz parçaları gibi hareket eden tektonik levhalardan oluşur. Volkanların büyük çoğunluğu bu levhaların birbirinden ayrıldığı ya da çarpışıp birinin diğerinin altına daldığı sınırlarda yer alır. Pasifik Okyanusu çevresindeki “Ateş Çemberi” yeryüzündeki aktif yanardağların yaklaşık dörtte üçünü barındırır.',
      'Her yanardağ aynı şiddette patlamaz. Gaz oranı düşük ve akışkan bazaltik magma (Hawaii’de olduğu gibi) sakin lav nehirleri oluşturur. Buna karşılık silis bakımından zengin ve koyu kıvamlı magma gazları içine hapseder; basınç biriktiğinde ise tıpkı sallanmış bir gazoz şişesi gibi şiddetli kül ve gaz patlamalarına yol açar.',
    ],
    stats: [
      { label: 'Magma Sıcaklığı', value: '700–1200 °C' },
      { label: 'Aktif Yanardağ', value: '~1.500' },
      { label: 'Ateş Çemberi Payı', value: '%75' },
      { label: 'En Büyük Kalkan', value: 'Mauna Loa' },
    ],
    sideArticle: {
      title: 'Volkanik Toprakların Bereketi',
      body: 'Lav ve kül zamanla parçalandığında potasyum, magnezyum ve fosforca çok zengin topraklar oluşturur. İtalya ve Endonezya’daki verimli tarım alanları buna borçludur.',
    },
    secondSideArticle: {
      title: 'Süper Yanardağlar',
      body: 'Yellowstone gibi dev kalderalar klasik bir koni dağına benzemez; kilometrelerce genişlikteki çöküntülerin altında devasa magma odaları uyur.',
    },
    observationTip: 'Eriyen kaya parçacıklarının ani soğumasıyla oluşan süngertaşı (pomza), içindeki hava kabarcıkları yüzünden suyun üzerinde yüzebilen tek taştır.',
  },
  'depremler-nasil-meydana-gelir': {
    deepHeading: 'Fay Hatları ve Sismik Dalga Çeşitleri',
    deepParagraphs: [
      'Dünya’nın kabuğunu oluşturan levhalar yılda ortalama bir tırnak uzama hızıyla (2–10 cm) hareket eder. Bu levhaların buluştuğu kırık hatlarına fay denir. Kaya blokları sürtünme nedeniyle uzun yıllar birbirine takılı kalır ve yay gibi muazzam bir gerilim enerjisi biriktirir. Sürtünme sınırı aşıldığında bloklar aniden kayar ve bu enerji sismik dalgalar hâlinde yayılır.',
      'Deprem anında önce hızlı hareket eden P (birincil) dalgaları ulaşır ve zemini ileri-geri sıkıştırır. Hemen ardından gelen S (ikincil) dalgaları daha yavaş ama çok daha yıkıcıdır; zemini sağa-sola sallar. Günümüzdeki erken uyarı sistemleri hızlı ama hafif olan P dalgasını algılayıp yıkıcı S dalgasından saniyeler önce telefonlara bildirim gönderebilir.',
    ],
    stats: [
      { label: 'Levha Hızı', value: '2–10 cm/yıl' },
      { label: 'P Dalgası Hızı', value: '~6 km/sn' },
      { label: 'S Dalgası Hızı', value: '~3.5 km/sn' },
      { label: 'Günlük Sarsıntı', value: '50+ (Hissedilen)' },
    ],
    sideArticle: {
      title: 'Ölçek Farkı Nedir?',
      body: 'Deprem büyüklüğü logaritmiktir: 6 büyüklüğündeki bir deprem, 5 büyüklüğündeki depremden yaklaşık 32 kat daha fazla enerji açığa çıkarır.',
    },
    secondSideArticle: {
      title: 'Binalar Nasıl Korunur?',
      body: 'Modern sismik izolatörler, binayı temelinden esnek kauçuk ve çelik yastıklarla ayırarak yer sarsıntısının büyük bölümünü emer.',
    },
    observationTip: 'Yaşam üçgeni ve “Çök–Kapan–Tutun” hareketini önceden prova etmek, panik anında doğru refleks göstermenin en etkili yoludur.',
  },
  'okyanuslarin-derinliklerinde': {
    deepHeading: 'Basınç, Karanlık ve Biyolüminesans',
    deepParagraphs: [
      'Dünya yüzeyinin yüzde 71’ini kaplayan okyanusların ortalama derinliği 3.700 metredir. İlk 200 metrelik güneşli bölgeden sonra ışık hızla azalır ve 1.000 metrenin altında mutlak karanlık başlar. Mariana Çukuru’nun en derin noktası olan Challenger Deep yaklaşık 10.900 metredir; buradaki basınç, parmak ucunuza binen bir filin ağırlığına eşittir.',
      'Böylesine zorlu bir ortamda bile yaşam şaşırtıcı yollarla gelişmiştir. Derin deniz canlılarının yaklaşık dörtte üçü kendi ışığını kimyasal tepkimelerle üretir (biyolüminesans). Bu soğuk ışık av çekmek, düşmanı şaşırtmak ve eş bulmak için kullanılır. Ayrıca deniz tabanındaki hidrotermal bacalar güneş ışığı olmadan da sıcak su ve minerallerle zengin ekosistemler besler.',
    ],
    stats: [
      { label: 'En Derin Nokta', value: '10.900 m' },
      { label: 'Yüzey Payı', value: '%71 Su' },
      { label: 'Işık Sınırı', value: '200 m' },
      { label: 'Dip Sıcaklığı', value: '1–4 °C' },
    ],
    sideArticle: {
      title: 'Hidrotermal Bacalar',
      body: 'Okyanus tabanındaki çatlaklardan 400 °C’ye ulaşan mineral zengini sular fışkırır. Dev tüp kurtları ve kör karidesler güneşsiz bu bacaların çevresinde yaşar.',
    },
    secondSideArticle: {
      title: 'Keşfedilmemiş Dünya',
      body: 'Bilim insanları Ay yüzeyinin haritasını, Dünya’nın derin okyanus tabanlarının çoğundan daha yüksek çözünürlükte çıkarmış durumdadır.',
    },
    observationTip: 'Suda en hızlı kaybolan renk kırmızıdır; bu yüzden derin deniz balıklarının çoğu karanlıkta görünmez olmak için kırmızı renklidir.',
  },
  'kuzey-isiklari-nasil-olusur': {
    deepHeading: 'Güneş Fırtınaları ve Atmosfer Gazları',
    deepParagraphs: [
      'Güneş yalnızca ışık ve ısı yaymaz; sürekli olarak elektron ve protonlardan oluşan yüklü bir parçacık akışı (güneş rüzgârı) uzaya savurur. Dünya’nın demir-nikel çekirdeğinin ürettiği manyetik alan bu zararlı parçacıkları bir kalkan gibi saptırır; ancak bir kısmı manyetik alan çizgilerini izleyerek kuzey ve güney kutup halkalarına süzülür.',
      'Yüksek hızlı parçacıklar atmosferin 100 ila 300 kilometre yukarısında oksijen ve azot atomlarıyla çarpıştığında onlara enerji aktarır. Atomlar bu fazla enerjiyi ışık fotonları olarak geri verir. Yaklaşık 100 km yükseklikte oksijen yeşil, 200 km’nin üzerinde nadir kırmızı, azot molekülleri ise büyüleyici mor ve pembe renkler üretir.',
    ],
    stats: [
      { label: 'Oluşum Yüksekliği', value: '100–300 km' },
      { label: 'Rüzgâr Hızı', value: '400+ km/sn' },
      { label: 'En Sık Renk', value: 'Yeşil (O₂)' },
      { label: 'Güney Adı', value: 'Aurora Australis' },
    ],
    sideArticle: {
      title: 'Diğer Gezegenlerde Aurora',
      body: 'Jüpiter ve Satürn’de de Dünya’dakinden yüzlerce kat daha güçlü ve morötesi dalga boylarında parlayan dev kutup ışıkları gözlemlenmiştir.',
    },
    secondSideArticle: {
      title: 'Kp İndeksi Nedir?',
      body: 'Astronomlar jeomanyetik hareketliliği 0’dan 9’a kadar Kp ölçeğiyle ölçer; Kp 5 ve üzeri değerler aurora görme şansını büyük ölçüde artırır.',
    },
    observationTip: 'Aurora gözlemi için bulutsuz gökyüzü, dolunaydan uzak karanlık geceler ve kuzey ufkunun açık olması büyük avantaj sağlar.',
  },
  'kediler-de-ruya-gorur-mu': {
    deepHeading: 'Uyku Döngüsü ve Avcılık İçgüdüleri',
    deepParagraphs: [
      'Kediler günün ortalama 12 ila 16 saatini uyuyarak geçirir; bu da ömürlerinin yaklaşık üçte ikisine denk gelir. Ancak bu uykunun büyük bölümü her an sıçrayıp kaçmaya hazır oldukları hafif bir şekerlemedir. Derin uykuya daldıklarında ise tıpkı insanlar gibi REM (hızlı göz hareketi) evresine geçerler.',
      'Bilimsel beyin dalgası kayıtları, REM uykusu sırasında kedilerin beyin etkinliklerinin uyanıkken avlanma veya oyun oynama anlarındaki örüntülere çok benzediğini gösterir. Patilerin seğirmesi, bıyıkların titremesi ve hafif mırlama sesleri, kedinin o an hayali bir fareyi kovalıyor veya güneşli bir bahçede dolaşıyor olabileceğine işaret eder.',
    ],
    stats: [
      { label: 'Günlük Uyku', value: '12–16 saat' },
      { label: 'REM Payı', value: '~%25' },
      { label: 'Duyma Eşiği', value: '64 kHz' },
      { label: 'Göz Kasları', value: 'Hızlı Hareket' },
    ],
    sideArticle: {
      title: 'Yavru Kediler Daha Çok Rüya Görür',
      body: 'Yavru kediler yeni öğrendikleri denge ve hareket becerilerini beyinlerinde pekiştirdikleri için yetişkin kedilere oranla daha uzun REM uykusuna girer.',
    },
    secondSideArticle: {
      title: 'Rüya Sırasında Uyandırmayın',
      body: 'Derin rüyadan aniden uyandırılan bir kedi şaşırabilir ve istemsizce tırmalayabilir; nazikçe adını söylemek çok daha güvenlidir.',
    },
    observationTip: 'Kedinizin uyurken bıyıkları titreyip patileri küçük adımlar atıyorsa büyük ihtimalle canlı bir rüyanın içindedir.',
  },
  'ahtapotlarin-kac-kalbi-vardir': {
    deepHeading: 'Mavi Kan ve Dağıtık Sinir Sistemi',
    deepParagraphs: [
      'Ahtapotların iki tanesi solungaçlara kan pompalayan brankiyal kalp, bir tanesi ise oksijenlenmiş kanı tüm vücuda dağıtan sistemik kalp olmak üzere toplam üç kalbi vardır. İlginç biçimde ahtapot yüzerken büyük sistemik kalp geçici olarak durur; bu yüzden ahtapotlar yüzmek yerine deniz tabanında kollarıyla yürümeyi tercih eder.',
      'Kanlarının mavi olmasının nedeni insan kanındaki demir yerine bakır içeren hemosiyanin proteinini taşımalarıdır. Soğuk ve oksijeni az derin sularda hemosiyanin oksijeni hemoglobinden çok daha verimli tutar. Ayrıca yaklaşık 500 milyon nöronun üçte ikisi sekiz koluna dağıldığından, her kol çevreyi kendi başına hissedebilir ve problem çözebilir.',
    ],
    stats: [
      { label: 'Kalp Sayısı', value: '3 Kalp' },
      { label: 'Nöron Sayısı', value: '~500 Milyon' },
      { label: 'Kan Rengi', value: 'Mavi (Bakır)' },
      { label: 'Kamuflaj Süresi', value: '< 1 sn' },
    ],
    sideArticle: {
      title: 'Kavanoz Açan Zekâ',
      body: 'Laboratuvar gözlemlerinde ahtapotların vidalı kavanoz kapaklarını açabildiği, labirentlerden çıkabildiği ve basit aletleri (örneğin hindistancevizi kabuğunu) kullanabildiği kanıtlanmıştır.',
    },
    secondSideArticle: {
      title: 'Renk Körlüğü Paradoksu',
      body: 'Çoğu ahtapot gözleriyle renkleri göremediği hâlde, derilerindeki özel ışık algılayıcı proteinlerle çevre rengine kusursuz uyum sağlar.',
    },
    observationTip: 'Doğada bir mercan resifinde renk değiştirerek kaybolabilen canlıları fark etmek için şekil yerine göz hareketlerine dikkat edin.',
  },
  'arilar-dunyamiz-icin-neden-onemlidir': {
    deepHeading: 'Tozlaşma Ağı ve Kovan Matematiği',
    deepParagraphs: [
      'Dünyada tüketilen bitkisel gıdaların yaklaşık üçte biri, arılar başta olmak üzere tozlayıcı böceklerin çalışmasına bağlıdır. Bir işçi arı nektar toplamak için çiçekten çiçeğe konarken tüylü vücuduna yapışan polenleri diğer çiçeğe taşır; bu sayede elma, badem, kiraz, kabak ve kahve gibi sayısız ürün meyveye dönüşebilir.',
      'Bal arıları bir besin kaynağı keşfettiklerinde kovana dönüp ünlü “sallanma dansını” (waggle dance) yapar. Dansın açısı Güneş’e göre yönü, süresi ise kaynağın kovana uzaklığını gösterir. Üstelik petek gözlerinin kusursuz altıgen geometrisi, en az balmumu harcayarak en geniş depolama hacmini sağlayan matematiksel çözümdür.',
    ],
    stats: [
      { label: 'Günlük Çiçek', value: '1.000+ Ziyaret' },
      { label: 'Kanat Çırpma', value: '200 / sn' },
      { label: 'Gıda Payı', value: '~%33' },
      { label: 'Uçuş Menzili', value: '3–5 km' },
    ],
    sideArticle: {
      title: 'Bir Kaşık Bal İçin',
      body: 'Tek bir işçi arı tüm ömrü boyunca yalnızca bir çay kaşığının on ikide biri kadar bal üretebilir; bir kavanoz bal binlerce arının ortak emeğidir.',
    },
    secondSideArticle: {
      title: 'Morötesi Görme Yetisi',
      body: 'Arılar insan gözünün göremediği morötesi desenleri seçer; çiçeklerin merkezindeki “nektar rehberleri” onlara adeta iniş pisti gibi parlar.',
    },
    observationTip: 'Balkonunuza lavanta, kekik veya biberiye gibi yerli çiçekler dikerek mahallenizdeki tozlayıcı arılara değerli bir dinlenme noktası sunabilirsiniz.',
  },
  'yunuslar-nasil-iletisim-kurar': {
    deepHeading: 'Ekolokasyon ve İmza Islıkları',
    deepParagraphs: [
      'Yunuslar su altında hem ses hem de beden diliyle son derece zengin bir iletişim kurar. Bilim insanları her yunusun yaşamının ilk yılında kendine özgü bir “imza ıslığı” geliştirdiğini keşfetmiştir. Bu ıslık tıpkı bir insan adı gibi işlev görür; yunuslar birbirlerini isimleriyle çağırabilir ve ayrıldıklarında tekrar buluşabilir.',
      'Bulanık veya karanlık sularda ise ekolokasyon (sesle yer bulma) yeteneklerini kullanırlar. Alınlarındaki yağ dokusundan (melon) saniyede yüzlerce tıklama sesi yayarlar. Bu sesler bir balığa veya kayaya çarpıp geri döndüğünde, alt çenelerindeki hassas kemikler yankıyı beyne iletir ve yunus nesnenin mesafesini, büyüklüğünü ve hatta iç yapısını “görür”.',
    ],
    stats: [
      { label: 'Ekolokasyon Sesi', value: '1.000/sn' },
      { label: 'Islık Menzili', value: '20+ km' },
      { label: 'Beyin Özelliği', value: 'Yarı Uyku' },
      { label: 'Yüzme Hızı', value: '30–40 km/sa' },
    ],
    sideArticle: {
      title: 'Yarım Beyinle Uyumak',
      body: 'Yunuslar su altında boğulmadan nefes alabilmek için beyinlerinin bir yarısını uyuturken diğer yarısını uyanık tutar; buna tek yarımküreli uyku denir.',
    },
    secondSideArticle: {
      title: 'Ayna Farkındalığı',
      body: 'Aynada kendilerini tanıyabilen çok az hayvan türünden biri olan yunuslar, yüksek sosyal zekâ ve güçlü dayanışma sergiler.',
    },
    observationTip: 'Ses suda havadakinden yaklaşık 4,5 kat daha hızlı yayılır; bu nedenle deniz içi gürültü kirliliği yunusların yön bulmasını ciddi biçimde zorlaştırır.',
  },
  'karincalar-nasil-birlikte-calisir': {
    deepHeading: 'Feromon İzleri ve Süperorganizma',
    deepParagraphs: [
      'Bir karınca kolonisini tek tek bireyler yerine dev bir “süperorganizma” gibi düşünmek daha doğrudur. Kraliçe, işçi ve asker karıncalar arasında katı bir iş bölümü vardır. Kimin ne yapacağını merkezî bir lider değil, kimyasal kokular olan feromonlar ve anten dokunuşları belirler.',
      'Bir işçi karınca yiyecek bulduğunda yuvaya dönerken yere feromon bırakır. Diğer karıncalar bu kokuyu izleyip kısa yolu seçer; yiyecek bittiğinde iz yenilenmez ve koku hızla buharlaşır. Bu basit kural, milyonlarca karıncanın trafik sıkışmadan devasa besin ağları ve havalandırmalı yeraltı şehirleri kurmasını sağlar.',
    ],
    stats: [
      { label: 'Taşıma Gücü', value: '50× Ağırlık' },
      { label: 'Tür Sayısı', value: '12.000+' },
      { label: 'İki Mide', value: 'Biri Ortak' },
      { label: 'Yaşam (Kraliçe)', value: '15–20 yıl' },
    ],
    sideArticle: {
      title: 'Karınca Köprüleri',
      body: 'Bazı orman karıncaları bir su birikintisi veya boşlukla karşılaştığında bacaklarını birbirine kenetleyerek canlı bir asma köprü örer.',
    },
    secondSideArticle: {
      title: 'Mantar Çiftçileri',
      body: 'Yaprak kesici karıncalar taşıdıkları yaprakları yemez; yeraltı odalarında özel bir mantar türü yetiştirmek için gübre olarak kullanır.',
    },
    observationTip: 'Kaldırımda yürüyen karıncaların yoluna küçük bir ekmek kırıntısı koyarsanız dakikalar içinde nasıl organize olup taşıdıklarını izleyebilirsiniz.',
  },
  'baykuslar-neden-geceleri-aktiftir': {
    deepHeading: 'Sessiz Uçuş Mühendisliği ve Gece Görüşü',
    deepParagraphs: [
      'Baykuşlar gecenin kusursuz avcıları olmak üzere evrimleşmiştir. Büyük tüp biçimli gözleri ileriye bakar ve çok fazla ışık toplar; bu sayede ay ışığı bile yokken çevreyi seçebilirler. Göz küreleri yuvalarında dönemediği için boyunları 14 omurlu esnek bir yapıya sahiptir ve başlarını 270 derece çevirebilirler.',
      'Asıl sır ise kanat tüylerindedir. Bir baykuşun kanadının ön kenarı tıpkı küçük bir tarak gibi dişlidir; arka kenarındaki yumuşak saçaklar ise hava türbülansını parçalar. Bu yüzden diğer kuşlardan farklı olarak neredeyse sıfır ses çıkararak süzülürler. Asimetrik yerleşmiş kulakları da avın yerini karanlıkta santimetrik doğrulukla hesaplar.',
    ],
    stats: [
      { label: 'Baş Dönüşü', value: '270°' },
      { label: 'Boyun Omuru', value: '14 Adet' },
      { label: 'Uçuş Sesi', value: 'Neredeyse 0 dB' },
      { label: 'Kulak Yapısı', value: 'Asimetrik' },
    ],
    sideArticle: {
      title: 'Hızlı Trenlere İlham',
      body: 'Japon mühendisler hızlı trenlerin rüzgâr sesini azaltmak için baykuşların tarak biçimli kanat kenarlarından esinlenmiştir.',
    },
    secondSideArticle: {
      title: 'Neden Asimetrik Kulak?',
      body: 'Bir kulağın diğerinden biraz daha yüksekte olması, baykuşun sesin sadece sağdan-soldan değil, yukarıdan mı aşağıdan mı geldiğini de anlamasını sağlar.',
    },
    observationTip: 'Karanlıkta orman kenarında tiz ve tekrarlı “hu-hu” sesleri duyarsanız baykuşlar o bölgeyi diğer kuşlara bildiriyor demektir.',
  },
  'bukalemunlar-neden-renk-degistirir': {
    deepHeading: 'Nanokristal Hücreler ve Duygu Dili',
    deepParagraphs: [
      'Yaygın inanışın aksine bukalemunlar renk değiştirme yeteneklerini öncelikle arka plana saklanmak için değil, iletişim kurmak ve vücut ısılarını düzenlemek için kullanır. Erkek bir bukalemun rakibini korkutmak istediğinde parlak sarı ve kırmızılara bürünür; üşüdüğünde ise güneş ışığını daha iyi emmek için koyulaşır.',
      'Bu şaşırtıcı renk oyunu yalnızca boya pigmentlerinden kaynaklanmaz. Bukalemunun derisinin altında guanin adı verilen mikroskobik nanokristallerden oluşan bir katman bulunur. Hayvan bu kristallerin arasındaki mesafeyi gevşetip sıkıştırdığında yansıyan ışığın dalga boyu değişir ve yeşil deri saniyeler içinde turuncuya veya maviye döner.',
    ],
    stats: [
      { label: 'Renk Değişimi', value: '20 sn' },
      { label: 'Dil Hızı', value: '0.07 sn' },
      { label: 'Dil Uzunluğu', value: '2× Gövde' },
      { label: 'Göz Açısı', value: '360° Bağımsız' },
    ],
    sideArticle: {
      title: 'Aynı Anda İki Yön',
      body: 'Bukalemunun her iki gözü birbirinden tamamen bağımsız dönebilir; aynı anda hem arkasındaki dalı hem önündeki böceği izleyebilir.',
    },
    secondSideArticle: {
      title: 'Kıskaç Ayaklar',
      body: 'Parmakları ikişerli ve üçerli gruplar hâlinde birleşmiştir; bu yapı dalları tıpkı bir kerpeten gibi güvenle kavramasını sağlar.',
    },
    observationTip: 'Sabun köpüğündeki gökkuşağı parlaması da boya değil, tıpkı bukalemun derisi gibi ışığın ince katmanlardan yansımasıyla (yapısal renk) oluşur.',
  },
  'gocmen-kuslar-yollarini-nasil-bulur': {
    deepHeading: 'Manyetik Pusula, Yıldızlar ve Güneş',
    deepParagraphs: [
      'Her sonbahar ve ilkbahar milyarlarca göçmen kuş binlerce kilometrelik rotaları şaşırmadan uçar. Bunu tek bir duyuya değil, birden fazla doğal navigasyon sistemine borçludurlar. Gündüzleri Güneş’in gökyüzündeki konumunu biyolojik saatleriyle birleştirir, geceleri ise Kutup Yıldızı çevresindeki takımyıldızlardan yön tayin ederler.',
      'En şaşırtıcı özellikleri ise Dünya’nın manyetik alanını algılayabilmeleridir. Gözlerindeki kriptokrom adı verilen ışığa duyarlı proteinler sayesinde kuzey-güney yön çizgilerini adeta yarı saydam bir pusula katmanı gibi görebildikleri düşünülmektedir. Ayrıca dağ sıraları, kıyı şeritleri ve koku izleri de haritalarını tamamlar.',
    ],
    stats: [
      { label: 'Rekor Göç', value: '70.000 km/yıl' },
      { label: 'Uçuş Düzeni', value: 'V Şekli' },
      { label: 'Enerji Tasarrufu', value: '%20–30' },
      { label: 'Yükseklik', value: '8.000 m’ye kadar' },
    ],
    sideArticle: {
      title: 'Neden V Şeklinde Uçarlar?',
      body: 'Öndeki kuşun kanat ucundan oluşan yükselen hava akımı, arkasındaki kuşun daha az efor sarf ederek süzülmesini sağlar; lider kuş yorulunca yer değiştirir.',
    },
    secondSideArticle: {
      title: 'Kutup Sumrusu Rekoru',
      body: 'Kutup sumrusu her yıl Kuzey Kutbu ile Antarktika arasında gidip gelerek bir ömür boyunca Ay’a üç kez gidip gelecek kadar yol kateder.',
    },
    observationTip: 'İlkbahar ve sonbahar aylarında gün batımına yakın gökyüzüne baktığınızda V biçiminde süzülen leylek veya ördek sürülerine sıkça rastlayabilirsiniz.',
  },
};
