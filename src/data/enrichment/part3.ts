import type { ArticleEnrichment } from './types';

export const ENRICHMENT_PART3: Record<string, ArticleEnrichment> = {
  'kagit-nasil-icat-edildi': {
    deepHeading: 'Papirüsten İpek Yolu Boyunca Kâğıda',
    deepParagraphs: [
      'Kâğıttan önce insanlar yazılarını kil tabletlere, taşlara, papirüs rulolarına ve hayvan derisinden yapılan parşömenlere yazardı. Bunlar ya çok ağırdı ya da son derece pahalıydı. MS 105 yılında Çin sarayında görevli Cai Lun, dut ağacı kabuğu, kenevir lifleri, eski bez parçaları ve balık ağlarını suda dövüp ince süzgeçlerde kurutarak dayanıklı ve ucuz kâğıt yöntemini geliştirdi.',
      'Kâğıt üretim sanatı yüzyıllar boyunca bir sır gibi saklandı; ancak 8. yüzyılda Talas Savaşı’nın ardından Semerkant’a ulaştı. Semerkantlı ustalar pamuk lifleriyle daha pürüzsüz ve kaliteli kâğıt üretti; buradan Bağdat’a, Anadolu’ya ve Avrupa’ya yayılan kâğıt, kitapların çoğalmasına ve bilimin demokratikleşmesine öncülük etti.',
    ],
    stats: [
      { label: 'İcat Yılı (Çin)', value: 'MS 105' },
      { label: 'Mucidi', value: 'Cai Lun' },
      { label: 'İpek Yolu Merkezi', value: 'Semerkant' },
      { label: 'Matbaa Çağı', value: '1450’ler' },
    ],
    sideArticle: {
      title: 'Semerkant Kâğıdı',
      body: 'Orta Çağ’da ipek gibi yumuşak dokusuyla ünlenen Semerkant kâğıdı, mürekkebi dağıtmadan emdiği için kütüphanelerce özellikle aranırdı.',
    },
    secondSideArticle: {
      title: 'Parşömen Neden Pahalıydı?',
      body: 'Tek bir büyük el yazması kitap hazırlamak için bazen yüzlerce koyun veya dana derisi işlenmesi gerekirdi.',
    },
    observationTip: 'Elinizdeki her kâğıt sayfa, insanlığın bilgiyi paylaşmak için iki bin yılı aşkın süredir geliştirdiği ortak bir kültür mirasıdır.',
  },
  'ilk-kutuphaneler-nasil-ortaya-cikti': {
    deepHeading: 'Kil Tablet Arşivlerinden Bilgelik Evlerine',
    deepParagraphs: [
      'Tarihin bilinen ilk kütüphaneleri MÖ 7. yüzyılda Mezopotamya’da ortaya çıktı. Asur Kralı Asurbanipal’in Ninova’daki arşivinde 30.000’den fazla çivi yazılı kil tablet konu başlıklarına göre sınıflandırılmıştı. Daha sonra Mısır’da kurulan İskenderiye Kütüphanesi, limana yanaşan her gemideki ruloları kopyalayarak döneminin tüm bilgisini bir araya getirmeye çalıştı.',
      'Orta Çağ’da ise Semerkant, Buhara, Bağdat’taki Beytülhikme ve Kurtuba kütüphaneleri tıp, astronomi ve matematik eserlerini çevirip koruyarak dünya bilimini canlı tuttu. Bergama’dan İstanbul’a uzanan Anadolu coğrafyası da kitap sanatlarının ve ciltçiliğin önemli duraklarından biri oldu.',
    ],
    stats: [
      { label: 'Ninova Tableti', value: '30.000+' },
      { label: 'İskenderiye Ruloları', value: '400.000+' },
      { label: 'Beytülhikme', value: '9. Yüzyıl' },
      { label: 'En Eski Açık', value: 'Karaviyyin (859)' },
    ],
    sideArticle: {
      title: 'İlk Kataloglama Sistemi',
      body: 'İskenderiye Kütüphanesi’nde şair Kallimahos, yüz binlerce ruloyu şiir, tarih, tıp ve felsefe gibi dallara ayıran ilk büyük dizini (Pinakes) hazırladı.',
    },
    secondSideArticle: {
      title: 'Celsus Kütüphanesi',
      body: 'Efes’teki görkemli Celsus Kütüphanesi, kitap rulolarını nemden korumak için çift katmanlı duvarlarla ve doğuya bakan cepheyle inşa edilmişti.',
    },
    observationTip: 'Bugün cebinizde veya ekranınızda taşıdığınız bu dijital kitap, eski kütüphanecilerin “herkese açık bilgi” hayalinin modern devamıdır.',
  },
  'turk-kahvesinin-ilginc-hikayesi': {
    deepHeading: 'Yemen’den İstanbul’a, Köpükten UNESCO Mirasına',
    deepParagraphs: [
      'Kahve çekirdeği 16. yüzyılda Yemen valisi Özdemir Paşa aracılığıyla İstanbul’a getirildi. Osmanlı ustaları çekirdekleri pudra inceliğinde öğütüp bakır cezvede yavaş yavaş pişirerek dünyada eşi olmayan koyu köpüklü bir yöntem geliştirdi. Kısa sürede açılan kahvehaneler sohbetlerin, şiirlerin, satranç oyunlarının ve haber paylaşımının merkezi hâline geldi.',
      '“Bir fincan kahvenin kırk yıl hatırı vardır” sözü bu içeceğin bir içecekten çok misafirperverlik ve dostluk simgesi olduğunu anlatır. Telvenin fincan dibine çökmesi sayesinde süzülmeye gerek duymayan Türk kahvesi, 2013 yılında UNESCO tarafından İnsanlığın Somut Olmayan Kültürel Mirası listesine kaydedilmiştir.',
    ],
    stats: [
      { label: 'İstanbul’a Geliş', value: '1550’ler' },
      { label: 'UNESCO Kaydı', value: '2013' },
      { label: 'Öğütüm Tipi', value: 'Pudra İnceliği' },
      { label: 'Pişirme Aracı', value: 'Bakır Cezve' },
    ],
    sideArticle: {
      title: 'Yanındaki Suyun Anlamı',
      body: 'Geleneksel ikramda kahveden önce bir yudum su içmek damak tadını temizler ve kahvenin zengin aromasını daha net hissetmenizi sağlar.',
    },
    secondSideArticle: {
      title: 'Kumda Kahve Sanatı',
      body: 'Kızgın ince kum üzerinde yavaşça çevrilen cezve, ısının her yönden dengeli ulaşmasını sağlayarak ekstra kadifemsi bir köpük oluşturur.',
    },
    observationTip: 'Türk kahvesini pişirirken suyu oda sıcaklığında kullanmak ve köpürmeye başlayınca kaynatmadan fincanlara paylaştırmak lezzetini korur.',
  },
  'insanlar-gecmiste-zamani-nasil-olcerdi': {
    deepHeading: 'Güneş Gölgelerinden Atom Saatlerine',
    deepParagraphs: [
      'İnsanlığın ilk saati gökyüzündeki Güneş’ti. MÖ 1500 civarında Mısırlılar ve Babilliler dik bir çubuğun gün boyu hareket eden gölgesini izleyerek güneş saatlerini geliştirdi. Ancak güneş saatleri geceleri ve bulutlu havalarda çalışmıyordu. Bu boşluğu doldurmak için suyun sabit hızla aktığı su saatleri (klepsidra), kum saatleri ve işaretli mum saatleri icat edildi.',
      'Orta Çağ’da İslam dünyasının ustası El-Cezerî, filli ve müzikli muhteşem otomatik su saatleri tasarladı. 17. yüzyılda sarkaçlı saatlerin ve 20. yüzyılda kuvars kristallerinin bulunması zaman ölçümünde büyük sıçrama yarattı. Günümüzün sezyum atom saatleri ise milyonlarca yılda bir saniye bile şaşmayan hassasiyete ulaşmıştır.',
    ],
    stats: [
      { label: 'İlk Güneş Saati', value: '~MÖ 1500' },
      { label: 'Sarkaçlı Saat', value: '1656' },
      { label: 'Kuvars Çağı', value: '1927' },
      { label: 'Atom Saati Hatası', value: '1 sn / 300M yıl' },
    ],
    sideArticle: {
      title: 'Neden 60 Dakika?',
      body: 'Bir saatin 60 dakika, bir dakikanın 60 saniye olması yaklaşık 4.000 yıl önceki Babillilerin 60 tabanlı sayı sisteminden miras kalmıştır.',
    },
    secondSideArticle: {
      title: 'El-Cezerî’nin Fil Saati',
      body: '1206’da Diyarbakır’da yapılan bu mekanik şaheser her yarım saatte bir metal küre düşürüp ejderha ve kuş figürlerini hareket ettiriyordu.',
    },
    observationTip: 'Açık bir günde bahçeye diktiğiniz bir çubuğun gölgesinin her saat başında hangi yöne ve ne kadar kaydığını işaretleyerek kendi güneş saatinizi yapabilirsiniz.',
  },
  'dunyanin-en-eski-sehirleri': {
    deepHeading: 'Göçebelikten Yerleşik Uygarlığa',
    deepParagraphs: [
      'Yaklaşık 10–12 bin yıl önce tarımın başlaması insanlık tarihini kökten değiştirdi. İnsanlar yiyecek peşinde sürekli göç etmek yerine verimli nehir vadilerine yerleşip buğday ve arpa yetiştirmeye başladı. Bu dönemde kurulan Çatalhöyük, Eriha (Jericho), Şam ve Gaziantep çevresindeki yerleşimler tarihin en eski şehir örnekleri arasındadır.',
      'Konya’daki Çatalhöyük’te sokak yoktu; evler birbirine bitişikti ve insanlar çatıdaki merdivenlerden içeri inerdi. Bu düzen hem güvenliği sağlıyor hem de güçlü bir komşuluk kültürü yaratıyordu. Şehirlerin büyümesiyle birlikte yazı, ticaret, hukuk kuralları, sulama kanalları ve mimarlık da hızla gelişti.',
    ],
    stats: [
      { label: 'Çatalhöyük Yaşı', value: '~9.000 yıl' },
      { label: 'Eriha Yerleşimi', value: '11.000 yıl' },
      { label: 'Göbeklitepe', value: '~11.600 yıl' },
      { label: 'İlk Nüfus (Çatalhöyük)', value: '5–8 Bin' },
    ],
    sideArticle: {
      title: 'Şam’ın Kesintisiz Yaşamı',
      body: 'Suriyeli başkent Şam, binlerce yıldır aralıksız insanların yaşamayı sürdürdüğü dünyanın en eski şehirlerinden biri olarak kabul edilir.',
    },
    secondSideArticle: {
      title: 'Neden Nehir Kenarı?',
      body: 'Dicle, Fırat, Nil, İndus ve Sarı Irmak vadileri hem içme suyu hem verimli alüvyon toprak hem de doğal ulaşım yolu sunuyordu.',
    },
    observationTip: 'Bugün evlerimizdeki kapı eşikleri, sokak ızgaraları ve pazar meydanları binlerce yıllık şehircilik birikiminin yaşayan izleridir.',
  },
  'haritalar-nasil-degisti': {
    deepHeading: 'Kil Tabletlerden Uydu Navigasyonuna',
    deepParagraphs: [
      'Bilinen en eski dünya haritalarından biri MÖ 6. yüzyılda kil üzerine çizilmiş Babil haritasıdır; bu tablette yeryüzü etrafı acı sularla çevrili düz bir daire gibi gösterilir. Orta Çağ’da İdrîsî ve 16. yüzyılda Osmanlı denizcisi Pîrî Reis gibi ustalar, yıldız gözlemleri ve pusula kayıtlarıyla şaşırtıcı derecede ayrıntılı kıyı haritaları çizdi.',
      '1569’da Mercator projeksiyonu denizcilerin düz çizgilerle rota çizmesini kolaylaştırdı ancak kutuplara yakın ülkeleri gerçekte olduğundan büyük gösterdi. Bugün ise Dünya yörüngesinde dönen onlarca uydu, sokak sokak canlı trafik ve yükseklik bilgisi sunarak haritaları etkileşimli bir rehbere dönüştürdü.',
    ],
    stats: [
      { label: 'Pîrî Reis Haritası', value: '1513' },
      { label: 'Mercator Yılı', value: '1569' },
      { label: 'GPS Uydusu', value: '30+ Uydu' },
      { label: 'Konum Hassasiyeti', value: '1–5 metre' },
    ],
    sideArticle: {
      title: 'Grönland Neden Dev Görünür?',
      body: 'Küre biçimli Dünya’yı düz kâğıda açtığımızda kutup bölgeleri esner; aslında Afrika kıtası Grönland’dan yaklaşık 14 kat daha büyüktür.',
    },
    secondSideArticle: {
      title: 'Pîrî Reis’in Kaynakları',
      body: 'Ünlü kaptan, haritasını oluştururken yaklaşık 20 eski Arapça, Portekizce ve İtalyanca denizcilik haritasını titizlikle karşılaştırmıştır.',
    },
    observationTip: 'Ülke boyutlarını doğru kıyaslamak için düz duvar haritaları yerine masa üstü bir küre modeline bakmak her zaman daha gerçektir.',
  },
  'yazi-nasil-ortaya-cikti': {
    deepHeading: 'Tahıl Çuvallarından Alfabe Devrimine',
    deepParagraphs: [
      'Yazı aslında şiir ya da tarih kaydetmek için değil, pratik bir muhasebe ihtiyacıyla doğdu. MÖ 3200 civarında Mezopotamya’daki Sümerler, tapınak ambarlarına giren arpa, koyun ve yağ miktarlarını saymak için yumuşak kil tabletler üzerine kamış kalemlerle küçük semboller bastırdı. Zamanla bu şekiller sadeleşip “çivi yazısı”na dönüştü.',
      'Aynı dönemde Mısır’da görsel hiyeroglifler, Çin’de ise fal kemikleri üzerine kazınan karakterler gelişti. En büyük sıçramayı ise MÖ 1100 civarında Fenikeliler yaptı: yüzlerce resim yerine sesleri temsil eden 22 harflik basit bir alfabe icat ettiler. Bugün kullandığımız Latin, Arap ve Kiril alfabelerinin temeli bu büyük buluşa dayanır.',
    ],
    stats: [
      { label: 'İlk Çivi Yazısı', value: '~MÖ 3200' },
      { label: 'Fenike Alfabesi', value: '22 Harf' },
      { label: 'Orhun Yazıtları', value: '8. Yüzyıl' },
      { label: 'Tarih Öncesi Sonu', value: 'Yazının İcadı' },
    ],
    sideArticle: {
      title: '“Alfabe” Adı Nereden Gelir?',
      body: 'Fenike alfabesinin ilk iki harfi “Alef” (öküz) ve “Bet” (ev) idi; Yunanlar bunlara Alfa ve Beta dedi ve kelime tüm dünyaya yayıldı.',
    },
    secondSideArticle: {
      title: 'Orhun Kitabeleri',
      body: 'Türk dilinin bilinen en eski yazılı anıtları olan Orhun Yazıtları, zengin anlatımı ve devlet yönetimi öğütleriyle eşsiz bir tarihî hazinedir.',
    },
    observationTip: 'Her gün klavyede veya defterde yazdığınız her harf, beş bin yıllık insan iletişiminin süzülmüş özetidir.',
  },
  'bal-neden-kolay-kolay-bozulmaz': {
    deepHeading: 'Üçlü Doğal Koruma Kalkanı',
    deepParagraphs: [
      'Arkeologlar Mısır mezarlarında üç bin yıldan daha eski, kapağı kapalı kavanozlarda hâlâ yenilebilir durumda bal bulmuştur. Balın böylesine dayanıklı olmasının arkasında üç güçlü kimyasal özellik vardır. Birincisi, su oranı çok düşüktür (yaklaşık yüzde 17); mikroplar yaşamak ve çoğalmak için ihtiyaç duydukları suyu balın içinde bulamaz.',
      'İkincisi, bal doğal olarak asidiktir (pH değeri yaklaşık 3,5–4,5 arasındadır); bu ortam zararlı bakterilerin üremesini durdurur. Üçüncüsü ise arılar nektarı peteğe aktarırken özel bir enzim (glikoz oksidaz) ekler; bu enzim çok düşük miktarda hidrojen peroksit üreterek balı doğal bir antiseptik gibi korur.',
    ],
    stats: [
      { label: 'Su Oranı', value: '~%17' },
      { label: 'Asitlik (pH)', value: '3.5 – 4.5' },
      { label: 'Arkeolojik Ömür', value: '3.000+ yıl' },
      { label: 'Kristalleşme', value: 'Bozulma Değil' },
    ],
    sideArticle: {
      title: 'Şekerlenen Bal Bozulmuş mudur?',
      body: 'Hayır! Balın zamanla katılaşıp kristalleşmesi doğallığının ve saflığının işaretidir; kavanozu ılık su banyosunda bekletmek eski hâline döndürür.',
    },
    secondSideArticle: {
      title: 'Saklama Altın Kuralı',
      body: 'Balı nem çekmemesi için mutlaka kapağı sıkıca kapalı bir cam kavanozda ve oda sıcaklığında saklamak gerekir.',
    },
    observationTip: 'Bal kavanozuna ıslak bir kaşık sokmamaya dikkat ederseniz doğanın en uzun ömürlü gıdasını yıllarca ilk günkü gibi korursunuz.',
  },
  'sogan-dograrken-neden-gozlerimiz-yasarir': {
    deepHeading: 'Bitkinin Görünmez Kimyasal Savunması',
    deepParagraphs: [
      'Soğan aslında toprak altında büyürken kendini böceklerden ve farelerden korumak için akıllı bir savunma sistemi geliştirmiştir. Sağlam bir soğanın içinde enzimler ve kükürt bileşikleri ayrı bölmelerde sessizce bekler. Bıçak soğan hücrelerini parçaladığı anda bu iki madde birleşir ve hızla uçucu bir gaz ortaya çıkar.',
      '“Sin-propanetiyal-S-oksit” adlı bu uçucu gaz havaya yükselip gözümüzün nemli yüzeyine ulaştığında çok hafif bir sülfürik asit çözeltisi oluşturur. Gözdeki hassas sinir uçları bu tahrişi hemen beyne bildirir ve beyin de kimyasal maddeyi yıkayıp atmak için gözyaşı bezlerini tam kapasite çalıştırır.',
    ],
    stats: [
      { label: 'Tetikleyici Element', value: 'Kükürt' },
      { label: 'Tepkime Hızı', value: 'Saniyeler' },
      { label: 'Soğutma İpucu', value: '30 dk Buzdolabı' },
      { label: 'Bıçak Etkisi', value: 'Keskin Bıçak' },
    ],
    sideArticle: {
      title: 'Neden Soğutmak İşe Yarar?',
      body: 'Soğanı doğramadan önce yarım saat buzdolabında bekletmek kimyasal tepkime hızını yavaşlatır ve havaya daha az gaz yükselmesini sağlar.',
    },
    secondSideArticle: {
      title: 'Keskin Bıçak Sırrı',
      body: 'Kör bir bıçak soğan hücrelerini ezip parçalar; keskin bir bıçak ise temiz kesim yaparak çok daha az savunma gazı açığa çıkarır.',
    },
    observationTip: 'Soğan doğrarken aspiratörü açmak veya hafif rüzgâr alan bir pencerenin önünde durmak gazı gözlerinizden uzaklaştırır.',
  },
  'sabun-nasil-temizler': {
    deepHeading: 'Çift Yüzlü Moleküller ve Misel Küreleri',
    deepParagraphs: [
      'Su harika bir çözücüdür ama yağlı kirleri tek başına temizleyemez; çünkü su ve yağ molekülleri birbirini iter. Sabunu mucizevi kılan şey, her sabun molekülünün iki farklı uca sahip olmasıdır. Baş kısmı suyu sever (hidrofilik), uzun kuyruk kısmı ise sudan kaçıp yağa ve kire yapışır (hidrofobik).',
      'Ellerinizi en az 20 saniye sabunla ovduğunuzda milyonlarca sabun molekülü yağ damlacıklarının ve mikropların koruyucu zarının etrafını sarar. Kuyruklar içe (yağa), başlar dışa (suya) bakar ve “misel” adı verilen küçük küreler oluşur. Ardından musluğu açıp duruladığınızda su, bu küreleri ellerinizden kolayca alıp götürür.',
    ],
    stats: [
      { label: 'Yıkama Süresi', value: '20 Saniye' },
      { label: 'Molekül Yapısı', value: '2 Farklı Uç' },
      { label: 'Oluşan Küre', value: 'Misel' },
      { label: 'İlk Sabun İzleri', value: 'MÖ 2800' },
    ],
    sideArticle: {
      title: 'Virüslere Karşı Gücü',
      body: 'Birçok virüsün dış kabuğu yağ tabakasından oluşur; sabun molekülleri bu zarı parçalayarak virüsü etkisiz hâle getirir.',
    },
    secondSideArticle: {
      title: 'Neden 20 Saniye?',
      body: 'Sabunun yağ ve mikrop yüzeyine nüfuz edip misel kürelerini kurması için ellerin en az 20 saniye boyunca köpürtülmesi gerekir.',
    },
    observationTip: 'Sıcak su yerine ılık su kullanmak cildi kurutmadan sabunun temizleme görevini tam verimle yapması için yeterlidir.',
  },
  'buz-neden-suyun-uzerinde-yuzer': {
    deepHeading: 'Altıgen Kafes ve Yaşamı Koruyan Anomali',
    deepParagraphs: [
      'Doğadaki maddelerin neredeyse tamamı soğuyup donduğunda büzülür, yoğunlaşır ve kendi sıvısında dibe batar. Ancak su şaşırtıcı bir istisnadır. Sıvı hâldeyken su molekülleri birbirine oldukça yakın ve hareketlidir; sıcaklık 0 °C’ye inip donduğunda ise hidrojen bağları molekülleri geniş boşluklu altıgen bir kristal kafese sabitler.',
      'Bu boşluklu yapı nedeniyle buzun hacmi sıvı sudan yaklaşık yüzde 9 daha büyük, yoğunluğu ise daha küçüktür; sonuç olarak buz suyun üzerinde yüzer. Eğer buz dibe batsaydı, kışın göller ve denizler dipten yüzeye doğru tamamen donar ve su altındaki balıklarla bitkiler hayatta kalamazdı.',
    ],
    stats: [
      { label: 'Hacim Artışı', value: '+%9 Genleşme' },
      { label: 'Maks. Su Yoğunluğu', value: '+4 °C' },
      { label: 'Buzun Yoğunluğu', value: '0.92 g/cm³' },
      { label: 'Su Altı Kısmı', value: '%90 Batık' },
    ],
    sideArticle: {
      title: 'Buzdağının Görünen Yüzü',
      body: 'Buzun yoğunluğu suya çok yakın olduğu için bir buzdağının yalnızca yüzde 10’u su üstünde kalır, yüzde 90’ı ise karanlık suların altında gizlenir.',
    },
    secondSideArticle: {
      title: 'Doğal Yalıtım Tabakası',
      body: 'Göl yüzeyinde oluşan ince buz örtüsü alttaki suyun soğuk rüzgârla temasını keserek balıkların +4 °C’de kışı güvenle geçirmesini sağlar.',
    },
    observationTip: 'Buzluğa ağzına kadar dolu bir cam şişe koyarsanız su donarken genleşip şişeyi çatlatabilir; mutlaka biraz boşluk bırakın.',
  },
  'kahve-bizi-neden-uyanik-tutar': {
    deepHeading: 'Adenozin Yarışı ve Kafeinin Akıllı Taklidi',
    deepParagraphs: [
      'Gün boyu düşündükçe, çalıştıkça ve hareket ettikçe beynimizde “adenozin” adı verilen bir yorgunluk molekülü birikir. Adenozin beyindeki özel reseptörlere bağlandıkça sinir hareketleri yavaşlar ve göz kapaklarımız ağırlaşır. Bir bardak kahve ya da çay içtiğimizde içindeki kafein molekülü kana karışır ve dakikalar içinde beyne ulaşır.',
      'Kafeinin şekli adenozine neredeyse birebir benzer. Bu yüzden reseptörlere adenozinden önce oturup kapıyı kilitler ama uyku sinyali vermez! Sonuç olarak yorgunluk mesajı geçici olarak susturulur ve biz kendimizi daha zinde ve odaklanmış hissederiz. Ancak kafein yorgunluğu gerçekten yok etmez, sadece erteler.',
    ],
    stats: [
      { label: 'Etki Başlangıcı', value: '20–30 dk' },
      { label: 'Yarılanma Ömrü', value: '5–6 saat' },
      { label: 'Hedef Molekül', value: 'Adenozin' },
      { label: 'Doğal Kaynak', value: 'Kahve, Çay, Kakao' },
    ],
    sideArticle: {
      title: 'Uyku Sonrası Düşüş',
      body: 'Kafein vücuttan temizlendiğinde arka planda bekleyen adenozin molekülleri aynı anda reseptörlere bağlanır ve ani bir yorgunluk hissi doğabilir.',
    },
    secondSideArticle: {
      title: 'Akşam Kahvesi Etkisi',
      body: 'Saat 17.00’de içilen bir fincan kahvenin yarısı gece 23.00 civarında hâlâ kanda dolaştığı için derin uyku süresini azaltabilir.',
    },
    observationTip: 'Sabah uyandıktan hemen sonra su içip ilk kahveyi 60–90 dakika sonraya bırakmak doğal uyanıklık dengesini daha iyi korur.',
  },
  'gidalar-neden-buzdolabinda-saklanir': {
    deepHeading: 'Soğuk Zincir ve Mikroskopik Yarış',
    deepParagraphs: [
      'Gıdaların bozulmasına çoğunlukla gözle göremediğimiz bakteri, küf ve mayalar ile besinin kendi içindeki enzimler yol açar. Sıcak ve nemli ortamlarda bazı bakteriler her 20 dakikada bir ikiye bölünerek saatler içinde milyonlarca sayıya ulaşabilir. Buzdolabının temel görevi mikropları öldürmek değil, üreme hızlarını yavaşlatmaktır.',
      'İdeal buzdolabı sıcaklığı +4 °C, derin dondurucu sıcaklığı ise -18 °C’dir. Bu serinlik kimyasal tepkimeleri frenler ve taze sebzelerin, sütün ve yemeklerin raf ömrünü günlerce uzatır. Buna karşılık muz, domates ve patates gibi bazı gıdalar çok soğukta hücre dokularını ve aromalarını kaybedebilir; onları serin oda ortamında saklamak daha iyidir.',
    ],
    stats: [
      { label: 'Dolap İdeal Isı', value: '+4 °C' },
      { label: 'Dondurucu Isı', value: '-18 °C' },
      { label: 'Bakteri Bölünme', value: '20 dk (Ilıkta)' },
      { label: 'Raf Ömrü Artışı', value: '3–7× Daha Uzun' },
    ],
    sideArticle: {
      title: 'Sıcak Yemeği Koymayın',
      body: 'Çok sıcak bir tencereyi doğrudan buzdolabına koymak dolabın iç sıcaklığını yükseltip diğer hassas gıdaların bozulma riskini artırabilir.',
    },
    secondSideArticle: {
      title: 'Buzdolabından Önce',
      body: 'Eski insanlar yiyecekleri korumak için tuzlama, kurutma, turşu kurma ve yeraltı buz depoları (buzhane) gibi yaratıcı yöntemler kullanırdı.',
    },
    observationTip: 'Çiğ et ve balığı her zaman en alt rafta, kapalı kapta saklamak diğer gıdalara damlama riskini tamamen ortadan kaldırır.',
  },
  'cam-nasil-uretilir': {
    deepHeading: 'Kumdan Şeffaf ve Sonsuz Geri Dönüşümlü Malzemeye',
    deepParagraphs: [
      'Pencerelerimizden bardağımıza kadar her yerde gördüğümüz camın ana maddesi aslında sıradan silis kumudur. Kuma yüksek erime noktasını düşürmek için soda külü, dayanıklılık ve suya direnç kazandırmak için de kireç taşı eklenir. Bu karışım dev fırınlarda yaklaşık 1.500–1.600 °C’ye kadar ısıtılarak bal kıvamında parlak bir sıvıya dönüşür.',
      'Erimiş cam kalıplara üflenir veya erimiş kalay havuzu üzerinde yüzdürülerek kusursuz düz pencere levhalarına dönüştürülür. Camın en çevreci özelliklerinden biri yüzde 100 ve kalite kaybetmeden sonsuz kez geri dönüştürülebilmesidir. Üstelik geri dönüştürülmüş cam kırığı kullanmak fırının daha düşük sıcaklıkta çalışmasını sağlar.',
    ],
    stats: [
      { label: 'Eritme Sıcaklığı', value: '1.500 °C' },
      { label: 'Ana Hammadde', value: 'Silis Kumu' },
      { label: 'Geri Dönüşüm', value: '%100 Sonsuz' },
      { label: 'İlk Cam Eserler', value: '~MÖ 3500' },
    ],
    sideArticle: {
      title: 'Cam Akışkan mıdır?',
      body: 'Cam bilimsel olarak düzenli kristal yapısına sahip olmayan “amorf bir katı”dır. Eski kilise camlarının altının kalın olması akmadan değil, dönemin üretim tekniğindendir.',
    },
    secondSideArticle: {
      title: 'Renkli Camlar',
      body: 'Mavi cam için kobalt, yeşil için demir ve kırmızı için eser miktarda altın veya bakır oksit eklenerek büyüleyici vitraylar üretilir.',
    },
    observationTip: 'Bir cam şişeyi geri dönüşüm kutusuna atmak, tek bir ampulü yaklaşık 4 saat yakmaya yetecek kadar üretim enerjisi tasarrufu sağlar.',
  },
  'flamingolar-neden-pembedir': {
    deepHeading: 'Beslenmenin Renk Kimyası',
    deepParagraphs: [
      'Flamingolar yumurtadan çıktıklarında pembe değil, yumuşak gri-beyaz tüylüdür. O göz alıcı mercan-pembe ve somon renklerini genlerinden değil, tamamen yedikleri besinlerden alırlar. Tuzlu lagünlerde yaşayan bu zarif kuşlar, özel süzgeç gagalarıyla suyu süzerek mikroskobik yosunlar ve küçük tuz karidesleriyle beslenir.',
      'Bu besinler “karotenoid” adı verilen doğal kırmızı-turuncu pigmentlerle doludur (havuç ve domatese rengini veren aynı madde ailesi!). Flamingonun sindirim sistemi bu pigmentleri ayırıp karaciğerde işler ve büyüyen yeni tüylere taşır. Beslenme zenginliği arttıkça kuşun pembe tonu da daha canlı ve sağlıklı görünür.',
    ],
    stats: [
      { label: 'Doğuş Rengi', value: 'Gri / Beyaz' },
      { label: 'Renk Kaynağı', value: 'Karotenoid' },
      { label: 'Boy Uzunluğu', value: '110–150 cm' },
      { label: 'Türkiye Yuvası', value: 'Tuz Gölü' },
    ],
    sideArticle: {
      title: 'Neden Tek Ayak Üstünde Dururlar?',
      body: 'Bilim insanları tek bacak üzerinde durmanın soğuk sudan ısı kaybını azalttığını ve eklem kilidi sayesinde neredeyse hiç kas enerjisi harcatmadığını keşfetmiştir.',
    },
    secondSideArticle: {
      title: 'Ters Gaga Tekniği',
      body: 'Flamingolar başlarını suya ters daldırarak üst gaga yerine alt gagayı bir filtre pompası gibi çalıştırıp besinleri süzer.',
    },
    observationTip: 'Havuç ve bal kabağı gibi karotenoid zengini sebzeleri aşırı tüketmek insan cildinde de geçici ve hafif sıcak bir ton değişimi yaratabilir.',
  },
  'bazi-agaclar-binlerce-yil-nasil-yasar': {
    deepHeading: 'Zamanın Sessiz Tanıkları ve Yıllık Halkalar',
    deepParagraphs: [
      'Dünyanın en yaşlı ağaçları olan kıllıkoz çamları (bristlecone pine) ve dev sekoyalar, piramitler inşa edilirken bile hayattaydı. Bu olağanüstü uzun ömür birkaç akıllı stratejiye dayanır: çok yavaş büyüdükleri için odunları taş gibi sıkıdır; yoğun reçineleri mantar ve böcekleri uzak tutar ve kalın kabukları orman yangınlarına karşı doğal zırh görevi görür.',
      'Bir ağacın gövde kesitindeki her halka bir yaşam yılını temsil eder. Geniş halkalar bol yağışlı bereketli yılları, dar halkalar ise kurak veya aşırı soğuk dönemleri anlatır. “Dendrokronoloji” adlı bilim dalı, binlerce yıllık bu halkaları okuyarak tarihin eski iklim kayıtlarını ve kuraklıklarını gün ışığına çıkarır.',
    ],
    stats: [
      { label: 'En Yaşlı Ağaç', value: '~4.850 yıl' },
      { label: 'En Uzun Sekoya', value: '115+ metre' },
      { label: 'Halka Bilimi', value: 'Dendrokronoloji' },
      { label: 'Savunma Maddesi', value: 'Yoğun Reçine' },
    ],
    sideArticle: {
      title: 'Yeraltı Ağı (Wood Wide Web)',
      body: 'Ormandaki ağaçlar köklerine sarılan faydalı mantar ağlarıyla su, besin ve böcek saldırısı uyarılarını komşu ağaçlarla paylaşır.',
    },
    secondSideArticle: {
      title: 'Methuselah Ağacı',
      body: 'Kaliforniya dağlarında yaşayan ünlü Methuselah adlı çamın kesin konumu, ziyaretçi zararından korunmak için bilim insanlarınca gizli tutulmaktadır.',
    },
    observationTip: 'Parkta veya ormanda kesilmiş bir kütüğe rastlarsanız merkezden dışa halkaları sayarak ağacın kaç yıl yaşadığını ve hangi yılların yağışlı geçtiğini bulabilirsiniz.',
  },
  'uzayda-bir-gun-nasil-gecer': {
    deepHeading: '16 Gün Doğumu ve Ağırlıksız Yaşam',
    deepParagraphs: [
      'Uluslararası Uzay İstasyonu (ISS), Dünya’nın yaklaşık 400 kilometre yukarısında saatte 28.000 kilometre hızla döner. Bu inanılmaz hız yüzünden istasyon Dünya çevresindeki bir tam turunu yalnızca 90 dakikada tamamlar. Sonuç olarak astronotlar her 24 saatte tam 16 kez gün doğumu ve 16 kez gün batımı izler; uyku düzenlerini koruyabilmek için Greenwich saatine göre yaşarlar.',
      'Ağırlıksız ortamda her günün en az 2 saati kas ve kemik erimesini önlemek için özel egzersiz makinelerinde geçirilir. Yemekler dökülüp cihazlara zarar vermesin diye özel paketlerde yenir, su damlacıkları havada küçük küreler gibi yüzer ve astronotlar duvarlara cırt cırtla tutturulan uyku tulumlarında uyur.',
    ],
    stats: [
      { label: 'Yörünge Hızı', value: '28.000 km/sa' },
      { label: 'Bir Tur Süresi', value: '90 Dakika' },
      { label: 'Günlük Gün Doğumu', value: '16 Kez' },
      { label: 'Günlük Egzersiz', value: '2+ Saat' },
    ],
    sideArticle: {
      title: 'Uzayda Boy Uzaması',
      body: 'Yerçekimi omurgaya baskı yapmadığı için astronotların boyu görev süresince geçici olarak 3 ila 5 santimetre kadar uzayabilir.',
    },
    secondSideArticle: {
      title: 'Su Geri Dönüşümü',
      body: 'İstasyonda ter ve nefes nemi dâhil kullanılan suyun yüzde 90’ından fazlası özel filtrelerle arıtılarak yeniden içme suyuna dönüştürülür.',
    },
    observationTip: 'Açık bir akşamda gökyüzünde yanıp sönmeden hızlı ve parlak biçimde ilerleyen bir yıldız görürseniz büyük olasılıkla ISS’i izliyorsunuz!',
  },
  'dunyada-zaman-her-yerde-ayni-midir': {
    deepHeading: '24 Saat Dilimi ve Tarih Değiştirme Çizgisi',
    deepParagraphs: [
      'Dünya kendi ekseni etrafında 360 derecelik tam dönüşünü 24 saatte tamamlar; bu da her 15 derecelik boylamın tam 1 saatlik zaman farkına denk geldiğini gösterir. Eskiden her şehir Güneş’in tam tepede olduğu anı kendi öğlesi kabul ederdi. Ancak 19. yüzyılda trenlerin ve telgrafın hızlanmasıyla bu karışıklık büyük sorun yarattı ve 1884’te dünya genelinde standart saat dilimleri kabul edildi.',
      'Başlangıç meridyeni İngiltere’deki Greenwich (UTC+0) olarak seçildi; doğuya gidildikçe saat ileri, batıya gidildikçe geri alınır. Pasifik Okyanusu’nun ortasından geçen Uluslararası Tarih Değiştirme Çizgisi ise en ilginç sınırdır: bu çizginin bir tarafında salı sabahı yaşanırken hemen diğer tarafında pazartesi sabahıdır.',
    ],
    stats: [
      { label: '1 Saatlik Açı', value: '15° Boylam' },
      { label: 'Referans Nokta', value: 'UTC+0 (Greenwich)' },
      { label: 'Resmî Dilim', value: '24 Ana Dilim' },
      { label: 'Türkiye Saati', value: 'UTC+3' },
    ],
    sideArticle: {
      title: 'Tek Saatli Dev Ülke',
      body: 'Coğrafi olarak beş saat dilimine yayılmasına rağmen Çin, ülke çapında tek bir ortak saat (Pekin saati) kullanmayı tercih eder.',
    },
    secondSideArticle: {
      title: 'Yarım ve Çeyrek Saatler',
      body: 'Hindistan (UTC+5:30) ve Nepal (UTC+5:45) gibi bazı ülkeler güneş ışığını kendi sınırlarına uydurmak için tam saat yerine buçuklu dilimler kullanır.',
    },
    observationTip: 'Özbekistan (UTC+5) ile Türkiye (UTC+3) arasında her zaman sabit 2 saatlik fark bulunur; Taşkent’te saat 12.00 iken İstanbul’da 10.00’dur.',
  },
};
