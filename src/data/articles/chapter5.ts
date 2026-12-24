import type { Article } from '../../types/book';
import { BOOK_ASSETS } from '../assets';

export const CHAPTER_5_ARTICLES: Article[] = [
  {
    id: 'kagit-nasil-icat-edildi',
    number: 33,
    chapterId: 'tarih-ve-kultur',
    title: 'Kâğıt Nasıl İcat Edildi?',
    subtitle: 'Kil tabletlerden bambu şeritlerine uzanan arayış, incecik bir lif yaprağıyla insanlık bilgisini özgürleştirdi.',
    level: 'B1',
    readTime: 4,
    pageNumber: 204,
    visualKey: 'paper-history',
    figureCaption: 'Şekil 5.1 — Bitki liflerinin ezilmesi, süzülmesi ve kurutulmasıyla yapılan geleneksel kâğıt üretimi.',
    sections: [
      {
        heading: 'Kâğıttan Önce Yazı Yüzeyleri',
        paragraphs: [
          'Bugün elimize aldığımız bir kitabın sayfaları bize son derece doğal görünür. Oysa kâğıdın icadından önce insanlar düşüncelerini kaydetmek için oldukça ağır ya da pahalı malzemeler kullanıyordu. Mezopotamya’da ıslak kil tabletler, Mısır’da papirüs yaprakları, Çin’de bambu çubuklar ve ipek, Anadolu’da ise hayvan derisinden hazırlanan parşömenler tercih edilirdi.',
          'Bambu kitaplar son derece ağırdı; tek bir devlet raporu bile bazen bir arabayı doldurabilirdi. İpek ise hafifti ama yalnızca çok zenginlerin ulaşabileceği kadar pahalıydı.'
        ]
      },
      {
        heading: 'Cai Lun ve Büyük Yenilik',
        paragraphs: [
          'Geleneksel tarihe göre MS 105 yılında Çin sarayında görevli Cai Lun, ağaç kabuğu, kenevir, eski kumaş parçaları ve balık ağlarını suda kaynatıp ezerek ince bir hamur elde etti. Bu hamuru eleklerin üzerine yaydı, suyunu süzdü ve güneşte kuruttu.',
          'Ortaya çıkan yaprak hafif, esnek, dayanıklı ve son derece ucuzdu. Bu yeni malzeme bilgiyi saklamayı ve taşımayı bambaşka bir çağa taşıdı. Kâğıt yapımı yüzyıllar sonra İpek Yolu aracılığıyla Semerkant’a ulaştı.'
        ]
      },
      {
        heading: 'Semerkant’tan Bütün Dünyaya',
        paragraphs: [
          '8. yüzyılda Semerkant, dünyanın en ünlü kâğıt üretim merkezlerinden biri hâline geldi. Oradan Bağdat’a, Şam’a, Kuzey Afrika’ya ve Avrupa’ya yayıldı. Kâğıdın yaygınlaşması kütüphanelerin büyümesini, bilimin hızlanmasını ve eğitim hakkının çok daha geniş kitlelere ulaşmasını sağladı.'
        ]
      }
    ],
    quote: 'Kâğıt icat edildiğinde bilgi sarayların duvarlarından çıkıp sıradan insanların ellerine ulaştı.',
    didYouKnow: [
      'Semerkant’ta üretilen geleneksel ipek-dut kâğıdı pürüzsüzlüğü ve dayanıklılığıyla yüzyıllarca ününü korudu.',
      'Mısır’daki papirüs adı, birçok Avrupa dilindeki “paper / papier” kelimesinin kökenini oluşturdu.',
      'Bugün geri dönüştürülen bir ton kâğıt yaklaşık 17 ağacın kesilmesini önleyebilir.'
    ],
    vocabulary: [
      { word: 'özgürleştirmek', uzbek: 'ozod qilmoq', example: 'Kâğıdın icadı bilginin yayılmasını büyük ölçüde özgürleştirdi.', level: 'B2' },
      { word: 'elek', uzbek: 'elak, to‘r', example: 'Ezilen bitki hamuru ince eleklerin üzerine yayılıp kurutuldu.', level: 'B2' },
      { word: 'süzmek', uzbek: 'suzmoq', example: 'Ustalar hamurun fazla suyunu dikkatlice süzerek yaprak oluşturdu.', level: 'B1' },
      { word: 'dayanıklı', uzbek: 'chidamli, pishiq', example: 'Dut ağacı kabuğundan yapılan kâğıt yüzyıllarca dayanıklı kalır.', level: 'B1' },
      { word: 'yaygınlaşmak', uzbek: 'keng tarqalmoq', example: 'Matbaa ve kâğıt birlikte kitap kültürünün yaygınlaşmasını sağladı.', level: 'B2' },
      { word: 'kitle', uzbek: 'omma, keng jamoatchilik', example: 'Ucuz kâğıt eğitimi çok daha geniş kitlelere ulaştırdı.', level: 'B2' },
      { word: 'hamur', uzbek: 'xamir, bo‘tqa (qog‘oz massasi)', example: 'Ağaç lifleri suda bekletilerek yumuşak bir hamur hâline getirilir.', level: 'B1' },
      { word: 'köken', uzbek: 'kelib chiqish, ildiz', example: 'Birçok bilimsel kelimenin kökeni eski uygarlıklara uzanır.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Geleneksel kâğıt yapımını geliştiren Çinli görevli kimdir?',
        options: ['Cai Lun', 'Marco Polo', 'İbn Sina', 'Volta'],
        correctIndex: 0,
        explanation: 'Cai Lun MS 105’te bitki lifleri ve kumaşlardan ucuz ve kaliteli kâğıt üretti.'
      },
      {
        question: '8. yüzyılda kâğıt üretiminde dünyaca ünlü hâle gelen Orta Asya şehri hangisidir?',
        options: ['Venedik', 'Semerkant', 'Paris', 'Atina'],
        correctIndex: 1,
        explanation: 'Semerkant İpek Yolu üzerinde kaliteli kâğıdın en önemli merkezi olmuştur.'
      },
      {
        question: 'Kâğıttan önce Mezopotamya’da yazı yazmak için en çok ne kullanılırdı?',
        options: ['Kil tabletler', 'Plastik levhalar', 'Cam şişeler', 'Alüminyum'],
        correctIndex: 0,
        explanation: 'Çivi yazısı ıslak kil tabletlerin üzerine yazılıp kurutulurdu.'
      },
      {
        question: 'Kâğıdın ucuz ve hafif olması neyi hızlandırdı?',
        options: ['Savaşları', 'Kütüphanelerin ve bilimin gelişmesini', 'Mevsim değişimini', 'Denizlerin kurumasını'],
        correctIndex: 1,
        explanation: 'Bilgiyi çoğaltmak ve taşımak kolaylaştıkça eğitim ve bilim hızla gelişti.'
      },
      {
        question: '“Paper” sözcüğünün kökeni hangi eski yazı malzemesinden gelir?',
        options: ['İpek', 'Papirüs', 'Mermer', 'Tahta'],
        correctIndex: 1,
        explanation: 'Mısırlıların kullandığı papirüs bitkisi kelimenin kökenidir.'
      }
    ]
  },
  {
    id: 'ilk-kutuphaneler-nasil-ortaya-cikti',
    number: 34,
    chapterId: 'tarih-ve-kultur',
    title: 'İlk Kütüphaneler Nasıl Ortaya Çıktı?',
    subtitle: 'İnsanlık hafızasını tek bir çatı altında toplama hayali, binlerce yıl önce kil tablet arşivleriyle başladı.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 208,
    visualKey: 'library-archive',
    figureCaption: 'Şekil 5.2 — Antik kütüphane raflarında konularına göre dizilmiş tabletler ve papirüs ruloları.',
    sections: [
      {
        heading: 'Arşivlerden Gerçek Kütüphanelere',
        paragraphs: [
          'İlk yazılı belgeler ortaya çıktığında krallar ve tüccarlar vergi kayıtlarını, anlaşmaları ve ticaret listelerini güvenli odalarda saklamaya başladı. Zamanla bu depolara hikâyeler, şiirler, astronomi gözlemleri ve tıp metinleri de eklendi. Böylece tarihin ilk kütüphaneleri doğdu.',
          'Bilinen en eski büyük kütüphanelerden biri MÖ 7. yüzyılda kurulan Asurbanipal Kütüphanesi’dir. Bugünkü Irak topraklarında yer alan bu merkezde 30.000’den fazla çivi yazılı kil tablet bulunmuştur. Üstelik tabletler konularına göre sınıflandırılmış ve üzerlerine katalog etiketleri eklenmiştir.'
        ]
      },
      {
        heading: 'İskenderiye Kütüphanesi’nin Efsanesi',
        paragraphs: [
          'Mısır’da kurulan Antik İskenderiye Kütüphanesi ise bilinen bütün dünya bilgisini tek bir yerde toplama idealinin simgesiydi. Limana gelen gemilerdeki kitaplar ödünç alınır, kâtipler tarafından kopyalanır ve kopyaları arşive eklenirdi.',
          'Matematikçiler, astronomlar ve hekimler bu çatı altında buluşarak Dünya’nın çevresini hesaplamaktan yıldız haritaları çizmeye kadar pek çok öncü çalışmaya imza attı.'
        ]
      },
      {
        heading: 'Anadolu ve İslam Dünyasındaki İlim Evleri',
        paragraphs: [
          'Anadolu’daki Bergama Kütüphanesi parşömen üretimiyle ünlüydü. Orta Çağ’da Bağdat’taki Beytülhikme (Bilgelik Evi) ve Buhara, Semerkant ile İstanbul’daki zengin kütüphaneler eski eserleri çevirip koruyarak insanlığın ortak mirasını geleceğe taşıdı.'
        ]
      }
    ],
    quote: 'Bir kütüphane, geçmişteki en bilge seslerin sessizce beklediği zamansız bir buluşma yeridir.',
    didYouKnow: [
      'Parşömen kelimesi, onu büyük ölçekte üreten Anadolu’daki Bergama (Pergamon) şehrinden gelir.',
      'Asurbanipal Kütüphanesi’ndeki tabletler arasında ünlü Gılgamış Destanı’nın en eksiksiz bölümleri bulunmuştur.',
      'İskenderiye’de görev yapan Eratosthenes, iki şehirdeki gölge boylarını karşılaştırarak Dünya’nın çevresini şaşırtıcı doğrulukla hesapladı.'
    ],
    vocabulary: [
      { word: 'sınıflandırmak', uzbek: 'tasniflamoq, guruhlamoq', example: 'Kütüphanedeki bütün eserler konularına göre sınıflandırıldı.', level: 'B2' },
      { word: 'kâtip', uzbek: 'kotib, xattot', example: 'Eski çağlarda kitaplar kâtipler tarafından tek tek elle kopyalanırdı.', level: 'C1' },
      { word: 'öncü', uzbek: 'peshqadam, ilg‘or', example: 'Bilim insanları bu kütüphanede birçok öncü çalışmaya imza attı.', level: 'B2' },
      { word: 'miras', uzbek: 'meros', example: 'Kütüphaneler insanlığın ortak kültürel mirasını korur.', level: 'B1' },
      { word: 'çatı altında', uzbek: 'bir tom ostida', example: 'Farklı alanlardan âlimler aynı çatı altında araştırma yapardı.', level: 'B2' },
      { word: 'etiket', uzbek: 'yorliq, belgi', example: 'Tabletlerin üzerinde aramayı kolaylaştıran küçük etiketler vardı.', level: 'B1' },
      { word: 'doğruluk', uzbek: 'aniqlik, to‘g‘rilik', example: 'Hesaplama şaşırtıcı bir doğrulukla yapılmıştı.', level: 'B1' },
      { word: 'ödünç almak', uzbek: 'vaqtincha qarzga olmoq', example: 'Kütüphaneden her hafta iki yeni kitap ödünç alırım.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Asurbanipal Kütüphanesi’nde kitaplar hangi malzeme üzerine yazılmıştı?',
        options: ['Kâğıt', 'Kil tablet', 'Plastik', 'Cam'],
        correctIndex: 1,
        explanation: 'Mezopotamya uygarlıkları çivi yazısını kil tabletler üzerine yazıyordu.'
      },
      {
        question: '“Parşömen” kelimesi hangi antik Anadolu şehrinden gelir?',
        options: ['Bergama (Pergamon)', 'Ankara', 'İzmit', 'Antalya'],
        correctIndex: 0,
        explanation: 'Pergamon şehri hayvan derisinden yapılan kaliteli parşömenin merkeziydi.'
      },
      {
        question: 'İskenderiye Kütüphanesi’nin temel amacı neydi?',
        options: ['Sadece şiir satmak', 'Bilinen dünya bilgisini tek bir merkezde toplamak', 'Yalnızca asker eğitmek', 'Yiyecek depolamak'],
        correctIndex: 1,
        explanation: 'Limana gelen her eser kopyalanarak büyük bir bilgi arşivi oluşturulmaya çalışıldı.'
      },
      {
        question: 'Bağdat’taki ünlü bilimsel çeviri ve araştırma merkezinin adı nedir?',
        options: ['Beytülhikme', 'Kolezyum', 'Agora', 'Kremlin'],
        correctIndex: 0,
        explanation: 'Bilgelik Evi anlamına gelen Beytülhikme çok sayıda eseri çevirip korudu.'
      },
      {
        question: 'Gılgamış Destanı’nın önemli bölümleri hangi kütüphanede bulundu?',
        options: ['Asurbanipal Kütüphanesi', 'Paris Arşivi', 'Tokyo Kütüphanesi', 'Venedik Sarayı'],
        correctIndex: 0,
        explanation: 'Asurbanipal’in tablet koleksiyonu destanın günümüze ulaşmasını sağladı.'
      }
    ]
  },
  {
    id: 'turk-kahvesinin-ilginc-hikayesi',
    number: 35,
    chapterId: 'tarih-ve-kultur',
    title: 'Türk Kahvesinin İlginç Hikâyesi',
    subtitle: 'Yemen’den İstanbul’a uzanan küçük bir çekirdek, sohbetin, misafirperverliğin ve zarif bir pişirme sanatının simgesi oldu.',
    level: 'B1',
    readTime: 4,
    pageNumber: 212,
    visualKey: 'turkish-coffee',
    figureCaption: 'Şekil 5.3 — Bakır cezve, ince öğütülmüş kahve ve porselen fincanla geleneksel sunum düzeni.',
    photoImage: BOOK_ASSETS.historyCulture,
    sections: [
      {
        heading: 'İstanbul’un İlk Kahvehaneleri',
        paragraphs: [
          'Kahve bitkisinin ilk olarak Etiyopya ve Yemen topraklarında kullanıldığı bilinir. 16. yüzyılda Kanuni Sultan Süleyman döneminde kahve İstanbul’a ulaştı. 1550’li yıllarda Tahtakale’de açılan ilk kahvehaneler kısa sürede büyük ilgi gördü.',
          'Bu mekânlar yalnızca içecek içilen yerler değildi; insanların kitap okuduğu, satranç oynadığı, şiir tartıştığı ve güncel olayları paylaştığı sıcak buluşma salonlarıydı. “Bir fincan kahvenin kırk yıl hatırı vardır” sözü bu derin dostluk kültüründen doğmuştur.'
        ]
      },
      {
        heading: 'Türk Kahvesini Farklı Kılan Yöntem',
        paragraphs: [
          'Türk kahvesi bir çekirdek türü değil, özel bir hazırlama ve pişirme yöntemidir. Çekirdekler un kadar ince öğütülür ve soğuk suyla birlikte küçük bakır cezveye konur. Kısık ateşte ağır ağır ısındığında yüzeyde kadife gibi bir köpük oluşur.',
          'Kahve süzülmeden fincana dökülür; bu yüzden telvesi dibe çöker ve yanında genellikle bir bardak su ile küçük bir lokum sunulur. Su içmek damağı temizleyerek kahvenin gerçek aromasını daha iyi hissettirir.'
        ]
      },
      {
        heading: 'Dünya Kültür Mirası',
        paragraphs: [
          'Türk kahvesi ve etrafındaki misafirperverlik geleneği, 2013 yılında UNESCO İnsanlığın Somut Olmayan Kültürel Mirası Listesi’ne alınmıştır. Bugün hâlâ bir evde ya da eski bir handa kahve pişirmek yalnızca bir ikram değil, “Zamanımı seninle paylaşmaktan mutluyum” demenin en zarif yoludur.'
        ]
      }
    ],
    quote: 'Kahve yalnızca fincanın içindeki sıcaklık değil; iki dost arasında kurulan kırk yıllık sessiz köprüdür.',
    didYouKnow: [
      'Kahve Avrupa’ya Osmanlı tüccarları ve elçileri aracılığıyla 17. yüzyılda ulaşmıştır.',
      'Türk kahvesi çok ince öğütüldüğü ve kaynatılmadan köpüklü pişirildiği için telvesiyle servis edilir.',
      'Kahve sözcüğü Arapça “qahwa”dan Türkçeye, oradan da birçok dünya diline geçmiştir.'
    ],
    vocabulary: [
      { word: 'misafirperverlik', uzbek: 'mehmondo‘stlik', example: 'Türk kahvesi geleneksel misafirperverliğin en güzel sembolüdür.', level: 'B1' },
      { word: 'öğütmek', uzbek: 'maydalab yanchmoq', example: 'Kahve çekirdekleri cezve için çok ince öğütülür.', level: 'B2' },
      { word: 'telve', uzbek: 'quyqasi (qahvaning)', example: 'Kahve dinlendiğinde ince telve fincanın dibine çöker.', level: 'B2' },
      { word: 'ikram', uzbek: 'ziyofat, mehmon qilish', example: 'Anadolu’da eve gelen konuğa ilk ikram genellikle çay ya da kahvedir.', level: 'B1' },
      { word: 'damak', uzbek: 'ta’m sezish, tanglay', example: 'Kahve öncesi içilen su damağı tazeleyerek tadı belirginleştirir.', level: 'B2' },
      { word: 'hatır', uzbek: 'hurmat, qadr, xotira', example: 'Bir fincan kahvenin kırk yıl hatırı vardır.', level: 'B2' },
      { word: 'kısık ateş', uzbek: 'past olov', example: 'En güzel köpük kısık ateşte yavaş pişirilen kahvede olur.', level: 'B2' },
      { word: 'somut olmayan', uzbek: 'nomoddiy', example: 'Geleneksel sanatlar somut olmayan kültürel miras kapsamındadır.', level: 'C1' }
    ],
    quiz: [
      {
        question: 'Türk kahvesini diğer kahvelerden ayıran temel fark nedir?',
        options: ['Yalnızca soğuk içilmesi', 'Özel ince öğütme ve cezvede pişirme yöntemi', 'Farklı bir meyveden yapılması', 'Sadece kışın yetişmesi'],
        correctIndex: 1,
        explanation: 'Türk kahvesi çekirdek cinsi değil, çok ince öğütülüp süzülmeden pişirilme geleneğidir.'
      },
      {
        question: 'Türk kahvesinin yanında su verilmesinin geleneksel amacı nedir?',
        options: ['Kahveyi soğutmak', 'Damağı temizleyip kahve tadını daha iyi almak', 'Fincanı yıkamak', 'Tuzu azaltmak'],
        correctIndex: 1,
        explanation: 'Su ağızdaki önceki tatları temizleyerek kahve aromasını öne çıkarır.'
      },
      {
        question: 'İstanbul’daki ilk kahvehaneler hangi yüzyılda açıldı?',
        options: ['10. yüzyıl', '16. yüzyıl', '19. yüzyıl', '20. yüzyıl'],
        correctIndex: 1,
        explanation: '1550’li yıllarda Tahtakale’de ilk kahvehaneler açılmıştır.'
      },
      {
        question: 'Türk kahvesi UNESCO Somut Olmayan Kültürel Miras Listesi’ne ne zaman girdi?',
        options: ['1990', '2000', '2013', '2022'],
        correctIndex: 2,
        explanation: '2013 yılında kültürel miras olarak resmen tanındı.'
      },
      {
        question: '“Bir fincan kahvenin ... yıl hatırı vardır” atasözünde boşluğa hangi sayı gelir?',
        options: ['On', 'Yirmi', 'Kırk', 'Yüz'],
        correctIndex: 2,
        explanation: 'Dostluk ve vefayı anlatan ünlü söz “kırk yıl” şeklindedir.'
      }
    ]
  },
  {
    id: 'insanlar-gecmiste-zamani-nasil-olcerdi',
    number: 36,
    chapterId: 'tarih-ve-kultur',
    title: 'İnsanlar Geçmişte Zamanı Nasıl Ölçerdi?',
    subtitle: 'Kol saatlerinden ve telefonlardan önce güneş gölgeleri, akan sular ve yanan mumlar günün ritmini belirliyordu.',
    level: 'B1',
    readTime: 4,
    pageNumber: 216,
    visualKey: 'sundial-time',
    figureCaption: 'Şekil 5.4 — Güneş saati çubuğunun gölgesiyle gün içindeki saat dilimlerinin izlenmesi.',
    sections: [
      {
        heading: 'İlk Saat: Gökyüzü',
        paragraphs: [
          'Zamanı ölçme ihtiyacı insanlık kadar eskidir. İlk insanlar için en büyük saat Güneş’in gökyüzündeki yolculuğu, en büyük takvim ise Ay’ın evreleri ve mevsimlerin dönüşüydü. Çiftçiler ekim zamanını yıldızların konumuna göre belirliyordu.',
          'Yaklaşık 5.000 yıl önce Mısırlılar ve Babilliler toprağa dikilen bir çubuğun gölgesini takip ederek ilk güneş saatlerini geliştirdi. Güneş hareket ettikçe gölge kısalıp uzuyor ve yön değiştiriyordu. Böylece gün eşit dilimlere ayrılabiliyordu.'
        ]
      },
      {
        heading: 'Gece İçin Çözümler: Su, Kum ve Mum',
        paragraphs: [
          'Güneş saatlerinin büyük bir eksikliği vardı: bulutlu günlerde ve geceleri çalışmıyorlardı. Bu sorunu çözmek için su saatleri (klepsidra) icat edildi. İşaretli bir kaptan sabit hızla akan suyun seviyesi geçen zamanı gösteriyordu.',
          'Orta Çağ’da Avrupa ve Doğu’da mum saatleri ile kum saatleri de yaygınlaştı. Özellikle denizciler rüzgârdan ve gemi sallantısından etkilenmediği için kum saatlerine büyük güven duydular.'
        ]
      },
      {
        heading: 'Dişli Çarklardan Atom Saatlerine',
        paragraphs: [
          '14. yüzyılda şehir meydanlarına kurulan mekanik kule saatleri zamanı herkes için ortak bir ölçüye dönüştürdü. Ardından sarkaçlı saatler, kol saatleri ve günümüzde saniyenin milyarda birini bile şaşmayan atom saatleri ortaya çıktı. GPS uyduları bile bu yüksek hassasiyetli saatlere dayanır.'
        ]
      }
    ],
    quote: 'Zaman aynı hızla akar; insanlık sadece onu daha ince bir kulakla dinlemeyi öğrendi.',
    didYouKnow: [
      'Bir günü 24 saate, bir saati 60 dakikaya bölme geleneği eski Mısır ve Babil matematik sisteminden miras kalmıştır.',
      'Orta Çağ’da ünlü mühendis El-Cezeri, filli su saati gibi olağanüstü mekanik saatler tasarlamıştır.',
      'Modern atom saatleri milyonlarca yıl boyunca yalnızca bir saniye kadar sapma gösterir.'
    ],
    vocabulary: [
      { word: 'evre', uzbek: 'faza, bosqich', example: 'Eski takvimler Ay’ın evrelerine göre düzenlenirdi.', level: 'B2' },
      { word: 'gölge', uzbek: 'soya', example: 'Güneş yükseldikçe çubuğun yerdeki gölgesi kısalır.', level: 'B1' },
      { word: 'sabit', uzbek: 'doimiy, o‘zgarmas', example: 'Su saatinde suyun sabit hızla akması büyük önem taşır.', level: 'B1' },
      { word: 'sarkaç', uzbek: 'mayatnik', example: 'Sarkaçlı saatler mekanik ölçümde büyük bir hassasiyet sağladı.', level: 'C1' },
      { word: 'dişli çark', uzbek: 'tishli g‘ildirak', example: 'Eski kule saatlerinin içinde onlarca pirinç dişli çark döner.', level: 'B2' },
      { word: 'sapma', uzbek: 'og‘ish, farq', example: 'Atom saatlerinde milyonlarca yılda bile çok az sapma olur.', level: 'B2' },
      { word: 'güven duymak', uzbek: 'ishonmoq', example: 'Denizciler yolculuklarda kum saatlerine güven duyardı.', level: 'B1' },
      { word: 'ritim', uzbek: 'ritm, marom', example: 'Güneş ve mevsimler eski toplumların günlük ritmini belirliyordu.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Güneş saatlerinin en önemli eksikliği neydi?',
        options: ['Çok pahalı olmaları', 'Gece ve bulutlu havalarda çalışmamaları', 'Sadece kışın kullanılmaları', 'Su harcamaları'],
        correctIndex: 1,
        explanation: 'Güneş saati gölgeye dayandığı için güneş ışığı olmadığında zamanı gösteremez.'
      },
      {
        question: 'Denizcilerin gemilerde özellikle tercih ettiği saat türü hangisiydi?',
        options: ['Güneş saati', 'Kum saati', 'Büyük taş sarkaç', 'Mum saati'],
        correctIndex: 1,
        explanation: 'Kum saati geminin hareketinden ve dalgalardan az etkilendiği için kullanışlıydı.'
      },
      {
        question: 'Bir saati 60 dakikaya bölme geleneği hangi eski uygarlıklardan gelir?',
        options: ['İnka ve Maya', 'Babil ve Mısır', 'Vikingler', 'Aborjinler'],
        correctIndex: 1,
        explanation: '60 tabanlı sayı sistemi Babillilere, 24 saatlik gün bölümü ise Mısırlılara dayanır.'
      },
      {
        question: 'Ünlü “Filli Su Saati”ni tasarlayan Orta Çağ mühendisi kimdir?',
        options: ['El-Cezeri', 'Galileo', 'Arşimet', 'Newton'],
        correctIndex: 0,
        explanation: 'El-Cezeri sibernetik ve mekanik saat alanındaki harika tasarımlarıyla tanınır.'
      },
      {
        question: 'Günümüzde en hassas zaman ölçümünü yapan saat türü nedir?',
        options: ['Su saati', 'Mekanik duvar saati', 'Atom saati', 'Mum saati'],
        correctIndex: 2,
        explanation: 'Atom saatleri atomların düzenli titreşimlerini kullanarak olağanüstü doğruluk sağlar.'
      }
    ]
  },
  {
    id: 'dunyanin-en-eski-sehirleri',
    number: 37,
    chapterId: 'tarih-ve-kultur',
    title: 'Dünya’nın En Eski Şehirleri',
    subtitle: 'Göçebe topluluklar toprağı ekmeye başladığında ilk taş duvarlar, sokaklar ve ortak hayaller yükseldi.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 220,
    visualKey: 'ancient-city',
    figureCaption: 'Şekil 5.5 — Çatalhöyük’te birbirine bitişik kerpiç evler ve çatıdan giriş yapılan yerleşim planı.',
    sections: [
      {
        heading: 'Neden Şehirler Kurduk?',
        paragraphs: [
          'İnsanlık tarihinin büyük bölümünde insanlar küçük gruplar hâlinde göçebe yaşadı. Ancak yaklaşık 10.000 yıl önce tarımın gelişmesiyle birlikte insanlar su kaynaklarının ve verimli ovaların yakınında yerleşik hayata geçti.',
          'Tahıl depolamak, ticaret yapmak ve ortak güvenlik sağlamak için daha büyük topluluklar bir araya geldi. Böylece köyler büyüdü ve tarihin ilk şehirleri ortaya çıktı.'
        ]
      },
      {
        heading: 'Anadolu’dan Bir Harika: Çatalhöyük',
        paragraphs: [
          'Bugünkü Konya yakınlarında bulunan Çatalhöyük, yaklaşık 9.000 yıl öncesine uzanan en eski büyük yerleşimlerden biridir. Çatalhöyük’ü son derece ilginç kılan şey sokaklarının olmamasıydı. Evler birbirine bitişik yapılmıştı ve insanlar evlerine çatılardaki merdivenlerden giriyordu.',
          'Duvarlardaki resimler ve el sanatları burada binlerce insanın birlikte huzur içinde yaşadığını ve zengin bir kültür geliştirdiğini gösteriyor.'
        ]
      },
      {
        heading: 'Hâlâ Yaşayan Kadim Kentler',
        paragraphs: [
          'Şam, Eriha ve Gaziantep gibi bazı şehirler binlerce yıl boyunca kesintisiz yerleşime ev sahipliği yapmıştır. Tarih boyunca yolları genişlemiş, yeni yapılar eklenmiş ama aynı nehirlerin kıyısında ve aynı gökyüzünün altında yaşam hiç durmamıştır.'
        ]
      }
    ],
    quote: 'Eski bir şehrin taşlarına dokunduğunuzda binlerce yıl önce aynı sokağı yürüyen insanların sesini duyarsınız.',
    didYouKnow: [
      'UNESCO Dünya Mirası Listesi’ndeki Çatalhöyük’te evlerin duvarları sık sık beyaz kille sıvanıp resimlerle süslenirdi.',
      'Göbeklitepe (Şanlıurfa) şehirlerden bile eskidir; yaklaşık 11.500 yıllık anıtsal taş yapıları barındırır.',
      'Orta Asya’daki Buhara ve Semerkant da iki bin yılı aşan köklü ticaret ve kültür merkezleridir.'
    ],
    vocabulary: [
      { word: 'göçebe', uzbek: 'ko‘chmanchi', example: 'Tarımdan önce insanların çoğu göçebe bir yaşam sürüyordu.', level: 'B2' },
      { word: 'yerleşik', uzbek: 'o‘troq', example: 'Verimli nehir vadileri yerleşik hayatın başlamasını sağladı.', level: 'B2' },
      { word: 'bitişik', uzbek: 'yondosh, tutash', example: 'Çatalhöyük’te evler birbirine bitişik olarak inşa edilmiştir.', level: 'B2' },
      { word: 'kadim', uzbek: 'qadimiy', example: 'Şam ve Semerkant dünyanın en kadim kültür şehirlerindendir.', level: 'C1' },
      { word: 'kesintisiz', uzbek: 'uzluksiz', example: 'Bazı şehirler binlerce yıl boyunca kesintisiz olarak yaşadı.', level: 'B2' },
      { word: 'anıtsal', uzbek: 'mahobatli, yodgorlik', example: 'Göbeklitepe’de devasa anıtsal dikilitaşlar yer alır.', level: 'C1' },
      { word: 'sıvamak', uzbek: 'suvamoq', example: 'Evin iç duvarları ince beyaz kille özenle sıvanırdı.', level: 'B2' },
      { word: 'tahıl', uzbek: 'don, g‘alla', example: 'İnsanlar hasattan sonra fazla tahılı kil ambarlarda sakladı.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'İlk şehirlerin kurulmasına yol açan en büyük dönüşüm nedir?',
        options: ['İnternetin bulunması', 'Tarım ve yerleşik hayata geçiş', 'Uçakların yapılması', 'Kutupların keşfi'],
        correctIndex: 1,
        explanation: 'Tarım sayesinde insanlar aynı yerde kalarak kalıcı köyler ve şehirler kurdu.'
      },
      {
        question: 'Konya yakınlarındaki Çatalhöyük’ün en şaşırtıcı mimari özelliği nedir?',
        options: ['Cam gökdelenler', 'Sokakların olmaması ve evlere çatılardan girilmesi', 'Yüzen evler', 'Demir köprüler'],
        correctIndex: 1,
        explanation: 'Bitişik kerpiç evlerde kapılar yerine çatı açıklıkları ve merdivenler kullanılırdı.'
      },
      {
        question: 'Yaklaşık 11.500 yıllık anıtsal taşlarıyla bilinen Şanlıurfa’daki alan hangisidir?',
        options: ['Göbeklitepe', 'Eyfel', 'Piramitler', 'Kolezyum'],
        correctIndex: 0,
        explanation: 'Göbeklitepe dünyanın bilinen en eski anıtsal yapılarından biridir.'
      },
      {
        question: 'Tarih boyunca kesintisiz yaşamın sürdüğü kadim şehirlere örnek hangisidir?',
        options: ['Şam ve Eriha', 'Atlantis', 'Pompei', 'Yeni kurulmuş bir liman'],
        correctIndex: 0,
        explanation: 'Şam ve Eriha binlerce yıl boyunca insanların aralıksız yaşadığı kentlerdendir.'
      },
      {
        question: 'Çatalhöyük yaklaşık kaç yıl öncesine tarihlenir?',
        options: ['500 yıl', '2.000 yıl', '9.000 yıl', '100.000 yıl'],
        correctIndex: 2,
        explanation: 'Arkeolojik veriler yerleşimin yaklaşık 9.000 yıl önce geliştiğini gösterir.'
      }
    ]
  },
  {
    id: 'haritalar-nasil-degisti',
    number: 38,
    chapterId: 'tarih-ve-kultur',
    title: 'Haritalar Nasıl Değişti?',
    subtitle: 'Kile çizilen küçük nehir çizgilerinden uydularla ölçülen dijital küreye kadar haritalar insanlığın merakını yansıtır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 224,
    visualKey: 'maps-compass',
    figureCaption: 'Şekil 5.6 — Pusula gülü, enlem-boylam çizgileri ve antik dünya haritası projeksiyonu.',
    sections: [
      {
        heading: 'İlk Harita: Çevremizi Anlamak',
        paragraphs: [
          'Bir harita aslında dünyayı küçülterek avucumuza sığdırma çabasıdır. Bilinen en eski haritalar Babil’de kil tabletler üzerine çizilmiş nehir, dağ ve şehir şemalarıdır. Eski denizciler ise kıyı şekillerini ve güvenli limanları kaydetmek için yıldızlardan ve pusuladan yardım aldılar.',
          'Orta Çağ’da bazı haritalar doğruluktan çok inanç ve sembollerle çizilirdi; ancak 11. yüzyılda Kaşgarlı Mahmud’un Divanü Lügati’t-Türk adlı eserindeki yuvarlak dünya haritası ve Piri Reis’in 1513 tarihli şaşırtıcı deniz haritası dönemin ötesindeydi.'
        ]
      },
      {
        heading: 'Yuvarlak Dünyayı Düz Kâğıda Aktarmak',
        paragraphs: [
          'Dünya küre biçimindedir; bir portakal kabuğunu yırtmadan düz bir masaya yaymak nasıl imkânsızsa küresel dünyayı düz kâğıda hiç bozulmadan aktarmak da mümkün değildir. 16. yüzyılda Mercator denizcilerin yön bulmasını kolaylaştıran ünlü projeksiyonunu geliştirdi.',
          'Ancak bu harita türünde kutuplara yakın ülkeler (örneğin Grönland) gerçek boyutundan çok daha büyük görünür. Bu yüzden farklı amaçlar için farklı harita projeksiyonları kullanılır.'
        ]
      },
      {
        heading: 'Cepteki Canlı Atlas',
        paragraphs: [
          'Bugün uydular gezegenimizin her metresini yüksek çözünürlükle fotoğraflıyor. Telefonumuzdaki haritalar yalnızca yolları değil, trafik yoğunluğunu, yükseklik farklarını ve hava durumunu da anında gösteriyor. Harita artık kâğıtta sabit duran bir resim değil, yaşayan bir rehberdir.'
        ]
      }
    ],
    quote: 'Her harita, yalnızca yolların değil, bir çağın bildiği ve cesaret ettiği sınırların resmidir.',
    didYouKnow: [
      'Gerçekte Afrika kıtası, Mercator haritasında neredeyse aynı boyda görünen Grönland’dan yaklaşık 14 kat daha büyüktür.',
      'Piri Reis’in 1513 haritası Amerika kıtasının doğu kıyılarını olağanüstü ayrıntılarla göstermiştir.',
      'İlk GPS uyduları 1970’lerin sonunda yörüngeye fırlatılmaya başlandı.'
    ],
    vocabulary: [
      { word: 'şema', uzbek: 'sxema, chizma', example: 'Babil tabletinde şehir ve nehirleri gösteren basit bir şema vardı.', level: 'B1' },
      { word: 'bozulma', uzbek: 'buzilish, o‘zgarish', example: 'Küre yüzeyi düzleme aktarılırken belirli bir bozulma yaşanır.', level: 'B2' },
      { word: 'kıyı', uzbek: 'qirg‘oq, sohil', example: 'Deniz haritaları güvenli limanları ve kıyı çizgilerini işaretler.', level: 'B1' },
      { word: 'pusula', uzbek: 'kompas', example: 'Pusula kuzey yönünü göstererek açık denizlerde rehberlik eder.', level: 'B1' },
      { word: 'çözünürlük', uzbek: 'aniqlik darajasi (rezolyutsiya)', example: 'Uydular yüksek çözünürlüklü dünya görüntüleri üretir.', level: 'B2' },
      { word: 'cesaret etmek', uzbek: 'jur’at etmoq', example: 'Haritacılar bilinmeyen sulara açılmaya cesaret eden denizcilerden bilgi topladı.', level: 'B2' },
      { word: 'yörünge', uzbek: 'orbita', example: 'Navigasyon uyduları Dünya yörüngesinde düzenli döner.', level: 'B2' },
      { word: 'rehber', uzbek: 'yo‘lboshchi, qo‘llanma', example: 'Dijital haritalar şehir içi ulaşımda günlük rehberimiz oldu.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Dünya haritalarında neden her zaman bir miktar boyut veya şekil bozulması olur?',
        options: ['Kâğıtların ıslak olması', 'Küresel bir yüzeyi düz kâğıda aktarmanın geometrik zorluğu', 'Pusulanın kırılması', 'Yıldızların yer değiştirmesi'],
        correctIndex: 1,
        explanation: 'Bir kürenin yüzeyi hiç gerilmeden veya kesilmeden düzleme serilemez.'
      },
      {
        question: 'Mercator haritasında gerçekte olduğundan çok daha büyük görünen bölge hangisidir?',
        options: ['Ekvator çevresi', 'Grönland gibi kutuplara yakın bölgeler', 'Akdeniz', 'Arabistan'],
        correctIndex: 1,
        explanation: 'Mercator projeksiyonu kutuplara yaklaştıkça yüzölçümünü büyütür.'
      },
      {
        question: 'Afrika kıtası gerçekte Grönland’dan yaklaşık kaç kat büyüktür?',
        options: ['2 kat', '5 kat', '14 kat', '50 kat'],
        correctIndex: 2,
        explanation: 'Afrika yaklaşık 30 milyon km², Grönland ise yaklaşık 2,1 milyon km²’dir.'
      },
      {
        question: '1513 yılında çizdiği ünlü dünya haritasıyla tanınan denizci kimdir?',
        options: ['Piri Reis', 'Volta', 'Faraday', 'Ebbinghaus'],
        correctIndex: 0,
        explanation: 'Osmanlı amirali ve haritacısı Piri Reis’in haritası döneminin en gelişmiş çalışmalarındandır.'
      },
      {
        question: 'Divanü Lügati’t-Türk’teki yuvarlak dünya haritasını kim çizmiştir?',
        options: ['Kaşgarlı Mahmud', 'Isaac Newton', 'Eratosthenes', 'Cai Lun'],
        correctIndex: 0,
        explanation: 'Kaşgarlı Mahmud 11. yüzyılda Türk dünyasını ve çevresini gösteren özgün bir harita ekledi.'
      }
    ]
  },
  {
    id: 'yazi-nasil-ortaya-cikti',
    number: 39,
    chapterId: 'tarih-ve-kultur',
    title: 'Yazı Nasıl Ortaya Çıktı?',
    subtitle: 'Bir çuval arpanın sayısını unutmamak için kile basılan küçük çizgiler, tarih öncesi çağı kapatıp insanlık tarihini başlattı.',
    level: 'B1',
    readTime: 4,
    pageNumber: 228,
    visualKey: 'writing-origin',
    figureCaption: 'Şekil 5.7 — Resim işaretlerinden çivi yazısına ve modern fonetik alfabeye evrim çizgisi.',
    sections: [
      {
        heading: 'İlk İhtiyaç: Hafızayı Korumak',
        paragraphs: [
          'Yazının ilk olarak şiir ya da roman yazmak için icat edildiğini sanabilirsiniz. Oysa tarihçiler yazının çok daha pratik bir ihtiyaçtan doğduğunu keşfetti: muhasebe. Bundan yaklaşık 5.300 yıl önce Sümer şehirleri büyüdüğünde tapınak yöneticilerinin ne kadar tahıl, koyun ve zeytinyağı toplandığını unutmadan kaydetmesi gerekiyordu.',
          'İlk başta nesnelerin küçük resimleri (piktogramlar) ıslak kile çizildi. Zamanla çizimler sadeleşti ve kamış kalemlerin uç izleriyle oluşan üçgen biçimli “çivi yazısı” ortaya çıktı.'
        ]
      },
      {
        heading: 'Resimlerden Seslere Geçiş',
        paragraphs: [
          'Mısır’da ise aynı dönemlerde hiyeroglif adı verilen zarif semboller geliştirildi. İlk başlarda her nesne için ayrı bir çizim gerekiyordu; bu yüzden binlerce işareti ezberlemek yalnızca birkaç özel kâtibin başarabileceği zor bir işti.',
          'Büyük devrim Fenikelilerin yalnızca konuşma seslerini temsil eden yaklaşık 22 harflik alfabeyi geliştirmesiyle geldi. Artık her fikir için yeni bir resim çizmeye gerek yoktu; birkaç harf birleşerek bütün kelimeleri oluşturabiliyordu.'
        ]
      },
      {
        heading: 'Tarihin Başlangıcı',
        paragraphs: [
          'Yazının icadı o kadar büyük bir kırılma yarattı ki tarihçiler insanlık geçmişini “yazı öncesi” ve “tarihî dönemler” olarak ikiye ayırır. Çünkü yazı sayesinde bir neslin tecrübesi kaybolmaz; yüzyıllar sonra doğan bir okur bile eski bir filozofun ya da şairin sesini doğrudan duyabilir.'
        ]
      }
    ],
    quote: 'Söz rüzgârla uçar; yazı ise zamanın nehrine bırakılmış kalıcı bir izdir.',
    didYouKnow: [
      'Çivi yazısının ilk okunan örneklerinden çoğu ekmek, arpa ve hayvan sayılarını kaydeden günlük makbuzlardır.',
      'Göktürk (Orhun) alfabesi, Türkçenin ses yapısına uygun olarak geliştirilmiş en eski Türk alfabelerinden biridir.',
      '“Alfabe” kelimesi Yunan alfabesinin ilk iki harfi olan “alfa” ve “beta”dan doğmuştur.'
    ],
    vocabulary: [
      { word: 'muhasebe', uzbek: 'hisob-kitob, buxgalteriya', example: 'İlk yazı işaretleri tarım ürünlerinin muhasebesi için kullanıldı.', level: 'B2' },
      { word: 'sadeleşmek', uzbek: 'soddalashmoq', example: 'Zamanla ayrıntılı resimler hızlı yazılmak için sadeleşti.', level: 'B2' },
      { word: 'kamış', uzbek: 'qamish', example: 'Sümer kâtipleri kil tabletleri sivri kamış kalemlerle yazardı.', level: 'B2' },
      { word: 'temsil etmek', uzbek: 'ifodalamoq, vakillik qilmoq', example: 'Alfabedeki her harf belirli bir konuşma sesini temsil eder.', level: 'B2' },
      { word: 'devrim', uzbek: 'inqilob, tub o‘zgarish', example: 'Fonetik alfabenin doğuşu iletişimde büyük bir devrim yarattı.', level: 'B2' },
      { word: 'nesil', uzbek: 'avlod', example: 'Yazı bilgilerin bir nesilden diğerine aktarılmasını sağlar.', level: 'B1' },
      { word: 'kırılma', uzbek: 'burilish, sinish', example: 'Tarihçiler yazıyı insanlık geçmişindeki en büyük kırılma sayar.', level: 'B2' },
      { word: 'filozof', uzbek: 'faylasuf', example: 'Binlerce yıl önceki bir filozofun fikirlerini bugün okuyabiliyoruz.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'İlk yazılı belgeler genellikle ne amaçla hazırlanmıştır?',
        options: ['Aşk mektupları', 'Tahıl ve ticaret kayıtları (muhasebe)', 'Harita boyamak', 'Şarkı notası'],
        correctIndex: 1,
        explanation: 'İlk Sümer tabletleri ürün, hayvan ve vergi sayılarını tutmak için yapılmıştır.'
      },
      {
        question: 'Çivi yazısını geliştiren eski uygarlık hangisidir?',
        options: ['Sümerler', 'Romalılar', 'Mayalar', 'Vikingler'],
        correctIndex: 0,
        explanation: 'Mezopotamya’daki Sümerler yaklaşık 5.300 yıl önce çivi yazısını oluşturdu.'
      },
      {
        question: 'Sesleri temsil eden yaklaşık 22 harflik ilk pratik alfabeyi kimler geliştirdi?',
        options: ['Fenikeliler', 'Aztekler', 'Moğollar', 'İnuitler'],
        correctIndex: 0,
        explanation: 'Fenike alfabesi Yunan, Latin ve birçok modern alfabenin atası olmuştur.'
      },
      {
        question: '“Alfabe” sözcüğü hangi iki harfin adından türemiştir?',
        options: ['A ve Z', 'Alfa ve Beta', 'Elif ve Mim', 'Delta ve Gama'],
        correctIndex: 1,
        explanation: 'Yunancadaki ilk iki harf “alfa” ve “beta” kelimenin kökenidir.'
      },
      {
        question: 'Tarihçiler yazının icadını neden yeni bir çağın başlangıcı kabul eder?',
        options: ['O gün yağmur yağdığı için', 'İnsanlık hafızasını kalıcı ve doğrudan okuyabildiğimiz için', 'Dünya soğuduğu için', 'Denizler büyüdüğü için'],
        correctIndex: 1,
        explanation: 'Yazılı kaynaklar olayları ve düşünceleri kesin biçimde incelemeyi mümkün kılar.'
      }
    ]
  }
];
