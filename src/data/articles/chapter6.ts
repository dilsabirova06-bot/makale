import type { Article } from '../../types/book';

export const CHAPTER_6_ARTICLES: Article[] = [
  {
    id: 'bal-neden-kolay-kolay-bozulmaz',
    number: 40,
    chapterId: 'gunluk-yasam',
    title: 'Bal Neden Kolay Kolay Bozulmaz?',
    subtitle: 'Binlerce yıl önce kapatılmış antik mezarlarda bile yenilebilir hâlde bulunan bal, doğanın en kusursuz koruyucusudur.',
    level: 'B1',
    readTime: 4,
    pageNumber: 246,
    visualKey: 'honey-jar',
    figureCaption: 'Şekil 6.1 — Düşük nem oranı, yüksek asitlik ve enzimlerin oluşturduğu doğal koruma üçgeni.',
    sections: [
      {
        heading: 'Mikropların Sevmediği Üç Özellik',
        paragraphs: [
          'Mutfaktaki birçok yiyecek birkaç gün içinde bozulur; süt ekşir, ekmek küflenir. Oysa ağzı kapalı bir kavanoz gerçek bal yıllarca hatta yüzyıllarca bozulmadan durabilir. Arkeologlar antik Mısır mezarlarında binlerce yıllık bal kavanozları bulduğunda bunların hâlâ bozulmamış olduğunu gördü.',
          'Bunun sırrı balın üç güçlü doğal özelliğinde gizlidir. İlk olarak balda su oranı son derece düşüktür; bakteriler ve küfler çoğalmak için neme ihtiyaç duyar. İkinci olarak bal oldukça asidik bir yapıya sahiptir ve bu asitlik zararlı mikroorganizmaların yaşamasını engeller.'
        ]
      },
      {
        heading: 'Arıların Özel Enzimi',
        paragraphs: [
          'Üçüncü savunma hattı ise arıların kendisinden gelir. Arılar nektarı kovanda işlerken içine glukoz oksidaz adlı bir enzim ekler. Bu enzim küçük miktarda hidrojen peroksit üretir; bu madde tıpta da bilinen doğal bir mikrop önleyicidir.',
          'Ayrıca balın yüksek şeker yoğunluğu bakterilerin içindeki suyu dışarı çeker (ozmoz etkisi) ve onları kurutarak etkisiz hâle getirir. Kısacası bal mikroplar için adeta yaşanamaz bir kaledir.'
        ]
      },
      {
        heading: 'Şekerlenen Bal Bozulmuş mudur?',
        paragraphs: [
          'Zamanla balın katılaşıp pütürlü hâle gelmesi birçok kişiyi korkutur. Oysa kristalleşme yani şekerlenme balın bozulduğunu değil, aksine genellikle doğal ve işlenmemiş olduğunu gösterir. Kavanozu ılık su dolu bir kabın içinde kısa süre bekletirseniz bal yeniden akışkan hâline döner.'
        ]
      }
    ],
    quote: 'Bir kavanoz doğal bal, yaz güneşinin ve arı emeğinin zamanı durdurmayı başaran tatlı özetidir.',
    didYouKnow: [
      'Bal yalnızca hava alıp içine su veya ıslak kaşık karıştırılırsa fermente olup bozulabilir.',
      'Koyu renkli orman balları genellikle çiçek ballarına göre daha yüksek antioksidan içerir.',
      'Tarih boyunca insanlar balı yalnızca besin olarak değil, yaraların üzerine koruyucu olarak da kullanmıştır.'
    ],
    vocabulary: [
      { word: 'bozulmak', uzbek: 'buzilmoq, aynimoq', example: 'Doğal bal doğru saklandığında yıllarca bozulmaz.', level: 'B1' },
      { word: 'küflenmek', uzbek: 'mog‘orlamoq', example: 'Nemli ortamda bırakılan ekmek çabuk küflenir.', level: 'B2' },
      { word: 'engellemek', uzbek: 'to‘sqinlik qilmoq', example: 'Balın asitli yapısı zararlı bakterilerin üremesini engeller.', level: 'B1' },
      { word: 'yoğunluk', uzbek: 'zichlik, quyuqlik', example: 'Yüksek şeker yoğunluğu mikropların suyunu çeker.', level: 'B2' },
      { word: 'pütürlü', uzbek: 'donador, g‘adir-budur', example: 'Kristalleşen bal hafif pütürlü ve katı bir kıvam alır.', level: 'C1' },
      { word: 'akışkan', uzbek: 'suyuq, oquvchan', example: 'Ilık su banyosu katılaşan balı yeniden akışkan yapar.', level: 'B2' },
      { word: 'işlenmemiş', uzbek: 'qayta ishlanmagan, tabiiy', example: 'Ham ve işlenmemiş bal zamanla doğal olarak şekerlenebilir.', level: 'B2' },
      { word: 'kavanoz', uzbek: 'banka', example: 'Balı cam kavanozda ve kuru bir dolapta saklamak en iyisidir.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Bakteriler balın içinde neden kolayca çoğalamaz?',
        options: ['Bal çok tuzlu olduğu için', 'Su oranı çok düşük ve asitli olduğu için', 'Bal sürekli soğuk kaldığı için', 'İçinde hiç şeker olmadığı için'],
        correctIndex: 1,
        explanation: 'Düşük nem, asidik yapı ve yüksek şeker yoğunluğu mikropların yaşamasını engeller.'
      },
      {
        question: 'Arıların nektara eklediği enzim hangi mikrop önleyici maddeyi üretir?',
        options: ['Hidrojen peroksit', 'Karbonmonoksit', 'Kalsiyum', 'Tuz'],
        correctIndex: 0,
        explanation: 'Glukoz oksidaz enzimi az miktarda hidrojen peroksit oluşturarak balı korur.'
      },
      {
        question: 'Balın zamanla katılaşıp şekerlenmesi neyi gösterir?',
        options: ['Kesinlikle zehirli olduğunu', 'Genellikle doğal ve işlenmemiş olduğunu', 'İçine su döküldüğünü', 'Hemen çöpe atılması gerektiğini'],
        correctIndex: 1,
        explanation: 'Doğal kristalleşme bozulma değil, saf balın olağan fiziksel özelliğidir.'
      },
      {
        question: 'Katılaşmış balı eski akışkan hâline getirmenin en iyi yolu nedir?',
        options: ['Ağzını açık bırakmak', 'Ilık su dolu bir kapta bekletmek', 'Dondurucuya koymak', 'İçine soğuk su eklemek'],
        correctIndex: 1,
        explanation: 'Ilık su banyosu kristalleri balın özelliklerini bozmadan nazikçe çözer.'
      },
      {
        question: 'Bal hangi durumda bozulma riski taşır?',
        options: ['Cam kavanozda durunca', 'İçine nem veya ıslak kaşık karışınca', 'Karanlık dolapta kalınca', 'Kış mevsiminde'],
        correctIndex: 1,
        explanation: 'Dışarıdan su girmesi nem oranını yükseltip fermantasyona yol açabilir.'
      }
    ]
  },
  {
    id: 'sogan-dograrken-neden-gozlerimiz-yasarir',
    number: 41,
    chapterId: 'gunluk-yasam',
    title: 'Soğan Doğrarken Neden Gözlerimiz Yaşarır?',
    subtitle: 'Bıçak soğana değdiğinde başlayan minik kimyasal tepkime, aslında bitkinin kendi savunma silahıdır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 250,
    visualKey: 'onion-tears',
    figureCaption: 'Şekil 6.2 — Soğan hücrelerinin kesilmesiyle açığa çıkan kükürtlü gazın göz yüzeyine ulaşması.',
    sections: [
      {
        heading: 'Bitkinin Görünmez Savunması',
        paragraphs: [
          'Mutfakta yemek hazırlarken soğan doğrarken gözyaşlarımızın akmasına hemen herkes şaşırmıştır. Soğanı kesmediğimiz sürece hiçbir şey olmaz; ama bıçak ilk kez kabuğun altına indiğinde gözlerimiz yanmaya başlar.',
          'Bunun nedeni soğanın toprak altındaki böceklerden ve hayvanlardan korunmak için geliştirdiği doğal savunma mekanizmasıdır. Soğan hücrelerinin içinde normalde birbirinden ayrı duran özel kükürt bileşikleri ve enzimler bulunur.'
        ]
      },
      {
        heading: 'Bıçak Hücreleri Açtığında',
        paragraphs: [
          'Bıçak soğanın dokusunu kestiğinde bu iki madde birbiriyle karışır ve hızlı bir kimyasal tepkime gerçekleşir. Sonuçta havaya kolayca karışan uçucu bir kükürtlü gaz açığa çıkar. Bu gaz yukarı yükselerek gözlerimize ulaşır.',
          'Gözümüzdeki su tabakasıyla birleştiğinde çok hafif bir asit oluşturur. Sinir uçlarımız hemen bu tahrişi fark eder ve beynimize “Gözü temizle!” sinyali gönderir. Gözyaşı bezlerimiz devreye girer ve zararlı maddeyi yıkayıp uzaklaştırmak için bol miktarda gözyaşı üretir.'
        ]
      },
      {
        heading: 'Gözyaşını Azaltmanın Pratik Yolları',
        paragraphs: [
          'Keskin bir bıçak kullanmak daha az hücreyi ezdiği için çıkan gaz miktarını belirgin biçimde azaltır. Ayrıca soğanı doğramadan önce buzdolabında kısa süre soğutmak kimyasal tepkimeyi yavaşlatır. Mutfakta iyi havalandırma ve soğanın uç kök kısmını en son kesmek de oldukça işe yarar.'
        ]
      }
    ],
    quote: 'Mutfaktaki basit bir soğan bile bize doğanın sessiz kimyasını hatırlatan küçük bir laboratuvardır.',
    didYouKnow: [
      'Aynı soğanı pişirdiğimizde tatlılaşmasının sebebi yüksek ısının keskin kükürtlü bileşikleri şekerlere dönüştürmesidir.',
      'Kör bir bıçak soğan hücrelerini kesmek yerine ezer; bu yüzden gözleriniz daha çok yanar.',
      'Soğanın kök tabanında savunma bileşikleri daha yoğun bulunur.'
    ],
    vocabulary: [
      { word: 'yaşarmak', uzbek: 'yoshlanmoq (ko‘z)', example: 'Soğan doğrarken gözlerim hemen yaşardı.', level: 'B1' },
      { word: 'savunma', uzbek: 'himoya, mudofaa', example: 'Bu gaz aslında bitkinin doğal savunma mekanizmasıdır.', level: 'B1' },
      { word: 'uçucu', uzbek: 'uchuvchan', example: 'Uçucu gaz saniyeler içinde havaya karışarak yükselir.', level: 'C1' },
      { word: 'tahriş', uzbek: 'achishish, qichishish', example: 'Gözümüz hafif tahriş olduğunda hemen gözyaşı üretir.', level: 'B2' },
      { word: 'devreye girmek', uzbek: 'ishga tushmoq', example: 'Sinir uyarısı gidince gözyaşı bezleri hızla devreye girer.', level: 'B2' },
      { word: 'ezmek', uzbek: 'ezmoq, maydalamoq', example: 'Kör bıçak hücreleri kesmek yerine ezerek daha çok gaz çıkarır.', level: 'B1' },
      { word: 'keskin', uzbek: 'o‘tkir', example: 'Mutfakta keskin bir bıçak kullanmak işleri çok kolaylaştırır.', level: 'B1' },
      { word: 'yavaşlatmak', uzbek: 'sekinlashtirmoq', example: 'Soğuk hava soğanın içindeki kimyasal tepkimeyi yavaşlatır.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Soğan doğrandığında gözlerimizi yakan gaz hangi elementten kaynaklanır?',
        options: ['Demir', 'Kükürt', 'Altın', 'Bakır'],
        correctIndex: 1,
        explanation: 'Enzimlerin kükürt bileşikleriyle tepkimesi uçucu bir gaz üretir.'
      },
      {
        question: 'Gözlerimiz bu gaza karşı neden gözyaşı üretir?',
        options: ['Üzüldüğümüz için', 'Tahriş edici maddeyi yıkayıp temizlemek için', 'Daha uzak görmek için', 'Soğanı ıslatmak için'],
        correctIndex: 1,
        explanation: 'Gözyaşı göz yüzeyindeki hafif asidik maddeyi seyreltip uzaklaştırır.'
      },
      {
        question: 'Hangi bıçak gözlerin daha az yaşarmasını sağlar?',
        options: ['Kör bıçak', 'Keskin bıçak', 'Tahta kaşık', 'Tırtıklı spatula'],
        correctIndex: 1,
        explanation: 'Keskin bıçak daha az hücre duvarını parçaladığı için daha az gaz salınır.'
      },
      {
        question: 'Soğanı doğramadan önce buzdolabında bekletmek ne işe yarar?',
        options: ['Rengini kırmızı yapar', 'Kimyasal tepkimeyi yavaşlatır', 'İçindeki suyu kurutur', 'Bıçağı biler'],
        correctIndex: 1,
        explanation: 'Düşük sıcaklık enzimlerin hızını ve gazın buharlaşmasını azaltır.'
      },
      {
        question: 'Soğanlar pişince neden acılığını kaybedip tatlılaşır?',
        options: ['Isı kükürtlü bileşikleri dönüştürdüğü için', 'Tavadan tuz çektiği için', 'Soğuk su emdiği için', 'Işık aldığı için'],
        correctIndex: 0,
        explanation: 'Pişirme ısısı keskin maddeleri parçalar ve doğal şekerlerin tadını öne çıkarır.'
      }
    ]
  },
  {
    id: 'sabun-nasil-temizler',
    number: 42,
    chapterId: 'gunluk-yasam',
    title: 'Sabun Nasıl Temizler?',
    subtitle: 'Bir ucu suya, diğer ucu yağa tutunan iki yüzlü moleküller, kirleri ellerimizden sessizce uzaklaştırır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 254,
    visualKey: 'soap-molecule',
    figureCaption: 'Şekil 6.3 — Sabun moleküllerinin yağ damlasını çevreleyerek oluşturduğu misel yapısı.',
    sections: [
      {
        heading: 'Neden Sadece Su Yetmez?',
        paragraphs: [
          'Ellerimize yemek yağı ya da çamurlu bir leke bulaştığında sadece suyla yıkamak çoğu zaman yeterli olmaz. Çünkü su ve yağ birbirinden hoşlanmayan iki farklı maddedir; yağ damlaları suda çözünmez ve derimize yapışık kalır.',
          'Tam bu noktada sabun devreye girer. Binlerce yıldır insanların kül ve bitkisel yağları birleştirerek ürettiği sabun, kimya dünyasının en zekice köprülerinden biridir.'
        ]
      },
      {
        heading: 'İki Uçlu Bir Molekül',
        paragraphs: [
          'Her sabun molekülünün iki farklı ucu vardır. Baş kısmı hidrofiliktir yani suyu çok sever. Kuyruk kısmı ise hidrofobiktir yani sudan kaçar ama yağlara ve kirlere sıkıca tutunur.',
          'Ellerimizi sabunla köpürttüğümüzde sabun moleküllerinin kuyrukları yağ damlacıklarının içine gömülür. Baş kısımları ise dışarıda kalıp suya bakar. Böylece yağ damlasının etrafı “misel” adı verilen koruyucu bir küreyle sarılır. Suyla duruladığımızda su bu başları yakalar ve yağla birlikte bütün kiri lavaboya taşır.'
        ]
      },
      {
        heading: 'Mikroplara Karşı Güç',
        paragraphs: [
          'Sabunun en önemli faydalarından biri de birçok virüs ve bakterinin yağlı dış zarını parçalayabilmesidir. Ellerimizi en az yirmi saniye sabunlayıp iyice ovaladığımızda mikroplar hem parçalanır hem de suyla birlikte uzaklaştırılır.'
        ]
      }
    ],
    quote: 'Sabun, birbirine hiç yaklaşmayan su ve yağ arasında kurulmuş zekice bir barış köprüsüdür.',
    didYouKnow: [
      'Arkeolojik bulgular ilk sabun benzeri karışımların yaklaşık 4.800 yıl önce Mezopotamya’da yapıldığını gösteriyor.',
      'Köpük miktarı temizlik gücünün tek ölçüsü değildir; önemli olan yeterli sabun ve sürtünme süresidir.',
      'Defne ve zeytinyağlı doğal sabunlar yüzyıllardır Anadolu ve Akdeniz geleneğinin önemli bir parçasıdır.'
    ],
    vocabulary: [
      { word: 'bulaşmak', uzbek: 'yuqmoq, ilashmoq', example: 'Mutfakta çalışırken elime biraz zeytinyağı bulaştı.', level: 'B1' },
      { word: 'durulamak', uzbek: 'chaymoq (suv bilan)', example: 'Sabunladıktan sonra ellerimizi bol suyla durulamak gerekir.', level: 'B2' },
      { word: 'tutunmak', uzbek: 'yopishib olmoq, tirmashmoq', example: 'Molekülün kuyruk ucu yağ taneciklerine sıkıca tutunur.', level: 'B2' },
      { word: 'köpürtmek', uzbek: 'ko‘pirtirmoq', example: 'Ellerimizi en az yirmi saniye güzelce köpürtmek hijyen sağlar.', level: 'B1' },
      { word: 'ovalamak', uzbek: 'ishqalamoq', example: 'Parmak aralarını da dikkatle ovalayarak yıkamalıyız.', level: 'B2' },
      { word: 'küre', uzbek: 'shar, sfera', example: 'Sabun molekülleri yağ damlasını küçük bir küre gibi sarar.', level: 'B1' },
      { word: 'zar', uzbek: 'parda, qobiq', example: 'Sabun birçok mikrobun ince dış zarını parçalar.', level: 'B2' },
      { word: 'leke', uzbek: 'dog‘', example: 'Sıcak su ve sabun kumaştaki yağ lekesini kolayca çıkarır.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Sadece su neden yağlı kirleri temizlemekte yetersiz kalır?',
        options: ['Su çok soğuk olduğu için', 'Yağ ve su birbirine karışmadığı için', 'Yağ sudan ağır olduğu için', 'Su şeffaf olduğu için'],
        correctIndex: 1,
        explanation: 'Yağ molekülleri suda çözünmediğinden su tek başına yağı deriden ayıramaz.'
      },
      {
        question: 'Sabun molekülünün suyu seven baş kısmına ne ad verilir?',
        options: ['Hidrofilik', 'Hidrofobik', 'Kırılma', 'Misel'],
        correctIndex: 0,
        explanation: 'Hidrofilik “suyu seven” demektir; kuyruk kısmı ise hidrofobiktir.'
      },
      {
        question: 'Sabun moleküllerinin yağ damlasını sararak oluşturduğu küreye ne denir?',
        options: ['Foton', 'Misel', 'Kovan', 'Telve'],
        correctIndex: 1,
        explanation: 'Yağ içte, suyu seven başlar dışta kalacak şekilde oluşan yapıya misel denir.'
      },
      {
        question: 'Sabunun mikroplara karşı etkili olmasının sebebi nedir?',
        options: ['Sesiyle onları korkutması', 'Yağlı dış zarlarını parçalaması', 'Onları boyaması', 'Havayı soğutması'],
        correctIndex: 1,
        explanation: 'Sabun kuyrukları virüs ve bakterilerin lipid zarlarını açarak onları etkisizleştirir.'
      },
      {
        question: 'Etkili el yıkama için önerilen süre en az kaç saniyedir?',
        options: ['2 saniye', '5 saniye', '20 saniye', '5 dakika'],
        correctIndex: 2,
        explanation: 'Sabunun kir ve mikropları parçalaması için yaklaşık 20 saniye ovalamak gerekir.'
      }
    ]
  },
  {
    id: 'buz-neden-suyun-uzerinde-yuzer',
    number: 43,
    chapterId: 'gunluk-yasam',
    title: 'Buz Neden Suyun Üzerinde Yüzer?',
    subtitle: 'Su donduğunda neredeyse bütün diğer maddelerin kuralını bozar; bu küçük istisna denizlerdeki yaşamı kurtarır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 258,
    visualKey: 'ice-floating',
    figureCaption: 'Şekil 6.4 — Sıvı sudaki sıkı molekül düzenine karşılık buzdaki boşluklu altıgen kafes yapısı.',
    sections: [
      {
        heading: 'Doğadaki Nadir Bir İstisna',
        paragraphs: [
          'Fizik dünyasında genel bir kural vardır: maddeler ısındıkça genleşir, soğuyup dondukça ise büzülür ve daha yoğun hâle gelir. Örneğin katı demir sıvı demirin dibine batar; katı mum erimiş mumda çöker. Oysa bardaktaki buz küpleri her zaman suyun üzerinde yüzer.',
          'Bunun sebebi su moleküllerinin özel şekli ve aralarındaki hidrojen bağlarıdır. Su soğurken +4 dereceye kadar normal davranır ve yoğunlaşır. Ancak sıcaklığı 0 dereceye doğru düştüğünde moleküller birbirine düzenli bir kafes yapısı hâlinde bağlanmaya başlar.'
        ]
      },
      {
        heading: 'Boşluklu Kristal Kafesi',
        paragraphs: [
          'Bu altıgen buz kafesinde moleküller arasında sıvı hâldekinden daha fazla boşluk bulunur. Aynı miktardaki su donduğunda hacmi yaklaşık yüzde 9 oranında büyür. Dolayısıyla yoğunluğu sıvı sudan biraz daha düşük olur ve buz yüzeye çıkar.',
          'Kışın dondurucuya ağzına kadar doldurulmuş bir cam şişe koyduğumuzda şişenin patlamasının nedeni de tam olarak bu genleşmedir.'
        ]
      },
      {
        heading: 'Yaşamı Koruyan Doğal Yorgan',
        paragraphs: [
          'Bu küçük kimyasal mucize olmasaydı Dünya üzerindeki yaşam çok farklı olurdu. Eğer buz sudan ağır olup dibe batsaydı, kışın göller ve denizler tabandan başlayarak yukarı doğru tamamen donardı. Oysa yüzen buz tabakası üstte yalıtkan bir yorgan gibi durur; altındaki suyun sıvı kalmasını ve balıkların kış boyunca yaşamasını sağlar.'
        ]
      }
    ],
    quote: 'Buzun su üzerinde yüzmesi, fiziğin küçük bir istisnası ama bütün su yaşamının büyük bir güvencesidir.',
    didYouKnow: [
      'Bir buzdağının yalnızca yaklaşık onda biri suyun üzerinde görünür; büyük gövdesi yüzeyin altındadır.',
      'Su en yüksek yoğunluğuna donma noktası olan 0 °C’de değil, +4 °C’de ulaşır.',
      'Kışın yolların çatlaması da küçük çatlaklara giren suyun donunca genleşmesinden kaynaklanır.'
    ],
    vocabulary: [
      { word: 'istisna', uzbek: 'istisno', example: 'Suyun donarken genleşmesi doğadaki çok değerli bir istisnadır.', level: 'B2' },
      { word: 'büzülmek', uzbek: 'siqilmoq, kichraymoq', example: 'Çoğu madde soğuduğunda büzülerek daha yoğun hâle gelir.', level: 'C1' },
      { word: 'hacim', uzbek: 'hajm', example: 'Su donduğunda hacmi yaklaşık yüzde dokuz büyür.', level: 'B2' },
      { word: 'batmak', uzbek: 'cho‘kmoq', example: 'Buz yoğunluğu sudan düşük olduğu için dibe batmaz.', level: 'B1' },
      { word: 'kafes', uzbek: 'panjara, qafas tuzilma', example: 'Su molekülleri donarken boşluklu altıgen bir kafes kurar.', level: 'B2' },
      { word: 'yorgan', uzbek: 'ko‘rpa', example: 'Gölün üzerindeki buz tabakası soğuğa karşı bir yorgan gibidir.', level: 'B1' },
      { word: 'yalıtkan', uzbek: 'izolyatsiyalovchi', example: 'Üstteki buz tabakası yalıtkanlık sağlayarak alt suyu korur.', level: 'C1' },
      { word: 'güvence', uzbek: 'kafolat, himoya', example: 'Bu özellik denizlerdeki canlılığın devamı için güvencedir.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Su donduğunda hacmi yaklaşık yüzde kaç oranında büyür?',
        options: ['%1', '%9', '%50', '%100'],
        correctIndex: 1,
        explanation: 'Altıgen kristal kafesi nedeniyle donan su yaklaşık yüzde 9 genleşir.'
      },
      {
        question: 'Buzun su üzerinde yüzmesinin temel sebebi nedir?',
        options: ['İçinde sıcak hava olması', 'Moleküller arası boşluklardan dolayı yoğunluğunun daha düşük olması', 'Hafif bir boya içermesi', 'Rüzgârın kaldırması'],
        correctIndex: 1,
        explanation: 'Buz kafesi daha fazla yer kapladığı için aynı kütlede daha düşük yoğunluğa sahiptir.'
      },
      {
        question: 'Su en yüksek yoğunluğuna hangi sıcaklıkta ulaşır?',
        options: ['-10 °C', '0 °C', '+4 °C', '+100 °C'],
        correctIndex: 2,
        explanation: 'Su +4 °C’de en yoğundur; daha da soğuyunca genleşmeye başlar.'
      },
      {
        question: 'Bir buzdağının yaklaşık ne kadarı su yüzeyinin üzerinde görünür?',
        options: ['Onda biri', 'Yarısı', 'Dörtte üçü', 'Tamamı'],
        correctIndex: 0,
        explanation: 'Buzdağının yaklaşık yüzde 90’ı suyun altında gizlidir.'
      },
      {
        question: 'Buz dibe batsaydı göllerde ne olurdu?',
        options: ['Daha çok balık yaşardı', 'Sular tabandan yukarı doğru donarak yaşamı zorlaştırırdı', 'Göller sıcak kalırdı', 'Hiçbir değişiklik olmazdı'],
        correctIndex: 1,
        explanation: 'Yüzen buz tabakası alttaki suyu soğuktan yalıtarak canlıları korur.'
      }
    ]
  },
  {
    id: 'kahve-bizi-neden-uyanik-tutar',
    number: 44,
    chapterId: 'gunluk-yasam',
    title: 'Kahve Bizi Neden Uyanık Tutar?',
    subtitle: 'Kafein bize yeni enerji üretmez; sadece beynimizdeki yorgunluk sinyallerinin koltuğuna geçici olarak oturur.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 262,
    visualKey: 'caffeine-adenosine',
    figureCaption: 'Şekil 6.5 — Kafein molekülünün beyin reseptörlerinde adenozinin yerini geçici olarak alması.',
    sections: [
      {
        heading: 'Yorgunluk Sinyali: Adenozin',
        paragraphs: [
          'Sabah uyandığımızda zihnimiz genellikle dinçtir. Gün ilerledikçe beynimiz çalışırken adenozin adı verilen bir madde yavaş yavaş birikir. Adenozin beyindeki özel reseptörlere yani algılayıcılara bağlandıkça bize “Artık yoruldun, biraz dinlen!” mesajı verir.',
          'Akşam saatlerine doğru bu bağlanma arttığında göz kapaklarımız ağırlaşır ve uyku isteğimiz güçlenir. Gece uyuduğumuzda ise beyin adenozini temizler ve ertesi sabaha taze başlarız.'
        ]
      },
      {
        heading: 'Kafeinin Akıllı Taklidi',
        paragraphs: [
          'Kahve ya da çay içtiğimizde içindeki kafein kan yoluyla kısa sürede beyne ulaşır. Şaşırtıcı olan şudur: kafein molekülünün şekli adenozine çok benzer. Bu yüzden beyindeki aynı reseptörlere gidip oturur ama yorgunluk sinyali başlatmaz.',
          'Adenozin koltuğu dolu bulduğu için beyin yorgunluğunu geçici olarak fark etmez. Yani kahve bize dışarıdan mucizevi bir enerji vermez; yalnızca uyku mesajının sesini bir süreliğine kısar.'
        ]
      },
      {
        heading: 'Ölçülü Kullanım ve Uyku',
        paragraphs: [
          'Kafeinin etkisi vücutta yaklaşık 4 ila 6 saat boyunca sürer. Bu yüzden öğleden sonra geç saatlerde içilen bir fincan kahve gece uykumuzun kalitesini düşürebilir. Kafein etkisi geçtiğinde bekleyen adenozinlerin birden bağlanması ise “kahve sonrası ani yorgunluk” hissini doğurabilir.'
        ]
      }
    ],
    quote: 'Kahve yorgunluğu yok etmez; sadece sabah güneşinin altında biraz daha sohbet etmek için zamanı erteler.',
    didYouKnow: [
      'Kafein yalnızca kahvede değil; siyah ve yeşil çayda, kakaoda ve bazı bitkilerde de doğal olarak bulunur.',
      'Bitkiler kafeini aslında yapraklarını yiyen zararlı böceklerden korunmak için üretir.',
      'İnsanların kafeine verdiği tepki genetik farklar nedeniyle kişiden kişiye büyük değişiklik gösterir.'
    ],
    vocabulary: [
      { word: 'dinç', uzbek: 'tetik, bardam', example: 'İyi uyuduktan sonra sabaha çok dinç bir şekilde uyandım.', level: 'B2' },
      { word: 'birikmek', uzbek: 'to‘planmoq', example: 'Gün boyunca beyinde adenozin molekülleri yavaşça birikir.', level: 'B1' },
      { word: 'koltuk', uzbek: 'o‘rindiq, kreslo', example: 'Kafein reseptör koltuğuna geçici olarak oturup sinyali engeller.', level: 'B1' },
      { word: 'kısmak', uzbek: 'pasaytirmoq (ovozni)', example: 'Kahve beynin yorgunluk sesini birkaç saatliğine kısar.', level: 'B2' },
      { word: 'ölçülü', uzbek: 'me’yorida, o‘lchovli', example: 'Ölçülü tüketilen kahve odaklanmaya yardımcı olabilir.', level: 'B2' },
      { word: 'ertelemek', uzbek: 'kechiktirmoq, qoldirmoq', example: 'Kafein uyku hissini geçici olarak erteleyebilir.', level: 'B1' },
      { word: 'tepki', uzbek: 'reaksiya, javob', example: 'Her insanın kafeine verdiği tepki hızı farklıdır.', level: 'B1' },
      { word: 'doğal olarak', uzbek: 'tabiiy ravishda', example: 'Çay yapraklarında kafein doğal olarak bulunur.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Gün içinde beyinde birikerek uyku isteği yaratan madde hangisidir?',
        options: ['Adenozin', 'Ozon', 'Demir', 'Klor'],
        correctIndex: 0,
        explanation: 'Adenozin reseptörlere bağlandıkça yorgunluk ve uyku sinyali artar.'
      },
      {
        question: 'Kafein bizi nasıl uyanık tutar?',
        options: ['Doğrudan şeker üreterek', 'Adenozinin reseptörlerine oturup yorgunluk sinyalini bloke ederek', 'Vücut ısısını 10 derece yükselterek', 'Oksijeni durdurarak'],
        correctIndex: 1,
        explanation: 'Kafein adenozine benzediği için reseptörleri geçici olarak kapatır.'
      },
      {
        question: 'Kafeinin etkisi vücutta ortalama kaç saat sürer?',
        options: ['10 dakika', '30 dakika', '4–6 saat', '3 gün'],
        correctIndex: 2,
        explanation: 'Yarılanma ömrü nedeniyle kafein saatlerce aktif kalabilir.'
      },
      {
        question: 'Bitkiler kafeini doğada aslında ne için üretir?',
        options: ['Daha hızlı büyümek için', 'Yapraklarını zararlı böceklerden korumak için', 'Renk değiştirmek için', 'Yağmur çekmek için'],
        correctIndex: 1,
        explanation: 'Kafein acı tadıyla birçok böceği uzak tutan doğal bir savunma maddesidir.'
      },
      {
        question: 'Gece uykusunu korumak için kahve konusunda ne önerilir?',
        options: ['Yatmadan hemen önce içmek', 'Geç saatlerde tüketmekten kaçınmak', 'Günde on fincan içmek', 'Uykusuz kalmak'],
        correctIndex: 1,
        explanation: 'Öğleden sonra geç saatte alınan kafein uykuya dalmayı zorlaştırabilir.'
      }
    ]
  },
  {
    id: 'gidalar-neden-buzdolabinda-saklanir',
    number: 45,
    chapterId: 'gunluk-yasam',
    title: 'Gıdalar Neden Buzdolabında Saklanır?',
    subtitle: 'Soğuk hava yiyeceklerdeki görünmez mikropların saatini yavaşlatarak tazeliği korur.',
    level: 'B1',
    readTime: 4,
    pageNumber: 266,
    visualKey: 'fridge-cool',
    figureCaption: 'Şekil 6.6 — Sıcaklık düştükçe bakteri çoğalma hızının belirgin biçimde yavaşlaması.',
    sections: [
      {
        heading: 'Görünmez Misafirler',
        paragraphs: [
          'Açık havada bırakılan bir bardak süt ya da taze yemek birkaç saat sonra ekşimeye ve koku değiştirmeye başlar. Bunun nedeni yiyeceklerin içinde ve havada bulunan mikroskobik bakteri ve küflerdir. Oda sıcaklığı (yaklaşık 20–30 °C) bu canlıların hızla çoğalması için en ideal ortamdır.',
          'Bazı bakteriler uygun sıcaklıkta her yirmi dakikada bir bölünerek sayısını ikiye katlayabilir. Sadece birkaç saat içinde zararsız görünen bir yiyecek milyonlarca mikroorganizmaya ev sahipliği yapabilir.'
        ]
      },
      {
        heading: 'Soğuk Bir Yavaşlatma Düğmesi',
        paragraphs: [
          'Buzdolabı mikropları tamamen öldürmez; ancak sıcaklık 4 °C civarına düştüğünde kimyasal tepkimeleri ve bakteri üremesini dramatik biçimde yavaşlatır. Dondurucu bölmede (-18 °C) ise yiyecekteki su donduğu için mikropların hareketi neredeyse tamamen durur.',
          'Bu yüzden mutfağımızın köşesinde sessizce çalışan buzdolabı yalnızca konfor değil, gıda güvenliğini sağlayan ve israfı önleyen en önemli icatlardan biridir.'
        ]
      },
      {
        heading: 'Buzdolabından Önce Nasıl Korunurdu?',
        paragraphs: [
          'Modern soğutucular yaygınlaşmadan önce insanlar yiyecekleri kurutarak, tuzlayarak, turşu kurarak, reçel yaparak veya kar kuyularında saklayarak kışa hazırlardı. Bugün bu geleneksel yöntemlerin çoğu hâlâ sofralarımıza lezzet katmaya devam ediyor.'
        ]
      }
    ],
    quote: 'Buzdolabının serin sessizliği, sofradaki bereketi ve emeği yarına saklayan modern bir ambar gibidir.',
    didYouKnow: [
      'Domates, patates ve muz gibi bazı gıdalar çok soğukta tatlarını ve dokularını kaybettikleri için oda sıcaklığında saklanmalıdır.',
      'Buzdolabının içi havayı dışarıdan soğutmaz; özel bir gaz döngüsüyle içerideki ısıyı emip dışarıya atar.',
      'İdeal buzdolabı sıcaklığı genellikle +4 °C, derin dondurucu sıcaklığı ise -18 °C olarak önerilir.'
    ],
    vocabulary: [
      { word: 'ekşimek', uzbek: 'achimoq (sut)', example: 'Yazın dışarıda bırakılan süt birkaç saat içinde ekşidi.', level: 'B1' },
      { word: 'israf', uzbek: 'isrof', example: 'Doğru saklama yöntemleri mutfakta gıda israfını azaltır.', level: 'B1' },
      { word: 'çoğalmak', uzbek: 'ko‘paymoq', example: 'Bakteriler ılık ortamda şaşırtıcı bir hızla çoğalır.', level: 'B1' },
      { word: 'tazelik', uzbek: 'yangilik, sarxillik', example: 'Sebzeler soğuk rafta tazeliğini günlerce korur.', level: 'B1' },
      { word: 'tuzlamak', uzbek: 'tuzlamoq', example: 'Eski insanlar eti bozulmasın diye tuzlayıp kuruturdu.', level: 'B1' },
      { word: 'turşu', uzbek: 'tuzlama, marinad', example: 'Turşu kurmak sebzeleri uzun süre saklamanın geleneksel yoludur.', level: 'B1' },
      { word: 'lezzet', uzbek: 'maza, ta’m', example: 'Muz gibi meyveler buzdolabında lezzetini kaybedebilir.', level: 'B1' },
      { word: 'ambar', uzbek: 'ombor', example: 'Eski evlerin serin kilerleri doğal birer gıda ambarıydı.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Buzdolabındaki soğuk ortam bakterilere ne yapar?',
        options: ['Hepsini anında yok eder', 'Üremelerini ve faaliyetlerini büyük ölçüde yavaşlatır', 'Daha hızlı çoğaltır', 'Renklerini değiştirir'],
        correctIndex: 1,
        explanation: 'Soğutma öldürmekten çok mikroorganizmaların metabolizmasını yavaşlatır.'
      },
      {
        question: 'Buzdolabının ideal sıcaklığı yaklaşık kaç derecedir?',
        options: ['+25 °C', '+4 °C', '+15 °C', '-40 °C'],
        correctIndex: 1,
        explanation: 'Gıda güvenliği için +4 °C soğutucu ve -18 °C dondurucu önerilir.'
      },
      {
        question: 'Aşağıdakilerden hangisi soğuktan hoşlanmayan gıdalara örnektir?',
        options: ['Taze balık', 'Muz ve patates', 'Yoğurt', 'Peynir'],
        correctIndex: 1,
        explanation: 'Patates, domates ve muz gibi ürünler oda sıcaklığında tadını daha iyi korur.'
      },
      {
        question: 'Buzdolabı icat edilmeden önce insanlar yiyecekleri nasıl saklardı?',
        options: ['Sadece suda bekleterek', 'Kurutarak, tuzlayarak ve turşu kurarak', 'Güneş altında açıkta bırakarak', 'Hiç saklamayarak'],
        correctIndex: 1,
        explanation: 'Kurutma, tuzlama ve fermantasyon binlerce yıllık koruma yöntemleridir.'
      },
      {
        question: 'Buzdolabı içindeki havayı nasıl serin tutar?',
        options: ['İçerideki ısıyı emip dışarıya atarak', 'İçeriye sürekli kar yağdırarak', 'Işığı kapatarak', 'Güneş ışığını çekerek'],
        correctIndex: 0,
        explanation: 'Soğutucu gaz döngüsü ısıyı iç bölmeden arka kısımdaki dış ızgaralara taşır.'
      }
    ]
  },
  {
    id: 'cam-nasil-uretilir',
    number: 46,
    chapterId: 'gunluk-yasam',
    title: 'Cam Nasıl Üretilir?',
    subtitle: 'Sahildeki sıradan kum taneleri aşırı yüksek ateşte eriyip soğuduğunda dünyaya açılan saydam pencerelere dönüşür.',
    level: 'B1',
    readTime: 4,
    pageNumber: 270,
    visualKey: 'glassmaking',
    figureCaption: 'Şekil 6.7 — Silis kumunun ergitilmesi, şekillendirilmesi ve kontrollü soğutulma aşamaları.',
    sections: [
      {
        heading: 'Kumdan Saydamlığa',
        paragraphs: [
          'Pencereden dışarı baktığımızda gördüğümüz berrak camın aslında kumdan yapıldığını ilk duyduğunuzda şaşırabilirsiniz. Camın ana hammaddesi kuvarstan zengin silis kumudur. Ancak yalnızca kumu eritmek için çok yüksek sıcaklık gerekir.',
          'Bu yüzden üretime soda külü ve kireçtaşı da eklenir. Soda erime sıcaklığını düşürürken kireçtaşı camın suda çözünmesini önleyerek ona dayanıklılık kazandırır. Bu karışım fırınlarda yaklaşık 1.500 santigrat dereceye kadar ısıtılarak bal gibi akışkan bir sıvıya dönüştürülür.'
        ]
      },
      {
        heading: 'Şekillendirme Sanatı',
        paragraphs: [
          'Erimiş sıcak cam soğumadan önce kolayca şekil alabilir. Geleneksel cam ustaları uzun metal bir borunun ucuna aldıkları akkor camı üfleyerek zarif vazolar ve bardaklar yapar. Büyük pencere camları ise erimiş camın sıvı kalay banyosu üzerinde yüzdürülerek kusursuz düzleştirilmesiyle üretilir.'
        ]
      },
      {
        heading: 'Sonsuz Kez Geri Dönüştürülebilir',
        paragraphs: [
          'Camın çevremiz için en değerli özelliklerinden biri kalitesini hiç kaybetmeden defalarca geri dönüştürülebilmesidir. Kırık cam parçaları fırına yeniden atıldığında daha düşük enerjiyle eriyerek yeni şişelere ve kavanozlara dönüşür.'
        ]
      }
    ],
    quote: 'Cam, ateşin sabırla eğitilmiş hâlidir; ne katı bir taşın ağırlığını taşır ne de karanlığa izin verir.',
    didYouKnow: [
      'Volkanik lavların hızla soğumasıyla oluşan obsidiyen taşı, doğanın kendiliğinden ürettiği bir cam türüdür.',
      'Cam aslında kimyasal olarak yavaş akan bir sıvı değil, düzensiz molekül yapısına sahip katı bir maddedir (amorf katı).',
      'Kırık cam geri dönüştürüldüğünde yeni kum eritmeye göre enerji tüketimini önemli ölçüde azaltır.'
    ],
    vocabulary: [
      { word: 'hammadde', uzbek: 'xomashyo', example: 'Cam üretiminin temel hammaddesi saf silis kumudur.', level: 'B2' },
      { word: 'eritmek', uzbek: 'eritmoq', example: 'Kum yüksek sıcaklıktaki fırınlarda eritilerek sıvı hâle getirilir.', level: 'B1' },
      { word: 'akkor', uzbek: 'cho‘g‘dek qizargan', example: 'Usta akkor hâlindeki camı uzun boruyla ustalıkla şekillendirdi.', level: 'C1' },
      { word: 'üflemek', uzbek: 'puflamoq', example: 'Cam sanatında vazo yapmak için borunun içinden üflenir.', level: 'B1' },
      { word: 'geri dönüştürmek', uzbek: 'qayta ishlamoq', example: 'Cam şişeler kalitesini kaybetmeden sonsuz kez geri dönüştürülebilir.', level: 'B2' },
      { word: 'düzleştirmek', uzbek: 'tekislamoq', example: 'Erimiş cam pürüzsüz yüzey elde etmek için düzleştirilir.', level: 'B2' },
      { word: 'kalite', uzbek: 'sifat', example: 'Geri dönüşüm camın doğal kalitesini ve berraklığını bozmaz.', level: 'B1' },
      { word: 'katı', uzbek: 'qattiq (modda)', example: 'Cam molekülleri düzensiz dizilmiş özel bir katı maddedir.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Camın ana hammaddesi nedir?',
        options: ['Plastik', 'Silis kumu', 'Kömür', 'Tuz'],
        correctIndex: 1,
        explanation: 'Cam temel olarak kuvarsça zengin silis kumunun eritilmesiyle üretilir.'
      },
      {
        question: 'Cam fırınlarında sıcaklık yaklaşık kaç santigrat dereceye ulaşır?',
        options: ['100 °C', '300 °C', '1.500 °C', '50.000 °C'],
        correctIndex: 2,
        explanation: 'Kum, soda ve kireçtaşı karışımı yaklaşık 1.500 °C’de akışkan hâle gelir.'
      },
      {
        question: 'Üretimde kireçtaşı eklenmesinin amacı nedir?',
        options: ['Cama kırmızı renk vermek', 'Suda çözünmeyi önleyip dayanıklılık katmak', 'Kumu soğutmak', 'Kokuyu gidermek'],
        correctIndex: 1,
        explanation: 'Kireçtaşı camın kimyasal direncini ve sağlamlığını artırır.'
      },
      {
        question: 'Doğada volkanik lavların hızla soğumasıyla oluşan doğal cam hangisidir?',
        options: ['Obsidiyen', 'Mermer', 'Tebeşir', 'Kömür'],
        correctIndex: 0,
        explanation: 'Obsidiyen eski çağlardan beri keskin araçlar için kullanılan volkanik camdır.'
      },
      {
        question: 'Camın çevre dostu olmasını sağlayan en önemli özelliği nedir?',
        options: ['Toprakta bir günde erimesi', 'Kalite kaybı olmadan defalarca geri dönüştürülebilmesi', 'Hiç kırılmaması', 'Güneşsiz üretilmesi'],
        correctIndex: 1,
        explanation: 'Cam şişeler yeniden eritilerek aynı saflıkta defalarca kullanılabilir.'
      }
    ]
  }
];
