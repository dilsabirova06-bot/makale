import type { Article } from '../../types/book';
import { BOOK_ASSETS } from '../assets';

export const CHAPTER_3_ARTICLES: Article[] = [
  {
    id: 'insan-beyni-nasil-calisir',
    number: 17,
    chapterId: 'bilim-ve-teknoloji',
    title: 'İnsan Beyni Nasıl Çalışır?',
    subtitle: 'Yaklaşık bir buçuk kilogramlık bu organ, milyarlarca elektrik sinyaliyle düşüncelerimizi, anılarımızı ve duygularımızı örer.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 108,
    visualKey: 'brain',
    figureCaption: 'Şekil 3.1 — Sinir hücreleri (nöronlar) arasındaki sinaptik bağlantılar ve elektrik iletimi.',
    photoImage: BOOK_ASSETS.scienceSpace,
    sections: [
      {
        heading: 'Milyarlarca Nöronun Sessiz Ağı',
        paragraphs: [
          'İnsan beyni bilinen evrendeki en karmaşık yapılardan biridir. Ortalama 1,4 kilogram ağırlığında olmasına rağmen içinde yaklaşık 86 milyar sinir hücresi, yani nöron bulunur. Her nöron çevresindeki binlerce diğer nöronla sinaps adı verilen bağlantılar kurar.',
          'Bir şarkıyı hatırladığınızda, sıcak bir fincanı hissettiğinizde ya da yeni bir Türkçe kelime öğrendiğinizde bu hücreler arasında minik elektrik ve kimyasal sinyaller dolaşır. Düşünce dediğimiz şey aslında bu devasa ağın eş zamanlı uyumudur.'
        ]
      },
      {
        heading: 'Görev Bölümü ve Esneklik',
        paragraphs: [
          'Beynin farklı bölgeleri farklı işlerde uzmanlaşmıştır. Ön bölge planlama ve karar vermeyi yönetirken arka kısım görme bilgilerini işler. Hipokampus adlı yapı yeni anıların oluşmasına yardım eder; beyincik ise yürümekten piyano çalmaya kadar tüm denge ve koordinasyonu sağlar.',
          'En umut verici özelliklerden biri de nöroplastisite yani beynin kendini yeniden şekillendirebilme yeteneğidir. Yeni bir beceri çalıştığınızda ilgili nöronlar arasındaki bağlantılar güçlenir. Yani beyin yaşınız kaç olursa olsun öğrenmeye açıktır.'
        ]
      },
      {
        heading: 'Yüksek Enerji Tüketicisi',
        paragraphs: [
          'Beyin vücut ağırlığımızın yalnızca yüzde ikisini oluşturur; ama günlük enerjimizin yaklaşık yüzde yirmisini tek başına tüketir. Bu nedenle düzenli uyku, dengeli beslenme, temiz hava ve zihinsel egzersiz beynin sağlıklı çalışması için vazgeçilmezdir.'
        ]
      }
    ],
    quote: 'Beyin sabit bir makine değil; her yeni kitapla, her yeni soruyla kendini yeniden çizen canlı bir haritadır.',
    didYouKnow: [
      'Beynin kendisinde ağrı reseptörleri yoktur; baş ağrısı aslında çevredeki zarlar ve damarlardan kaynaklanır.',
      'Uyanıkken beynimizin ürettiği elektrik gücü küçük bir LED ampulü yakmaya yetecek düzeydedir.',
      'Bir bilgi öğrenildiğinde nöronlar arasında yeni fiziksel bağlantılar birkaç dakika içinde oluşmaya başlar.'
    ],
    vocabulary: [
      { word: 'karmaşık', uzbek: 'murakkab', example: 'İnsan beyni doğanın en karmaşık organlarından biridir.', level: 'B1' },
      { word: 'bağlantı', uzbek: 'bog‘lanish, aloqa', example: 'Tekrar ettikçe sinir hücreleri arasındaki bağlantılar güçlenir.', level: 'B1' },
      { word: 'eş zamanlı', uzbek: 'bir vaqtda sodir bo‘ladigan', example: 'Müzik dinlerken beynin birçok bölgesi eş zamanlı çalışır.', level: 'C1' },
      { word: 'uzmanlaşmak', uzbek: 'ixtisoslashmoq', example: 'Beynin arka lobu görsel bilgileri işlemekte uzmanlaşmıştır.', level: 'B2' },
      { word: 'şekillendirmek', uzbek: 'shakllantirmoq', example: 'Yeni alışkanlıklar zihnimizi olumlu yönde şekillendirir.', level: 'B2' },
      { word: 'tüketmek', uzbek: 'iste’mol qilmoq, sarflamoq', example: 'Beyin günlük enerjimizin yaklaşık beşte birini tüketir.', level: 'B2' },
      { word: 'vazgeçilmez', uzbek: 'voz kechib bo‘lmaydigan, zarur', example: 'Kaliteli uyku zihin sağlığı için vazgeçilmezdir.', level: 'B2' },
      { word: 'koordinasyon', uzbek: 'muvofiqlashtirish, uyg‘unlik', example: 'Bisiklet sürmek iyi bir denge ve koordinasyon gerektirir.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'İnsan beyninde yaklaşık kaç milyar nöron bulunur?',
        options: ['86 milyon', '860 milyon', '86 milyar', '8 trilyon'],
        correctIndex: 2,
        explanation: 'Bilimsel tahminlere göre insan beyninde yaklaşık 86 milyar sinir hücresi vardır.'
      },
      {
        question: 'Beyin vücut ağırlığının %2’si olmasına rağmen enerjinin yaklaşık yüzde kaçını tüketir?',
        options: ['%2', '%5', '%20', '%50'],
        correctIndex: 2,
        explanation: 'Yoğun sinirsel etkinlik nedeniyle beyin günlük enerjimizin yaklaşık yüzde 20’sini kullanır.'
      },
      {
        question: 'Beynin yeni deneyimlerle kendini yeniden şekillendirme yeteneğine ne denir?',
        options: ['Nöroplastisite', 'Ekolokasyon', 'Kırılma', 'Biyolüminesans'],
        correctIndex: 0,
        explanation: 'Öğrenmeyle bağlantıların güçlenmesi ve değişmesi nöroplastisite olarak adlandırılır.'
      },
      {
        question: 'Yeni anıların oluşmasında temel rol oynayan beyin yapısı hangisidir?',
        options: ['Hipokampus', 'Kulak zarı', 'Akciğer', 'Kaburga'],
        correctIndex: 0,
        explanation: 'Hipokampus yeni bilgilerin kalıcı hafızaya aktarılmasına yardımcı olur.'
      },
      {
        question: 'Beynin hangi bölgesi denge ve hareket koordinasyonunu sağlar?',
        options: ['Beyincik', 'Ön alın lobu', 'Burun kökü', 'Göz merceği'],
        correctIndex: 0,
        explanation: 'Beyincik yürüyüş, spor ve ince kas hareketlerinin uyumunu düzenler.'
      }
    ]
  },
  {
    id: 'yapay-zeka-nedir-nasil-calisir',
    number: 18,
    chapterId: 'bilim-ve-teknoloji',
    title: 'Yapay Zekâ Nedir ve Nasıl Çalışır?',
    subtitle: 'Milyonlarca örnekten örüntü öğrenen bilgisayar sistemleri, günümüzün en hızlı gelişen teknolojilerinden biridir.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 112,
    visualKey: 'ai-network',
    figureCaption: 'Şekil 3.2 — Girdi katmanından çıktı katmanına bilgi işleyen yapay sinir ağı modeli.',
    sections: [
      {
        heading: 'Klasik Yazılımdan Öğrenen Sistemlere',
        paragraphs: [
          'Geleneksel bilgisayar programları çok katı kurallarla çalışır. Bir programcı bilgisayara her adımı tek tek yazar: “Eğer kullanıcı bu düğmeye basarsa şu pencereyi aç.” Oysa yapay zekâ, kuralları ezberlemek yerine verilerden kendi kendine öğrenme yeteneğine odaklanır.',
          'Örneğin bir bilgisayara bir kediyi tanıtmak için “iki sivri kulak ve bıyık” diye yazmak yeterli değildir; çünkü her fotoğraf farklıdır. Bunun yerine yapay zekâya binlerce kedi fotoğrafı gösterilir. Sistem zamanla pikseller arasındaki ortak özellikleri ve örüntüleri kendi kendine keşfeder.'
        ]
      },
      {
        heading: 'Yapay Sinir Ağları',
        paragraphs: [
          'Modern yapay zekâ sistemlerinin çoğu insan beynindeki nöronlardan esinlenen yapay sinir ağlarını kullanır. Bu ağlarda bilgi katman katman ilerler. İlk katman basit çizgileri ve renk geçişlerini ayırt ederken üst katmanlar yüzleri, kelimeleri veya karmaşık ilişkileri anlamlandırır.',
          'Dil çevirisinden tıbbi görüntü analizine, hava durumu tahmininden sesli kitap okumaya kadar pek çok alanda bu teknoloji günlük hayatımızı kolaylaştırır.'
        ]
      },
      {
        heading: 'Sınırları ve İnsan Sorumluluğu',
        paragraphs: [
          'Yapay zekâ çok hızlı hesaplama yapabilir ama insan gibi gerçek duygulara, bilince ya da ahlaki sezgiye sahip değildir. Eğitildiği verilerdeki hataları tekrarlayabilir. Bu nedenle teknolojiyi bilinçli kullanmak, bilgiyi doğrulamak ve insan yargısını korumak her zaman büyük önem taşır.'
        ]
      }
    ],
    quote: 'Yapay zekâ güçlü bir araçtır; ancak anlamı, vicdanı ve yönü belirleyen her zaman insandır.',
    didYouKnow: [
      '“Yapay zekâ” terimi ilk kez 1956 yılında Amerika’daki Dartmouth Konferansı’nda kullanıldı.',
      'Bir yapay zekâ modelinin eğitimi sırasında aynı veriyi milyonlarca kez taraması gerekebilir.',
      'Tıp alanında yapay zekâ, röntgen görüntülerindeki erken değişiklikleri doktorlara yardımcı olmak için işaretleyebilir.'
    ],
    vocabulary: [
      { word: 'örüntü', uzbek: 'naqsh, takrorlanuvchi qonuniyat', example: 'Yapay zekâ büyük veri içindeki gizli örüntüleri bulur.', level: 'C1' },
      { word: 'katı', uzbek: 'qattiq, qat’iy', example: 'Klasik yazılımlar önceden belirlenmiş katı kurallarla çalışır.', level: 'B2' },
      { word: 'ayırt etmek', uzbek: 'farqlamoq, ajratmoq', example: 'Program fotoğraflardaki kedi ve köpekleri kolayca ayırt edebiliyor.', level: 'B2' },
      { word: 'katman', uzbek: 'qatlam', example: 'Yapay sinir ağları birbirine bağlı birçok katmandan oluşur.', level: 'B2' },
      { word: 'doğrulamak', uzbek: 'tasdiqlamoq, tekshirib ko‘rmoq', example: 'Önemli bilgileri güvenilir kaynaklardan doğrulamak gerekir.', level: 'B2' },
      { word: 'sezgi', uzbek: 'sezgi, ichki tuyg‘u', example: 'Bilgisayarların insan gibi ahlaki sezgisi yoktur.', level: 'C1' },
      { word: 'bilinç', uzbek: 'ong', example: 'Gerçek düşünme ve bilinç yalnızca canlılara özgü bir deneyimdir.', level: 'B2' },
      { word: 'taramak', uzbek: 'skanerlamoq, ko‘rib chiqmoq', example: 'Model milyonlarca cümleyi kısa sürede tarayarak öğrenir.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Yapay zekâyı geleneksel yazılımlardan ayıran en önemli özellik nedir?',
        options: ['Sadece internetsiz çalışması', 'Verilerden örüntü öğrenerek kendini geliştirmesi', 'Hiç elektrik harcamaması', 'Sadece sayı yazabilmesi'],
        correctIndex: 1,
        explanation: 'Yapay zekâ sabit kuralları uygulamak yerine örnek verilerden örüntü çıkarır.'
      },
      {
        question: 'Yapay sinir ağları doğadaki hangi yapıdan esinlenmiştir?',
        options: ['Ağaç köklerinden', 'İnsan beynindeki nöronlardan', 'Kar tanelerinden', 'Volkan bacalarından'],
        correctIndex: 1,
        explanation: 'Yapay sinir ağları katmanlı düğümleriyle beyindeki sinir ağlarından ilham alır.'
      },
      {
        question: '“Yapay zekâ” terimi ilk kez hangi yılda kullanıldı?',
        options: ['1920', '1956', '1999', '2018'],
        correctIndex: 1,
        explanation: 'Terim 1956 yılındaki Dartmouth Konferansı’nda bilimsel bir alan olarak tanımlandı.'
      },
      {
        question: 'Yapay zekânın temel sınırlarından biri nedir?',
        options: ['Çok yavaş çarpma yapması', 'Gerçek bilinç ve ahlaki sezgiye sahip olmaması', 'Görüntü okuyamaması', 'Yazı yazamaması'],
        correctIndex: 1,
        explanation: 'İstatistiksel hesaplamalar yapabilir ancak insani duygulara ve bilince sahip değildir.'
      },
      {
        question: 'Yapay zekâ çıktılarıyla çalışırken ne yapmak önemlidir?',
        options: ['Hiç okumadan paylaşmak', 'Bilgiyi güvenilir kaynaklarla doğrulamak', 'Bilgisayarı kapatmamak', 'Tüm kitapları silmek'],
        correctIndex: 1,
        explanation: 'Verilerden kaynaklanan hatalar olabileceği için insan kontrolü ve doğrulama gereklidir.'
      }
    ]
  },
  {
    id: 'internet-bilgileri-nasil-iletir',
    number: 19,
    chapterId: 'bilim-ve-teknoloji',
    title: 'İnternet Bilgileri Nasıl İletir?',
    subtitle: 'Bir mesaj gönderdiğinizde kelimeleriniz görünmez ışık paketlerine dönüşerek saniyeler içinde kıtalar aşar.',
    level: 'B1',
    readTime: 4,
    pageNumber: 116,
    visualKey: 'internet-packets',
    figureCaption: 'Şekil 3.3 — Bir mesajın veri paketlerine bölünerek fiber optik kablolarla hedefe ulaşması.',
    sections: [
      {
        heading: 'Görünmez Bulut Değil, Gerçek Kablolar',
        paragraphs: [
          'İnternet çoğu zaman havada süzülen görünmez bir bulut gibi hayal edilir. Oysa dünya çapındaki internet trafiğinin yaklaşık yüzde 98’i okyanus tabanlarına döşenmiş ince fiber optik kablolar üzerinden taşınır. Bu kablolar saç teli inceliğindeki cam liflerden oluşur.',
          'Veriler bu cam liflerin içinden elektrik yerine lazer ışığı darbeleri olarak ilerler. Işık neredeyse boşluk hızına yakın hareket ettiği için İstanbul’dan Tokyo’ya gönderilen bir e-posta saniyenin çok küçük bir kesrinde karşı kıtaya ulaşabilir.'
        ]
      },
      {
        heading: 'Paketler Hâlinde Yolculuk',
        paragraphs: [
          'Büyük bir fotoğraf ya da makale tek parça hâlinde gönderilmez. Bunun yerine “paket” adı verilen küçük dijital parçalara bölünür. Her paketin üzerinde gönderen ve alıcı adres bilgileri yer alır; tıpkı üzerine pul yapıştırılmış zarflar gibi.',
          'Yönlendirici (router) cihazları bu paketleri en uygun ve en az yoğun yollardan hedefe doğru aktarır. Paketler bazen farklı yollardan gider ama hedef cihaza ulaştığında numaralarına bakılarak yeniden eksiksiz biçimde birleştirilir.'
        ]
      },
      {
        heading: 'IP Adresleri ve Ortak Dil',
        paragraphs: [
          'Her cihazın ağ üzerinde tanınmasını sağlayan özel bir IP adresi vardır. Bilgisayarların birbirini anlayabilmesi için TCP/IP adı verilen ortak iletişim kuralları kullanılır. Bu sayede farklı ülkelerdeki ve farklı markalardaki milyarlarca cihaz tek bir küresel kütüphane gibi konuşabilir.'
        ]
      }
    ],
    quote: 'Modern çağda kıtaları birbirine bağlayan görünmez köprüler, denizin altından geçen incecik ışık iplikleridir.',
    didYouKnow: [
      'Okyanus tabanındaki fiber optik kabloların toplam uzunluğu Dünya’nın çevresini onlarca kez sarabilir.',
      'DNS sistemi, akılda kalması zor IP numaralarını “ornek.com” gibi okunabilir isimlere çeviren bir telefon rehberi gibidir.',
      'İlk internet mesajı 1969 yılında gönderilmiş ve sistem çöktüğü için sadece “LO” harfleri ulaşmıştır.'
    ],
    vocabulary: [
      { word: 'döşemek', uzbek: 'yotqizmoq (kabel, gilam)', example: 'Mühendisler okyanus tabanına binlerce kilometrelik kablo döşedi.', level: 'B2' },
      { word: 'lif', uzbek: 'tola', example: 'Fiber optik kablolar ince cam liflerden üretilir.', level: 'B2' },
      { word: 'bölünmek', uzbek: 'bo‘linmoq', example: 'Gönderilen her dosya küçük veri paketlerine bölünür.', level: 'B1' },
      { word: 'yönlendirici', uzbek: 'yo‘naltiruvchi (router)', example: 'Yönlendirici cihazı paketleri en hızlı rotaya aktarır.', level: 'B2' },
      { word: 'eksiksiz', uzbek: 'bekamu-ko‘st, to‘liq', example: 'Tüm parçalar ulaştığında mesaj eksiksiz birleştirilir.', level: 'B2' },
      { word: 'küresel', uzbek: 'global, dunyo miqyosidagi', example: 'İnternet bilgiye ulaşmayı küresel ölçekte kolaylaştırdı.', level: 'B2' },
      { word: 'darbe', uzbek: 'zarba, impuls', example: 'Bilgi cam içinde ışık darbeleri biçiminde yolculuk eder.', level: 'B2' },
      { word: 'akılda kalmak', uzbek: 'esda qolmoq', example: 'Kısa ve anlamlı web adresleri daha kolay akılda kalır.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Küresel internet trafiğinin büyük kısmı nasıl taşınır?',
        options: ['Yalnızca uydularla', 'Okyanus tabanındaki fiber optik kablolarla', 'Radyo kuleleriyle', 'Kuşlarla'],
        correctIndex: 1,
        explanation: 'İnternet trafiğinin yaklaşık yüzde 98’i deniz altı fiber optik kablolarla taşınır.'
      },
      {
        question: 'Fiber optik kablolar veriyi hangi biçimde iletir?',
        options: ['Ses dalgaları olarak', 'Işık darbeleri olarak', 'Su basıncıyla', 'Dumanla'],
        correctIndex: 1,
        explanation: 'İnce cam liflerin içinden geçen lazer ışığı verileri son derece hızlı taşır.'
      },
      {
        question: 'Büyük bir dosya gönderilirken internet neden onu küçük paketlere böler?',
        options: ['Daha ağır olması için', 'Yolların daha verimli kullanılması ve hızlı aktarım için', 'Dosyayı silmek için', 'Ekranı karartmak için'],
        correctIndex: 1,
        explanation: 'Paketleme sayesinde veriler boş yollardan ilerler ve bir sorun olursa yalnızca eksik paket yeniden istenir.'
      },
      {
        question: 'Web isimlerini IP adreslerine çeviren sisteme ne ad verilir?',
        options: ['GPS', 'DNS', 'LED', 'PDF'],
        correctIndex: 1,
        explanation: 'DNS, alan adlarını bilgisayarların kullandığı IP numaralarına dönüştürür.'
      },
      {
        question: 'İnternet üzerinden ilk mesaj denemesi hangi yılda yapılmıştır?',
        options: ['1912', '1945', '1969', '2001'],
        correctIndex: 2,
        explanation: '1969’da ARPANET üzerinden ilk mesaj gönderme denemesi gerçekleştirilmiştir.'
      }
    ]
  },
  {
    id: 'robotlar-gelecekte-hayatimizi-nasil-degistirebilir',
    number: 20,
    chapterId: 'bilim-ve-teknoloji',
    title: 'Robotlar Gelecekte Hayatımızı Nasıl Değiştirebilir?',
    subtitle: 'Fabrika kollarından hassas ameliyat yardımcılarına kadar robotlar insan emeğinin yanında yeni roller üstleniyor.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 120,
    visualKey: 'robotics',
    figureCaption: 'Şekil 3.4 — Algılayıcı (sensör), işlemci ve hareket mekanizmasının kapalı geri bildirim döngüsü.',
    sections: [
      {
        heading: 'Üç Temel Parça: Algıla, Düşün, Hareket Et',
        paragraphs: [
          'Robot denince aklımıza çoğu zaman bilim kurgu filmlerindeki insansı makineler gelir. Oysa gerçek dünyadaki robotların çoğu oldukça farklı görünür: evimizi süpüren küçük bir disk, otomobil üreten güçlü bir mekanik kol ya da Mars yüzeyinde taş inceleyen tekerlekli bir keşif aracı.',
          'Bir makineyi robot yapan üç temel özellik vardır. Önce sensörleriyle çevresini algılar; ardından işlemcisiyle bu bilgiyi değerlendirip karar verir; son olarak motorları aracılığıyla fiziksel bir hareket gerçekleştirir.'
        ]
      },
      {
        heading: 'Tehlikeli ve Tekrarlayan İşlerde Büyük Yardım',
        paragraphs: [
          'Robotlar özellikle insanların yorulduğu, zorlandığı ya da tehlikeyle karşılaştığı görevlerde büyük avantaj sağlar. Deprem enkazlarında arama kurtarma çalışmaları, derin okyanus araştırmaları ve zararlı kimyasallarla yapılan temizlik işleri buna iyi örnektir.',
          'Tıp alanında da cerrahi robotlar doktorların el titremesini ortadan kaldırarak çok küçük kesilerle hassas ameliyatlar yapılmasına yardımcı olur. Bu sayede hastalar daha kısa sürede iyileşir.'
        ]
      },
      {
        heading: 'İnsanın Yerini Almak mı, Güçlendirmek mi?',
        paragraphs: [
          'Geleceğin en önemli sorusu robotların insanlarla nasıl birlikte çalışacağıdır. Tekrarlayan ağır işler otomasyona devredildikçe insanlar yaratıcılık, empati, sanat, eğitim ve stratejik karar verme gibi insanî becerilere daha fazla zaman ayırabilir. İyi tasarlanmış teknoloji, insanı dışlamak yerine onu destekler.'
        ]
      }
    ],
    quote: 'En iyi robot, insanın yerine geçmeye çalışan değil, insanın daha insani işlere vakit ayırmasını sağlayandır.',
    didYouKnow: [
      '“Robot” kelimesi Çekçe “zorunlu iş, emek” anlamına gelen “robota” sözcüğünden türemiştir.',
      'Mars’ta görev yapan Perseverance keşif aracı, milyonlarca kilometre uzaktan bilim insanlarına veri gönderen bir robottur.',
      'Modern tarım robotları kameralarla yabancı otları tanıyarak gereksiz ilaç kullanımını büyük ölçüde azaltır.'
    ],
    vocabulary: [
      { word: 'algılayıcı', uzbek: 'datchik, sezgir moslama', example: 'Robot önündeki engeli kızılötesi algılayıcıyla fark etti.', level: 'B2' },
      { word: 'hassas', uzbek: 'nozik, aniq', example: 'Cerrahi robotlar çok hassas hareketler yapabilir.', level: 'B2' },
      { word: 'tekrarlayan', uzbek: 'takrorlanuvchi', example: 'Tekrarlayan fabrika işleri artık makinelerle daha hızlı yapılıyor.', level: 'B2' },
      { word: 'enkaz', uzbek: 'vayrona, xaroba', example: 'Arama kurtarma ekipleri enkaz altında ses dinledi.', level: 'B2' },
      { word: 'türemek', uzbek: 'kelib chiqmoq (so‘z)', example: 'Robot sözcüğü eski bir Çekçe kelimeden türemiştir.', level: 'B2' },
      { word: 'empati', uzbek: 'hamdardlik, o‘zini boshqa o‘rniga qo‘yish', example: 'Eğitim ve bakımda empati makinelerin yerini alamayacağı bir değerdir.', level: 'B2' },
      { word: 'devretmek', uzbek: 'topshirmoq, o‘tkazmoq', example: 'Tehlikeli görevleri robotlara devretmek güvenliği artırır.', level: 'C1' },
      { word: 'dışlamak', uzbek: 'chetlatmoq, tashqarida qoldirmoq', example: 'Teknoloji toplumu dışlamak yerine herkese fayda sağlamalıdır.', level: 'B2' }
    ],
    quiz: [
      {
        question: '“Robot” kelimesi hangi dildeki “robota” sözcüğünden gelmiştir?',
        options: ['İtalyanca', 'Çekçe', 'Japonca', 'Latince'],
        correctIndex: 1,
        explanation: 'Kelime Çekçe “emek, zorunlu çalışma” anlamındaki “robota”dan türemiştir.'
      },
      {
        question: 'Bir robotun üç temel işlevi sırasıyla hangisidir?',
        options: ['Uçmak, yüzmek, konuşmak', 'Algılamak, karar vermek, hareket etmek', 'Yemek, uyumak, çizmek', 'Isıtmak, soğutmak, durmak'],
        correctIndex: 1,
        explanation: 'Sensörle algılama, işlemciyle karar verme ve motorla eylem robotun temel döngüsüdür.'
      },
      {
        question: 'Cerrahi robotların doktorlara sağladığı önemli fayda nedir?',
        options: ['Ameliyatı doktorsuz bitirmek', 'El titremesini azaltıp çok hassas hareket etmek', 'Hastayı uyutmamak', 'İlaç üretmek'],
        correctIndex: 1,
        explanation: 'Cerrahi robotlar doktorun komutlarını çok küçük ve titreşimsiz hareketlere dönüştürür.'
      },
      {
        question: 'Mars’ta taş ve toprak inceleyen ünlü keşif robotu hangisidir?',
        options: ['Voyager', 'Perseverance', 'Apollo', 'Sputnik'],
        correctIndex: 1,
        explanation: 'Perseverance, Mars yüzeyinde bilimsel örnekler toplayan gelişmiş bir robottur.'
      },
      {
        question: 'Robotlar yaygınlaştıkça insanların hangi alanlara daha çok odaklanacağı düşünülür?',
        options: ['Yalnızca ağır yük taşımaya', 'Yaratıcılık, empati ve karmaşık karar vermeye', 'Hiç çalışmamaya', 'Mekanik vidalamaya'],
        correctIndex: 1,
        explanation: 'Otomasyon rutin işleri devraldıkça insanî ve yaratıcı beceriler daha fazla öne çıkar.'
      }
    ]
  },
  {
    id: 'uzayda-ses-duyulabilir-mi',
    number: 21,
    chapterId: 'bilim-ve-teknoloji',
    title: 'Uzayda Ses Duyulabilir mi?',
    subtitle: 'Bilim kurgu filmlerindeki gürültülü patlamaların aksine gerçek uzay derin ve mutlak bir sessizliğe bürünmüştür.',
    level: 'B1',
    readTime: 4,
    pageNumber: 124,
    visualKey: 'space-silence',
    figureCaption: 'Şekil 3.5 — Sesin madde içinde titreşimle yayılmasına karşılık boşlukta ilerleyememesi.',
    sections: [
      {
        heading: 'Sesin Yolculuk İçin Bir Aracıya İhtiyacı Vardır',
        paragraphs: [
          'Bir gitar teline dokunduğunuzda tel titrer ve çevresindeki hava moleküllerini sıkıştırıp gevşetir. Bu titreşimler bir domino taşı gibi birbirine aktarılır ve kulağımıza ulaştığında beynimiz bunu ses olarak algılar.',
          'Yani ses dalgaları ışığın aksine boşlukta ilerleyemez. İlerlemek için mutlaka hava, su ya da katı bir cisim gibi maddesel bir ortama ihtiyaç duyar. Su altında kulağımıza gelen boğuk sesler ya da duvarın arkasından duyduğumuz ayak sesleri bu kuralın sonucudur.'
        ]
      },
      {
        heading: 'Uzayın Sessizliği',
        paragraphs: [
          'Dünya atmosferinin dışına çıkıldığında hava molekülleri neredeyse tamamen kaybolur. Uzay, bilinen anlamda dev bir vakum yani boşluktur. İki yıldız çarpışsa ya da bir meteor patlasa bile bu titreşimleri taşıyacak yeterli parçacık bulunmadığı için insan kulağı hiçbir şey duymaz.',
          'Bu yüzden uzay yürüyüşü yapan astronotlar yan yana dursalar dahi doğrudan bağırarak anlaşamazlar. Kasklarının içindeki mikrofonlar sesi radyo dalgalarına çevirir; radyo dalgaları ise ışık gibi elektromanyetik olduğu için uzay boşluğunda rahatça yolculuk edebilir.'
        ]
      },
      {
        heading: 'Bir İstisna: Dokunarak Duyulan Ses',
        paragraphs: [
          'Yine de astronotlar uzayda kasklarını birbirine değdirirlerse konuşmalarını duyabilirler. Çünkü ses titreşimleri hava yerine doğrudan katı kask camı üzerinden birinden diğerine geçebilir. Benzer şekilde bilim insanları gezegenlerin yaydığı elektromanyetik dalgaları özel araçlarla ses frekansına çevirerek “uzayın şarkısını” dinler.'
        ]
      }
    ],
    quote: 'Evrenin en görkemli olayları, insan kulağının yetişemediği derin bir sükûnet içinde gerçekleşir.',
    didYouKnow: [
      'Bir tren rayına kulağınızı dayadığınızda sesi havadakinden çok daha erken duyarsınız; çünkü ses katılarda daha hızlı ilerler.',
      'Ay’ın atmosferi olmadığı için astronotlar yürürken ayak seslerini ancak uzay giysisi tabanındaki titreşimlerden hisseder.',
      'Elektromanyetik dalgalar (ışık, radyo, X-ışını) sesin aksine boşlukta saniyede 300.000 km hızla yayılır.'
    ],
    vocabulary: [
      { word: 'titreşim', uzbek: 'tebranish, vibratsiya', example: 'Ses dalgaları havadaki küçük titreşimlerle yayılır.', level: 'B2' },
      { word: 'boşluk', uzbek: 'bo‘shliq, vakuum', example: 'Ses madde olmadığı için uzay boşluğunda ilerleyemez.', level: 'B1' },
      { word: 'boğuk', uzbek: 'bo‘g‘iq, xira (tovush)', example: 'Havuzun altında konuşmalar boğuk biçimde duyulur.', level: 'B2' },
      { word: 'aracı', uzbek: 'vositachi, o‘tkazuvchi', example: 'Sesin kulağa ulaşması için hava gibi bir aracı gerekir.', level: 'B2' },
      { word: 'kask', uzbek: 'shlem, dubulg‘a', example: 'Astronotların kaskları telsiz ve iletişim donanımına sahiptir.', level: 'B1' },
      { word: 'değdirmek', uzbek: 'tekkizmoq', example: 'İki astronot kasklarını birbirine değdirerek ses iletebilir.', level: 'B2' },
      { word: 'sükûnet', uzbek: 'sukunat, tinchlik', example: 'Gece yarısı vadinin üzerinde derin bir sükûnet vardı.', level: 'C1' },
      { word: 'mutlak', uzbek: 'mutlaq', example: 'Derin uzayda mutlak bir sessizlik hâkimdir.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Uzayda ses neden duyulmaz?',
        options: ['Güneş çok gürültülü olduğu için', 'Sesin yayılacağı hava gibi maddesel bir ortam olmadığı için', 'Uzay çok parlak olduğu için', 'Kulaklarımız uzayda kapandığı için'],
        correctIndex: 1,
        explanation: 'Ses dalgaları mekanik titreşimlerdir ve vakum ortamında taşınamaz.'
      },
      {
        question: 'Astronotlar uzay yürüyüşünde nasıl iletişim kurar?',
        options: ['Bağırarak', 'Radyo dalgaları kullanan telsizlerle', 'Kâğıt uçak atarak', 'Duman işaretiyle'],
        correctIndex: 1,
        explanation: 'Elektromanyetik radyo dalgaları sesin aksine boşlukta kolayca ilerler.'
      },
      {
        question: 'İki astronot telsiz olmadan seslerini birbirine nasıl iletebilir?',
        options: ['El sallayarak', 'Kasklarını birbirine değdirerek', 'Hızla zıplayarak', 'Gözlerini kapatarak'],
        correctIndex: 1,
        explanation: 'Ses titreşimleri katı kask yüzeyinden doğrudan diğer kaska geçebilir.'
      },
      {
        question: 'Ses hangi ortamda en hızlı ilerler?',
        options: ['Uzay boşluğunda', 'Sıvılarda', 'Katı maddelerde', 'Sadece karanlıkta'],
        correctIndex: 2,
        explanation: 'Katı maddelerde tanecikler birbirine çok yakın olduğundan titreşim hızla aktarılır.'
      },
      {
        question: 'Işık ve radyo dalgalarının ses dalgalarından temel farkı nedir?',
        options: ['Daha ağır olmaları', 'Boşlukta yayılabilmeleri', 'Yalnızca gece oluşmaları', 'Sadece suda çalışmaları'],
        correctIndex: 1,
        explanation: 'Elektromanyetik dalgalar yayılmak için maddesel ortama ihtiyaç duymaz.'
      }
    ]
  },
  {
    id: 'gunes-enerjisi-nasil-elektrige-donusur',
    number: 22,
    chapterId: 'bilim-ve-teknoloji',
    title: 'Güneş Enerjisi Nasıl Elektriğe Dönüşür?',
    subtitle: 'Çatılardaki koyu mavi paneller, gökyüzünden düşen sessiz ışık taneciklerini doğrudan temiz elektriğe çevirir.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 128,
    visualKey: 'solar-energy',
    figureCaption: 'Şekil 3.6 — Fotovoltaik hücrede güneş fotonlarının elektronları harekete geçirerek akım üretmesi.',
    sections: [
      {
        heading: 'Bir Saatte Bir Yıllık Enerji',
        paragraphs: [
          'Güneş, Dünya’ya her bir saat içinde bütün insanlığın bir yıl boyunca tükettiğinden daha fazla enerji gönderir. Üstelik bu kaynak tükenmezdir, sessizdir ve duman çıkarmaz. Bu ışığı kullanılabilir elektriğe dönüştürmenin en yaygın yolu güneş panelleridir.',
          'Bir güneş paneli aslında fotovoltaik adı verilen onlarca küçük hücrenin bir araya gelmesiyle oluşur. Fotovoltaik kelimesi ışık anlamına gelen “foto” ve elektrik gerilimine işaret eden “volt” köklerinden doğmuştur.'
        ]
      },
      {
        heading: 'Silisyumun İçindeki Işık Dansı',
        paragraphs: [
          'Güneş hücrelerinin çoğu doğada kumun ana maddesi olan silisyumdan üretilir. Bir hücrede iki ince silisyum tabakası üst üste konur: biri fazladan elektron içeren negatif katman, diğeri elektron eksiği bulunan pozitif katman. İkisinin arasında doğal bir elektrik alanı oluşur.',
          'Güneş ışığındaki enerji paketleri yani fotonlar bu panele çarptığında silisyumdaki elektronları yerinden koparır. Elektrik alanı bu serbest elektronları tek bir yöne doğru iter. İletken tellerden geçen bu düzenli elektron akışı tam anlamıyla elektrik akımıdır.'
        ]
      },
      {
        heading: 'Evlerimizde Kullanılır Hâle Gelmesi',
        paragraphs: [
          'Panellerin ürettiği elektrik doğru akımdır (DC). Oysa evimizdeki buzdolabı, lamba ve bilgisayarların çoğu alternatif akımla (AC) çalışır. İnverter adı verilen küçük bir cihaz doğru akımı alternatif akıma dönüştürür. Fazla enerji ise bataryalarda depolanarak güneş battıktan sonra da kullanılabilir.'
        ]
      }
    ],
    quote: 'Gökyüzünden sessizce inen her ışık huzmesi, yarının temiz şehirlerini aydınlatacak bir enerji mirasıdır.',
    didYouKnow: [
      'Güneş panelleri bulutlu günlerde de çalışabilir; doğrudan ışık kadar olmasa da dağınık ışığı elektriğe çevirir.',
      'Uzaydaki uyduların ve Uluslararası Uzay İstasyonu’nun ana enerji kaynağı dev güneş kanatlarıdır.',
      'Silisyum, Dünya kabuğunda oksijenden sonra en bol bulunan ikinci elementtir.'
    ],
    vocabulary: [
      { word: 'dönüştürmek', uzbek: 'aylantirmoq, o‘girmoq', example: 'Paneller güneş ışığını doğrudan elektrik enerjisine dönüştürür.', level: 'B2' },
      { word: 'tükenmez', uzbek: 'tugamas, bitmas', example: 'Güneş ve rüzgâr tükenmez yenilenebilir enerji kaynaklarıdır.', level: 'B2' },
      { word: 'yaygın', uzbek: 'keng tarqalgan', example: 'Son yıllarda çatı tipi güneş sistemleri oldukça yaygınlaştı.', level: 'B2' },
      { word: 'koparmak', uzbek: 'uzib olmoq, ajratmoq', example: 'Fotonlar silisyum atomundaki elektronu yerinden koparır.', level: 'B2' },
      { word: 'iletken', uzbek: 'o‘tkazgich', example: 'Bakır teller elektriği taşıyan iyi bir iletkendir.', level: 'B2' },
      { word: 'akım', uzbek: 'tok, oqim', example: 'Elektronların düzenli hareketi elektrik akımını oluşturur.', level: 'B1' },
      { word: 'bol', uzbek: 'mo‘l, ko‘p', example: 'Silisyum doğada kum ve kayalarda oldukça bol bulunur.', level: 'B1' },
      { word: 'depolamak', uzbek: 'saqlamoq, to‘plamoq', example: 'Gündüz üretilen fazla enerji bataryalarda depolanır.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Güneş panellerinde en sık kullanılan yarı iletken madde hangisidir?',
        options: ['Plastik', 'Silisyum', 'Kömür', 'Tuz'],
        correctIndex: 1,
        explanation: 'Doğada kumun ana bileşeni olan silisyum fotovoltaik hücrelerin temelidir.'
      },
      {
        question: 'Güneş ışığını taşıyan enerji paketlerine ne ad verilir?',
        options: ['Foton', 'Nöron', 'Fay', 'Polen'],
        correctIndex: 0,
        explanation: 'Işığın temel enerji parçacıkları foton olarak adlandırılır.'
      },
      {
        question: 'Doğru akımı (DC) evlerde kullanılan alternatif akıma (AC) çeviren cihaz nedir?',
        options: ['Termometre', 'İnverter', 'Mikroskop', 'Kumpas'],
        correctIndex: 1,
        explanation: 'İnverter ev cihazlarının çalışması için akım türünü dönüştürür.'
      },
      {
        question: 'Güneş panelleri bulutlu günlerde çalışır mı?',
        options: ['Hiç çalışmaz', 'Daha düşük verimle de olsa çalışır', 'Tersine elektrik emer', 'Donar'],
        correctIndex: 1,
        explanation: 'Bulutlardan süzülen dağınık ışık da belirli miktarda enerji üretir.'
      },
      {
        question: 'Güneş enerjisinin çevreye sağladığı başlıca avantaj nedir?',
        options: ['Yalnızca kışın üretilmesi', 'Temiz, sessiz ve tükenmez olması', 'Çok gürültülü olması', 'Sürekli duman yayması'],
        correctIndex: 1,
        explanation: 'Fosil yakıtların aksine karbon emisyonu ve gürültü üretmez.'
      }
    ]
  },
  {
    id: 'elektrik-hayatimiza-nasil-girdi',
    number: 23,
    chapterId: 'bilim-ve-teknoloji',
    title: 'Elektrik Hayatımıza Nasıl Girdi?',
    subtitle: 'Mum ışığından parlak caddelere uzanan bu dönüşüm, insanlık tarihinin en büyük dönüm noktalarından biridir.',
    level: 'B1',
    readTime: 4,
    pageNumber: 132,
    visualKey: 'electricity-history',
    figureCaption: 'Şekil 3.7 — Mıknatıs ve bakır tel bobini aracılığıyla elektrik akımının indüklenmesi.',
    sections: [
      {
        heading: 'Bir Keşifler Zinciri',
        paragraphs: [
          'Elektrik bir kişinin tek gecede icat ettiği bir nesne değildir; yüzyıllar süren merak ve deneylerin ortak sonucudur. Antik Yunanlılar kehribar taşını yün kumaşa sürttüklerinde küçük saman parçalarını çektiğini fark etmişti. Aslında “elektrik” sözcüğü de Yunanca kehribar anlamına gelen “elektron” kelimesinden doğmuştur.',
          '18. yüzyılda Benjamin Franklin yıldırımların elektrik olduğunu gösterdi. Kısa süre sonra İtalyan bilim insanı Alessandro Volta ilk pili yaptı ve böylece bilim insanları sürekli elektrik akımı üzerinde deney yapma şansı buldu.'
        ]
      },
      {
        heading: 'Faraday’ın Büyük Dönüşümü',
        paragraphs: [
          'Elektriğin laboratuvardan çıkıp evlerimize girmesini sağlayan büyük adım Michael Faraday’dan geldi. Faraday, bir mıknatısı bakır tel halkasının içinde hareket ettirdiğinde elektrik akımı oluştuğunu keşfetti. Bu basit ilke bugün dev barajlarda ve rüzgâr türbinlerinde çalışan jeneratörlerin temelidir.',
          'Ardından Thomas Edison’un pratik ampulü yaygınlaştırması ve Nikola Tesla’nın uzak mesafelere enerji taşıyan alternatif akım sistemini geliştirmesi şehirlerin gecesini tamamen değiştirdi.'
        ]
      },
      {
        heading: 'Sessiz Altyapının Gücü',
        paragraphs: [
          'Bugün bir düğmeye bastığımızda odanın aydınlanmasını çok sıradan buluyoruz. Oysa yalnızca 150 yıl önce insanlar güneş battıktan sonra mum veya gaz lambasıyla okumaya çalışıyordu. Elektrik yalnızca ışık getirmedi; tıp cihazlarını, soğutucuları, iletişimi ve modern eğitimi de mümkün kıldı.'
        ]
      }
    ],
    quote: 'Bir düğmeye dokunduğumuzda açığa çıkan ışık, yüzlerce yıl boyunca merakından vazgeçmeyen insanların emeğidir.',
    didYouKnow: [
      'Dünyada elektrikli sokak lambalarıyla aydınlatılan ilk şehirler 19. yüzyılın son çeyreğinde ortaya çıktı.',
      'İlk elektrikli piller çinko, bakır ve tuzlu suya batırılmış karton disklerin üst üste dizilmesiyle yapılmıştır.',
      'Mıknatıs hareketinden elektrik üretme prensibi bugün dünya elektriğinin büyük bölümünü sağlar.'
    ],
    vocabulary: [
      { word: 'dönüm noktası', uzbek: 'burilish nuqtasi', example: 'Elektriğin keşfi insanlık tarihinde önemli bir dönüm noktasıdır.', level: 'B2' },
      { word: 'kehribar', uzbek: 'kahrabo', example: 'Eski çağlarda insanlar kehribar taşının çekim gücünü fark etti.', level: 'C1' },
      { word: 'deney', uzbek: 'tajriba', example: 'Bilim insanları pil üzerinde onlarca yeni deney gerçekleştirdi.', level: 'B1' },
      { word: 'ilke', uzbek: 'tamoyil, prinsip', example: 'Modern jeneratörler hâlâ aynı fizik ilkesine göre çalışır.', level: 'B2' },
      { word: 'sıradan', uzbek: 'oddiy', example: 'Elektriğin olmadığı bir akşamı hayal etmek artık zor; o kadar sıradan oldu.', level: 'B1' },
      { word: 'mümkün kılmak', uzbek: 'mumkin qilmoq', example: 'Elektrik modern hastaneleri ve iletişim ağlarını mümkün kıldı.', level: 'B2' },
      { word: 'altyapı', uzbek: 'infratuzilma', example: 'Güçlü bir enerji altyapısı şehir yaşamının temelidir.', level: 'B2' },
      { word: 'türbin', uzbek: 'turbina', example: 'Rüzgâr türbinleri hareket enerjisini elektriğe çevirir.', level: 'B2' }
    ],
    quiz: [
      {
        question: '“Elektrik” kelimesi hangi doğal maddenin Yunanca adından gelir?',
        options: ['Demir', 'Kehribar', 'Gümüş', 'Toprak'],
        correctIndex: 1,
        explanation: 'Yunanca “elektron” kelimesi kehribar anlamına gelir.'
      },
      {
        question: 'İlk sürekli elektrik üreten pili yapan bilim insanı kimdir?',
        options: ['Alessandro Volta', 'Galileo', 'Arşimet', 'Newton'],
        correctIndex: 0,
        explanation: 'İtalyan fizikçi Volta 1800 yılında ilk modern pili geliştirdi.'
      },
      {
        question: 'Mıknatıs hareketiyle elektrik üreterek jeneratörün temelini atan kimdir?',
        options: ['Michael Faraday', 'Leonardo da Vinci', 'Marco Polo', 'Pasteur'],
        correctIndex: 0,
        explanation: 'Faraday’ın elektromanyetik indüksiyon keşfi modern güç üretiminin temelidir.'
      },
      {
        question: 'Elektriğin uzak mesafelere verimli taşınmasını sağlayan sistem hangisidir?',
        options: ['Alternatif akım', 'Buhar borusu', 'Ayna yansıması', 'Mektup hattı'],
        correctIndex: 0,
        explanation: 'Nikola Tesla’nın katkılarıyla gelişen alternatif akım uzun mesafe iletimini mümkün kıldı.'
      },
      {
        question: 'Elektrikten önce evleri aydınlatmak için en çok ne kullanılırdı?',
        options: ['Lazer', 'Mum ve gaz lambası', 'Güneş paneli', 'Neon tüp'],
        correctIndex: 1,
        explanation: '19. yüzyıl sonlarına kadar insanlar mum, kandil ve gaz lambaları kullanıyordu.'
      }
    ]
  },
  {
    id: 'telefonlar-nasil-calisir',
    number: 24,
    chapterId: 'bilim-ve-teknoloji',
    title: 'Telefonlar Nasıl Çalışır?',
    subtitle: 'Cebimize sığan küçük bir cam dikdörtgen, sesimizi görünmez elektromanyetik dalgalarla dünyanın öbür ucuna taşır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 136,
    visualKey: 'smartphone-waves',
    figureCaption: 'Şekil 3.8 — Ses dalgalarının dijital sinyale, baz istasyonu üzerinden karşı tarafa ulaşması.',
    sections: [
      {
        heading: 'Sesten Sayılara, Sayılardan Işığa',
        paragraphs: [
          'Bir arkadaşınızı arayıp “Merhaba” dediğinizde telefonunuzun mikrofonu ses dalgalarını küçük elektrik sinyallerine dönüştürür. Hemen ardından bu sinyaller yalnızca sıfırlardan ve birlerden oluşan dijital verilere çevrilir.',
          'Bu sayısal mesaj telefonun içindeki anten aracılığıyla görünmez radyo dalgaları hâlinde en yakın baz istasyonuna gönderilir. Bu işlem göz kırpmanızdan çok daha kısa bir sürede gerçekleşir.'
        ]
      },
      {
        heading: 'Baz İstasyonlarının Hücre Ağı',
        paragraphs: [
          'Cep telefonlarına “hücresel telefon” denmesinin güzel bir nedeni vardır. Şehirler ve ülkeler altıgen biçimli binlerce küçük alana yani hücreye bölünmüştür. Her hücrenin ortasında bir baz istasyonu bulunur.',
          'Otomobil ya da trenle hareket ederken telefonunuz bir bölgeden diğerine geçtiğinde bağlantı kesilmez. Sistem konuşmanızı sessizce bir sonraki baz istasyonuna devreder; bu aktarıma “el değiştirme” denir.'
        ]
      },
      {
        heading: 'Cebimizdeki Küçük Bilgisayar',
        paragraphs: [
          'Günümüzün akıllı telefonları yalnızca ses iletmekle kalmaz. İçlerinde bir zamanlar kocaman bir odayı dolduran bilgisayarlardan milyonlarca kat daha hızlı işlemciler vardır. Dokunmatik ekran ise parmağınızdaki çok küçük elektrik değişimini algılayarak hangi harfe veya simgeye dokunduğunuzu anında bilir.'
        ]
      }
    ],
    quote: 'Bugün cebimizde taşıdığımız telefon, önceki yüzyılların en büyük kütüphanesinden ve telgraf ağından daha güçlüdür.',
    didYouKnow: [
      'İlk el tipi cep telefonu görüşmesi 1973 yılında yaklaşık bir kilogram ağırlığında bir cihazla yapıldı.',
      'Dokunmatik ekranlar basınçla değil, insan parmağının doğal elektrik iletkenliğiyle çalışır.',
      'Akıllı telefonlar konum bulmak için uzaydaki GPS uydularından gelen zaman sinyallerini karşılaştırır.'
    ],
    vocabulary: [
      { word: 'dönüştürmek', uzbek: 'aylantirmoq', example: 'Mikrofon sesi saniyenin kesrinde elektrik sinyaline dönüştürür.', level: 'B2' },
      { word: 'göz kırpmak', uzbek: 'ko‘z qismoq, pirpiratmoq', example: 'Bu işlem adeta göz kırpmak kadar kısa sürer.', level: 'B1' },
      { word: 'hücre', uzbek: 'katak, hujayra, hudud', example: 'Mobil iletişim ağı binlerce küçük hücreden oluşur.', level: 'B2' },
      { word: 'aktarım', uzbek: 'uzatish, o‘tkazish', example: 'Sinyal aktarımı hareket hâlindeyken bile kesilmeden sürer.', level: 'B2' },
      { word: 'dokunmatik', uzbek: 'sensorli', example: 'Dokunmatik ekranlar parmağın küçük elektrik değişimini algılar.', level: 'B1' },
      { word: 'simge', uzbek: 'belgi, ikonka', example: 'Ekrandaki arama simgesine dokunarak görüşmeyi başlattım.', level: 'B1' },
      { word: 'kesilmek', uzbek: 'uzilmoq', example: 'Tünelin içine girdiğimizde kısa süreliğine bağlantı kesildi.', level: 'B1' },
      { word: 'karşılaştırmak', uzbek: 'taqqoslamoq', example: 'GPS sistemi farklı uydulardan gelen sinyalleri karşılaştırır.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Telefonun mikrofonu sesimizi önce neye dönüştürür?',
        options: ['Sıcak havaya', 'Elektrik sinyallerine ve dijital verilere', 'Cam parçasına', 'Kâğıda'],
        correctIndex: 1,
        explanation: 'Ses dalgaları önce elektrik sinyallerine, ardından 0 ve 1’lerden oluşan dijital verilere çevrilir.'
      },
      {
        question: 'Cep telefonlarına neden “hücresel” telefon denir?',
        options: ['Şarjları küçük olduğu için', 'Yeryüzü küçük baz istasyonu hücrelerine bölündüğü için', 'Yalnızca evde kullanıldığı için', 'Sadece metin gönderdiği için'],
        correctIndex: 1,
        explanation: 'Ağ, her biri bir baz istasyonuyla hizmet verilen komşu hücrelerden oluşur.'
      },
      {
        question: 'Modern dokunmatik ekranlar dokunuşumuzu nasıl algılar?',
        options: ['Sesi dinleyerek', 'Parmağın doğal elektrik iletkenliğini ölçerek', 'Isıyı kamerayla görerek', 'Ekranı eğerek'],
        correctIndex: 1,
        explanation: 'Kapasitif ekranlar parmağın oluşturduğu küçük elektriksel değişimi hisseder.'
      },
      {
        question: 'İlk taşınabilir cep telefonu görüşmesi hangi yılda yapıldı?',
        options: ['1925', '1950', '1973', '2005'],
        correctIndex: 2,
        explanation: 'Martin Cooper ilk taşınabilir cep telefonu aramasını 1973 yılında gerçekleştirdi.'
      },
      {
        question: 'Hareket hâlindeyken bağlantı neden kopmaz?',
        options: ['Tek bir istasyon tüm dünyayı kapsadığı için', 'Sistem görüşmeyi sıradaki baz istasyonuna aktardığı için', 'Ses yer altından gittiği için', 'Telefon yavaşladığı için'],
        correctIndex: 1,
        explanation: 'El değiştirme mekanizması konuşmayı kesintisiz olarak yeni istasyona aktarır.'
      }
    ]
  }
];
