import type { Article } from '../../types/book';
import { BOOK_ASSETS } from '../assets';

export const CHAPTER_7_ARTICLES: Article[] = [
  {
    id: 'flamingolar-neden-pembedir',
    number: 47,
    chapterId: 'ilginc-bilgiler',
    title: 'Flamingolar Neden Pembedir?',
    subtitle: 'Yumurtadan bembeyaz ve gri tüylerle çıkan flamingolar, zarif pembe rengini doğrudan yedikleri besinlerden alır.',
    level: 'B1',
    readTime: 4,
    pageNumber: 288,
    visualKey: 'flamingo',
    figureCaption: 'Şekil 7.1 — Mikroalgler ve tuzlu su karideslerindeki karotenoid pigmentlerin tüylere geçişi.',
    sections: [
      {
        heading: 'Doğuştan Pembe Değillerdir',
        paragraphs: [
          'Göl kıyısında süzülen flamingoların göz alıcı pembe rengini herkes bilir. Oysa bir flamingo yavrusu yumurtadan çıktığında tüyleri bembeyaz ya da açık gri renktedir. Renklerini kazanmaları yaklaşık iki ila üç yıl sürer.',
          'Bu dönüşüm genetik bir boyayla değil, tamamen beslenmeyle gerçekleşir. Yani doğadaki şu eski söz flamingolar için gerçekten geçerlidir: “Ne yersen osun!”'
        ]
      },
      {
        heading: 'Karotenoidlerin Gizli Yolculuğu',
        paragraphs: [
          'Flamingolar sığ ve tuzlu göllerde yaşar. Özel şekilli gagalarıyla suyu süzerek mikroskobik yosunlar (algler) ve küçük tuzlu su karidesleriyle beslenirler. Bu minik canlılar havuca turuncu rengini veren karotenoid adlı doğal pigmentler açısından çok zengindir.',
          'Flamingonun sindirim sistemi bu pigmentleri yağ moleküllerine bağlayarak karaciğere, oradan da yeni çıkan tüylere, deriye ve bacaklara taşır. Yıllar içinde gri tüyler yerini parlak pembe, mercan ve turuncu tonlarına bırakır.'
        ]
      },
      {
        heading: 'Neden Tek Ayak Üstünde Dururlar?',
        paragraphs: [
          'Flamingoların bir başka ilginç alışkanlığı da saatlerce tek ayak üzerinde durmalarıdır. Araştırmalar bu duruşun vücut ısısını korumaya ve kas enerjisinden tasarruf etmeye yardımcı olduğunu gösteriyor. Özel eklem yapısı sayesinde neredeyse hiç kas gücü harcamadan rahatça dengede durabilirler.'
        ]
      }
    ],
    quote: 'Flamingo, yaşadığı tuzlu gölün gizli renklerini kanatlarına işleyen zarif bir doğa ressamıdır.',
    didYouKnow: [
      'Bir flamingo hayvanat bahçesinde karotenoidsiz beslenirse zamanla tüyleri yeniden beyaza döner.',
      'Flamingolar yemek yerken başlarını tamamen ters çevirerek gagalarıyla suyu süzer.',
      'Türkiye’deki Tuz Gölü, flamingoların dünyadaki en önemli kuluçka alanlarından biridir.'
    ],
    vocabulary: [
      { word: 'göz alıcı', uzbek: 'ko‘zni qamashtiruvchi, maftunkor', example: 'Flamingoların göz alıcı pembe rengi göle canlılık katar.', level: 'B2' },
      { word: 'sığ', uzbek: 'sayoz', example: 'Flamingolar genellikle sığ ve tuzlu göllerde toplanır.', level: 'B2' },
      { word: 'beslenme', uzbek: 'ovqatlanish', example: 'Bu kuşların tüy rengi doğrudan beslenme biçimlerine bağlıdır.', level: 'B1' },
      { word: 'sindirim', uzbek: 'hazm qilish', example: 'Sindirim sistemi besinlerdeki doğal pigmentleri ayrıştırır.', level: 'B2' },
      { word: 'mercan', uzbek: 'marjon (rang)', example: 'Bazı flamingo türleri koyu mercan ve turuncu tonlarındadır.', level: 'B2' },
      { word: 'denge', uzbek: 'muvozanat', example: 'Tek ayak üstünde dururken neredeyse hiç güç harcamadan denge sağlarlar.', level: 'B1' },
      { word: 'kuluçka', uzbek: 'inkubatsiya, tuxum bosish', example: 'Tuz Gölü yaz aylarında flamingolar için önemli bir kuluçka alanıdır.', level: 'C1' },
      { word: 'eklem', uzbek: 'bo‘g‘im', example: 'Özel eklem yapısı bacakların kendiliğinden kilitlenmesini sağlar.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Yumurtadan yeni çıkmış bir flamingo yavrusunun tüyleri hangi renktedir?',
        options: ['Koyu kırmızı', 'Beyaz veya açık gri', 'Lacivert', 'Parlak pembe'],
        correctIndex: 1,
        explanation: 'Yavru flamingolar başlangıçta gri/beyazdır ve pembe rengi yıllar içinde kazanır.'
      },
      {
        question: 'Flamingoların pembe olmasını sağlayan doğal pigment grubunun adı nedir?',
        options: ['Karotenoid', 'Melatonin', 'Kalsiyum', 'Azot'],
        correctIndex: 0,
        explanation: 'Yosun ve karideslerdeki karotenoid pigmentler tüylere pembe tonunu verir.'
      },
      {
        question: 'Flamingoların tek ayak üzerinde durmasının başlıca avantajı nedir?',
        options: ['Daha hızlı yüzmek', 'Vücut ısısını korumak ve enerji tasarrufu yapmak', 'Daha yüksek ses çıkarmak', 'Gözlerini dinlendirmek'],
        correctIndex: 1,
        explanation: 'Suyun soğuğundan etkilenen ayak sayısını azaltıp kilitli eklemlerle dinlenirler.'
      },
      {
        question: 'Flamingo karotenoid içermeyen besinlerle büyürse ne olur?',
        options: ['Uçamamaya başlar', 'Tüyleri beyaz veya soluk kalır', 'Siyah olur', 'İki kat büyür'],
        correctIndex: 1,
        explanation: 'Pigment doğrudan beslenmeden geldiği için rengi zamanla açılır.'
      },
      {
        question: 'Türkiye’de flamingoların önemli kuluçka alanlarından biri neresidir?',
        options: ['Tuz Gölü', 'Uludağ Zirvesi', 'Ağrı Dağı', 'Erciyes'],
        correctIndex: 0,
        explanation: 'Tuz Gölü sığ ve tuzlu yapısıyla flamingolara uygun yaşam alanı sunar.'
      }
    ]
  },
  {
    id: 'bazi-agaclar-binlerce-yil-nasil-yasar',
    number: 48,
    chapterId: 'ilginc-bilgiler',
    title: 'Bazı Ağaçlar Binlerce Yıl Nasıl Yaşar?',
    subtitle: 'Hayvanların aksine yaşlanmayla birlikte yıpranmayan bazı kadim ağaçlar, tarihin sessiz tanıkları olarak dimdik ayakta durur.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 292,
    visualKey: 'ancient-tree',
    figureCaption: 'Şekil 7.2 — Ağaç gövdesindeki yıllık yaş halkaları ve büyüme katmanları.',
    photoImage: BOOK_ASSETS.natureCosmos,
    sections: [
      {
        heading: 'Yaşlanmayan Hücrelerin Sırrı',
        paragraphs: [
          'Bir insan ya da hayvan büyümeyi bitirdikten sonra hücreleri zamanla yıpranır ve yaşlanma hızlanır. Bazı ağaçlar ise tamamen farklı bir yaşam stratejisi geliştirmiştir. Gövdelerinin uçlarında ve kabuğun hemen altında meristem adı verilen, neredeyse hiç yaşlanmayan genç kök hücre bölgeleri bulunur.',
          'Bu sayede bin yıllık bir ağaç bile her ilkbaharda yeni yapraklar ve dallar üretebilir. Kaliforniya’nın yüksek dağlarında yaşayan bristlecone çamları ve zeytin ağaçları 4.000 yılı aşan yaşlarıyla Mısır piramitlerinden bile yaşlıdır.'
        ]
      },
      {
        heading: 'Zorlu Koşulların Verdiği Güç',
        paragraphs: [
          'Şaşırtıcı biçimde en uzun ömürlü ağaçların çoğu sıcak ve kolay ormanlarda değil, rüzgârlı, taşlı ve soğuk dağ yamaçlarında yaşar. Çünkü bu zorlu koşullar ağacın çok yavaş büyümesini sağlar.',
          'Yavaş büyüyen odun son derece yoğun, reçineli ve sert olur. Bu sertlik böceklere, mantarlara ve çürümeye karşı doğal bir zırh görevi görür. Hatta bir ağacın gövdesinin bir kısmı kurusa bile kalan ince canlı şerit binlerce yıl yaşamaya devam edebilir.'
        ]
      },
      {
        heading: 'Geçmişin İklim Günlükleri',
        paragraphs: [
          'Ağaçlar her yıl gövdelerine yeni bir büyüme halkası ekler. Bol yağmurlu yıllarda bu halkalar geniş, kurak yıllarda ise dar olur. Bilim insanları dendrokronoloji adı verilen bilim dalıyla bu halkaları okuyarak binlerce yıl önceki iklim değişikliklerini ve kuraklıkları öğrenir.'
        ]
      }
    ],
    quote: 'Bin yıllık bir ağacın gölgesinde oturmak, onlarca insan neslinin sesini aynı yaprak hışırtısında duymaktır.',
    didYouKnow: [
      'Dünyanın bilinen en yaşlı tek gövdeli ağaçlarından biri olan Methuselah çamının yaşı yaklaşık 4.850 yıldır.',
      'Anadolu’daki bazı zeytin ve çınar ağaçları bin yılı aşkın ömürleriyle canlı tarih anıtıdır.',
      'Ağaçların yıllık halkaları arkeologlara eski ahşap binaların tam yapım yılını bulmada yardımcı olur.'
    ],
    vocabulary: [
      { word: 'strateji', uzbek: 'strategiya, usul', example: 'Uzun ömürlü ağaçlar benzersiz bir hayatta kalma stratejisi izler.', level: 'B2' },
      { word: 'zırh', uzbek: 'zirh, himoya qobig‘i', example: 'Sert ve reçineli odun zararlı böceklere karşı doğal bir zırhtır.', level: 'B2' },
      { word: 'çürüme', uzbek: 'chirish', example: 'Yoğun reçine ağacı nem kaynaklı çürümeye karşı korur.', level: 'B2' },
      { word: 'yamaç', uzbek: 'yonbag‘ir', example: 'En yaşlı çam ağaçları soğuk ve rüzgârlı dağ yamaçlarında yetişir.', level: 'B2' },
      { word: 'kurak', uzbek: 'qurg‘oqchil', example: 'Kurak yıllarda ağaçların yıllık halkaları çok dar olur.', level: 'B2' },
      { word: 'halka', uzbek: 'halqa', example: 'Ağacın gövdesindeki her halka yaşamının bir yılını temsil eder.', level: 'B1' },
      { word: 'hışırtı', uzbek: 'shitirlash (barglar)', example: 'Rüzgâr estikçe yaşlı çınarın yapraklarından tatlı bir hışırtı geldi.', level: 'C1' },
      { word: 'anıt', uzbek: 'yodgorlik, obida', example: 'Bin yıllık zeytin ağaçları doğanın yaşayan anıtlarıdır.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'En uzun ömürlü ağaçlar genellikle nasıl ortamlarda yaşar?',
        options: ['Aşırı sıcak seralarda', 'Zorlu, rüzgârlı ve soğuk dağ yamaçlarında', 'Büyük şehir meydanlarında', 'Deniz altında'],
        correctIndex: 1,
        explanation: 'Zor koşullar ağacı yavaş büyütür ve çok yoğun, dayanıklı odun oluşturur.'
      },
      {
        question: 'Ağaçların yıllık büyüme halkalarını inceleyen bilim dalına ne denir?',
        options: ['Dendrokronoloji', 'Ekolokasyon', 'Biyolüminesans', 'Sismoloji'],
        correctIndex: 0,
        explanation: 'Dendrokronoloji ağaç halkalarından yaş ve geçmiş iklim bilgisi çıkarır.'
      },
      {
        question: 'Bol yağmurlu bir yılda oluşan ağaç halkası nasıl görünür?',
        options: ['Çok dar', 'Geniş', 'Tamamen yok olur', 'Sadece mavi olur'],
        correctIndex: 1,
        explanation: 'İyi büyüme koşulları daha geniş bir yıllık halka bırakır.'
      },
      {
        question: 'Yaşlı ağaçları böcek ve çürümeye karşı koruyan madde nedir?',
        options: ['Tuz', 'Reçineli ve yoğun odun', 'Su buharı', 'Kum'],
        correctIndex: 1,
        explanation: 'Sert odun ve reçine doğal bir koruma kalkanı oluşturur.'
      },
      {
        question: 'Bilinen en yaşlı tek gövdeli ağaçlardan olan Methuselah çamı yaklaşık kaç yaşındadır?',
        options: ['200 yıl', '900 yıl', '4.850 yıl', '50.000 yıl'],
        correctIndex: 2,
        explanation: 'Bristlecone çamı olan Methuselah yaklaşık beş bin yıldır yaşamaktadır.'
      }
    ]
  },
  {
    id: 'uzayda-bir-gun-nasil-gecer',
    number: 49,
    chapterId: 'ilginc-bilgiler',
    title: 'Uzayda Bir Gün Nasıl Geçer?',
    subtitle: 'Her doksan dakikada bir güneşin doğuşunu izleyen astronotlar, ağırlıksız dünyada bambaşka bir günlük düzen kurar.',
    level: 'B1',
    readTime: 4,
    pageNumber: 296,
    visualKey: 'space-station',
    figureCaption: 'Şekil 7.3 — Uluslararası Uzay İstasyonu’nun Dünya çevresindeki 90 dakikalık yörünge turu.',
    sections: [
      {
        heading: 'Bir Günde On Altı Gün Doğumu',
        paragraphs: [
          'Uluslararası Uzay İstasyonu (ISS), yerden yaklaşık 400 kilometre yükseklikte saatte 28.000 kilometre hızla Dünya’nın çevresinde döner. Bu müthiş hız nedeniyle istasyon gezegenimizin etrafındaki bir tam turunu yalnızca 90 dakikada tamamlar.',
          'Bu da astronotların 24 saat içinde tam 16 kez gün doğumu ve 16 kez gün batımı izlediği anlamına gelir. Vücut saatlerinin şaşmaması için istasyonda ışıkları yapay olarak ayarlanır ve herkes Greenwich saatine göre yaşar.'
        ]
      },
      {
        heading: 'Ağırlıksız Günlük Yaşam',
        paragraphs: [
          'Uzayda bir bardağı masanın üzerine bırakamazsınız; hemen havada süzülmeye başlar. Bu yüzden astronotlar uyurken duvarlara sabitlenmiş uyku tulumlarının içine girerler. Su içerken açık bardak yerine kapalı poşetler ve pipetler kullanırlar.',
          'Ekmek kırıntıları havada uçuşup hassas cihazlara kaçabileceği için genellikle kırıntı bırakmayan lavaş (tortilla) tercih edilir. Diş fırçaladıktan sonra köpüğü yutmak ya da bir havluya silmek gerekir.'
        ]
      },
      {
        heading: 'Her Gün İki Saat Spor',
        paragraphs: [
          'Yerçekiminin yokluğunda kaslar ve kemikler hızla zayıflayabilir. Bu yüzden astronotlar her gün yaklaşık iki saat boyunca özel kemerlerle bağlı koşu bandı ve direnç cihazlarında spor yapar. Günlerinin geri kalanını ise bilimsel deneylere ve Dünya’nın eşsiz fotoğraflarını çekmeye ayırırlar.'
        ]
      }
    ],
    quote: 'Uzay penceresinden bakıldığında ne sınırlar görünür ne de ayrımlar; yalnızca tek bir mavi yuva parlar.',
    didYouKnow: [
      'Ağırlıksız ortamda omurga hafifçe gevşediği için astronotlar uzayda birkaç santimetre daha uzun görünür.',
      'İstasyondaki suyun büyük kısmı özel geri dönüşüm sistemleriyle arıtılarak yeniden kullanılır.',
      'Astronotların çoğu uzayda tat alma duyularının hafifçe değiştiğini ve baharatlı yemekleri daha çok sevdiğini söyler.'
    ],
    vocabulary: [
      { word: 'ağırlıksız', uzbek: 'vaznsiz', example: 'Astronotlar ağırlıksız ortamda nesnelerin uçmasını önlemek için cırt bant kullanır.', level: 'B2' },
      { word: 'tur', uzbek: 'aylanish, tur', example: 'Uzay istasyonu Dünya çevresindeki bir turunu doksan dakikada tamamlar.', level: 'B1' },
      { word: 'tulum', uzbek: 'qop (uyqu qopi)', example: 'Astronotlar uyku tulumlarını duvara bağlayarak uyur.', level: 'B2' },
      { word: 'kırıntı', uzbek: 'ushoq', example: 'Ekmek kırıntıları havada süzülüp cihazların içine girebilir.', level: 'B2' },
      { word: 'kemer', uzbek: 'kamar', example: 'Koşu bandında uçmamak için astronotlar özel kemerler takar.', level: 'B1' },
      { word: 'arıtmak', uzbek: 'tozalamoq (suvni)', example: 'Su arıtma sistemleri her damlanın yeniden kullanılmasını sağlar.', level: 'B2' },
      { word: 'omurga', uzbek: 'umurtqa pog‘onasi', example: 'Yerçekimi azaldığında omurga hafifçe uzayıp gevşer.', level: 'B2' },
      { word: 'yuva', uzbek: 'makon, uya', example: 'Uzaydan bakıldığında Dünya hepimizin ortak mavi yuvasıdır.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Uluslararası Uzay İstasyonu’ndaki astronotlar 24 saatte kaç gün doğumu görür?',
        options: ['1', '4', '16', '50'],
        correctIndex: 2,
        explanation: 'İstasyon Dünya çevresini yaklaşık 90 dakikada turladığı için günde 16 kez gün doğar.'
      },
      {
        question: 'Astronotlar neden ekmek yerine daha çok lavaş tercih eder?',
        options: ['Daha ağır olduğu için', 'Uçuşan kırıntıların cihazlara zarar vermemesi için', 'Daha ucuz olduğu için', 'Suyu emmediği için'],
        correctIndex: 1,
        explanation: 'Kırıntılar ağırlıksız ortamda havada süzülüp elektronik aletlere kaçabilir.'
      },
      {
        question: 'Astronotlar günde neden yaklaşık iki saat spor yapar?',
        options: ['Zaman geçirmek için', 'Kas ve kemik zayıflamasını önlemek için', 'Daha az uyumak için', 'Boylarını kısaltmak için'],
        correctIndex: 1,
        explanation: 'Yerçekimi olmadığında vücut kas ve kemik yoğunluğunu hızla kaybeder.'
      },
      {
        question: 'Ağırlıksız ortamda astronotların boyu nasıl değişir?',
        options: ['Birkaç santimetre uzar', 'Yarı yarıya kısalır', 'Hiç değişmez', 'Dönerek büyür'],
        correctIndex: 0,
        explanation: 'Omurlar arasındaki baskı kalktığı için omurga geçici olarak uzar.'
      },
      {
        question: 'Uzay istasyonu yerden yaklaşık kaç kilometre yüksekliktedir?',
        options: ['10 km', '400 km', '40.000 km', '380.000 km'],
        correctIndex: 1,
        explanation: 'ISS yaklaşık 400 km alçak Dünya yörüngesinde hareket eder.'
      }
    ]
  },
  {
    id: 'dunyada-zaman-her-yerde-ayni-midir',
    number: 50,
    chapterId: 'ilginc-bilgiler',
    title: 'Dünya’da Zaman Her Yerde Aynı mıdır?',
    subtitle: 'Saat dilimleri, uluslararası tarih çizgisi ve hatta yerçekiminin hafif farkı zamanın sandığımızdan ilginç olduğunu gösterir.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 300,
    visualKey: 'time-zones',
    figureCaption: 'Şekil 7.4 — Dünya üzerindeki 24 saat dilimi ve Pasifik’teki Uluslararası Tarih Değiştirme Çizgisi.',
    sections: [
      {
        heading: 'Güneş ve Saat Dilimleri',
        paragraphs: [
          'İstanbul’da sabah kahvesi hazırlanırken Tokyo’da öğleden sonra çoktan başlamıştır; New York’ta ise insanlar hâlâ derin uykudadır. Çünkü Dünya kendi ekseni etrafında 24 saatte bir tam dönüş yapar ve Güneş ışığı her an farklı bir bölgeye düşer.',
          '19. yüzyılda tren yolculukları hızlanınca her şehrin kendi yerel saatini kullanması büyük karışıklığa yol açtı. Bu sorunu çözmek için dünya 24 ana saat dilimine bölündü. Her 15 derecelik boylam farkı yaklaşık bir saatlik fark oluşturur.'
        ]
      },
      {
        heading: 'Bir Adımda Dünden Bugüne',
        paragraphs: [
          'Pasifik Okyanusu’nun ortasından geçen Uluslararası Tarih Değiştirme Çizgisi zamanın en şaşırtıcı sınırıdır. Bu çizginin batısında takvim bir gün ileridedir. Yani doğusundan batısına doğru gemiyle ya da uçakla geçtiğinizde bir günü atlar, ters yönde giderseniz aynı tarihi ikinci kez yaşarsınız.'
        ]
      },
      {
        heading: 'Fizik Açısından Daha Derin Bir Gerçek',
        paragraphs: [
          'Albert Einstein’ın görelilik kuramı bize daha da şaşırtıcı bir gerçeği gösterdi: yerçekimi ve hız zamanın akışını çok küçük ölçüde etkiler. Deniz seviyesindeki güçlü yerçekiminde saatler, yüksek bir dağın zirvesindeki saatlere göre saniyenin çok minik bir kesri kadar daha yavaş ilerler. GPS uydularındaki atom saatleri doğru çalışabilmek için bu farkı her gün hesaplayıp düzeltir.'
        ]
      }
    ],
    quote: 'Aynı anda doğuda akşam çökerken batıda yeni bir sabah uyanır; dünya tek bir zamanın değil, binlerce hikâyenin evidir.',
    didYouKnow: [
      'Çin coğrafi olarak beş saat dilimine yayılmasına rağmen ülke genelinde tek bir ortak saat (Pekin saati) kullanır.',
      'Hindistan, İran ve Nepal gibi bazı ülkeler tam saat yerine yarım saat ya da çeyrek saat farkı uygular.',
      'Görelilik etkisi hesaba katılmasaydı telefonlardaki GPS haritaları her gün birkaç kilometre hata verirdi.'
    ],
    vocabulary: [
      { word: 'eksen', uzbek: 'o‘q (yer o‘qi)', example: 'Dünya kendi ekseni etrafında 24 saatte bir döner.', level: 'B2' },
      { word: 'dilim', uzbek: 'bo‘lak, mintaqa', example: 'Gezegenimiz yirmi dört ana saat dilimine ayrılmıştır.', level: 'B1' },
      { word: 'boylam', uzbek: 'uzunlik (geografik)', example: 'Her on beş derecelik boylam bir saatlik fark doğurur.', level: 'C1' },
      { word: 'karışıklık', uzbek: 'chalkashlik, tartibsizlik', example: 'Ortak saat sistemi ulaşım ve ticaretteki karışıklığı önledi.', level: 'B1' },
      { word: 'görelilik', uzbek: 'nisbiylik', example: 'Einstein’ın görelilik kuramı zaman anlayışımızı tamamen değiştirdi.', level: 'C1' },
      { word: 'uygulamak', uzbek: 'qo‘llamoq', example: 'Bazı ülkeler resmiyette tek bir saat dilimi uygular.', level: 'B1' },
      { word: 'hesaba katmak', uzbek: 'inobatga olmoq', example: 'Uydu mühendisleri bu küçük zaman farkını hesaba katmak zorundadır.', level: 'B2' },
      { word: 'düzeltmek', uzbek: 'tuzatmoq', example: 'Otomatik sistemler saat sapmasını düzenli olarak düzeltir.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Dünya neden 24 ana saat dilimine bölünmüştür?',
        options: ['Yalnızca güzel göründüğü için', 'Kendi ekseninde 24 saatte dönüp tren/ulaşım karmaşasını önlemek için', '24 ülke olduğu için', 'Ay’ın dönüşü nedeniyle'],
        correctIndex: 1,
        explanation: '360 derecelik dönüş 24 saate bölündüğünde her 15 derecelik dilim 1 saat eder.'
      },
      {
        question: 'Uluslararası Tarih Değiştirme Çizgisi nereden geçer?',
        options: ['Avrupa’nın ortasından', 'Pasifik Okyanusu’ndan', 'Sahra Çölü’nden', 'Akdeniz’den'],
        correctIndex: 1,
        explanation: 'Çizgi az insanın yaşadığı Pasifik Okyanusu’ndan yaklaşık 180° boylamını izler.'
      },
      {
        question: 'Einstein’a göre zamanın akışını çok küçük ölçüde etkileyen nedir?',
        options: ['Rüzgârın yönü', 'Yerçekimi ve hız', 'Deniz rengi', 'Ağaç sayısı'],
        correctIndex: 1,
        explanation: 'Görelilik kuramı yüksek hız ve güçlü yerçekiminin zaman akışını değiştirdiğini gösterir.'
      },
      {
        question: 'Görelilik düzeltmesi yapılmasaydı hangi günlük teknoloji hızla hata verirdi?',
        options: ['Buzdolabı', 'GPS navigasyon sistemleri', 'Kurşun kalem', 'Güneş gözlüğü'],
        correctIndex: 1,
        explanation: 'Uydular yüksek hız ve daha zayıf yerçekiminde olduğundan günlük düzeltme şarttır.'
      },
      {
        question: 'Tek bir ortak saat kullanan geniş ülke örneği hangisidir?',
        options: ['Çin', 'Rusya', 'ABD', 'Kanada'],
        correctIndex: 0,
        explanation: 'Çin beş saat dilimi genişliğinde olmasına rağmen tek bir ulusal saat kullanır.'
      }
    ]
  }
];
