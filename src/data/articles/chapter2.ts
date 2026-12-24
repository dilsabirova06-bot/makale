import type { Article } from '../../types/book';
import { BOOK_ASSETS } from '../assets';

export const CHAPTER_2_ARTICLES: Article[] = [
  {
    id: 'kediler-de-ruya-gorur-mu',
    number: 9,
    chapterId: 'hayvanlar-dunyasi',
    title: 'Kediler de Rüya Görür mü?',
    subtitle: 'Uyuyan bir kedinin titreyen patileri ve kıpırdayan bıyıkları, zihninin o sırada küçük bir macera yaşadığını fısıldar.',
    level: 'B1',
    readTime: 4,
    pageNumber: 60,
    visualKey: 'cat-dream',
    figureCaption: 'Şekil 2.1 — Derin uyku ve REM evresi boyunca memelilerde görülen beyin aktivitesi.',
    sections: [
      {
        heading: 'Uykunun En Hareketli Evresi',
        paragraphs: [
          'Koltukta kıvrılıp uyuyan bir kediyi birkaç dakika izlerseniz ilginç hareketler fark edersiniz. Kulağı birden oynar, bıyıkları hafifçe titrer, patileri sanki görünmez bir fareyi kovalıyormuş gibi seğirir. Bilim insanları bu davranışların rüyalarla doğrudan ilişkili olduğunu belirtiyor.',
          'Tıpkı insanlar gibi kediler de uyku sırasında REM adı verilen hızlı göz hareketi evresine girer. Bu evrede vücut kasları neredeyse tamamen dinlenirken beyin son derece aktif çalışır. İnsanların en canlı rüyalarını bu aşamada gördüğünü biliyoruz.'
        ]
      },
      {
        heading: 'Kediler Rüyalarında Neler Görür?',
        paragraphs: [
          'Kedilerin rüyalarını doğrudan izleyemiyoruz ama ünlü sinirbilimci Michel Jouvet’nin çalışmaları önemli ipuçları verdi. Jouvet, REM evresindeki kedilerin beyin sinyallerini incelediğinde onların uyanıkken yaptıkları avlanma, tırmanma ve oyun oynama hareketlerine benzer refleksler sergilediğini gözlemledi.',
          'Bu yüzden uzmanlar kedilerin rüyalarında genellikle gün içinde yaşadıkları olayları yeniden işlediğini düşünüyor. Bahçede gördükleri bir kuş, güneşli bir pencere kenarı ya da sahibinin elindeki bir oyuncak rüyalarının başrolünde olabilir.'
        ]
      },
      {
        heading: 'Uzun Uykunun Gerçek Amacı',
        paragraphs: [
          'Yetişkin bir kedi gününün yaklaşık 12 ila 16 saatini uyuyarak geçirir. Ancak bu sürenin büyük kısmı hafif uyku hâlidir; tehlikeyi anında fark etmek için kulakları hep uyanıktır. Yavru ve yaşlı kedilerde ise uyku süresi 18 saate kadar çıkabilir.',
          'Uyku yalnızca dinlenmek için değildir; kedinin öğrendiği hareketleri hafızasına yerleştirmesini sağlar. Bir dahaki sefere kedinizi hafifçe mırıldanırken ya da patisi kıpırdarken gördüğünüzde onu uyandırmayın; belki de rüyasında çok mutlu bir avın peşindedir.'
        ]
      }
    ],
    quote: 'Kıvrılıp uyuyan bir kedi, evin en sessiz saatinde kendi gizli ormanında dolaşan bir gezgindir.',
    didYouKnow: [
      'Yavru kediler, yetişkin kedilere göre çok daha fazla REM uykusu yaşar; bu dönem beyin gelişimi için kritiktir.',
      'Kedilerin uyku sırasında mırıldanması hem kendi rahatlamaları hem de dokuların iyileşmesiyle ilişkilendirilir.',
      'Kediler yalnızca karanlıkta değil, gün içinde birçok kısa şekerleme yaparak enerjilerini dengeler.'
    ],
    vocabulary: [
      { word: 'seğirmek', uzbek: 'pirpiramoq, tortishmoq', example: 'Kedinin patileri derin uykudayken hafifçe seğirdi.', level: 'C1' },
      { word: 'ipucu', uzbek: 'ishora, kalit ma’lumot', example: 'Bu araştırma hayvanların uykusu hakkında önemli ipuçları sunuyor.', level: 'B1' },
      { word: 'evresi', uzbek: 'bosqichi, davri', example: 'REM uykusu rüyaların en yoğun görüldüğü evredir.', level: 'B2' },
      { word: 'kovalamak', uzbek: 'quvlamoq', example: 'Yavru kedi bahçedeki sarı kelebeği neşeyle kovaladı.', level: 'B1' },
      { word: 'yeniden işlemek', uzbek: 'qayta ishlamoq', example: 'Beyin uyku sırasında günün anılarını yeniden işler.', level: 'B2' },
      { word: 'başrol', uzbek: 'bosh rol', example: 'Kedinin rüyasında pencereye konan kuş başrolde olabilir.', level: 'B2' },
      { word: 'şekerleme', uzbek: 'qisqa uyqu, mudrash', example: 'Öğle yemeğinden sonra on dakikalık bir şekerleme iyi gelir.', level: 'B2' },
      { word: 'mırıldanmak', uzbek: 'xirillamoq (mushukning ovozi)', example: 'Kedi güneşli halının üzerinde keyifle mırıldandı.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Kedilerin rüya gördüğünü düşündüren en önemli uyku evresi hangisidir?',
        options: ['Kısa nefes evresi', 'REM evresi', 'Kış uykusu', 'Hafif uyanıklık'],
        correctIndex: 1,
        explanation: 'Hızlı göz hareketlerinin olduğu REM evresinde beyin çok aktiftir ve rüyalar görülür.'
      },
      {
        question: 'Yetişkin bir kedi günde ortalama kaç saat uyur?',
        options: ['2–4 saat', '6–8 saat', '12–16 saat', '22–24 saat'],
        correctIndex: 2,
        explanation: 'Yetişkin kediler günün yaklaşık 12 ila 16 saatini uyuyarak geçirir.'
      },
      {
        question: 'Michel Jouvet’nin çalışmalarına göre kediler rüyalarında muhtemelen ne yapar?',
        options: ['Matematik çözer', 'Günlük avlanma ve oyun anılarını yeniden yaşar', 'Geleceği tahmin eder', 'Hiçbir hareket hissetmez'],
        correctIndex: 1,
        explanation: 'Gözlenen refleksler kedilerin uyanıkken yaptıkları avlanma ve oyun davranışlarına benzer.'
      },
      {
        question: 'Kedilerin uykusunun büyük bölümünün hafif uyku olmasının sebebi nedir?',
        options: ['Gözlerini kapatamamaları', 'Tehlikeyi hızla fark etmeye hazır olmaları', 'Çok sık acıkmaları', 'Sadece ayakta uyuyabilmeleri'],
        correctIndex: 1,
        explanation: 'Avcı doğaları nedeniyle çevrelerindeki seslere hızla tepki verebilmek için hafif uyurlar.'
      },
      {
        question: 'Yavru kediler neden yetişkinlerden daha fazla REM uykusu uyur?',
        options: ['Hızlı beyin gelişimi için', 'Tüyleri daha kısa olduğu için', 'Daha az oyun oynadıkları için', 'Karanlıktan korktukları için'],
        correctIndex: 0,
        explanation: 'Erken yaşlarda sinir sistemi hızla geliştiğinden REM uykusu öğrenmeye katkı sağlar.'
      }
    ]
  },
  {
    id: 'ahtapotlarin-kac-kalbi-vardir',
    number: 10,
    chapterId: 'hayvanlar-dunyasi',
    title: 'Ahtapotların Kaç Kalbi Vardır?',
    subtitle: 'Mavi kanı, üç kalbi ve sekiz bağımsız koluyla ahtapot denizlerin en sıra dışı zekâlarından biridir.',
    level: 'B1',
    readTime: 4,
    pageNumber: 64,
    visualKey: 'octopus',
    figureCaption: 'Şekil 2.2 — Ahtapotun solungaçlara ve vücuda kan pompalayan üç kalp sistemi.',
    sections: [
      {
        heading: 'Üç Kalp, Tek Bir Olağanüstü Vücut',
        paragraphs: [
          'Denizlerin en büyüleyici canlılarından biri olan ahtapotlar, adeta başka bir gezegenden gelmiş gibi farklı bir biyolojiye sahiptir. İnsanların tek bir kalbi varken ahtapotların tam üç kalbi bulunur. Bu üç kalbin her birinin çok özel bir görevi vardır.',
          'İki küçük kalp kanı solungaçlara pompalayarak oksijen almasını sağlar. Ortadaki daha büyük ana kalp ise oksijenlenmiş kanı vücudun geri kalanına ve kollara gönderir. İlginç biçimde ahtapot hızlıca yüzerken ana kalp kısa süreliğine durur; bu yüzden ahtapotlar yüzmek yerine deniz tabanında yürümeyi tercih eder.'
        ]
      },
      {
        heading: 'Neden Kanları Mavidir?',
        paragraphs: [
          'İnsan kanının kırmızı olmasının sebebi oksijen taşıyan hemoglobin proteininin demir içermesidir. Ahtapotlarda ise hemosiyanin adı verilen farklı bir protein bulunur. Bu protein demir yerine bakır içerdiği için oksijenle birleştiğinde mavi renk alır.',
          'Bu özel yapı ahtapotun soğuk ve oksijen bakımından fakir derin sularda bile rahatça hayatta kalmasına yardımcı olur. Mavi kan, zorlu deniz ortamında demire dayalı kandan daha verimli çalışır.'
        ]
      },
      {
        heading: 'Sekiz Kol, Dağıtılmış Bir Zekâ',
        paragraphs: [
          'Ahtapotların nöronlarının yaklaşık üçte ikisi merkezi beyinde değil, sekiz kolunda dağılmış hâldedir. Bu demek oluyor ki bir kol tek başına etrafı yoklayabilir, tat alabilir ve küçük kararlar verebilir. Ayrıca ahtapotlar renklerini ve deri dokularını saniyenin altında değiştirerek mükemmel biçimde saklanabilir.'
        ]
      }
    ],
    quote: 'Ahtapot, zekânın tek bir biçimi olmadığını kanıtlayan okyanusun sessiz dehasıdır.',
    didYouKnow: [
      'Ahtapotlar sıkıştıkları dar bir kavanozun kapağını içeriden ya da dışarıdan döndürerek açabilecek kadar zekidir.',
      'Kafatasları olmadığı için sert gagaları geçebildiği her dar delikten bütün vücutlarını sığdırabilirler.',
      'Tehlike anında koyu bir mürekkep bulutu salarak düşmanlarının görüşünü kapatırlar.'
    ],
    vocabulary: [
      { word: 'solungaç', uzbek: 'jabra', example: 'Balıklar ve ahtapotlar solungaçlarıyla suda nefes alır.', level: 'B2' },
      { word: 'pompalamak', uzbek: 'haydamoq (qonni/suvni)', example: 'Kalp gün boyunca vücudumuza litrelerce kan pompalar.', level: 'B1' },
      { word: 'biyoloji', uzbek: 'biologiya', example: 'Deniz canlılarının biyolojisi araştırmacıları hep şaşırtır.', level: 'B1' },
      { word: 'yoklamak', uzbek: 'paypaslab tekshirmoq', example: 'Ahtapot kollarıyla taşın altındaki boşluğu dikkatle yokladı.', level: 'B2' },
      { word: 'saklanmak', uzbek: 'yashirinmoq', example: 'Renk değiştiren canlılar kayaların arasında kolayca saklanır.', level: 'B1' },
      { word: 'sıra dışı', uzbek: 'g‘ayrioddiy, o‘zgacha', example: 'Bu müzede dünyanın en sıra dışı fosilleri sergileniyor.', level: 'B2' },
      { word: 'doku', uzbek: 'to‘qima, yuza tuzilishi', example: 'Ahtapot derisinin dokusunu kum ya da kayaya benzetebilir.', level: 'B2' },
      { word: 'sığdırmak', uzbek: 'sig‘dirmoq', example: 'Esnek vücutlu hayvan daracık kabuğa kendini sığdırdı.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Bir ahtapotun kaç tane kalbi vardır?',
        options: ['Bir', 'İki', 'Üç', 'Sekiz'],
        correctIndex: 2,
        explanation: 'İkisi solungaçlara, biri vücuda kan pompalayan toplam üç kalbi bulunur.'
      },
      {
        question: 'Ahtapot kanının mavi olmasının sebebi hangi elementtir?',
        options: ['Demir', 'Bakır', 'Altın', 'Gümüş'],
        correctIndex: 1,
        explanation: 'Hemosiyanin proteini bakır içerdiği için oksijenle birleşince mavi görünür.'
      },
      {
        question: 'Ahtapotlar neden genellikle yüzmek yerine deniz tabanında yürür?',
        options: ['Yüzgeçleri olmadığı için', 'Hızlı yüzerken ana kalpleri durduğu için', 'Sudan korktukları için', 'Çok ağır oldukları için'],
        correctIndex: 1,
        explanation: 'Yüzme sırasında ana kalpleri geçici olarak durur ve çabuk yorulurlar.'
      },
      {
        question: 'Ahtapotun nöronlarının yaklaşık üçte ikisi nerede bulunur?',
        options: ['Yalnızca gözlerinde', 'Sekiz kolunda', 'Kuyruğunda', 'Solungaçlarında'],
        correctIndex: 1,
        explanation: 'Sinir hücrelerinin büyük bölümü kollarında yer aldığından kollar bağımsız algılayabilir.'
      },
      {
        question: 'Ahtapotun dar aralıklardan geçebilmesini ne sağlar?',
        options: ['Kafatasının ve kemiklerinin olmaması', 'Vücudunun su çekmesi', 'İnce kanatları', 'Çok küçük boyu'],
        correctIndex: 0,
        explanation: 'Yalnızca sert gagası bulunduğu için gagası geçen her açıklıktan geçebilir.'
      }
    ]
  },
  {
    id: 'arilar-dunyamiz-icin-neden-onemlidir',
    number: 11,
    chapterId: 'hayvanlar-dunyasi',
    title: 'Arılar Dünyamız İçin Neden Önemlidir?',
    subtitle: 'Soframızdaki meyveden doğadaki çiçeklere kadar yaşamın sessiz mimarları küçücük bal arılarıdır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 68,
    visualKey: 'honeybee',
    figureCaption: 'Şekil 2.3 — Altıgen petek geometrisi ve çiçekler arasındaki tozlaşma döngüsü.',
    sections: [
      {
        heading: 'Tozlaşmanın Görünmez Kahramanları',
        paragraphs: [
          'Arıları çoğunlukla yalnızca tatlı bal üreten böcekler olarak tanırız. Oysa arıların gezegenimize yaptığı en büyük katkı baldan çok daha büyüktür: tozlaşma. Bir arı nektar toplamak için çiçekten çiçeğe konduğunda ayaklarına ve tüylü vücuduna sarı polen taneleri yapışır.',
          'Bir sonraki çiçeğe ulaştığında bu polenleri taşır ve bitkinin meyve, sebze ya da tohum vermesini sağlar. Dünyadaki gıda ürünlerinin yaklaşık üçte biri arıların ve diğer tozlaştırıcı böceklerin bu titiz çalışmasına bağlıdır. Elma, badem, çilek, domates ve kahve gibi pek çok ürün arılar sayesinde büyür.'
        ]
      },
      {
        heading: 'Kusursuz Altıgen Mühendisliği',
        paragraphs: [
          'Bal peteğine yakından baktığınızda her gözün birebir aynı altıgen şeklinde yapıldığını görürsünüz. Matematikçiler bunun tesadüf olmadığını kanıtladı. Altıgen, en az miktarda balmumu kullanarak en geniş depolama alanını sağlayan en verimli geometrik şekildir.',
          'Ayrıca arılar kendi aralarında “sallanma dansı” adı verilen büyüleyici bir iletişim dili kullanır. Çiçek tarlasının yerini bulan işçi arı, kovana dönüp dans ederek diğerlerine hem uzaklığı hem de Güneş’e göre yönü bildirir.'
        ]
      },
      {
        heading: 'Arıları Korumak Geleceği Korumaktır',
        paragraphs: [
          'Ne yazık ki tarım ilaçları, doğal yaşam alanlarının azalması ve iklim değişikliği son yıllarda arı nüfusunu ciddi biçimde tehdit ediyor. Arıların azalması yalnızca bal miktarını değil, tüm doğal dengenin ve tarımsal üretimin geleceğini etkiler. Balkonumuza küçük bir lavanta saksısı koymak bile bu değerli dostlara büyük destek olabilir.'
        ]
      }
    ],
    quote: 'Bir arının çiçekten çiçeğe yaptığı sessiz yolculuk, bütün yeryüzünün sofrasını kurar.',
    didYouKnow: [
      'Bir çay kaşığı bal üretebilmek için yaklaşık 12 arının bütün ömrü boyunca çalışması gerekir.',
      'Bir bal arısı saniyede yaklaşık 200 kez kanat çırpar; duyduğumuz vızıltı bu hızdan doğar.',
      'Bal arıları insan yüzlerini birbirinden ayırt edebilecek kadar gelişmiş görsel hafızaya sahiptir.'
    ],
    vocabulary: [
      { word: 'tozlaşma', uzbek: 'changlanish', example: 'Bitkilerin meyve vermesi için tozlaşma süreci zorunludur.', level: 'B2' },
      { word: 'katkı', uzbek: 'hissa, ko‘mak', example: 'Arıların doğadaki ekosisteme katkısı ölçülemez derecededir.', level: 'B1' },
      { word: 'titiz', uzbek: 'sinchkov, puxta', example: 'İşçi arılar petekleri büyük bir titizlikle inşa eder.', level: 'B2' },
      { word: 'depolama', uzbek: 'saqlash, zaxiralash', example: 'Altıgen şekil en iyi depolama alanını sunar.', level: 'B2' },
      { word: 'tehdit etmek', uzbek: 'tahdid solmoq', example: 'Kimyasal ilaçlar birçok yararlı böceği tehdit ediyor.', level: 'B2' },
      { word: 'kovan', uzbek: 'asalari uyasi', example: 'Gün batımında bütün arılar kovanlarına geri döndü.', level: 'B1' },
      { word: 'tesadüf', uzbek: 'tasodif', example: 'Doğadaki kusursuz düzen hiçbir zaman tesadüf değildir.', level: 'B2' },
      { word: 'denge', uzbek: 'muvozanat', example: 'Her canlı ekosistemin hassas dengesinde rol oynar.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Arıların gezegenimize yaptığı en büyük katkı hangisidir?',
        options: ['Sadece mum üretmek', 'Tozlaşmayı sağlamak', 'Toprağı kazmak', 'Ağaç kabuklarını yemek'],
        correctIndex: 1,
        explanation: 'Arılar çiçekten çiçeğe polen taşıyarak bitkilerin meyve ve tohum vermesini sağlar.'
      },
      {
        question: 'Petek gözlerinin altıgen yapılmasının avantajı nedir?',
        options: ['Daha ağır olması', 'En az balmumuyla en geniş alanı sağlaması', 'Kolayca kırılması', 'Sadece kışın kullanılması'],
        correctIndex: 1,
        explanation: 'Matematiksel olarak altıgen en az malzemeyle en yüksek hacmi sunan şekildir.'
      },
      {
        question: 'Arılar çiçeklerin yönünü arkadaşlarına nasıl anlatır?',
        options: ['Şarkı söyleyerek', 'Sallanma dansı yaparak', 'Yaprak düşürerek', 'Koku izi bırakmayarak'],
        correctIndex: 1,
        explanation: 'Kovandaki işçi arılar dans ederek kaynağın mesafesini ve yönünü bildirir.'
      },
      {
        question: 'Bir bal arısı saniyede yaklaşık kaç kez kanat çırpar?',
        options: ['20', '50', '200', '1.000'],
        correctIndex: 2,
        explanation: 'Kanatların saniyede yaklaşık 200 kez çırpılması bilinen vızıltı sesini oluşturur.'
      },
      {
        question: 'Arıları tehdit eden başlıca faktörlerden biri nedir?',
        options: ['Çiçekli balkonlar', 'Tarım ilaçları ve yaşam alanı kaybı', 'Güneş ışığı', 'Temiz yağmur'],
        correctIndex: 1,
        explanation: 'Tarım ilaçları ve iklim değişikliği arı nüfusunu ciddi biçimde azaltmaktadır.'
      }
    ]
  },
  {
    id: 'yunuslar-nasil-iletisim-kurar',
    number: 12,
    chapterId: 'hayvanlar-dunyasi',
    title: 'Yunuslar Birbirleriyle Nasıl İletişim Kurar?',
    subtitle: 'Islıklar, tıklamalar ve yankı haritalarıyla yunuslar okyanusun derinliğinde karmaşık bir dil kurar.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 72,
    visualKey: 'dolphin',
    figureCaption: 'Şekil 2.4 — Yunusların ses dalgalarıyla yön ve av bulduğu ekolokasyon sistemi.',
    sections: [
      {
        heading: 'Her Yunusun Kendine Ait Bir İmza Islığı',
        paragraphs: [
          'Denizde yüzen bir yunus grubunun çıkardığı sesler kulağa neşeli bir oyun gibi gelir. Oysa bu ıslıklar son derece gelişmiş bir iletişim sisteminin parçasıdır. Araştırmalar her yunusun bebeklik döneminde kendine özgü bir “imza ıslığı” geliştirdiğini göstermiştir.',
          'Bu ıslık tıpkı insanlar arasındaki isim gibidir. Bir yunus başka bir yunusun imza ıslığını taklit ederek ona seslenebilir. Aile bireyleri geniş okyanusta birbirlerinden uzaklaşsalar bile bu benzersiz ses sayesinde kolayca yeniden buluşabilir.'
        ]
      },
      {
        heading: 'Sesle Görmek: Ekolokasyon',
        paragraphs: [
          'Deniz suyunun bulanık ve karanlık olduğu derinliklerde gözler yeterince uzağı göremez. Yunuslar bu sorunu ekolokasyon adı verilen biyolojik sonar sistemiyle çözer. Başlarının ön kısmından saniyede yüzlerce tıklama sesi yayarlar.',
          'Bu ses dalgaları bir balığa, kayaya ya da tekneye çarparak geri yansır. Yunus alt çenesi aracılığıyla bu yankıyı algılar ve nesnenin uzaklığını, boyutunu, hızını hatta iç yoğunluğunu bile neredeyse kusursuz biçimde zihninde canlandırır.'
        ]
      },
      {
        heading: 'Beden Dili ve Takım Çalışması',
        paragraphs: [
          'Yunusların iletişimi yalnızca seslerle sınırlı değildir. Suya kuyruklarıyla vurmak, sıçramak ve birbirlerine nazikçe dokunmak da önemli sosyal mesajlar taşır. Bu güçlü bağ sayesinde sürü hâlinde balık avlayabilir ve yaralı ya da yavru arkadaşlarını su yüzeyine taşıyarak nefes almalarına yardım edebilirler.'
        ]
      }
    ],
    quote: 'Yunusların dünyasında suyun her yankısı, karanlıkta çizilen berrak bir haritadır.',
    didYouKnow: [
      'Yunuslar uyurken beyinlerinin yalnızca bir yarısını dinlendirir; diğer yarısı nefes almalarını ve çevrelerini kontrol eder.',
      'Aynada kendilerini tanıyabilen çok az sayıdaki canlı türünden biridirler.',
      'Yunusların imza ıslıklarını yirmi yıl boyunca unutmadıkları bilimsel olarak gözlemlenmiştir.'
    ],
    vocabulary: [
      { word: 'imza', uzbek: 'imzo, o‘ziga xos belgi', example: 'Her yunusun ismi gibi kullandığı özel bir imza ıslığı vardır.', level: 'B1' },
      { word: 'taklit etmek', uzbek: 'taqlid qilmoq', example: 'Yunus arkadaşını çağırmak için onun ıslığını taklit etti.', level: 'B2' },
      { word: 'bulanık', uzbek: 'loyqa, xira', example: 'Fırtınadan sonra nehrin suyu oldukça bulanık aktı.', level: 'B1' },
      { word: 'yankı', uzbek: 'aks-sado', example: 'Ses dalgaları engellere çarpıp yankı olarak geri döner.', level: 'B1' },
      { word: 'canlandırmak', uzbek: 'tasavvur qilmoq, jonlantirmoq', example: 'Bu seslerle nesnenin şeklini zihninde canlandırır.', level: 'B2' },
      { word: 'sürü', uzbek: 'toda, gala', example: 'Yunus sürüsü gün batımında geminin yanında yüzdü.', level: 'B1' },
      { word: 'nazikçe', uzbek: 'muloyimlik bilan', example: 'Anne yunus yavrusunu nazikçe yüzeye doğru itti.', level: 'B1' },
      { word: 'yaralı', uzbek: 'yaralangan', example: 'Sürünün diğer üyeleri yaralı yunusu yalnız bırakmadı.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Yunusların “imza ıslığı” neye benzetilir?',
        options: ['Bir hava tahminine', 'İnsanlardaki isimlere', 'Tehlike alarmına', 'Avlanma saatine'],
        correctIndex: 1,
        explanation: 'Her yunusun bireysel olarak geliştirdiği imza ıslığı onun adı gibi işlev görür.'
      },
      {
        question: 'Yunusların ses yankısıyla çevreyi algılamasına ne denir?',
        options: ['Fotosentez', 'Ekolokasyon', 'Kış uykusu', 'Göç'],
        correctIndex: 1,
        explanation: 'Ses dalgaları gönderip yankısını analiz ederek yön bulmaya ekolokasyon denir.'
      },
      {
        question: 'Yunuslar uyurken nefes alabilmek için ne yapar?',
        options: ['Karaya çıkar', 'Beyinlerinin yalnızca bir yarısını uyutur', 'Üç saat nefesini tutar', 'Su yüzeyinde taşlara tutunur'],
        correctIndex: 1,
        explanation: 'Yarı küresel uyku sayesinde biri uyurken diğeri nefes alma ve güvenliği sürdürür.'
      },
      {
        question: 'Yunusların yankıyı algılamada önemli rol oynayan organı hangisidir?',
        options: ['Kuyruk ucu', 'Alt çenesi', 'Sırt yüzgeci', 'Göz kapağı'],
        correctIndex: 1,
        explanation: 'Geri dönen ses titreşimleri alt çene üzerinden iç kulağa iletilir.'
      },
      {
        question: 'Yunusların zekâsını gösteren dikkat çekici özelliklerden biri nedir?',
        options: ['Uçabilmeleri', 'Aynada kendilerini tanıyabilmeleri', 'Yaprak yemeleri', 'Dört ay uyumaları'],
        correctIndex: 1,
        explanation: 'Aynada kendini tanıma testi yunusların yüksek öz farkındalığa sahip olduğunu gösterir.'
      }
    ]
  },
  {
    id: 'karincalar-nasil-birlikte-calisir',
    number: 13,
    chapterId: 'hayvanlar-dunyasi',
    title: 'Karıncalar Nasıl Birlikte Çalışır?',
    subtitle: 'Merkezi bir yönetici olmadan milyonlarca karınca koku izleriyle mükemmel bir şehir düzeni kurar.',
    level: 'B1',
    readTime: 4,
    pageNumber: 76,
    visualKey: 'ants',
    figureCaption: 'Şekil 2.5 — Feromon izleriyle kurulan koloni yolları ve yer altı yuvasının odaları.',
    sections: [
      {
        heading: 'Görünmez Koku Yolları: Feromonlar',
        paragraphs: [
          'Kaldırım kenarında düzgün bir çizgi hâlinde yürüyen karıncaları gördüğünüzde onları bir liderin yönlendirdiğini düşünebilirsiniz. Oysa karınca kolonilerinde kimseye emir veren tek bir yönetici yoktur. Kraliçe karınca yalnızca yumurta bırakmaktan sorumludur; tüm düzen basit ama etkili kurallara dayanır.',
          'Bir işçi karınca yiyecek bulduğunda yuvaya dönerken toprağa feromon adı verilen özel bir kimyasal koku izi bırakır. Diğer karıncalar bu kokuyu antenleriyle algılar ve aynı yolu takip eder. Ne kadar çok karınca bu yoldan geçerse koku o kadar güçlenir.'
        ]
      },
      {
        heading: 'Doğanın Mühendisleri',
        paragraphs: [
          'Karıncalar tek başlarına çok küçük olsa da bir araya geldiklerinde şaşırtıcı işler başarırlar. Bazı türler birbirlerinin bacaklarına tutunarak nehirlerin üzerinden canlı köprüler kurar. Yaprak kesen karıncalar ise yer altında havalandırmalı mantar bahçeleri yetiştirir.',
          'Bir yuva sadece rastgele kazılmış bir delik değildir. İçinde yavruların bakıldığı odalar, yiyecek depoları ve sıcaklığı dengeleyen hava tünelleri bulunur. Koloni büyüdükçe yeni koridorlar eklenir.'
        ]
      },
      {
        heading: 'Kısa Yol Bulma Zekâsı',
        paragraphs: [
          'Yiyecek kaynağı ile yuva arasında iki farklı yol varsa karıncalar zamanla her zaman en kısa olanı seçer. Çünkü kısa yolda giden karıncalar daha çabuk gidip döner ve bu yoldaki feromon kokusu daha hızlı yoğunlaşır. Günümüzde bilgisayar bilimcileri bile internet yönlendirme ve lojistik sorunlarını çözmek için karınca kolonisi algoritmalarından esinlenir.'
        ]
      }
    ],
    quote: 'Bir karınca yalnızca bir adımdır; binlerce karınca ise birlikte düşünen canlı bir ormandır.',
    didYouKnow: [
      'Bazı karınca türleri kendi vücut ağırlıklarının 20 ila 50 katı kadar yük taşıyabilir.',
      'Dünya üzerindeki tüm karıncaların toplam ağırlığı şaşırtıcı biçimde insanların toplam ağırlığına yakındır.',
      'Karıncaların iki midesi vardır: biri kendileri, diğeri ise kolonideki aç arkadaşlarıyla paylaşmak için.'
    ],
    vocabulary: [
      { word: 'düzen', uzbek: 'tartib, tizim', example: 'Karınca yuvasında şaşırtıcı bir iş bölümü ve düzen vardır.', level: 'B1' },
      { word: 'iz bırakmak', uzbek: 'iz qoldirmoq', example: 'İşçi karıncalar dönüş yolunda toprağa koku izi bırakır.', level: 'B1' },
      { word: 'anten', uzbek: 'mo‘ylov, antenna', example: 'Karıncalar kokuları başlarındaki ince antenlerle algılar.', level: 'B1' },
      { word: 'havalandırma', uzbek: 'shamollatish, ventilyatsiya', example: 'Yuva içindeki havalandırma tünelleri sıcaklığı dengeler.', level: 'B2' },
      { word: 'esinlenmek', uzbek: 'ilhomlanmoq', example: 'Yazılım uzmanları doğadaki karınca davranışlarından esinlenir.', level: 'B2' },
      { word: 'yoğunlaşmak', uzbek: 'kuchaymoq, quyuqlashmoq', example: 'Kısa yoldaki koku kısa sürede daha çok yoğunlaşır.', level: 'B2' },
      { word: 'koloni', uzbek: 'koloniya, jamoa', example: 'Tek bir karınca kolonisinde yüz binlerce birey yaşayabilir.', level: 'B2' },
      { word: 'sorumlu', uzbek: 'mas’ul', example: 'Kraliçe karınca kolonide yalnızca yeni nesilden sorumludur.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Karıncalar yiyecek yolunu arkadaşlarına nasıl gösterir?',
        options: ['Yüksek sesle bağırarak', 'Feromon adı verilen koku izi bırakarak', 'Çakıl taşı dizerek', 'Toprağa resim çizerek'],
        correctIndex: 1,
        explanation: 'Feromon kimyasal maddesi diğer karıncaların aynı yolu izlemesini sağlar.'
      },
      {
        question: 'Kraliçe karıncanın kolonideki temel görevi nedir?',
        options: ['Yolları temizlemek', 'Yalnızca yumurta bırakmak', 'Yiyecek taşımak', 'Diğerlerine emir vermek'],
        correctIndex: 1,
        explanation: 'Kraliçe bir yönetici değil, koloninin devamı için yumurta üreten bireydir.'
      },
      {
        question: 'Karıncalar neden genellikle iki yol arasından en kısa olanı bulur?',
        options: ['Harita taşıdıkları için', 'Kısa yolda koku izi daha hızlı biriktiği için', 'Uzun yolu görmedikleri için', 'Güneş’i ölçtükleri için'],
        correctIndex: 1,
        explanation: 'Gidiş geliş süresi kısa olduğunda feromon kokusu daha çabuk güçlenir.'
      },
      {
        question: 'Karıncaların birbirine tutunarak nehir aşmak için yaptığı yapı nedir?',
        options: ['Sal', 'Canlı köprü', 'Kule', 'Duvar'],
        correctIndex: 1,
        explanation: 'Bazı karınca türleri bedenlerini birleştirerek canlı köprüler oluşturabilir.'
      },
      {
        question: 'Bilgisayar bilimcileri karıncalardan hangi alanda esinlenir?',
        options: ['Ekran boyutu seçiminde', 'En kısa yol ve yönlendirme algoritmalarında', 'Klavye renginde', 'Ses kartında'],
        correctIndex: 1,
        explanation: 'Karınca kolonisi optimizasyonu lojistik ve ağ yönlendirme problemlerinde kullanılır.'
      }
    ]
  },
  {
    id: 'baykuslar-neden-geceleri-aktiftir',
    number: 14,
    chapterId: 'hayvanlar-dunyasi',
    title: 'Baykuşlar Neden Geceleri Aktiftir?',
    subtitle: 'Sessiz kanatları, olağanüstü işitme yeteneği ve karanlığa uyumlu gözleriyle baykuşlar gecenin sessiz ustalarıdır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 80,
    visualKey: 'owl',
    figureCaption: 'Şekil 2.6 — Baykuşun asimetrik kulak yerleşimi ve sesi emen taraklı uçuş tüyleri.',
    photoImage: BOOK_ASSETS.animalsWildlife,
    sections: [
      {
        heading: 'Karanlığı Fırsata Çeviren Yaşam Biçimi',
        paragraphs: [
          'Gündüzleri ormanlar kartallar, şahinler ve pek çok başka yırtıcı kuşla doludur. Baykuşlar bu yoğun rekabetten kaçınmak için farklı bir zaman dilimi seçmiştir: gece. Çoğu küçük kemirgen ve böcek de karanlıkta ortaya çıktığı için baykuşlara sakin ama verimli bir av alanı açılır.',
          'Geceleri aktif olan hayvanlara noktürnal adı verilir. Baykuşun bütün vücudu milyonlarca yıllık evrim boyunca karanlıkta kusursuz hareket edebilmek üzere tasarlanmıştır.'
        ]
      },
      {
        heading: 'Görünmeyen Bir Sessizlikle Uçmak',
        paragraphs: [
          'Normal bir kuş havada süzülürken kanatlarının yarattığı rüzgâr sesi oldukça uzaktan duyulabilir. Baykuş kanatlarının ön kenarlarında ince bir tarak yapısı, yüzeyinde ise kadife benzeri yumuşak tüyler bulunur.',
          'Bu özel tasarım hava akımını parçalayarak sesi neredeyse tamamen emer. Bir baykuş uçarken mikrofonla yapılan ölçümlerde bile neredeyse hiç ses duyulmaz. Bu sessizlik hem avına fark edilmeden yaklaşmasını hem de kendi uçuş gürültüsü olmadan avının en ufak kıpırtısını duymasını sağlar.'
        ]
      },
      {
        heading: 'Büyük Gözler ve Asimetrik Kulaklar',
        paragraphs: [
          'Baykuşların gözleri o kadar büyüktür ki yuvalarında dönemezler. Bunun yerine boyunlarında 14 omur bulunur ve başlarını yaklaşık 270 derece çevirebilirler. Ayrıca kulaklarından biri diğerinden biraz daha yukarıdadır; bu küçük fark sesin hangi yönden ve yükseklikten geldiğini santimetrik bir kesinlikle anlamalarını sağlar.'
        ]
      }
    ],
    quote: 'Karanlık çöktüğünde doğanın en sessiz kanatları, rüzgâra tek bir fısıltı bile bırakmadan süzülür.',
    didYouKnow: [
      'Baykuşların tüylü yüz diski, bir çanak anten gibi ses dalgalarını doğrudan kulaklarına yönlendirir.',
      'Bir baykuş kar kalınlığının altında koşan küçük bir farenin sesini bile duyup yerini bulabilir.',
      'İnsanların boynunda 7 omur varken baykuşlarda 14 omur bulunur.'
    ],
    vocabulary: [
      { word: 'rekabet', uzbek: 'raqobat', example: 'Baykuşlar gündüzcü kuşlarla rekabet etmemek için gece avlanır.', level: 'B2' },
      { word: 'emmek', uzbek: 'yutmoq, shimmoq', example: 'Yumuşak tüyler havadaki uçuş sesini neredeyse tamamen emer.', level: 'B2' },
      { word: 'kıpırtı', uzbek: 'qimir, harakat', example: 'Karanlıkta kuru yaprakların arasındaki en ufak kıpırtıyı duydu.', level: 'B2' },
      { word: 'süzülmek', uzbek: 'sirg‘alib uchmoq', example: 'Büyük kuş vadi boyunca sessizce süzülerek uzaklaştı.', level: 'B2' },
      { word: 'kesinlik', uzbek: 'aniqlik', example: 'Kulaklarının konumu sesi büyük bir kesinlikle ayırt etmesini sağlar.', level: 'B2' },
      { word: 'omur', uzbek: 'umurtqa', example: 'Boynundaki on dört omur başını geniş açıyla çevirmesini sağlar.', level: 'B2' },
      { word: 'kadife', uzbek: 'baxmal', example: 'Tüylerin kadife benzeri dokusu sesi azaltır.', level: 'B1' },
      { word: 'asimetrik', uzbek: 'nosimmetrik', example: 'Asimetrik kulak yerleşimi yön bulma yeteneğini güçlendirir.', level: 'C1' }
    ],
    quiz: [
      {
        question: 'Baykuşların geceleri aktif olmasının temel avantajı nedir?',
        options: ['Gündüz uyumayı sevmemeleri', 'Diğer yırtıcılarla rekabeti azaltması', 'Sadece gece soğuk olması', 'Güneş’te tüylerinin rengi solması'],
        correctIndex: 1,
        explanation: 'Gündüzcü yırtıcılarla çakışmadan gece çıkan avlara ulaşabilirler.'
      },
      {
        question: 'Baykuşların neredeyse hiç ses çıkarmadan uçmasını sağlayan özellik nedir?',
        options: ['Çok ağır gagaları', 'Taraklı ve kadife dokulu tüyleri', 'Kısa bacakları', 'Küçük gözleri'],
        correctIndex: 1,
        explanation: 'Özel tüy kenarları hava türbülansını kırarak uçuş sesini emer.'
      },
      {
        question: 'Baykuşlar başlarını yaklaşık kaç derece çevirebilir?',
        options: ['90 derece', '120 derece', '270 derece', '360 derece'],
        correctIndex: 2,
        explanation: 'Boyunlarındaki 14 omur sayesinde başlarını yaklaşık 270 derece döndürebilirler.'
      },
      {
        question: 'Kulaklarından birinin diğerinden biraz yukarıda olmasının faydası nedir?',
        options: ['Daha estetik görünmek', 'Sesin yönünü ve yüksekliğini tam olarak belirlemek', 'Su girmesini engellemek', 'Sıcaklığı ölçmek'],
        correctIndex: 1,
        explanation: 'Sesin iki kulağa ulaşma farkı avın tam konumunu hesaplamayı sağlar.'
      },
      {
        question: 'Geceleri aktif olan canlılara ne ad verilir?',
        options: ['Noktürnal', 'Amfibi', 'Otçul', 'Sürünge'],
        correctIndex: 0,
        explanation: 'Gece yaşamına uyum sağlamış hayvanlar noktürnal olarak tanımlanır.'
      }
    ]
  },
  {
    id: 'bukalemunlar-neden-renk-degistirir',
    number: 15,
    chapterId: 'hayvanlar-dunyasi',
    title: 'Bukalemunlar Neden Renk Değiştirir?',
    subtitle: 'Birçok kişinin sandığının aksine bukalemunlar yalnızca saklanmak için değil, duygularını ifade etmek için renk değiştirir.',
    level: 'B1',
    readTime: 4,
    pageNumber: 84,
    visualKey: 'chameleon',
    figureCaption: 'Şekil 2.7 — Derideki mikroskobik nanokristallerin ışığı farklı dalga boylarında yansıtması.',
    sections: [
      {
        heading: 'Yaygın Bir Yanlış Anlayış',
        paragraphs: [
          'Çocukluktan beri bukalemunların hangi renkte bir nesneye dokunurlarsa anında o renge büründüğünü duyarız. Oysa bu düşünce tamamen doğru değildir. Bukalemunların doğal renkleri zaten yaşadıkları ağaçlara ve yapraklara uyumludur; yani temel kamuflajları hazırdır.',
          'Peki o zaman neden saniyeler içinde sarı, turuncu, mavi veya koyu kahverengi tonlarına geçerler? Bilim insanlarına göre renk değişiminin en büyük nedenleri iletişim kurmak, rakiplerini uyarmak ve vücut sıcaklığını düzenlemektir.'
        ]
      },
      {
        heading: 'Duyguların ve Sıcaklığın Dili',
        paragraphs: [
          'Bir bukalemun heyecanlandığında, korktuğunda ya da başka bir erkek bukalemunla karşılaştığında parlak ve dikkat çekici renkler sergiler. Bu canlı renkler bir tür görsel mesajdır ve “Bu alan benim!” anlamına gelebilir.',
          'Renk değişimi sıcaklık kontrolü için de hayatidir. Soğukkanlı bir canlı olan bukalemun sabah serinliğinde güneş ışığını daha iyi emebilmek için derisini koyulaştırır. Hava çok ısındığında ise ışığı yansıtıp serin kalmak adına daha açık tonlara döner.'
        ]
      },
      {
        heading: 'Derideki Mikroskobik Aynalar',
        paragraphs: [
          'Uzun yıllar bukalemunun renk değişimini yalnızca boya pigmentlerine bağladık. Yeni araştırmalar derinin altında çok küçük nanokristal tabakalar bulunduğunu ortaya koydu. Bukalemun derisini hafifçe gerdiğinde ya da gevşettiğinde bu kristaller arasındaki mesafe değişir. Mesafe değişince farklı ışık dalga boyları yansır ve gözümüz tamamen başka bir renk görür.'
        ]
      }
    ],
    quote: 'Bukalemun sessiz bir canlı olabilir; ama derisi duygularını tüm renklerle konuşur.',
    didYouKnow: [
      'Bukalemunların gözleri birbirinden tamamen bağımsız hareket eder; aynı anda iki farklı yönü izleyebilirler.',
      'Dilleri kendi vücut uzunluklarının neredeyse bir buçuk katı kadar uzağa saniyenin kesrinde fırlayabilir.',
      'Bazı küçük bukalemun türleri insan parmağının ucuna sığacak kadar miniktir.'
    ],
    vocabulary: [
      { word: 'bürünmek', uzbek: 'burkanmoq, tusga kirmoq', example: 'Gökyüzü gün batımında turuncu ve pembe tonlara büründü.', level: 'C1' },
      { word: 'kamuflaj', uzbek: 'niqoblanish, kamuflyaj', example: 'Yaprağa benzeyen böcekler harika bir kamuflaj sağlar.', level: 'B2' },
      { word: 'rakip', uzbek: 'raqib', example: 'Bukalemun rakibini korkutmak için parlak renklere geçer.', level: 'B1' },
      { word: 'sergilemek', uzbek: 'namoyish etmoq', example: 'Heyecanlı anlarda çok canlı renkler sergiler.', level: 'B2' },
      { word: 'gevşetmek', uzbek: 'bo‘shashtirmoq', example: 'Derideki hücreler kasıldığında ya da gevşediğinde renk değişir.', level: 'B2' },
      { word: 'fırlamak', uzbek: 'otilib chiqmoq', example: 'Avına yaklaşan bukalemunun dili aniden ileri fırladı.', level: 'B2' },
      { word: 'soğukkanlı', uzbek: 'sovuq qonli (harorati atrofga bog‘liq)', example: 'Sürüngenler vücut ısısını dış ortamdan alan soğukkanlı canlılardır.', level: 'B2' },
      { word: 'yaygın', uzbek: 'keng tarqalgan', example: 'Bu konuda halk arasında oldukça yaygın bir yanlış inanış var.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Bukalemunların renk değiştirmesinin en önemli nedenleri arasında hangisi vardır?',
        options: ['Deri değiştirmek', 'İletişim kurmak ve vücut ısısını ayarlamak', 'Su altında yüzmek', 'Uçmaya hazırlanmak'],
        correctIndex: 1,
        explanation: 'Renk değişimi kamuflajdan çok duygu iletişimi ve sıcaklık düzenlemesinde kullanılır.'
      },
      {
        question: 'Sabah soğuğunda bukalemunun derisi genellikle nasıl bir renge döner?',
        options: ['Bembeyaz', 'Daha koyu tonlara', 'Tamamen şeffaf', 'Parlak gümüş'],
        correctIndex: 1,
        explanation: 'Koyu renkler güneş ışığını ve ısıyı daha fazla emer.'
      },
      {
        question: 'Bukalemunun renk değişiminde önemli rol oynayan mikroskobik yapı nedir?',
        options: ['Demir tozları', 'Nanokristal tabakalar', 'Hava balonları', 'Kalsiyum taşları'],
        correctIndex: 1,
        explanation: 'Kristaller arası mesafenin değişmesi yansıyan ışığın rengini değiştirir.'
      },
      {
        question: 'Bukalemun gözlerinin dikkat çekici özelliği nedir?',
        options: ['Karanlıkta hiç görememesi', 'Birbirinden bağımsız hareket edebilmesi', 'Üç tane olması', 'Kıpırdayamaması'],
        correctIndex: 1,
        explanation: 'İki gözü aynı anda farklı yönleri tarayabilir.'
      },
      {
        question: '“Bukalemun her dokunduğu nesnenin rengine girer” düşüncesi nasıldır?',
        options: ['Tamamen bilimseldir', 'Yaygın bir yanlış anlayıştır', 'Sadece kışın doğrudur', 'Sadece suda geçerlidir'],
        correctIndex: 1,
        explanation: 'Renk değişimi nesneye değmekten değil, ruh hâli ve sıcaklıktan kaynaklanır.'
      }
    ]
  },
  {
    id: 'gocmen-kuslar-yollarini-nasil-bulur',
    number: 16,
    chapterId: 'hayvanlar-dunyasi',
    title: 'Göçmen Kuşlar Yollarını Nasıl Bulur?',
    subtitle: 'Hiçbir pusula ya da harita taşımadan binlerce kilometre uçan kuşlar doğanın en şaşırtıcı navigasyon sistemine sahiptir.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 88,
    visualKey: 'migration',
    figureCaption: 'Şekil 2.8 — Güneş, yıldızlar ve Dünya’nın manyetik çizgilerinden oluşan çoklu yön bulma ağı.',
    sections: [
      {
        heading: 'Kıtalararası Büyük Yolculuk',
        paragraphs: [
          'Sonbahar gelip havalar soğuduğunda gökyüzünde V şeklinde uçan kuş sürüleri görürüz. Leylekler, kırlangıçlar ve kazlar yiyecek bulmak ve kışı sıcak bölgelerde geçirmek için her yıl binlerce kilometrelik destansı bir yolculuğa çıkar. Ertesi ilkbahar ise şaşırtıcı biçimde aynı yuvaya geri dönerler.',
          'İnsanlar modern GPS cihazlarından önce yönlerini bulmakta zorlanırken minicik bir kuşun okyanusları ve çölleri aşarak hiç şaşmadan hedefe ulaşması uzun yıllar büyük bir bilimsel gizem olarak kalmıştır.'
        ]
      },
      {
        heading: 'Birden Fazla Doğal Pusula',
        paragraphs: [
          'Araştırmalar göçmen kuşların tek bir yönteme değil, adeta birleşik bir navigasyon sistemine güvendiğini gösteriyor. Gündüz uçan türler Güneş’in konumunu biyolojik saatleriyle birleştirerek yön tayin eder. Gece göç eden kuşlar ise Kuzey Yıldızı ve takımyıldızların dönüşünü adeta bir gökyüzü haritası gibi okur.',
          'En çarpıcı özelliklerden biri de manyetoresepsiyon adı verilen yetenektir. Kuşların gözlerindeki özel ışık duyarlı proteinler Dünya’nın manyetik alanını algılamalarını sağlar; yani bazı kuşlar manyetik çizgileri neredeyse görsel bir işaret gibi hisseder.'
        ]
      },
      {
        heading: 'Koku, Coğrafya ve Tecrübe',
        paragraphs: [
          'Kuşlar yalnızca gökyüzüne bakmaz; nehir kıvrımlarını, dağ sıralarını, kıyı şeritlerini ve hatta bölgelere özgü kokuları da hafızalarında tutar. Genç kuşların bir kısmı ilk yolculuklarını deneyimli sürülerle yaparken bazıları bu rota bilgisini doğuştan taşır.'
        ]
      }
    ],
    quote: 'Göçmen kuşların kanatlarında ne kâğıt bir harita vardır ne de ekran; yalnızca gökyüzünü okuyan eski bir bilgelik.',
    didYouKnow: [
      'Kuzey sumrusu adlı küçük deniz kuşu, Kuzey Kutbu ile Antarktika arasında yılda yaklaşık 70.000 kilometre uçarak rekor kırar.',
      'V şeklinde uçmak öndeki kuşun yarattığı hava akımından yararlanmayı sağlar ve arkadaki kuşların enerji harcamasını azaltır.',
      'Birçok göçmen kuş yolculuk sırasında vücut ağırlığının neredeyse yarısına kadar enerji deposu oluşturur.'
    ],
    vocabulary: [
      { word: 'destansı', uzbek: 'dostoniy, ulkan', example: 'Kuşların kıtalararası yolculuğu gerçekten destansı bir başarıdır.', level: 'C1' },
      { word: 'yön tayin etmek', uzbek: 'yo‘nalishni aniqlamoq', example: 'Eski denizciler yıldızlara bakarak yön tayin ederdi.', level: 'B2' },
      { word: 'takımyıldız', uzbek: 'yulduzlar turkumi', example: 'Gece göç eden kuşlar takımyıldızların konumunu kullanır.', level: 'B2' },
      { word: 'şaşmadan', uzbek: 'adashmasdan', example: 'Leylekler her bahar şaşmadan aynı çatıya geri döner.', level: 'B2' },
      { word: 'kıvrım', uzbek: 'burilish, egilish', example: 'Kuşlar büyük nehir kıvrımlarını doğal işaret olarak izler.', level: 'B2' },
      { word: 'doğuştan', uzbek: 'tug‘ma', example: 'Bazı yön bulma becerileri kuşlarda doğuştan bulunur.', level: 'B1' },
      { word: 'birleşik', uzbek: 'birlashgan, majmuaviy', example: 'Göçmen kuşlar tek değil birleşik bir yön bulma sistemi kullanır.', level: 'B2' },
      { word: 'rekor kırmak', uzbek: 'rekord o‘rnatmoq', example: 'Kuzey sumrusu uçuş mesafesiyle doğada rekor kırar.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Göçmen kuşların göç etmesinin başlıca sebebi nedir?',
        options: ['Yeni sesler öğrenmek', 'Yiyecek bulmak ve uygun iklimde yaşamak', 'Sadece egzersiz yapmak', 'Tüy dökmek'],
        correctIndex: 1,
        explanation: 'Kışın yiyeceğin azalması ve soğuk hava nedeniyle sıcak ve verimli bölgelere giderler.'
      },
      {
        question: 'Gece uçan göçmen kuşlar gökyüzünde neyden yararlanır?',
        options: ['Sokak lambalarından', 'Yıldızlardan ve takımyıldızlardan', 'Bulut renklerinden', 'Ayakkabı izlerinden'],
        correctIndex: 1,
        explanation: 'Gece göçmenleri yıldız desenlerini okuyarak yön belirler.'
      },
      {
        question: 'Kuşların Dünya’nın manyetik alanını algılama yeteneğine ne ad verilir?',
        options: ['Ekolokasyon', 'Manyetoresepsiyon', 'Fotosentez', 'Biyolüminesans'],
        correctIndex: 1,
        explanation: 'Manyetik alanı hissetme ve kullanma yeteneğine manyetoresepsiyon denir.'
      },
      {
        question: 'Kuşların V şeklinde uçmasının temel faydası nedir?',
        options: ['Daha korkutucu görünmek', 'Hava akımından yararlanarak enerji tasarrufu yapmak', 'Daha yavaş ilerlemek', 'Sadece fotoğraf çekilmek'],
        correctIndex: 1,
        explanation: 'Öndeki kuşun kanat ucundaki hava kaldırma kuvveti arkadakilerin işini kolaylaştırır.'
      },
      {
        question: 'En uzun göç yolculuğunu yaparak rekor kıran kuş hangisidir?',
        options: ['Serçe', 'Kuzey sumrusu', 'Baykuş', 'Papağan'],
        correctIndex: 1,
        explanation: 'Kuzey sumrusu her yıl kutuptan kutba yaklaşık 70.000 km uçar.'
      }
    ]
  }
];
