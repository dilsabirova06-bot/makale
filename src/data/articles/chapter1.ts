import type { Article } from '../../types/book';
import { BOOK_ASSETS } from '../assets';

export const CHAPTER_1_ARTICLES: Article[] = [
  {
    id: 'gokkusagi-nasil-olusur',
    number: 1,
    chapterId: 'doga-ve-evren',
    title: 'Gökkuşağı Nasıl Oluşur?',
    subtitle: 'Yağmur sonrası gökyüzünde beliren renkli yay, güneş ışığı ile su damlalarının kusursuz bir ortak çalışmasıdır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 12,
    visualKey: 'rainbow',
    figureCaption: 'Şekil 1.1 — Güneş ışığının küresel bir yağmur damlası içinde kırılması, yansıması ve renklere ayrılması.',
    photoImage: BOOK_ASSETS.natureCosmos,
    sections: [
      {
        heading: 'Beyaz Işığın Gizli Renkleri',
        paragraphs: [
          'Güneş ışığına çıplak gözle baktığımızda onu beyaz ya da hafif sarımsı bir ışık olarak algılarız. Oysa fizik bilimi bize bu beyaz ışığın aslında birçok farklı rengin birleşiminden oluştuğunu gösterir. Kırmızı, turuncu, sarı, yeşil, mavi, lacivert ve mor gibi renkler bir araya geldiğinde gözümüz onları tek bir beyaz ışık demeti hâlinde görür.',
          'Her rengin kendine özgü bir dalga boyu vardır. Kırmızı ışığın dalga boyu en uzunken mor ışığın dalga boyu en kısadır. Normal koşullarda bu renkler birlikte hareket eder; ancak ışık hava dışındaki saydam bir ortama girdiğinde işler değişir ve gizli spektrum ortaya çıkar.'
        ]
      },
      {
        heading: 'Yağmur Damlaları Birer Prizmadır',
        paragraphs: [
          'Yağmur yağarken ya da hemen yağmurun ardından havada milyonlarca küçük su damlası asılı kalır. Bu damlalar şekil olarak adeta minik birer cam prizma gibi davranır. Güneş ışığı su damlasının yüzeyine çarptığında hızı yavaşlar ve yönü hafifçe değişir; bu fiziksel olaya kırılma adı verilir.',
          'Damlanın içine giren ışık arka iç yüzeye çarparak geri yansır. Ardından damladan çıkarken bir kez daha kırılır. Bu iki kırılma ve bir yansıma sırasında farklı dalga boylarına sahip renkler birbirinden farklı açılarla ayrılır. Böylece tek bir beyaz ışık demeti göz alıcı bir renk yelpazesine dönüşür.'
        ]
      },
      {
        heading: 'Neden Her Zaman Yarım Daire Görürüz?',
        paragraphs: [
          'Gökkuşağını görmek için Güneş’in mutlaka arkanızda, yağmur damlalarının ise karşınızda olması gerekir. Kırmızı ışık gözümüze yaklaşık 42 derecelik bir açıyla ulaşırken mor ışık 40 derecelik açıyla gelir. Aynı açıya sahip tüm damlalar gökyüzünde bir yay çizer.',
          'Aslında gökkuşağı geometrik olarak tam bir çemberdir. Yerde durduğumuz için ufuk çizgisi alt yarısını gizler ve biz sadece yarım daire kısmını görürüz. Yüksek bir dağın zirvesinden ya da bir uçaktan bakan şanslı yolcular ise bazen tam çember biçiminde gökkuşağına tanıklık edebilir.'
        ]
      }
    ],
    quote: 'Bir yağmur damlasının içinde saklanan ışık, sabırla bakan göz için gökyüzüne çizilmiş bir renk şiiridir.',
    didYouKnow: [
      'İki farklı insan hiçbir zaman tam olarak aynı gökkuşağını görmez; çünkü herkesin bakış açısına farklı su damlaları ışık yansıtır.',
      'Bazı nadir koşullarda ana gökkuşağının üzerinde renkleri ters sıralanmış daha soluk bir ikinci gökkuşağı oluşur.',
      'Gökkuşağı sadece yağmurdan sonra değil, şelalelerin yakınında ve güneşli günlerde bahçe fıskiyelerinin önünde de görülebilir.'
    ],
    vocabulary: [
      { word: 'algılamak', uzbek: 'idrok etmoq, sezmoq', example: 'İnsan gözü belirli dalga boylarındaki ışığı renk olarak algılar.', level: 'B2' },
      { word: 'kırılma', uzbek: 'sinish (yorug‘lik sinishi)', example: 'Işığın sudan geçerken yön değiştirmesine kırılma denir.', level: 'B2' },
      { word: 'yansıma', uzbek: 'aks etish', example: 'Ayna üzerindeki yansıma sayesinde kendimizi net biçimde görürüz.', level: 'B1' },
      { word: 'damla', uzbek: 'tomchi', example: 'Sabahleyin çiçek yapraklarında küçük çiy damlaları parlıyordu.', level: 'B1' },
      { word: 'yelpaze', uzbek: 'yelpig‘ich, spektr, ko‘lam', example: 'Bu dergide bilimden sanata geniş bir konu yelpazesi var.', level: 'B2' },
      { word: 'ufuk çizgisi', uzbek: 'ufq chizig‘i', example: 'Güneş yavaşça ufuk çizgisinin arkasına doğru indi.', level: 'B2' },
      { word: 'tanıklık etmek', uzbek: 'guvoh bo‘lmoq', example: 'Dağcılar nadir görülen bu doğa olayına tanıklık etti.', level: 'B2' },
      { word: 'saydam', uzbek: 'shaffof', example: 'Temiz cam ve duru su saydam maddelere örnektir.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Güneş ışığı gerçekte nasıl bir ışıktır?',
        options: ['Sadece sarı renkte bir ışıktır', 'Birçok farklı rengin birleşiminden oluşur', 'Yalnızca mavi ve kırmızı renk içerir', 'Hiçbir dalga boyu olmayan bir enerjidir'],
        correctIndex: 1,
        explanation: 'Beyaz görünen güneş ışığı, kırmızıdan mora kadar tüm spektrum renklerinin birleşimidir.'
      },
      {
        question: 'Hangi rengin dalga boyu en uzundur?',
        options: ['Mor', 'Mavi', 'Kırmızı', 'Yeşil'],
        correctIndex: 2,
        explanation: 'Görünür ışık spektrumunda en uzun dalga boyu kırmızıya, en kısası mora aittir.'
      },
      {
        question: 'Gökkuşağını görmek için Güneş nerede olmalıdır?',
        options: ['Tam karşımızda', 'Doğrudan başımızın üstünde', 'Arkamızda', 'Ufuk çizgisinin altında'],
        correctIndex: 2,
        explanation: 'Işığın yağmur damlalarından gözümüze geri yansıyabilmesi için Güneş arkamızda olmalıdır.'
      },
      {
        question: 'Gökkuşağı aslında hangi geometrik şekildedir?',
        options: ['Üçgen', 'Düz çizgi', 'Tam çember', 'Kare'],
        correctIndex: 2,
        explanation: 'Gökkuşağı tam bir çemberdir; yerden bakıldığında ufuk çizgisi alt kısmını engeller.'
      },
      {
        question: 'Işığın su damlasına girerken yön değiştirmesine ne denir?',
        options: ['Buharlaşma', 'Kırılma', 'Yoğunlaşma', 'Erime'],
        correctIndex: 1,
        explanation: 'Işığın farklı yoğunluktaki bir ortama girerken yön değiştirmesi olayına kırılma denir.'
      }
    ]
  },
  {
    id: 'gokyuzu-neden-mavidir',
    number: 2,
    chapterId: 'doga-ve-evren',
    title: 'Gökyüzü Neden Mavidir?',
    subtitle: 'Güneş ışığının atmosferdeki gaz molekülleriyle dansı, başımızın üstündeki sonsuz maviliğin sebebini açıklar.',
    level: 'B1',
    readTime: 4,
    pageNumber: 16,
    visualKey: 'sky-scattering',
    figureCaption: 'Şekil 1.2 — Kısa dalga boylu mavi ışığın atmosferdeki azot ve oksijen moleküllerine çarparak saçılması.',
    sections: [
      {
        heading: 'Atmosferin Görünmez Filtresi',
        paragraphs: [
          'Uzaydan çekilen fotoğraflara baktığımızda gökyüzünün simsiyah olduğunu görürüz. Çünkü uzayda Güneş ışığını dağıtacak yoğun bir hava tabakası yoktur. Dünya ise yüzlerce kilometre kalınlığında bir atmosferle çevrilidir. Bu atmosfer çoğunlukla azot ve oksijen moleküllerinden oluşur.',
          'Güneş’ten gelen beyaz ışık Dünya’ya ulaştığında doğrudan toprağa inmez; önce bu milyarlarca gaz molekülünün arasından geçmek zorunda kalır. İşte gökyüzünün rengi tam bu karşılaşma sırasında belirlenir.'
        ]
      },
      {
        heading: 'Rayleigh Saçılması Nedir?',
        paragraphs: [
          'İngiliz fizikçi Lord Rayleigh, ışığın kendisinden çok daha küçük parçacıklara çarptığında nasıl dağıldığını açıkladı. Kısa dalga boyuna sahip olan mavi ve mor ışık, uzun dalga boylu kırmızı ve turuncu ışığa göre atmosferdeki moleküllere çok daha fazla çarpar ve her yöne saçılır.',
          'Başımızı kaldırıp gökyüzüne baktığımızda aslında dört bir yandan gözümüze saçılan bu mavi ışığı görürüz. Mor ışığın dalga boyu daha kısa olmasına rağmen Güneş daha fazla mavi ışık yaydığı ve insan gözü mavi renge daha duyarlı olduğu için gökyüzü mor değil, berrak bir mavi görünür.'
        ]
      },
      {
        heading: 'Gün Batımı Neden Kırmızıya Döner?',
        paragraphs: [
          'Öğle saatlerinde güneş ışınları atmosfere dik ve kısa bir yoldan ulaşır. Ancak akşamüstü Güneş ufka yaklaştığında ışığın atmosferde kat etmesi gereken mesafe birkaç kat uzar.',
          'Bu uzun yolculuk boyunca mavi ışık zaten yolun başında tamamen saçılıp dağılır. Gözümüze yalnızca atmosferi daha kolay aşabilen uzun dalga boylu kırmızı, turuncu ve pembe tonları ulaşır. Böylece her akşam gökyüzünde eşsiz bir renk şöleni yaşanır.'
        ]
      }
    ],
    quote: 'Gökyüzünün rengi, ışığın sessizce havaya dokunmasından doğan en büyük sanat eseridir.',
    didYouKnow: [
      'Ay’ın atmosferi olmadığı için öğle saatlerinde bile Ay’dan bakıldığında gökyüzü simsiyah görünür.',
      'Mars gezegeninde ince atmosfer ve kızıl tozlar yüzünden gün batımları mavi tonlarında izlenir.',
      'Yüksek dağlarda hava daha seyrek olduğu için gökyüzü deniz kenarına göre daha koyu laciverttir.'
    ],
    vocabulary: [
      { word: 'saçılma', uzbek: 'tarqalish, sochilish', example: 'Mavi ışığın atmosferde saçılması gökyüzüne rengini verir.', level: 'B2' },
      { word: 'tabaka', uzbek: 'qatlam', example: 'Dünya atmosferi farklı özelliklere sahip birkaç tabakadan oluşur.', level: 'B2' },
      { word: 'duyarlı', uzbek: 'sezgir', example: 'İnsan gözü yeşil ve mavi renklere oldukça duyarlıdır.', level: 'B2' },
      { word: 'berrak', uzbek: 'tiniq, musaffo', example: 'Rüzgârdan sonra berrak ve bulutsuz bir sabah başladı.', level: 'B1' },
      { word: 'kat etmek', uzbek: 'bosib o‘tmoq (masofa)', example: 'Işık bir saniyede yaklaşık üç yüz bin kilometre yol kat eder.', level: 'C1' },
      { word: 'seyrek', uzbek: 'siyrak', example: 'Yüksek rakımlarda hava daha seyrek ve serindir.', level: 'B2' },
      { word: 'çevrili', uzbek: 'o‘ralgan', example: 'Köyümüz yemyeşil ormanlar ve tepelerle çevriliydi.', level: 'B1' },
      { word: 'aşmak', uzbek: 'yengib o‘tmoq, kesib o‘tmoq', example: 'Uzun dalga boylu ışık kalın atmosferi daha kolay aşar.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Uzayda gökyüzü neden siyah görünür?',
        options: ['Güneş ışığı uzaya ulaşmadığı için', 'Işığı saçacak atmosfer bulunmadığı için', 'Uzay çok soğuk olduğu için', 'Yıldızlar ışığı emdiği için'],
        correctIndex: 1,
        explanation: 'Uzayda ışığı dağıtacak gaz molekülleri olmadığı için gökyüzü siyah görünür.'
      },
      {
        question: 'Atmosfer en çok hangi iki gazdan oluşur?',
        options: ['Helyum ve hidrojen', 'Azot ve oksijen', 'Karbon ve metan', 'Ozon ve argon'],
        correctIndex: 1,
        explanation: 'Dünya atmosferinin büyük bölümünü azot ve oksijen molekülleri oluşturur.'
      },
      {
        question: 'Gökyüzünün mor yerine mavi görünmesinin nedeni nedir?',
        options: ['Atmosferde mor ışık hiç yoktur', 'Mavi ışık daha yavaştır', 'İnsan gözü maviye daha duyarlıdır ve Güneş daha çok mavi yayar', 'Mor ışık bulutlarda erir'],
        correctIndex: 2,
        explanation: 'Güneş daha fazla mavi ışık yayar ve gözümüz mavi renge karşı daha hassastır.'
      },
      {
        question: 'Gün batımında kırmızı tonların baskın olmasının sebebi nedir?',
        options: ['Mavi ışığın uzun yolda tamamen saçılması', 'Güneş’in akşamları soğuması', 'Denizlerin kızıl renk yansıtması', 'Bulutların ısı üretmesi'],
        correctIndex: 0,
        explanation: 'Işık daha uzun mesafe kat ettiği için mavi ışık dağılır; kırmızı ve turuncu gözümüze ulaşır.'
      },
      {
        question: 'Işığın atmosferdeki küçük parçacıklara çarpıp dağılmasına ne ad verilir?',
        options: ['Yerçekimi', 'Rayleigh saçılması', 'Fotosentez', 'Korozyon'],
        correctIndex: 1,
        explanation: 'Kısa dalga boylu ışığın moleküllerle saçılması olayı Rayleigh saçılması olarak bilinir.'
      }
    ]
  },
  {
    id: 'simsek-ve-gok-gurultusu',
    number: 3,
    chapterId: 'doga-ve-evren',
    title: 'Şimşek ve Gök Gürültüsü Nasıl Oluşur?',
    subtitle: 'Fırtına bulutlarının içindeki elektrik birikimi bir anda boşaldığında doğanın en güçlü sesi ve ışığı ortaya çıkar.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 20,
    visualKey: 'lightning',
    figureCaption: 'Şekil 1.3 — Fırtına bulutlarında oluşan pozitif ve negatif yük ayrımı ile yıldırım boşalması.',
    sections: [
      {
        heading: 'Bulutların İçindeki Elektrik Fabrikası',
        paragraphs: [
          'Sıcak ve nemli hava hızla yükseldiğinde gökyüzünde devasa kümülonimbus adı verilen fırtına bulutları oluşur. Bu bulutların içinde güçlü hava akımları sürekli olarak buz kristallerini ve su damlacıklarını yukarı aşağı taşır.',
          'Parçacıklar birbirine sürtündüğünde ve çarpıştığında statik elektrik meydana gelir. Zamanla daha hafif olan pozitif yüklü kristaller bulutun üst kısmında, daha ağır negatif yüklü parçacıklar ise alt kısmında toplanır. Böylece bulut kocaman bir doğal pile dönüşür.'
        ]
      },
      {
        heading: 'Şimşeğin Çakışı ve Sıcaklık Patlaması',
        paragraphs: [
          'Bulutun içindeki ya da bulutla yeryüzü arasındaki elektrik farkı çok büyüdüğünde hava artık yalıtkanlığını koruyamaz. Biriken enerji saniyenin çok küçük bir kesrinde boşalır. İki bulut arasındaki boşalmaya şimşek, bulut ile yeryüzü arasındaki boşalmaya ise yıldırım denir.',
          'Bu elektrik kanalı o kadar güçlüdür ki etrafındaki havayı aniden yaklaşık 30.000 santigrat dereceye kadar ısıtır. Bu sıcaklık Güneş’in yüzeyinden bile beş kat daha sıcaktır. Ani ısınmayla birlikte hava büyük bir hızla genleşir ve güçlü bir şok dalgası oluşturur. İşte kulaklarımızda yankılanan gök gürültüsü tam olarak bu genleşmenin sesidir.'
        ]
      },
      {
        heading: 'Neden Önce Işığı Görür, Sonra Sesi Duyarız?',
        paragraphs: [
          'Şimşek ve gök gürültüsü aslında aynı anda meydana gelir. Ancak ışık saniyede yaklaşık 300.000 kilometre hızla ilerlerken ses havada saniyede sadece 340 metre yol alabilir.',
          'Bu büyük hız farkı sayesinde fırtınanın bizden ne kadar uzakta olduğunu kolayca tahmin edebiliriz. Şimşeği gördükten sonra gök gürültüsünü duyana kadar geçen saniyeleri sayıp üçe böldüğümüzde fırtınanın yaklaşık kaç kilometre uzakta olduğunu bulabiliriz.'
        ]
      }
    ],
    quote: 'Gökyüzündeki her şimşek, atmosferin sessiz birikiminin tek bir anda konuşmasıdır.',
    didYouKnow: [
      'Dünya genelinde her saniye yaklaşık 40 ila 50 kez şimşek veya yıldırım meydana gelir.',
      'Gök gürültüsü genellikle 15 ila 20 kilometre uzaklıktan ötede duyulmaz.',
      'Yıldırımlar atmosferde bulunan azotu parçalayarak toprağın bitkiler için daha verimli olmasını sağlar.'
    ],
    vocabulary: [
      { word: 'sürtünmek', uzbek: 'ishqalanmoq', example: 'Buz kristalleri birbirine sürtünerek elektrik yükü oluşturur.', level: 'B2' },
      { word: 'yalıtkan', uzbek: 'izolyator, o‘tkazmaydigan', example: 'Kuru hava normalde elektriğe karşı iyi bir yalıtkandır.', level: 'C1' },
      { word: 'genleşmek', uzbek: 'kengaymoq', example: 'Isınan hava hızla genleşir ve yukarı doğru yükselir.', level: 'B2' },
      { word: 'yankılanmak', uzbek: 'aks-sado bermoq', example: 'Gök gürültüsü dar vadinin duvarlarında uzun süre yankılandı.', level: 'B2' },
      { word: 'birikim', uzbek: 'to‘planish, jamg‘arma', example: 'Bulutlardaki elektrik birikimi sonunda büyük bir boşalmaya yol açar.', level: 'B2' },
      { word: 'tahmin etmek', uzbek: 'taxmin qilmoq', example: 'Saniyeleri sayarak fırtınanın uzaklığını tahmin edebilirsiniz.', level: 'B1' },
      { word: 'devasa', uzbek: 'ulkan, bahaybat', example: 'Öğleden sonra batıdan devasa fırtına bulutları yaklaştı.', level: 'B2' },
      { word: 'boşalma', uzbek: 'razryad, bo‘shashish', example: 'Yıldırım ani bir elektrik boşalması olayıdır.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Bulut ile yeryüzü arasındaki elektrik boşalmasına ne denir?',
        options: ['Hortum', 'Yıldırım', 'Alaca karanlık', 'Dolu'],
        correctIndex: 1,
        explanation: 'Bulutlar arasındaki boşalma şimşek, bulut ile yeryüzü arasındaki boşalma ise yıldırımdır.'
      },
      {
        question: 'Gök gürültüsü nasıl oluşur?',
        options: ['Bulutların birbirine çarpıp kırılmasıyla', 'Yağmurun taşlara vurmasıyla', 'Isınan havanın hızla genleşerek şok dalgası yaratmasıyla', 'Rüzgârın ağaçları sallamasıyla'],
        correctIndex: 2,
        explanation: 'Yıldırım havayı aniden aşırı ısıtır; hızla genleşen hava şok dalgası ve gök gürültüsü üretir.'
      },
      {
        question: 'Şimşek görüldükten sonra neden önce ışık fark edilir?',
        options: ['Işık önce oluştuğu için', 'Işık sesten çok daha hızlı ilerlediği için', 'Ses yalnızca gece yayıldığı için', 'Bulutlar sesi önce yuttuğu için'],
        correctIndex: 1,
        explanation: 'Işık saniyede 300.000 km hızla giderken ses saniyede yaklaşık 340 metre hızla ilerler.'
      },
      {
        question: 'Şimşek ile gök gürültüsü arasında 6 saniye varsa fırtına yaklaşık kaç km uzaktadır?',
        options: ['1 kilometre', '2 kilometre', '6 kilometre', '18 kilometre'],
        correctIndex: 1,
        explanation: 'Geçen saniye sayısını 3’e bölmek yaklaşık kilometre uzaklığını verir: 6 / 3 = 2 km.'
      },
      {
        question: 'Şimşek kanalındaki hava yaklaşık kaç dereceye kadar ısınır?',
        options: ['100 °C', '500 °C', '30.000 °C', '1.000 °C'],
        correctIndex: 2,
        explanation: 'Yıldırım çevresindeki havayı yaklaşık 30.000 °C’ye, Güneş yüzeyinden daha sıcak bir dereceye çıkarır.'
      }
    ]
  },
  {
    id: 'kar-taneleri-neden-farklidir',
    number: 4,
    chapterId: 'doga-ve-evren',
    title: 'Kar Taneleri Neden Birbirinden Farklıdır?',
    subtitle: 'Her kar tanesi gökyüzünden yere inerken yaşadığı sıcaklık ve nem yolculuğunun eşsiz bir izini taşır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 24,
    visualKey: 'snowflake',
    figureCaption: 'Şekil 1.4 — Su moleküllerinin hidrojen bağlarıyla oluşturduğu altıgen kristal simetrisi.',
    sections: [
      {
        heading: 'Altıgen Simetrinin Kimyasal Sırrı',
        paragraphs: [
          'Kış aylarında pencere kenarına konan minik bir kar tanesine büyüteçle baktığınızda kusursuz bir sanat eseriyle karşılaşırsınız. Bütün kar taneleri şekil bakımından birbirinden farklı olsa da neredeyse tamamı ortak bir kurala uyar: altı kollu bir simetriye sahiptir.',
          'Bu geometrik düzenin sebebi su molekülünün yapısıdır. Bir oksijen ve iki hidrojen atomundan oluşan su molekülleri soğuyup donmaya başladığında birbirine altıgen halkalar oluşturacak biçimde bağlanır. Kristal büyüdükçe bu altıgen temel tekrarlanarak altı zarif kol ortaya çıkar.'
        ]
      },
      {
        heading: 'Her Yolculuk Benzersiz Bir Hikâye Yazar',
        paragraphs: [
          'Bir kar tanesi bulutun içindeki mikroskobik bir toz parçacığının etrafında doğar. Hava akımları onu bulut içinde dakikalarca gezdirir. Bu yolculuk sırasında tane bazen çok soğuk, bazen hafif daha ılık, bazen de nem bakımından zengin bölgelerden geçer.',
          'Sıcaklık ve nem oranındaki çok küçük bir değişiklik bile kristalin büyüme şeklini tamamen değiştirir. Kimi sıcaklıklarda ince iğne biçimli yapılar oluşurken kimi sıcaklıklarda yıldızı andıran geniş dallar büyür. İki farklı kar tanesinin atmosferde tamamen aynı rotayı izlemesi neredeyse imkânsızdır.'
        ]
      },
      {
        heading: 'Aynı Kolların Sırrı',
        paragraphs: [
          'Kar tanesinin altı kolu birbirinden farklı gibi görünmese de aslında son derece benzerdir. Çünkü tek bir kar tanesi son derece küçüktür ve yere düşerken altı kolunun tamamı aynı anda aynı sıcaklık ve nem koşullarına maruz kalır.',
          'Yani her kol kendi başına değil, ortak bir çevre öyküsüyle büyür. Bu yüzden bir kar tanesinin altı kolu birbirinin ikizi gibi görünür; ama iki farklı kar tanesi birbirinden tamamen ayrı hikâyeleri anlatır.'
        ]
      }
    ],
    quote: 'Kışın sessizce düşen her kar tanesi, atmosferin sıcaklık dilinde yazılmış geçici bir kristal mektuptur.',
    didYouKnow: [
      'Kar aslında şeffaf buz kristallerinden oluşur; ışığı her yöne yansıttığı için gözümüze bembeyaz görünür.',
      'Wilson Bentley adlı Amerikalı çiftçi, 1885’ten itibaren mikroskop kullanarak 5.000’den fazla kar kristalini fotoğrafladı.',
      'Bir kar tanesi saatte ortalama 1,5 ila 6 kilometre gibi oldukça yavaş bir hızla yere iner.'
    ],
    vocabulary: [
      { word: 'eşsiz', uzbek: 'betakror, yagona', example: 'Doğa her kış milyonlarca eşsiz kristal üretir.', level: 'B2' },
      { word: 'simetri', uzbek: 'simmetriya', example: 'Kelebek kanatlarında çarpıcı bir simetri görülür.', level: 'B1' },
      { word: 'büyüteç', uzbek: 'lupa, kattalashtiruvchi shisha', example: 'Çocuklar büyüteçle yapraktaki damarları inceledi.', level: 'B1' },
      { word: 'maruz kalmak', uzbek: 'duchor bo‘lmoq, ta’siriga uchramoq', example: 'Uzun süre soğuk rüzgâra maruz kalmamaya dikkat edin.', level: 'B2' },
      { word: 'koşul', uzbek: 'sharoit', example: 'Her bitki farklı iklim koşullarında daha iyi gelişir.', level: 'B1' },
      { word: 'nem', uzbek: 'namlik', example: 'Yüksek nem oranı kar tanelerinin daha geniş büyümesini sağlar.', level: 'B1' },
      { word: 'zarif', uzbek: 'nafis, nozik', example: 'Cam vazonun üzerinde zarif çiçek desenleri vardı.', level: 'B1' },
      { word: 'rota', uzbek: 'yo‘nalish, marshrut', example: 'İki kar tanesinin aynı rotayı izlemesi çok düşük bir olasılıktır.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Kar tanelerinin neredeyse hepsi kaç kollu bir simetriye sahiptir?',
        options: ['Dört', 'Beş', 'Altı', 'Sekiz'],
        correctIndex: 2,
        explanation: 'Su moleküllerinin bağlanma açısı nedeniyle kar kristalleri altıgen simetri oluşturur.'
      },
      {
        question: 'Bir kar tanesi genellikle neyin etrafında oluşmaya başlar?',
        options: ['Bir yaprak parçasının', 'Mikroskobik bir toz parçacığının', 'Bir kuş tüyünün', 'Deniz tuzunun'],
        correctIndex: 1,
        explanation: 'Su buharı buluttaki çok küçük toz ya da polen parçacıklarının üzerinde donarak kristali başlatır.'
      },
      {
        question: 'İki kar tanesinin birbirinden farklı olmasının temel sebebi nedir?',
        options: ['Farklı renklerde güneş ışığı almaları', 'Atmosferde farklı sıcaklık ve nem koşullarından geçmeleri', 'Dünya’nın gece dönüş hızı', 'Ağırlıklarının hep aynı olması'],
        correctIndex: 1,
        explanation: 'Her tane düşerken değişik sıcaklık ve nem katmanlarından geçtiği için özgün biçim alır.'
      },
      {
        question: 'Kar taneleri aslında şeffaf olduğu hâlde neden beyaz görünür?',
        options: ['İçlerinde beyaz gaz bulunduğu için', 'Işığı her yöne yansıttıkları için', 'Topraktan boya çektikleri için', 'Gözlerimiz karanlığa alışmadığı için'],
        correctIndex: 1,
        explanation: 'Kristallerin çok sayıda yüzeyi gelen beyaz güneş ışığını her yöne yansıtarak beyaz görüntü yaratır.'
      },
      {
        question: 'Tek bir kar tanesinin altı kolu neden birbirine benzer?',
        options: ['Çünkü aynı anda aynı ortam koşullarına maruz kalırlar', 'Çünkü rüzgâr kolları keser', 'Çünkü yalnızca dört mevsim yağar', 'Çünkü su molekülü yuvarlaktır'],
        correctIndex: 0,
        explanation: 'Tane çok küçük olduğundan altı kolun tamamı aynı sıcaklık ve nem ortamında büyür.'
      }
    ]
  },
  {
    id: 'volkanlar-nasil-patlar',
    number: 5,
    chapterId: 'doga-ve-evren',
    title: 'Volkanlar Nasıl Patlar?',
    subtitle: 'Yer kabuğunun derinliklerindeki erimiş kaya ve gaz basıncı bir çıkış yolu bulduğunda dağlar nefes alır.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 28,
    visualKey: 'volcano',
    figureCaption: 'Şekil 1.5 — Magma odası, baca kanalı, krater ve lav akıntısını gösteren volkan kesiti.',
    sections: [
      {
        heading: 'Dünya’nın Ateşli İç Dünyası',
        paragraphs: [
          'Üzerinde yürüdüğümüz toprak ve kayalar bize sonsuza dek hareketsiz gibi görünür. Oysa Dünya’nın dış kabuğu olan litosfer dev yapboz parçaları gibi birbirine yaslanan tektonik levhalardan oluşur. Bu levhaların altında ise binlerce derece sıcaklığında yarı erimiş kaya tabakaları yer alır.',
          'Yerin derinliklerinde yüksek sıcaklık ve basınç altında erimiş kayalara magma adı verilir. Magma çevresindeki katı kayalardan daha hafif olduğu için yavaşça yukarı doğru yükselme eğilimindedir ve yer kabuğunun içindeki boşluklarda, yani magma odalarında toplanır.'
        ]
      },
      {
        heading: 'Basınç ve Gazların Gücü',
        paragraphs: [
          'Magmanın içinde yalnızca erimiş taş değil, aynı zamanda su buharı ve karbondioksit gibi yoğun gazlar da çözünmüş hâldedir. Bunu sıkıca kapatılmış bir maden suyu şişesine benzetebilirsiniz. Şişe kapalıyken gaz sıvının içinde sessizce bekler.',
          'Ancak yeni magma odaya girdikçe ya da levhalar hareket edip çatlaklar açtıkça basınç aniden düşer. Şişenin kapağı açıldığında köpüklerin fışkırması gibi gazlar hızla genleşir ve magmayı volkanın bacasından yukarı doğru iter. Magma yeryüzüne çıktığında artık lav olarak adlandırılır.'
        ]
      },
      {
        heading: 'Yıkım Kadar Yenilik de Getirir',
        paragraphs: [
          'Volkanik patlamalar kül bulutları, lav nehirleri ve zehirli gazlar nedeniyle çevre için büyük tehlike yaratabilir. Tarih boyunca Pompei gibi birçok antik kent volkanik küller altında kalmıştır.',
          'Bununla birlikte uzun vadede volkanlar doğanın yenilenme merkezleridir. Soğuyan lavlar ve küller zamanla parçalanarak mineraller açısından son derece zengin, verimli tarım toprakları oluşturur. Ayrıca okyanus tabanlarındaki volkanlar milyonlarca yıl boyunca büyüyerek yeni adalar meydana getirir.'
        ]
      }
    ],
    quote: 'Bir volkanın patlaması, gezegenimizin hâlâ canlı ve hareketli olduğunun en güçlü hatırlatıcısıdır.',
    didYouKnow: [
      'Dünya üzerindeki aktif volkanların yaklaşık yüzde 75’i Pasifik Okyanusu çevresindeki “Ateş Çemberi” kuşağında yer alır.',
      'Bilinen en büyük volkanlardan biri olan Mars’taki Olympus Mons, Everest Dağı’ndan neredeyse üç kat daha yüksektir.',
      'İzlanda gibi ülkeler volkanik yer altı ısısını kullanarak evlerini ve seralarını temiz enerjiyle ısıtır.'
    ],
    vocabulary: [
      { word: 'kabuk', uzbek: 'po‘st, yer po‘sti', example: 'Dünya’nın dış kabuğu sanılandan çok daha incedir.', level: 'B1' },
      { word: 'basınç', uzbek: 'bosim', example: 'Derinlik arttıkça yer altındaki basınç büyük ölçüde yükselir.', level: 'B2' },
      { word: 'çözünmek', uzbek: 'erimoq (modda ichida)', example: 'Gazlar yüksek basınçta magmanın içinde çözünmüş hâlde bulunur.', level: 'B2' },
      { word: 'fışkırmak', uzbek: 'otilib chiqmoq', example: 'Basınç düşünce sıcak su kaynaktan yukarı doğru fışkırdı.', level: 'B2' },
      { word: 'çatlak', uzbek: 'yoriq, darz', example: 'Depremden sonra eski taş duvarda derin bir çatlak belirdi.', level: 'B1' },
      { word: 'verimli', uzbek: 'unumdor, hosildor', example: 'Volkanik topraklar bağcılık ve tarım için çok verimlidir.', level: 'B2' },
      { word: 'uzun vadede', uzbek: 'uzoq muddatda', example: 'Bu yatırım kısa vadede zor görünse de uzun vadede yararlıdır.', level: 'C1' },
      { word: 'levha', uzbek: 'plita, qatlam', example: 'Tektonik levhalar yılda birkaç santimetre hareket eder.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Magma yeryüzüne çıktığında ne olarak adlandırılır?',
        options: ['Granit', 'Lav', 'Kum', 'Ozon'],
        correctIndex: 1,
        explanation: 'Yer altındaki erimiş kaya magma, yeryüzüne ulaştığında lav adını alır.'
      },
      {
        question: 'Magmanın yukarı yükselmesinin başlıca nedeni nedir?',
        options: ['Rüzgârın onu çekmesi', 'Çevresindeki katı kayalardan daha hafif olması', 'Yağmur suyunun onu itmesi', 'Ay’ın ışığı'],
        correctIndex: 1,
        explanation: 'Magma çevresindeki katı kayalara göre daha düşük yoğunluklu ve sıcak olduğu için yükselir.'
      },
      {
        question: 'Volkan patlaması hangi günlük örneğe benzetilir?',
        options: ['Kapalı bir kutudaki kalemlere', 'Çalkalanmış maden suyu şişesinin açılmasına', 'Kâğıt uçağın süzülmesine', 'Çaydanlıkta soğuyan suya'],
        correctIndex: 1,
        explanation: 'Gazların basınç düşüşüyle aniden genleşmesi açılan maden suyu şişesine benzer.'
      },
      {
        question: 'Volkanların uzun vadede doğaya sağladığı olumlu katkı nedir?',
        options: ['Gökyüzünü kalıcı olarak karartması', 'Zengin ve verimli tarım toprakları oluşturması', 'Okyanusları kurutması', 'Kutupları soğutması'],
        correctIndex: 1,
        explanation: 'Ayrışan lav ve küller mineral bakımından zengin topraklar meydana getirir.'
      },
      {
        question: 'Aktif volkanların çoğunun toplandığı Pasifik kuşağına ne denir?',
        options: ['Buz Kemeri', 'Ateş Çemberi', 'Sessiz Vadi', 'Altın Yay'],
        correctIndex: 1,
        explanation: 'Dünya’daki aktif volkanların büyük bölümü Pasifik Ateş Çemberi’nde bulunur.'
      }
    ]
  },
  {
    id: 'depremler-nasil-meydana-gelir',
    number: 6,
    chapterId: 'doga-ve-evren',
    title: 'Depremler Nasıl Meydana Gelir?',
    subtitle: 'Yer altındaki levhaların sabırlı gerilimi bir anda boşaldığında sismik dalgalar kilometrelerce uzağa ulaşır.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 32,
    visualKey: 'earthquake',
    figureCaption: 'Şekil 1.6 — Fay hattı boyunca biriken enerjinin kırılma noktasından sismik dalgalarla yayılması.',
    sections: [
      {
        heading: 'Hareket Hâlindeki Dev Yapboz',
        paragraphs: [
          'Dünya’nın yüzeyi tek bir katı kabuk değildir; birbirine geçmiş birçok büyük ve küçük tektonik levhadan oluşur. Bu levhalar insan tırnağının uzama hızına yakın bir tempoyla, yani yılda yalnızca birkaç santimetre hareket eder.',
          'Bu hareket çok yavaş görünse de milyonlarca yıl boyunca kıtaları birbirinden uzaklaştırmaya ve Himalaya gibi devasa dağ sıralarını yükseltmeye yeter. Levhaların birbirine değdiği sınırlara ise fay hatları adı verilir.'
        ]
      },
      {
        heading: 'Biriken Gerilim ve Kırılma Anı',
        paragraphs: [
          'İki levha birbirinin yanından kaymaya çalışırken pürüzlü kenarları birbirine takılır. Levhaların derin kısımları hareket etmeye devam ederken sınır bölgesindeki kayalar büyük bir gerilim altında bükülür ve enerji depolar.',
          'Gerilim kayaların dayanma sınırını aştığında fay hattı boyunca ani bir kırılma yaşanır. Yıllar boyunca biriken enerji bir anda serbest kalır ve her yöne sismik dalgalar hâlinde yayılır. Yeryüzünde hissettiğimiz sarsıntı tam olarak bu dalgaların geçişidir.'
        ]
      },
      {
        heading: 'Depreme Karşı Bilgi ve Hazırlık',
        paragraphs: [
          'Depremleri günümüzde önceden kesin saat ve gün olarak tahmin etmek henüz mümkün değildir. Sismologlar yalnızca hangi bölgelerin daha yüksek risk taşıdığını sismograf cihazlarıyla takip eder ve büyüklüklerini ölçer.',
          'Ancak deprem bilinci can kaybını azaltmada en güçlü araçtır. Sağlam zeminlerde mühendislik kurallarına uygun inşa edilen esnek yapılar, eşyaların sabitlenmesi ve sarsıntı anında “çök-kapan-tutun” kuralının bilinmesi insan hayatını koruyan temel adımlardır.'
        ]
      }
    ],
    quote: 'Doğayı durduramayız; ama bilimin ışığında onunla güvenli biçimde yaşamayı öğrenebiliriz.',
    didYouKnow: [
      'Dünya’da her yıl yüz binlerce küçük deprem yaşanır; ancak bunların büyük kısmını insanlar hissetmez.',
      'Bir depremin ilk gelen P dalgası yıkıcı olan S dalgasından daha hızlıdır; erken uyarı sistemleri bu farktan yararlanır.',
      'Büyük depremlerden sonra daha küçük sarsıntılar, yani artçı depremler haftalarca sürebilir.'
    ],
    vocabulary: [
      { word: 'fay hattı', uzbek: 'yer qobig‘i yorig‘i (seysmik chiziq)', example: 'Ülkelerin şehir planlamasında fay hatları dikkatle incelenir.', level: 'B2' },
      { word: 'gerilim', uzbek: 'zo‘riqish, taranglik', example: 'Kayalar arasındaki gerilim zamanla enerjiye dönüşür.', level: 'B2' },
      { word: 'sarsıntı', uzbek: 'silkinish, yer qimirlashi', example: 'Sabaha karşı hafif bir sarsıntıyla uyandık.', level: 'B1' },
      { word: 'esnek', uzbek: 'egiluvchan, moslashuvchan', example: 'Depreme dayanıklı binalar belirli ölçüde esnek tasarlanır.', level: 'B2' },
      { word: 'sabitlemek', uzbek: 'mahkamlamoq', example: 'Kitaplıkları duvara sabitlemek olası kazaları önler.', level: 'B2' },
      { word: 'önceden', uzbek: 'oldindan', example: 'Acil durum çantasını önceden hazırlamak büyük kolaylık sağlar.', level: 'B1' },
      { word: 'pürüzlü', uzbek: 'g‘adir-budur, notekis', example: 'Levha kenarları pürüzlü olduğu için rahatça kayamaz.', level: 'B2' },
      { word: 'artçı', uzbek: 'takroriy yer silkinishi (aftershok)', example: 'Ana sarsıntıdan sonra birkaç hafif artçı kaydedildi.', level: 'C1' }
    ],
    quiz: [
      {
        question: 'Tektonik levhalar yılda ortalama ne kadar hareket eder?',
        options: ['Birkaç kilometre', 'Birkaç santimetre', 'Yüz metre', 'Hiç hareket etmez'],
        correctIndex: 1,
        explanation: 'Levhalar yılda yaklaşık tırnak uzama hızıyla, yani birkaç santimetre hareket eder.'
      },
      {
        question: 'Deprem enerjisi hangi şekilde yeryüzüne yayılır?',
        options: ['Işık huzmeleriyle', 'Sismik dalgalar hâlinde', 'Ses yankısıyla', 'Yağmur damlalarıyla'],
        correctIndex: 1,
        explanation: 'Kırılan kayalardan serbest kalan enerji sismik dalgalar olarak yayılır.'
      },
      {
        question: 'Depremin büyüklüğünü ölçen cihaza ne ad verilir?',
        options: ['Termometre', 'Barometre', 'Sismograf', 'Teleskop'],
        correctIndex: 2,
        explanation: 'Yer hareketlerini kaydeden ve ölçen cihaz sismograftır.'
      },
      {
        question: 'Levhaların birbirine değdiği ve kırılmanın yaşandığı hatlara ne denir?',
        options: ['Ufuk çizgisi', 'Fay hattı', 'Kutup dairesi', 'Delta'],
        correctIndex: 1,
        explanation: 'Tektonik levhaların karşılaştığı kırık hatlara fay hattı denir.'
      },
      {
        question: 'Günümüzde deprem konusunda en güvenilir koruma yöntemi nedir?',
        options: ['Deprem gününü önceden bilmek', 'Sağlam binalar inşa etmek ve bilinçli hazırlık yapmak', 'Deniz kenarlarına gökdelen kurmak', 'Tüm camları açık tutmak'],
        correctIndex: 1,
        explanation: 'Kesin zaman tahmini henüz mümkün olmadığından dayanıklı yapılaşma ve hazırlık hayat kurtarır.'
      }
    ]
  },
  {
    id: 'okyanuslarin-derinliklerinde',
    number: 7,
    chapterId: 'doga-ve-evren',
    title: 'Okyanusların Derinliklerinde Neler Var?',
    subtitle: 'Güneş ışığının ulaşamadığı karanlık sularda, kendi ışığını üreten canlılar ve devasa sıradağlar saklıdır.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 36,
    visualKey: 'deep-ocean',
    figureCaption: 'Şekil 1.7 — Güneş ışığı katmanından abisal karanlık bölgeye kadar okyanus derinlik zonları.',
    sections: [
      {
        heading: 'Mavi Yüzeyin Altındaki Bilinmeyen Dünya',
        paragraphs: [
          'Dünya yüzeyinin yaklaşık yüzde 71’i okyanuslarla kaplıdır. Buna rağmen bilim insanları Ay’ın ve Mars’ın yüzeyini, kendi okyanuslarımızın tabanından daha ayrıntılı haritalamıştır. Çünkü derinlik arttıkça hem karanlık koyulaşır hem de suyun basıncı insan yapımı araçları bile ezecek düzeye ulaşır.',
          'Güneş ışığı suyun yalnızca ilk 200 metresine kadar rahatça ulaşabilir. Bitkilerin fotosentez yaptığı ve mercan resiflerinin renklendiği bu alana aydınlık bölge denir. Bin metreden daha aşağı inildiğinde ise artık tek bir güneş ışını bile görülmez.'
        ]
      },
      {
        heading: 'Karanlıkta Parlayan Canlılar',
        paragraphs: [
          'Bu zifiri karanlık ve dondurucu soğuğa rağmen okyanus tabanı yaşamdan yoksun değildir. Derin deniz canlılarının çoğu biyolüminesans adı verilen bir özellik taşır; yani kimyasal tepkimelerle kendi soğuk ışıklarını üretirler.',
          'Kimi balıklar bu ışığı avlarını çekmek için bir fener gibi kullanırken kimi mürekkep balıkları düşmanlarının dikkatini dağıtmak için karanlıkta parlayan bulutlar bırakır. Yüksek basınca uyum sağlayan bu canlıların vücut yapıları oldukça esnektir ve kemikleri hafiftir.'
        ]
      },
      {
        heading: 'Okyanus Tabanındaki Dev Dağlar ve Çukurlar',
        paragraphs: [
          'Eğer tüm okyanus sularını bir anda çekebilseydik karşımıza inanılmaz bir manzara çıkardı. Karalardakinden çok daha uzun sıradağlar, derin kanyonlar ve sıcak su fışkırtan hidrotermal bacalar suyun altında gizlidir.',
          'Bilinen en derin nokta olan Mariana Çukuru yaklaşık 11 kilometre derinliğindedir. Everest Dağı’nı bu çukurun içine bırakacak olsak zirvesi hâlâ su yüzeyinin iki kilometre altında kalırdı.'
        ]
      }
    ],
    quote: 'Yeryüzündeki en büyük keşif alanı hâlâ ayaklarımızın altında değil, derin mavi suların sessizliğindedir.',
    didYouKnow: [
      'Okyanusların ürettiği oksijen miktarı, Dünya üzerindeki tüm ormanların ürettiğine yakındır.',
      'Hidrotermal bacaların çevresinde güneş ışığına hiç ihtiyaç duymadan yaşayan eşsiz ekosistemler keşfedildi.',
      'Mariana Çukuru’nun tabanındaki basınç, deniz seviyesindeki atmosfer basıncının bin katından fazladır.'
    ],
    vocabulary: [
      { word: 'haritalamak', uzbek: 'xaritaga tushirmoq', example: 'Araştırma gemileri sonar kullanarak deniz tabanını haritalıyor.', level: 'B2' },
      { word: 'zifiri karanlık', uzbek: 'zim-ziyo qorong‘ulik', example: 'Derin mağaranın içinde zifiri karanlık hâkimdi.', level: 'C1' },
      { word: 'yoksun', uzbek: 'mahrum, holi', example: 'Bu bölge su kaynaklarından yoksun olduğu için kuraktır.', level: 'B2' },
      { word: 'fener', uzbek: 'chiroq, fonar', example: 'Fener balığı karanlıkta avını çekmek için ışık yayar.', level: 'B1' },
      { word: 'zirve', uzbek: 'cho‘qqi', example: 'Sabahın ilk ışıklarında dağın karlı zirvesine ulaştık.', level: 'B1' },
      { word: 'tepkime', uzbek: 'reaksiya', example: 'Canlıların ışık üretmesi kimyasal bir tepkime sonucudur.', level: 'B2' },
      { word: 'uyum sağlamak', uzbek: 'moslashmoq', example: 'Canlılar yaşadıkları zorlu çevreye zamanla uyum sağlar.', level: 'B1' },
      { word: 'çukur', uzbek: 'chuqurlik, botiq', example: 'Mariana Çukuru gezegenimizin en derin noktasıdır.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Dünya yüzeyinin yaklaşık yüzde kaçı okyanuslarla kaplıdır?',
        options: ['%30', '%50', '%71', '%90'],
        correctIndex: 2,
        explanation: 'Gezegenimizin yüzeyinin yaklaşık yüzde 71’i okyanuslardan oluşur.'
      },
      {
        question: 'Canlıların kendi ışığını üretmesine ne ad verilir?',
        options: ['Fotosentez', 'Biyolüminesans', 'Yoğunlaşma', 'Radyasyon'],
        correctIndex: 1,
        explanation: 'Derin deniz canlılarının kimyasal tepkimeyle ışık üretmesi biyolüminesans olarak adlandırılır.'
      },
      {
        question: 'Güneş ışığı okyanusta rahatça yaklaşık kaç metreye kadar ulaşır?',
        options: ['20 metre', '200 metre', '2.000 metre', '5.000 metre'],
        correctIndex: 1,
        explanation: 'Aydınlık bölge olarak adlandırılan ilk yaklaşık 200 metre güneş ışığını alır.'
      },
      {
        question: 'Bilinen en derin okyanus çukuru hangisidir?',
        options: ['Ege Çukuru', 'Mariana Çukuru', 'Atlas Vadisi', 'Kızıl Çukur'],
        correctIndex: 1,
        explanation: 'Pasifik Okyanusu’ndaki Mariana Çukuru yaklaşık 11 km derinliğiyle en derin noktadır.'
      },
      {
        question: 'Derin denizlerde araştırmanın zor olmasının başlıca nedeni nedir?',
        options: ['Suyun çok tatlı olması', 'Aşırı basınç ve zifiri karanlık', 'Balıkların çok büyük olması', 'Rüzgârın hızlı esmesi'],
        correctIndex: 1,
        explanation: 'Artan su basıncı ve güneş ışığının yokluğu derin deniz araştırmalarını güçleştirir.'
      }
    ]
  },
  {
    id: 'kuzey-isiklari-nasil-olusur',
    number: 8,
    chapterId: 'doga-ve-evren',
    title: 'Kuzey Işıkları Nasıl Oluşur?',
    subtitle: 'Güneş’ten gelen görünmez parçacıkların kutup gökyüzünde yeşil, mor ve pembe perdelere dönüşmesinin hikâyesi.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 40,
    visualKey: 'aurora',
    figureCaption: 'Şekil 1.8 — Güneş rüzgârının Dünya’nın manyetik alanı tarafından kutuplara yönlendirilmesi.',
    sections: [
      {
        heading: 'Güneş’ten Gelen Görünmez Rüzgâr',
        paragraphs: [
          'Güneş yalnızca dünyamızı ısıtıp aydınlatan sakin bir yıldız değildir. Zaman zaman yüzeyinde büyük patlamalar yaşanır ve uzaya yüklü parçacıklardan oluşan güçlü bir akım yayılır. Bilim insanları bu akıma güneş rüzgârı adını verir.',
          'Dünya’nın sahip olduğu manyetik alan görünmez bir kalkan gibi bizi bu zararlı parçacıklardan korur. Parçacıkların çoğu gezegenimizin etrafından sapıp geçer; ancak bir kısmı manyetik çizgileri takip ederek kuzey ve güney kutuplarına doğru yönelir.'
        ]
      },
      {
        heading: 'Gökyüzünün Renkli Dansı',
        paragraphs: [
          'Yüklü parçacıklar kutup bölgelerinin yüksek atmosferine ulaştığında oradaki oksijen ve azot atomlarıyla çarpışır. Bu çarpışma sırasında atomlara fazladan enerji aktarılır. Atomlar yeniden dengeli hâle dönerken bu enerjiyi gözle görülebilir ışık şeklinde dışarı verir.',
          'Milyarlarca atom aynı anda parladığında gökyüzünde dalgalanan dev ışık perdeleri belirir. Kuzey yarımkürede bu büyüleyici olaya Aurora Borealis yani Kuzey Işıkları, güney yarımkürede ise Aurora Australis denir.'
        ]
      },
      {
        heading: 'Renkler Neyi Anlatır?',
        paragraphs: [
          'Kuzey ışıklarını en sık parlak yeşil renkte görürüz. Bunun nedeni parçacıkların yerden yaklaşık 100 kilometre yükseklikteki oksijen atomlarıyla çarpışmasıdır. Çok daha yükseklerdeki oksijen atomları nadir de olsa derin kırmızı bir ışıltı yayar.',
          'Mor, mavi ve pembe tonları ise genellikle azot moleküllerinin enerjisini açığa çıkarmasıyla oluşur. Bu ışık şölenini en iyi izlemek için Norveç, İzlanda, Finlandiya veya Kanada’nın ışıksız kış geceleri tercih edilir.'
        ]
      }
    ],
    quote: 'Kutup gecesinde parlayan her yeşil perde, Güneş ile Dünya arasındaki sessiz bir selamlaşmadır.',
    didYouKnow: [
      'Kuzey ışıkları aslında gündüz de oluşabilir; ancak gün ışığı çok parlak olduğu için gözümüz onları seçemez.',
      'Jüpiter ve Satürn gibi güçlü manyetik alana sahip başka gezegenlerde de kutup ışıkları gözlemlenmiştir.',
      'Eski Kuzey halkları bu ışıkları gökyüzünde dans eden ruhlar ya da ateşten köprüler olarak yorumlamıştır.'
    ],
    vocabulary: [
      { word: 'kalkan', uzbek: 'qalqon', example: 'Manyetik alan Dünya’yı zararlı ışınlara karşı koruyan bir kalkandır.', level: 'B2' },
      { word: 'parçacık', uzbek: 'zarra, zarracha', example: 'Güneş’ten gelen yüklü parçacıklar atmosferle çarpışır.', level: 'B2' },
      { word: 'çarpışmak', uzbek: 'to‘qnashmoq', example: 'İki bulutun parçacıkları fırtına sırasında hızla çarpışır.', level: 'B1' },
      { word: 'yönelmek', uzbek: 'yo‘nalmoq', example: 'Göçmen kuşlar sonbaharda sıcak ülkelere yönelir.', level: 'B2' },
      { word: 'ışıltı', uzbek: 'yog‘du, jilo', example: 'Denizin yüzeyinde gümüş renginde hafif bir ışıltı vardı.', level: 'B2' },
      { word: 'dalgalanmak', uzbek: 'to‘lqinlanmoq, hilpiramoq', example: 'Yeşil ışık perdeleri karanlık gökyüzünde yavaşça dalgalandı.', level: 'B2' },
      { word: 'dengeli', uzbek: 'muvozanatli', example: 'Atomlar fazla enerjiyi ışık olarak verip dengeli hâle döner.', level: 'B2' },
      { word: 'tercih etmek', uzbek: 'afzal ko‘rmoq', example: 'Fotoğrafçılar şehir ışıklarından uzak karanlık tepeleri tercih eder.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Dünya’yı güneş rüzgârından koruyan görünmez kalkan nedir?',
        options: ['Bulut tabakası', 'Manyetik alan', 'Okyanus akıntıları', 'Buzullar'],
        correctIndex: 1,
        explanation: 'Dünya’nın manyetik alanı yüklü güneş parçacıklarını saptırarak bizi korur.'
      },
      {
        question: 'Kuzey ışıklarında en sık görülen yeşil renk hangi gazdan kaynaklanır?',
        options: ['Helyum', 'Oksijen', 'Metan', 'Karbondioksit'],
        correctIndex: 1,
        explanation: 'Yaklaşık 100 km yükseklikteki oksijen atomları uyarıldığında parlak yeşil ışık yayar.'
      },
      {
        question: 'Mor ve pembe tonlar genellikle hangi moleküllerle oluşur?',
        options: ['Azot', 'Ozon', 'Su buharı', 'Demir'],
        correctIndex: 0,
        explanation: 'Azot molekülleriyle yaşanan çarpışmalar mavi, mor ve pembe tonları oluşturur.'
      },
      {
        question: 'Kuzey Işıkları’nın bilimsel adı nedir?',
        options: ['Aurora Borealis', 'Rayleigh Akımı', 'Solar Kutup', 'Litosfer Işıması'],
        correctIndex: 0,
        explanation: 'Kuzey yarımküredeki kutup ışıklarına Aurora Borealis denir.'
      },
      {
        question: 'Kuzey ışıklarını görmek için en uygun koşul hangisidir?',
        options: ['Aydınlık şehir merkezi ve yaz öğleni', 'Kutup bölgelerinde karanlık ve açık kış gecesi', 'Yağmurlu bir ilkbahar sabahı', 'Ekvator üzerinde sisli bir akşam'],
        correctIndex: 1,
        explanation: 'Kutup enlemlerinde şehir ışıklarından uzak, bulutsuz kış geceleri en iyi görüntü sunar.'
      }
    ]
  }
];
