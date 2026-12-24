export interface EncyclopediaMisconception {
  myth: string;
  fact: string;
}

export interface EncyclopediaPageData {
  /** Exact 4-page article-only printed A4 encyclopedia content (~1,900 words of pure Turkish prose) */
  p1: {
    heading: string;
    paragraphs: string[];
    caption: string;
    sideTitle: string;
    sideRows: { label: string; value: string }[];
    footnote: string;
  };
  p2: {
    heading: string;
    subheading: string;
    paragraphs: string[];
    tableTitle: string;
    tableRows: { color: string; hex: string; wavelength: string; scatter: string }[];
    diagramCaption: string;
    pullQuote: string;
  };
  p3: {
    heading: string;
    subheading: string;
    paragraphs: string[];
    planetTitle: string;
    planets: { name: string; sky: string; reason: string; colorHex: string }[];
    diagramCaption: string;
    extraFactTitle: string;
    extraFactBody: string;
  };
  p4: {
    heading: string;
    subheading: string;
    extraTitle: string;
    extraParagraphs: string[];
    factsTitle: string;
    facts: string[];
    misconceptionsTitle: string;
    misconceptions: EncyclopediaMisconception[];
    conclusionTitle: string;
    conclusionParagraphs: string[];
    pullQuote: string;
    imageCaption: string;
  };
}

/**
 * Gold-standard 4-page A4 printed encyclopedia article (~1,900 words of pure, substantive Turkish)
 * for "Gökyüzü Neden Mavidir?" (Article 02). Zero vocabulary lists, zero quizzes, zero filler.
 */
export const SKY_BLUE_ENCYCLOPEDIA: EncyclopediaPageData = {
  p1: {
    heading: 'Gökyüzünün Gizemi',
    paragraphs: [
      'Her sabah başımızı kaldırıp dışarı baktığımızda, bizi uçsuz bucaksız bir mavi kubbe karşılar. Oysa uzaydan çekilen fotoğraflara ya da Ay yüzeyinde yürüyen astronotların görüntülerine baktığımızda gökyüzünün gündüz ortasında bile simsiyah olduğunu görürüz. Bu keskin farkın tek bir temel nedeni vardır: Dünya’yı ince bir koruyucu battaniye gibi saran atmosfer. Atmosfer olmasaydı, güneş ışığı yeryüzüne ulaşana dek hiçbir engelle karşılaşmayacak ve gökyüzü öğle vakti dahi yıldızlarla dolu karanlık bir boşluk olarak kalacaktı.',
      'Dünya atmosferi deniz seviyesinden yaklaşık 100 kilometre yüksekliğe kadar uzanan katmanlı gazlardan oluşur ve uzayın karanlığı ile yeryüzündeki yaşam arasında görünmez bir optik filtre görevi görür. Troposfer, stratosfer, mezosfer ve termosfer gibi farklı ısı ve yoğunluk bölgelerine ayrılan bu kabukta hava moleküllerinin yaklaşık yüzde 99’u ilk 30 kilometrede toplanır. Güneş’ten yola çıkan ışık, boşlukta düz bir çizgi hâlinde yaklaşık 150 milyon kilometre yol katettikten sonra bu yoğun katmana girer. İşte gökyüzünün o büyüleyici rengi, ışığın milyarlarca gaz molekülüyle ilk karşılaştığı bu anda doğar.',
      'Atmosferimiz tek bir gazdan ibaret değildir; deniz seviyesinde kuru havanın neredeyse tamamını iki gaz oluşturur: yüzde 78,08 azot (N₂) ve yüzde 20,95 oksijen (O₂). Geriye kalan yüzde birlik küçük dilim ise yüzde 0,93 argon (Ar), yüzde 0,04 karbondioksit (CO₂) ve neon, helyum, metan gibi diğer eser gazlardan meydana gelir. Buna iklim koşullarına göre oranı değişen su buharı ve mikroskobik toz tanecikleri de eşlik eder. Gökyüzünün rengini belirleyen asıl oyuncular, görünür ışık dalgalarından yüzlerce kat küçük boyuttaki bu azot ve oksijen molekülleridir.',
      'İnsanlık bu basit gibi görünen soruya yüzyıllar boyunca yanıt aradı. Rönesans ustası Leonardo da Vinci, mavi rengin havadaki nemin Güneş ışığını yansıtıp karanlık uzay arka planıyla karışmasından doğduğunu tahmin etmişti. 1859’da İrlandalı fizikçi John Tyndall, cam tüplerdeki küçük parçacıkların mavi ışığı kırmızıdan daha güçlü saçtığını laboratuvar deneyiyle gösterdi. Ancak kesin matematiksel açıklamayı 1871 yılında İngiliz fizikçi Lord Rayleigh ortaya koydu. Onun kuramı, yalnızca gökyüzünün maviliğini değil, gün batımının kızıllığını ve uzak dağların puslu görünümünü de aynı fizik yasasıyla açıkladı.',
      'Deniz seviyesinde berrak bir öğle gününde gökyüzünün her köşesine aynı mavilik yayılmaz; tam tepe noktası (zenit) daha derin ve koyu bir mavi görünürken ufka yakın bölgeler daha soluk ve beyazımsı algılanır. Bunun nedeni, ufka doğru bakarken görüş çizgimizin çok daha kalın bir hava sütunundan ve daha fazla nem ile tozdan geçmesidir. Çoklu saçılma devreye girdiğinde farklı yönlerden gelen dalga boyları yeniden karışır ve rengin doygunluğu azalır.',
    ],
    caption: 'Şekil 1.1 — Deniz seviyesinden bakıldığında berrak atmosfer, kısa dalga boylu mavi ışığı her yöne saçarak gökyüzünü mavi bir kubbeye dönüştürür.',
    sideTitle: 'Kuru Havanın Bileşimi',
    sideRows: [
      { label: 'Azot (N₂)', value: '%78,08' },
      { label: 'Oksijen (O₂)', value: '%20,95' },
      { label: 'Argon (Ar)', value: '%0,93' },
      { label: 'Karbondioksit (CO₂)', value: '%0,04' },
    ],
    footnote: '¹ Leonardo da Vinci’nin Codex Leicester defterinde gökyüzünün maviliği üzerine ilk sistematik gözlem notları yer alır (y. 1508). John Tyndall’ın deneyleri 1859’da, Lord Rayleigh’in matematiksel saçılma yasası ise 1871’de yayımlanmıştır.',
  },
  p2: {
    heading: 'Işığın Gizli Yolculuğu',
    subheading: 'Rayleigh Saçılması ve Dalga Boyları',
    paragraphs: [
      'Güneş ışığı gözümüze saf beyaz gibi görünse de gerçekte birçok farklı rengin kusursuz bir karışımıdır. 17. yüzyılda Isaac Newton, karanlık bir odaya giren ince güneş ışığını bir cam prizmadan geçirerek kırmızıdan mora uzanan kesintisiz bir renk kuşağına ayırmayı başarmıştı. Görünür spektrum adı verilen bu elektromanyetik ışık bandındaki her renk, birbirinden farklı bir dalga boyuna, frekansa ve enerji düzeyine sahiptir. Bizim beyaz olarak algıladığımız gün ışığı, tüm bu renklerin aynı anda gözümüze ulaşmasıyla oluşur.',
      'Kırmızı ve turuncu ışık, yaklaşık 620–750 nanometre (nm) uzunluğunda geniş ve yavaş titreşen dalgalar hâlinde ilerler. Yeşil ve sarı orta bölgede yer alır. Buna karşılık mavi ve mor ışık, 380–495 nm arasında çok daha kısa ve sık titreşen dalgalar taşır. Karşılaştırmak gerekirse bir insan saç telinin kalınlığı yaklaşık 80.000 nm’dir; atmosferdeki azot ve oksijen moleküllerinin çapı ise 0,3–0,4 nm civarında olup görünür ışığın dalga boyundan bin kat daha küçüktür.',
      'Lord Rayleigh’in keşfettiği saçılma yasasına göre, bir gaz molekülünün ışığı saptırma gücü dalga boyunun dördüncü kuvvetiyle ters orantılıdır (1/λ⁴). Bu çarpıcı matematiksel sonuç şu anlama gelir: Kısa dalga boylu mavi ışık, uzun dalga boylu kırmızı ışığa göre atmosferde yaklaşık 4 ila 10 kat daha şiddetli saçılır. Mavi fotonlar gaz moleküllerine çarptığında elektrik yüklerini titreştirir ve moleküller bu enerjiyi anında her yöne yeni ışık dalgaları olarak yeniden yayar. Böylece Güneş’ten tek bir yönde gelen mavi ışık tüm gökyüzüne dağılır.',
      'Burada sıkça sorulan zekice bir soru belirir: Mor ışığın dalga boyu mavi ışıktan da kısaysa, gökyüzü neden mor değil de mavi görünür? Bunun iki temel bilimsel nedeni vardır. Birincisi, Güneş’in yaydığı ışık spektrumunda mavi renk enerjisi, mor renkten belirgin biçimde daha yüksektir; yani atmosfere giren ışıkta zaten daha az mor foton bulunur. İkincisi, insan gözünün retinasındaki kırmızı, yeşil ve mavi koni hücreleri mor ışıktan ziyade mavi ve yeşil dalga boylarına karşı çok daha duyarlıdır. Bu iki etken birleştiğinde beynimiz karışımı canlı ve berrak bir mavi olarak yorumlar.',
      'Okyanusların ve temiz göllerin mavi görünmesi ise gökyüzünden farklı ama tamamlayıcı bir etkiye dayanır. Su molekülleri kırmızı ve kızılötesi dalga boylarını soğururken mavi ışığı geri yansıtır ve geçirir. Dolayısıyla deniz gökyüzünü basit bir ayna gibi kopyalamaz; ikisinin de mavi görünmesinde ışığın dalga boyuna bağlı seçici davranışlar rol oynar.',
    ],
    tableTitle: 'Görünür Işık Spektrumu',
    tableRows: [
      { color: 'Mor', hex: '#7D4C9E', wavelength: '380–450 nm', scatter: 'En yüksek (~9×)' },
      { color: 'Mavi', hex: '#1E73B5', wavelength: '450–495 nm', scatter: 'Çok yüksek (~5×)' },
      { color: 'Yeşil', hex: '#3D9965', wavelength: '495–570 nm', scatter: 'Orta (~2,5×)' },
      { color: 'Sarı', hex: '#DFAB28', wavelength: '570–590 nm', scatter: 'Düşük (~1,8×)' },
      { color: 'Kırmızı', hex: '#C94134', wavelength: '620–750 nm', scatter: 'En düşük (1×)' },
    ],
    diagramCaption: 'Şekil 1.2 — Kısa dalga boylu mavi ışınlar atmosfer molekülleri arasında her yöne dağılırken, uzun dalga boylu kırmızı ışınlar yoluna büyük ölçüde düz devam eder.',
    pullQuote: 'Gökyüzünün rengi, ışığın görünmez hava moleküllerine sessizce dokunmasından doğan en büyük optik sanat eseridir.',
  },
  p3: {
    heading: 'Gün Doğumu ve Gün Batımı',
    subheading: 'Açı Değişimi ve Başka Gezegenlerin Gökyüzü',
    paragraphs: [
      'Aynı Güneş ve aynı atmosfer günün sonunda bambaşka bir renk tablosu çizer. Öğle vakti Güneş tam tepeye yaklaştığında, ışınlar atmosfer tabakasını en kısa ve dik yoldan geçer; dolayısıyla mavi ışık henüz yeryüzüne inmeden önce gözlemcinin çevresindeki havayı aydınlatır. Oysa akşamüstü Güneş ufuk çizgisine alçaldığında, ışık ışınlarının atmosferde kat etmesi gereken mesafe geometrik olarak katbekat uzar ve ufukta yaklaşık 30–38 kat daha kalın bir hava sütununu aşmak zorunda kalır.',
      'Bu uzun yolculuk boyunca kısa dalga boylu mavi, lacivert ve mor ışınlar yolun ilk bölümlerinde zaten tamamen saçılıp yanlara dağılır. Gözümüzün hizasına kadar eksilmeden dayanabilen ışık ise yalnızca en az saçılan uzun dalga boylu kırmızı, turuncu ve altın sarısı tonlardır. Volkanik kül, çöl tozu, orman yangını dumanı ya da deniz tuzu gibi ince parçacıklar havada asılı kaldığında bu renk geçişi daha da zengin, derin ve dramatik hâle gelir. Nitekim büyük volkanik patlamaların ardından dünyanın dört bir yanında aylarca olağanüstü kızıl gün batımları gözlemlenir.',
      'Ayrıca bulutların neden bembeyaz olduğunu anlamak da aynı fizik kurallarına dayanır. Bulutları oluşturan su damlacıkları ve buz kristalleri gaz moleküllerinden binlerce kat büyüktür ve görünür ışığın dalga boyundan geniştir. Mie saçılması adı verilen bu süreçte büyük parçacıklar tüm renkleri neredeyse eşit oranda saçar; böylece bulutlar gözümüze Güneş’in asıl rengi olan parlak beyaz görünür. Fırtına bulutları ise çok kalınlaşıp yükseldiğinde ışığın alt yüzeye ulaşmasını engelleyerek koyu griye ya da kurşuni renge bürünür.',
      'Güneş Sistemi’ndeki diğer gök cisimlerine baktığımızda Dünya gökyüzünün ne kadar eşsiz olduğu daha açık anlaşılır. Atmosferi neredeyse hiç bulunmayan Ay’da öğlen vakti bile gökyüzü siyah kalır ve yıldızlar Güneş’le aynı anda görülebilir. Mars’ın çok ince karbondioksit atmosferi ise demir oksit zengini kızıl tozla doludur; bu nedenle Mars’ta gündüz gökyüzü soluk turuncu-bej görünürken, gün batımları Güneş çevresindeki ince tozun ileri saçılması sayesinde şaşırtıcı biçimde maviye çalar. Venüs’ün aşırı yoğun sülfürik asit bulutları ise ışığı süzerek yüzeyi sürekli sarı-turuncu bir alacakaranlıkta bırakır.',
    ],
    planetTitle: 'Farklı Gök Cisimlerinde Gökyüzü',
    planets: [
      { name: 'Dünya', sky: 'Berrak mavi', reason: 'Azot–oksijen gazlarında Rayleigh saçılması', colorHex: '#2B7EC7' },
      { name: 'Mars', sky: 'Kızıl–bej / mavi batım', reason: 'İnce CO₂ atmosferi ve demir oksit tozu', colorHex: '#C66B43' },
      { name: 'Venüs', sky: 'Sarı–turuncu', reason: 'Yoğun bulut tabakaları ve kalın CO₂', colorHex: '#D8A24A' },
      { name: 'Ay', sky: 'Mutlak siyah', reason: 'Işığı saçacak atmosferin bulunmaması', colorHex: '#262930' },
    ],
    diagramCaption: 'Şekil 1.3 — Güneş ışınlarının öğle (kısa yol) ve gün batımı (uzun yol) açılarında kat ettiği atmosferik mesafe farkı.',
    extraFactTitle: 'Dağlarda Gökyüzü Neden Daha Koyudur?',
    extraFactBody: 'Deniz seviyesinden 4.000 metre yükseklikte hava yoğunluğu neredeyse yarıya iner. Daha az gaz molekülü bulunduğundan saçılma azalır ve gökyüzü koyu lacivert tonlara bürünür. Ticari uçakların uçtuğu 10–12 km irtifada ufuk açık mavi kalırken tepe noktası oldukça koyulaşır; 100 km’nin üzerindeki uzay sınırında ise tamamen siyahlaşır.',
  },
  p4: {
    heading: 'Doğadaki İnce İzler ve Sonuç',
    subheading: 'Alacakaranlık, Yaygın Yanılgılar ve Bilimsel Özet',
    extraTitle: 'Mavi Saat ve Dağ Zirvelerindeki Kızıllık',
    extraParagraphs: [
      'Güneş ufuk çizgisinin hemen altına indiğinde gökyüzü bir anda kararmaz. Yaklaşık yirmi ila kırk dakika süren bu özel zaman aralığına fotoğrafçılar ve gökbilimciler “mavi saat” adını verir. Bu evrede doğrudan güneş ışığı artık yeryüzüne ulaşmaz; ancak stratosferdeki ozon tabakası kırmızı ve turuncu ışığı kısmen soğurarak geri kalan dolaylı ışığı derin ve kadifemsi bir kobalt mavisine çevirir.',
      'Aynı saatlerde yüksek dağların karla kaplı zirveleri şaşırtıcı bir pembe-kızıl parıltıya bürünür. “Alpen parıltısı” olarak bilinen bu olay, ufkun altındaki Güneş’in atmosferde süzülerek kızaran ışınlarının dağ yamaçlarına çarpıp yansımasından doğar. Üstelik aynı Rayleigh saçılması uzak dağ sıralarına da o tanıdık mavi-mor puslu görünümü kazandırır; ressamlar bu etkiyi yüzyıllardır “hava perspektifi” adıyla tablolarında derinlik yaratmak için kullanır.',
      'Modern bilim ve teknoloji de bu optik yasadan doğrudan yararlanır. Uydu kameraları, atmosferdeki mavi saçılmayı hesaba katarak yeryüzünün net fotoğraflarını üretir; kızılötesi algılayıcılar ise kısa dalga boylarının saçılmasından etkilenmediği için yoğun pusun ardındaki orman yangınlarını ve dağ sırtlarını kolayca saptar. Hava durumu radarları ve teleskop mühendisliği de gökyüzünün bu ince ışık filtreleme davranışına göre kalibre edilir.',
    ],
    factsTitle: 'İlginç Bilimsel Gerçekler',
    facts: [
      'Güneş ışığının atmosferin üst sınırından yeryüzüne inmesi bir milisaniyeden kısa sürer.',
      'Kızılötesi fotoğrafçılık, Rayleigh saçılmasından çok az etkilendiği için uzak dağları pus olmadan net gösterir.',
      'Buzulların ve derin buz mağaralarının mavi tonu, buz kristallerinin kırmızı ışığı emip maviyi geçirmesinden kaynaklanır.',
      'Arıların ve bazı kuşların gözleri morötesi ışığı da algılar; onlar gökyüzünü insanlardan daha farklı bir renkte görür.',
    ],
    misconceptionsTitle: 'Yaygın Yanılgılar ve Bilimsel Gerçek',
    misconceptions: [
      {
        myth: '“Gökyüzü, okyanusların mavi rengini yansıttığı için mavidir.”',
        fact: 'Yanlış. Gökyüzü, denizden yüzlerce kilometre uzak çöllerin ve dağların üzerinde de aynı maviliktedir; rengin kaynağı su değil atmosferdeki gazlardır.',
      },
      {
        myth: '“Güneş sarı olduğu için akşamları kırmızılaşır.”',
        fact: 'Yanlış. Güneş uzaydan bakıldığında saf beyazdır; akşam rengi yalnızca ışığın atmosferde kat ettiği uzun yoldan kaynaklanır.',
      },
      {
        myth: '“Kısa dalgalı en güçlü renk morsa gökyüzü mor olmalıdır.”',
        fact: 'Eksik. Güneş daha çok mavi ışık yayar ve insan gözünün koni hücreleri mavi dalga boylarına mor ışığa göre çok daha duyarlıdır.',
      },
      {
        myth: '“Yalnızca bulutsuz hava gün batımını güzel kılar.”',
        fact: 'Eksik. İnce ve yüksek sirüs bulutları, batan Güneş’in kırmızı ışığını yansıtarak ufukta çok daha parlak ve katmanlı renkler oluşturur.',
      },
    ],
    conclusionTitle: 'Bir Bakışta Gökyüzünün Öyküsü',
    conclusionParagraphs: [
      'Gökyüzüne baktığımızda aslında yalnızca boş bir mavi renk değil, ışık ile madde arasında kesintisiz süren dev bir etkileşim görürüz. Atmosferdeki trilyonlarca azot ve oksijen molekülü, beyaz güneş ışığını görünmez bir prizma gibi süzer ve kısa dalga boylu mavi ışınları dört bir yana saçarak gezegenimize eşsiz bir gündüz tavanı örer.',
      'Güneş alçaldığında ışık yolu yaklaşık otuz sekiz kat uzar; erken saçılan mavi yerini sıcak kızıl ve turuncu tonlara bırakır. Büyük su damlacıkları tüm renkleri eşit saçtığı için bulutlar bembeyaz görünür. Her sabah pencereden dışarı baktığımızda gördüğümüz o sakin mavilik, evrenin en yalın ama en görkemli fizik yasalarından birinin sessiz kanıtıdır.',
    ],
    pullQuote: 'Gökyüzü, her gün başımızın üstünde sessizce çalışan dev bir optik laboratuvarıdır.',
    imageCaption: 'Şekil 1.4 — Atmosferdeki ince su damlacıkları ve gaz katmanları, ışığı farklı açılarda kırıp saçarak günün her saatinde özgün renkler oluşturur.',
  },
};
