import type { Article } from '../../types/book';
import { BOOK_ASSETS } from '../assets';

export const CHAPTER_4_ARTICLES: Article[] = [
  {
    id: 'insanlar-neden-unutur',
    number: 25,
    chapterId: 'insan-ve-psikoloji',
    title: 'İnsanlar Neden Unutur?',
    subtitle: 'Unutmak bir zayıflık değildir; beynin gereksiz yükten kurtulup önemli olana yer açma yöntemidir.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 156,
    visualKey: 'memory-fade',
    figureCaption: 'Şekil 4.1 — Ebbinghaus unutma eğrisi ve düzenli tekrarın hafızayı güçlendiren etkisi.',
    photoImage: BOOK_ASSETS.humanMind,
    sections: [
      {
        heading: 'Unutmanın Gizli Faydası',
        paragraphs: [
          'Anahtarımızı nereye koyduğumuzu ya da dün öğrendiğimiz bir kelimeyi unuttuğumuzda buna sıkılırız. Oysa psikoloji ve sinirbilim bize unutmanın aslında beynin son derece akıllı bir özelliği olduğunu söyler. Her saniye gördüğümüz binlerce yüzü, geçici sesleri ve önemsiz ayrıntıları sonsuza dek saklasaydık zihnimiz kısa sürede tıkanırdı.',
          'Bu yüzden beyin sürekli bir seçme işlemi yapar. Hayatımız ve öğrenmemiz için gerekli gördüğü bilgileri korurken tekrar edilmeyen veya dikkat verilmeyen ayrıntıları yavaşça siler.'
        ]
      },
      {
        heading: 'Unutma Eğrisi',
        paragraphs: [
          'Alman psikolog Hermann Ebbinghaus, insanların öğrendikleri yeni bilgileri ne kadar hızlı unuttuklarını ölçtü. Çalışmalarına göre tekrar edilmeyen yeni bir bilginin büyük kısmı ilk birkaç gün içinde zayıflamaya başlar. Bu bulgu “unutma eğrisi” olarak bilinir.',
          'Ancak çok sevindirici bir haber vardır: bilgiyi belirli aralıklarla yeniden hatırlamak eğriyi tamamen değiştirir. Her tekrar beyne “Bu bilgi önemli, lütfen sakla!” mesajı verir.'
        ]
      },
      {
        heading: 'Hafızayı Güçlendiren Küçük Adımlar',
        paragraphs: [
          'Bir bilgiyi kalıcı hâle getirmenin sırrı saatlerce ezber yapmak değil, aralıklı tekrardır. Yeni öğrendiğiniz bir Türkçe kelimeyi aynı akşam, ertesi gün ve bir hafta sonra kısa cümle içinde kullanırsanız unutma ihtimali hızla azalır. Ayrıca iyi uyku ve odaklanma bilginin sağlam biçimde yerleşmesini sağlar.'
        ]
      }
    ],
    quote: 'Hatırlamak bir hazine biriktirmekse, unutmak o hazineye yer açan sessiz bir temizliktir.',
    didYouKnow: [
      'Aynı anda birden fazla işle uğraşmak (multitasking), beynin bilgiyi kodlamasını zorlaştırır ve unutmayı artırır.',
      'Bir bilgiyi yüksek sesle okumak ya da başkasına anlatmak hatırlama oranını belirgin biçimde yükseltir.',
      'Duygusal bağ kurulan anılar nötr bilgilere göre çok daha uzun süre hafızada kalır.'
    ],
    vocabulary: [
      { word: 'tıkanmak', uzbek: 'tiqilib qolmoq, to‘lib ketmoq', example: 'Gereksiz bilgiler silinmeseydi zihnimiz kolayca tıkanırdı.', level: 'B2' },
      { word: 'zayıflamak', uzbek: 'susaymoq, zaiflashmoq', example: 'Tekrar edilmeyen anılar zamanla bellekte zayıflar.', level: 'B1' },
      { word: 'aralıklı', uzbek: 'oraliqli, vaqt-vaqti bilan', example: 'Aralıklı tekrar dil öğrenmenin en etkili yollarından biridir.', level: 'B2' },
      { word: 'kalıcı', uzbek: 'doimiy, mustahkam', example: 'Bilgiyi cümle içinde kullanmak onu daha kalıcı hâle getirir.', level: 'B2' },
      { word: 'odaklanmak', uzbek: 'diqqatni jamlamoq', example: 'Okurken telefonsuz bir ortamda odaklanmak büyük fark yaratır.', level: 'B2' },
      { word: 'ihtimal', uzbek: 'ehtimol', example: 'Düzenli uyuduğunuzda kelimeleri unutma ihtimaliniz azalır.', level: 'B1' },
      { word: 'ayrıntı', uzbek: 'tafsilot', example: 'Beyin önemsiz ayrıntıları eleyerek asıl fikre odaklanır.', level: 'B2' },
      { word: 'eğri', uzbek: 'egri chiziq, grafik', example: 'Unutma eğrisi ilk günlerdeki hızlı düşüşü gösterir.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Unutmanın beyin için olumlu yönü nedir?',
        options: ['Hiçbir şey öğrenememek', 'Gereksiz ayrıntıları temizleyip önemli bilgilere yer açmak', 'Uykuyu kısaltmak', 'Zamanı durdurmak'],
        correctIndex: 1,
        explanation: 'Seçici unutma beynin zihinsel yükünü azaltarak önemli anıları ön planda tutar.'
      },
      {
        question: 'Unutma eğrisini bilimsel olarak araştıran psikolog kimdir?',
        options: ['Hermann Ebbinghaus', 'Isaac Newton', 'Thomas Edison', 'Charles Darwin'],
        correctIndex: 0,
        explanation: 'Ebbinghaus hafıza ve unutma hızı üzerine ilk deneysel ölçümleri yaptı.'
      },
      {
        question: 'Unutmayı azaltmanın en etkili öğrenme yöntemi hangisidir?',
        options: ['Bir gecede hiç uyumadan ezber yapmak', 'Aralıklı tekrar yapmak', 'Sadece bir kez göz gezdirmek', 'Gürültüde okumak'],
        correctIndex: 1,
        explanation: 'Bilgiyi belirli aralıklarla hatırlamak sinaptik bağlantıları güçlendirir.'
      },
      {
        question: 'Aynı anda birçok iş yapmak hafızayı nasıl etkiler?',
        options: ['İki kat hızlandırır', 'Bilginin kodlanmasını zorlaştırır', 'Hiç etkilemez', 'Uyku gereksinimini kaldırır'],
        correctIndex: 1,
        explanation: 'Bölünen dikkat nedeniyle bilgiler sağlam kaydedilemez.'
      },
      {
        question: 'Hangi tür anılar genellikle daha uzun süre hatırlanır?',
        options: ['Rastgele sayılar', 'Duygusal bağ kurulan anılar', 'Hiç dikkat edilmeyen sesler', 'Okunmamış listeler'],
        correctIndex: 1,
        explanation: 'Duygu merkezleri anıların kalıcı hafızaya aktarılmasını destekler.'
      }
    ]
  },
  {
    id: 'uyku-neden-bu-kadar-onemlidir',
    number: 26,
    chapterId: 'insan-ve-psikoloji',
    title: 'Uyku Neden Bu Kadar Önemlidir?',
    subtitle: 'Biz gözlerimizi kapatıp dinlenirken beynimiz bütün günün yorgunluğunu temizleyen yoğun bir gece vardiyasına başlar.',
    level: 'B1',
    readTime: 4,
    pageNumber: 160,
    visualKey: 'sleep-cycle',
    figureCaption: 'Şekil 4.2 — Gece boyunca tekrarlanan hafif uyku, derin uyku ve REM evrelerinin döngüsü.',
    sections: [
      {
        heading: 'Zaman Kaybı Değil, Biyolojik Bakım',
        paragraphs: [
          'Hayatımızın yaklaşık üçte birini uyuyarak geçiririz. Yoğun modern yaşamda bazı insanlar uykuyu verimsiz bir mola gibi görür. Oysa bilim insanları uykunun vücudun ve zihnin kendini onardığı en kritik zaman dilimi olduğunu açıkça ortaya koyuyor.',
          'Derin uyku sırasında kaslar ve dokular yenilenir, büyüme hormonu salgılanır ve bağışıklık sistemi güçlenir. Yetersiz uyuyan kişilerde dikkat dağınıklığı, sabırsızlık ve hastalanma riski hızla artar.'
        ]
      },
      {
        heading: 'Beynin Gece Temizliği',
        paragraphs: [
          'Son yılların en heyecan verici keşiflerinden biri glifatik sistemdir. Biz uyurken beyin hücreleri arasındaki boşluklar hafifçe genişler ve özel bir sıvı bu kanallardan geçerek gün boyu biriken metabolik atıkları temizler.',
          'Aynı saatlerde beyin gün içinde öğrenilen yeni bilgileri düzenler. Önemli beceriler ve kelimeler kısa süreli hafızadan uzun süreli depoya aktarılır. Yani iyi bir uyku, ders çalışmanın ve okumanın sessiz devamıdır.'
        ]
      },
      {
        heading: 'Sağlıklı Uyku Alışkanlıkları',
        paragraphs: [
          'Yetişkin insanların çoğu için günde 7 ila 9 saat kaliteli uyku idealdir. Her gün aynı saatte yatıp kalkmak biyolojik saatimizi dengeler. Uyumadan önceki son saatte parlak telefon ekranlarından uzaklaşmak, odayı serin ve karanlık tutmak uykuya geçişi kolaylaştırır.'
        ]
      }
    ],
    quote: 'İyi bir uyku, ertesi güne verilmiş en cömert ve en sessiz sağlık sözüdür.',
    didYouKnow: [
      'Uykunun bir döngüsü yaklaşık 90 dakika sürer ve gece boyunca bu döngü 4–6 kez tekrarlanır.',
      'Yatmadan hemen önce okunan veya çalışılan bilgiler uyku sırasında daha verimli pekiştirilir.',
      'Ekranlardan yayılan mavi ışık, uyku hormonu olan melatoninin salgılanmasını geciktirebilir.'
    ],
    vocabulary: [
      { word: 'vardiya', uzbek: 'smena, navbatchilik', example: 'Gece vardiyasında çalışan beyin günün yorgunluğunu temizler.', level: 'B2' },
      { word: 'onarmak', uzbek: 'ta’mirlamoq, tiklamoq', example: 'Vücut derin uyku sırasında yıpranan dokuları onarır.', level: 'B2' },
      { word: 'bağışıklık', uzbek: 'immunitet', example: 'Düzenli uyku bağışıklık sistemini güçlü tutar.', level: 'B2' },
      { word: 'atık', uzbek: 'chiqindi', example: 'Glifatik sıvı uyurken beyindeki mikroskobik atıkları temizler.', level: 'B2' },
      { word: 'salgılanmak', uzbek: 'ajralib chiqmoq (gormon)', example: 'Karanlıkta melatonin hormonu daha rahat salgılanır.', level: 'C1' },
      { word: 'pekiştirmek', uzbek: 'mustahkamlamoq', example: 'Uyku yeni öğrenilen bilgileri bellekte pekiştirir.', level: 'B2' },
      { word: 'dağınıklık', uzbek: 'tarqoqlik, chalg‘ish', example: 'Uykusuzluk ertesi gün dikkat dağınıklığına yol açar.', level: 'B2' },
      { word: 'serin', uzbek: 'salqin', example: 'Hafif serin ve karanlık bir oda kaliteli uykuyu destekler.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'İnsanlar ortalama olarak ömürlerinin yaklaşık ne kadarını uyuyarak geçirir?',
        options: ['Onda birini', 'Beşte birini', 'Üçte birini', 'Yarısını'],
        correctIndex: 2,
        explanation: 'Günde ortalama 8 saat uyku bir insan yaşamının yaklaşık üçte birine karşılık gelir.'
      },
      {
        question: 'Uyku sırasında beyindeki atıkların temizlenmesini sağlayan sisteme ne denir?',
        options: ['Solunum sistemi', 'Glifatik sistem', 'Sindirim sistemi', 'Kas sistemi'],
        correctIndex: 1,
        explanation: 'Glifatik sistem özellikle derin uyku evresinde beyindeki atıkları temizler.'
      },
      {
        question: 'Yetişkinler için ideal uyku süresi genellikle kaç saattir?',
        options: ['3–4 saat', '5 saat', '7–9 saat', '12–14 saat'],
        correctIndex: 2,
        explanation: 'Sağlık uzmanları yetişkinlere genellikle 7 ila 9 saat kaliteli uyku önerir.'
      },
      {
        question: 'Telefon ekranındaki mavi ışık uyku üzerinde nasıl etki yaratır?',
        options: ['Melatonin salgısını geciktirir', 'Hemen uyutur', 'Rüyaları renksiz yapar', 'Hiç etkisi yoktur'],
        correctIndex: 0,
        explanation: 'Parlak mavi ışık beyne gündüz mesajı vererek uykuya geçişi zorlaştırır.'
      },
      {
        question: 'Bir tam uyku döngüsü ortalama kaç dakika sürer?',
        options: ['15 dakika', '45 dakika', '90 dakika', '240 dakika'],
        correctIndex: 2,
        explanation: 'Hafif, derin ve REM evrelerini içeren bir döngü yaklaşık 90 dakikada tamamlanır.'
      }
    ]
  },
  {
    id: 'ruyalar-nasil-olusur',
    number: 27,
    chapterId: 'insan-ve-psikoloji',
    title: 'Rüyalar Nasıl Oluşur?',
    subtitle: 'Gece zihnimizin kurduğu bu canlı sahneler, anıların, duyguların ve hayal gücünün özgün bir birleşimidir.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 164,
    visualKey: 'dreams',
    figureCaption: 'Şekil 4.3 — REM uykusunda hafıza, duygu ve görsel korteks arasındaki etkileşim.',
    sections: [
      {
        heading: 'Uyanıkken Kapalı Olan Sahne',
        paragraphs: [
          'Her insan her gece rüya görür; ancak bunların yalnızca küçük bir bölümünü sabah uyanınca hatırlar. Rüyaların en canlı ve hikâye bakımından en zengin olanları REM evresinde gerçekleşir. Bu evrede dış dünyayla bağlantımız azalırken beynin görsel ve duygusal bölgeleri büyük bir hareketlilik gösterir.',
          'Buna karşılık mantık ve gerçeklik kontrolünden sorumlu ön bölge biraz daha sessizleşir. Bu yüzden rüyalarda uçmak, yıllar önceki bir sınıfa dönmek ya da farklı zamanların birbirine karışması o an bize tamamen normal gelir.'
        ]
      },
      {
        heading: 'Neden Rüya Görürüz?',
        paragraphs: [
          'Bilim insanları rüyaların tek bir amacı değil, birkaç tamamlayıcı görevi olabileceğini düşünüyor. İlk olarak rüyalar hafızanın düzenlenmesine yardım eder; günün parçalarını eski anılarla birleştirir.',
          'Bir diğer güçlü görüş ise duygusal dengeyle ilgilidir. Zor bir günün ardından beyin stresli duyguları güvenli bir ortamda yeniden işleyerek sakinleşmemizi sağlar. Ayrıca rüyalar bazen yaratıcı çözümlere kapı aralar.'
        ]
      },
      {
        heading: 'Rüyalarımızı Neden Çabuk Unuturuz?',
        paragraphs: [
          'Uyandığımızda bir rüyayı net hatırlasak bile birkaç dakika içinde hızla uçup gider. Çünkü REM uykusunda kalıcı hafıza kaydı için gerekli bazı kimyasal maddeler düşük düzeydedir. Bir rüyayı hatırlamak istiyorsanız uyandığınız ilk dakikalarda kısa notlar almak oldukça etkilidir.'
        ]
      }
    ],
    quote: 'Rüya, gecenin karanlığında zihnimizin kendi hikâyelerini resmettiği sessiz bir tiyatrodur.',
    didYouKnow: [
      'Çoğu insan uyanıştan sonraki ilk beş dakika içinde gördüğü rüyanın yarısını unutur.',
      'Rüyalarda gördüğümüz yabancı yüzlerin çoğu aslında daha önce sokakta ya da ekranda kısa süre gördüğümüz yüzlerdir.',
      'Bazı insanlar rüya gördüğünün farkına varabilir; bu özel duruma “lüsid rüya” denir.'
    ],
    vocabulary: [
      { word: 'sahne', uzbek: 'sahna', example: 'Rüyadaki sahneler bir anda başka bir şehre geçti.', level: 'B1' },
      { word: 'tamamlayıcı', uzbek: 'to‘ldiruvchi', example: 'Her bilimsel teori rüyaların tamamlayıcı bir yönünü açıklar.', level: 'C1' },
      { word: 'mantık', uzbek: 'mantiq', example: 'Rüya sırasında beynin mantık denetimi daha az aktiftir.', level: 'B1' },
      { word: 'uçup gitmek', uzbek: 'uchib ketmoq, yo‘qolmoq', example: 'Sabah uyanınca rüyanın ayrıntıları hızla uçup gitti.', level: 'B2' },
      { word: 'yaratıcı', uzbek: 'ijodkor, ijodiy', example: 'Birçok sanatçı rüyalarından yaratıcı fikirler bulduğunu anlatır.', level: 'B1' },
      { word: 'etkileşim', uzbek: 'o‘zaro ta’sir', example: 'Duygu ve hafıza merkezlerinin etkileşimi canlı imgeler üretir.', level: 'B2' },
      { word: 'kaydetmek', uzbek: 'yozib olmoq, saqlamoq', example: 'Uyandıktan sonra birkaç satır kaydetmek hatırlamayı kolaylaştırır.', level: 'B1' },
      { word: 'farkına varmak', uzbek: 'payqamoq, anglamoq', example: 'Kişinin rüya gördüğünün farkına varması ilginç bir deneyimdir.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Rüyalarda gerçek dışı olaylar o an neden normal gelir?',
        options: ['Gözlerimiz açık olduğu için', 'Mantık kontrolü yapan ön bölge daha sessiz olduğu için', 'Sadece gündüz rüya görüldüğü için', 'Hiç duygu olmadığı için'],
        correctIndex: 1,
        explanation: 'REM evresinde eleştirel mantık ve gerçeklik denetimi zayıflar.'
      },
      {
        question: 'En canlı ve hikâyeli rüyalar hangi uyku evresinde görülür?',
        options: ['REM evresi', 'İlk beş dakika', 'Uyanıklık hâli', 'Yemek sonrası'],
        correctIndex: 0,
        explanation: 'Görsel ve duygusal bölgeler REM uykusunda çok etkindir.'
      },
      {
        question: 'Kişinin rüya gördüğünü rüya içindeyken fark etmesine ne ad verilir?',
        options: ['Derin uyku', 'Lüsid rüya', 'Kâbus', 'Unutma eğrisi'],
        correctIndex: 1,
        explanation: 'Bilinçli farkındalıkla görülen rüyaya lüsid rüya denir.'
      },
      {
        question: 'Rüyaları sabah hemen unutmamızın temel sebebi nedir?',
        options: ['Rüyanın hiç gerçekleşmemesi', 'Hafıza kaydı için gerekli bazı kimyasalların düşük olması', 'Seslerin çok kısık olması', 'Hava sıcaklığı'],
        correctIndex: 1,
        explanation: 'REM sırasında anı sabitleyici kimyasal sinyaller azaldığından kayıt zayıflar.'
      },
      {
        question: 'Bir rüyayı hatırlamak için ne yapmak yardımcı olur?',
        options: ['Uyanınca hemen telefon izlemek', 'İlk dakikalarda kısa notlar almak', 'Gece hiç uyumamak', 'Gözleri ovuşturmak'],
        correctIndex: 1,
        explanation: 'Uyandıktan hemen sonra yazmak bellekteki izi hızla güçlendirir.'
      }
    ]
  },
  {
    id: 'muzik-beynimizi-nasil-etkiler',
    number: 28,
    chapterId: 'insan-ve-psikoloji',
    title: 'Müzik Beynimizi Nasıl Etkiler?',
    subtitle: 'Bir melodi kulaklarımıza ulaştığında beynimizin neredeyse her bölgesi aynı anda ışıldayan bir orkestraya dönüşür.',
    level: 'B1',
    readTime: 4,
    pageNumber: 168,
    visualKey: 'music-brain',
    figureCaption: 'Şekil 4.4 — Ritim, melodi ve duygu işleyen beyin alanlarının eş zamanlı uyarılması.',
    sections: [
      {
        heading: 'Zihin İçin Tam Bir Orkestra',
        paragraphs: [
          'Sevdiğiniz bir şarkıyı dinlediğinizde yalnızca kulaklarınız ve işitme merkeziniz çalışmaz. Beyin görüntüleme çalışmaları müziğin hafıza, duygu, dil ve hareket bölgelerini aynı anda harekete geçirdiğini gösteriyor.',
          'Bir şarkının ritmini takip ederken farkında olmadan ayağımızla tempo tutarız. Çünkü ses dalgaları hareket merkezimizi doğrudan uyarır. Aynı zamanda eski bir melodi bizi bir anda yıllar önceki bir yaz akşamına ya da sevdiğimiz bir şehre götürebilir.'
        ]
      },
      {
        heading: 'Dopamin ve Duygusal Etki',
        paragraphs: [
          'Müziğin en büyüleyici anlarında beynimiz ödül ve mutlulukla ilişkili dopamin maddesini salgılar. Bu yüzden çok sevdiğimiz bir nakarat başlarken içimizi sıcak bir sevinç kaplar ya da tüylerimiz ürperir.',
          'Sakin bir enstrümantal parça ise stres hormonlarını düşürerek kalp atışını yumuşatabilir. Bu nedenle müzik yalnızca eğlence değil, rahatlama ve odaklanma aracı olarak da yüzyıllardır kullanılır.'
        ]
      },
      {
        heading: 'Bir Enstrüman Çalmanın Katkısı',
        paragraphs: [
          'Müzik dinlemek yararlıdır; ancak bir enstrüman çalmak beyni çok daha derin biçimde çalıştırır. Parmakların koordinasyonu, nota okuma ve ses dinleme aynı anda gerçekleşir. Bu pratik hem dikkati hem de uzun vadeli hafızayı güçlendirir.'
        ]
      }
    ],
    quote: 'Kelimelerin sustuğu yerde müzik başlar ve zihnin en derin odalarına anahtar olur.',
    didYouKnow: [
      'Müzik hafızası o kadar güçlüdür ki hafıza kaybı yaşayan birçok kişi bile gençliğinde dinlediği şarkıları hatırlayabilir.',
      'Spor yaparken ritmik müzik dinlemek yorgunluk hissini geçici olarak azaltabilir.',
      'Dünyadaki bilinen bütün insan kültürlerinde müzik ve ritim geleneği vardır.'
    ],
    vocabulary: [
      { word: 'ışıldamak', uzbek: 'nur sochmoq, charaqlamoq', example: 'Müzik dinlerken beynin birçok bölgesi aynı anda ışıldar.', level: 'B2' },
      { word: 'uyarmak', uzbek: 'qo‘zg‘atmoq, faollashtirmoq', example: 'Canlı bir ritim hareket merkezlerini doğrudan uyarır.', level: 'B2' },
      { word: 'ürpermek', uzbek: 'jimirlab ketmoq, seskanmoq', example: 'Etkileyici keman sesi duyunca tüylerimiz ürperdi.', level: 'C1' },
      { word: 'nakarat', uzbek: 'naqarot', example: 'Dinleyiciler şarkının nakaratına hep birlikte eşlik etti.', level: 'B2' },
      { word: 'enstrüman', uzbek: 'cholg‘u asbobi', example: 'Bir enstrüman çalmak el ve göz uyumunu geliştirir.', level: 'B1' },
      { word: 'rahatlama', uzbek: 'yengillik, taskin', example: 'Akşamları hafif piyano müziği zihne rahatlama verir.', level: 'B1' },
      { word: 'tempo tutmak', uzbek: 'ritmga mos harakat qilmoq', example: 'Çocuk şarkıyı dinlerken eliyle masaya tempo tuttu.', level: 'B2' },
      { word: 'kültür', uzbek: 'madaniyat', example: 'Müzik tüm insan kültürlerinin ortak bir değeridir.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'Sevdiğimiz bir müzik dinlerken beyinde salgılanan mutlulukla ilişkili madde nedir?',
        options: ['Dopamin', 'Azot', 'Demir', 'Kalsiyum'],
        correctIndex: 0,
        explanation: 'Dopamin ödül, keyif ve motivasyon duygularıyla ilişkilidir.'
      },
      {
        question: 'Müzik dinlerken ayağımızla tempo tutmamızın nedeni nedir?',
        options: ['Kulakların kapalı olması', 'Ritmin hareket merkezlerini uyarması', 'Rüzgârın esmesi', 'Ayakkabının ağır olması'],
        correctIndex: 1,
        explanation: 'İşitsel ritim beynin motor yani hareket kontrol bölgeleriyle doğrudan bağlantılıdır.'
      },
      {
        question: 'Bir enstrüman çalmak neden sadece dinlemekten daha fazla beyin bölgesini çalıştırır?',
        options: ['Daha yüksek sesli olduğu için', 'Nota okuma, dinleme ve el koordinasyonunu birleştirdiği için', 'Sadece karanlıkta yapıldığı için', 'Uyumadan çalındığı için'],
        correctIndex: 1,
        explanation: 'Aynı anda görsel, işitsel ve motor beceriler kullanıldığı için bağlantılar güçlenir.'
      },
      {
        question: 'Sakin enstrümantal müziğin vücut üzerindeki etkisi nedir?',
        options: ['Kalp atışını hızla yükseltmek', 'Stres seviyesini düşürmeye yardımcı olmak', 'İşitmeyi durdurmak', 'Sıcaklığı düşürmek'],
        correctIndex: 1,
        explanation: 'Yavaş tempolu müzik rahatlamayı teşvik ederek stres hormonlarını azaltabilir.'
      },
      {
        question: 'Müzik hafızası hakkında bilinen ilginç gerçek nedir?',
        options: ['Sadece 5 dakika sürer', 'Hafıza kaybı yaşayanlarda bile uzun süre korunabilir', 'Yalnızca çocuklarda vardır', 'Yazın kaybolur'],
        correctIndex: 1,
        explanation: 'Müzikle ilişkili anılar beyinde güçlü ağlar kurduğu için oldukça dirençlidir.'
      }
    ]
  },
  {
    id: 'hafizamizi-nasil-kullaniriz',
    number: 29,
    chapterId: 'insan-ve-psikoloji',
    title: 'Hafızamızı Nasıl Kullanırız?',
    subtitle: 'Kısa süreli bir not defterinden ömür boyu süren kütüphaneye uzanan üç aşamalı hatırlama yolculuğu.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 172,
    visualKey: 'memory-library',
    figureCaption: 'Şekil 4.5 — Duyusal bellek, çalışma belleği ve uzun süreli bellek arasındaki bilgi akışı.',
    sections: [
      {
        heading: 'Hafızanın Üç Durağı',
        paragraphs: [
          'Hafızamız tek bir büyük depo değildir; birbirini izleyen üç aşamadan oluşur. İlk durak duyusal bellektir. Çevremizden gelen ses, ışık ve görüntüleri sadece bir iki saniye tutar. Eğer dikkatimizi bir şeye verirsek bilgi ikinci durağa yani çalışma belleğine geçer.',
          'Çalışma belleği bir telefon numarasını yazana kadar aklınızda tuttuğunuz küçük masa gibidir. Kapasitesi sınırlıdır; genellikle aynı anda 4 ila 7 parçayı rahatça yönetir. Anlamlandırdığımız ve tekrar ettiğimiz bilgiler ise son durak olan uzun süreli belleğe yerleşir.'
        ]
      },
      {
        heading: 'Bilgiyi Canlı Bağlarla Kaydetmek',
        paragraphs: [
          'Bir bilgiyi kuru kuruya ezberlemek yerine bildiğiniz başka bir şeyle ilişkilendirmek onu çok daha sağlam kılar. Buna “çağrışım” denir. Örneğin yeni bir Türkçe kelime öğrenirken onun Özbekçe karşılığını düşünmek ve kendi hayatınızdan bir cümle kurmak hafızaya iki farklı köprü inşa eder.',
          'Antik Yunan hatiplerinin kullandığı “hafıza sarayı” tekniği de aynı mantığa dayanır. Bilgiyi hayali bir evin odalarına yerleştirerek hatırlamak çok uzun listeleri bile akılda tutmayı kolaylaştırır.'
        ]
      },
      {
        heading: 'Dikkat Hafızanın Kapısıdır',
        paragraphs: [
          'Çoğu zaman “hafızam zayıf” dediğimizde aslında sorun hafızada değil, o anki dikkattedir. Gözlüğümüzü masaya bırakırken telefonla konuşuyorsak beyin o anı hiç kaydetmemiştir. Yavaşlayıp bilinçli bir şekilde odaklanmak hafızamızı korumanın en doğal yoludur.'
        ]
      }
    ],
    quote: 'İyi bir hafıza, daha çok yük taşımak değil; doğru anıyı doğru rafta saklayabilmektir.',
    didYouKnow: [
      'Uzun süreli belleğin bilinen kesin bir dolma sınırı yoktur; yeni bilgiler eski ağlara bağlanarak yer bulur.',
      'Parçalama (chunking) tekniğiyle “192319912026” gibi uzun sayıları “1923-1991-2026” şeklinde tutmak çok kolaydır.',
      'Düzenli yürüyüş ve hafif egzersiz beyindeki hafıza merkezi hipokampusun sağlığını destekler.'
    ],
    vocabulary: [
      { word: 'durak', uzbek: 'bekat, bosqich', example: 'Bilgi uzun süreli belleğe geçmeden önce üç duraktan geçer.', level: 'B1' },
      { word: 'kapasite', uzbek: 'sig‘im, quvvat', example: 'Çalışma belleğinin kapasitesi sınırlıdır.', level: 'B2' },
      { word: 'çağrışım', uzbek: 'assotsiatsiya, eslatish', example: 'Bu koku bana çocukluğumdaki yaz tatillerini çağrışım yaptı.', level: 'C1' },
      { word: 'ilişkilendirmek', uzbek: 'bog‘lamoq', example: 'Yeni kelimeleri kişisel anılarla ilişkilendirmek çok faydalıdır.', level: 'B2' },
      { word: 'hatip', uzbek: 'notiq', example: 'Eski hatipler uzun konuşmalarını hafıza teknikleriyle hatırlardı.', level: 'C1' },
      { word: 'parçalama', uzbek: 'bo‘laklash', example: 'Telefon numaralarını parçalama yöntemiyle kolayca hatırlarız.', level: 'B2' },
      { word: 'yerleşmek', uzbek: 'o‘rnashmoq', example: 'Tekrar edilen kavramlar uzun süreli belleğe sağlam yerleşir.', level: 'B1' },
      { word: 'anlamlandırmak', uzbek: 'mazmun berish, tushunib yetmoq', example: 'Okunan metni anlamlandırmak ezberden çok daha etkilidir.', level: 'C1' }
    ],
    quiz: [
      {
        question: 'Çalışma belleği genellikle aynı anda kaç bilgi parçasını rahatça tutar?',
        options: ['1–2', '4–7', '50–100', 'Binlerce'],
        correctIndex: 1,
        explanation: 'Kısa süreli çalışma belleğinin kapasitesi oldukça sınırlıdır.'
      },
      {
        question: 'Hafızamızda bir şeyi “unutmuş” sandığımızda çoğu zaman asıl sorun nedir?',
        options: ['O an yeterince dikkat vermemiş olmak', 'Hava sıcaklığı', 'Çok su içmek', 'Yavaş yürümek'],
        correctIndex: 0,
        explanation: 'Dikkat edilmeyen bilgiler çalışma belleğinden uzun süreli belleğe geçemez.'
      },
      {
        question: 'Uzun sayıları gruplara bölerek hatırlama tekniğine ne denir?',
        options: ['Parçalama', 'Kırılma', 'Süzülme', 'Yansıtma'],
        correctIndex: 0,
        explanation: 'Parçalama (chunking) yöntemi çalışma belleğinin yükünü azaltır.'
      },
      {
        question: 'Bilgiyi hayali bir evin odalarına yerleştirme yönteminin adı nedir?',
        options: ['Hafıza sarayı', 'Bulut odası', 'Altın çember', 'Ses haritası'],
        correctIndex: 0,
        explanation: 'Antik dönemden beri kullanılan bu yöntem mekânsal hafızadan yararlanır.'
      },
      {
        question: 'Yeni bir bilgiyi en kalıcı şekilde öğrenmek için hangisi önerilir?',
        options: ['Kendi cümlenle eski bildiklerinle ilişkilendirmek', 'Sadece bakıp geçmek', 'Dikkat dağıtıcı ortamda okumak', 'Hiç tekrar etmemek'],
        correctIndex: 0,
        explanation: 'Anlamlı çağrışımlar beyinde çoklu hatırlama yolları oluşturur.'
      }
    ]
  },
  {
    id: 'insanlar-neden-guler',
    number: 30,
    chapterId: 'insan-ve-psikoloji',
    title: 'İnsanlar Neden Güler?',
    subtitle: 'Kahkaha yalnızca bir şakaya verilen tepki değil; insanlar arasında güven kuran evrensel bir sosyal bağ dilidir.',
    level: 'B1',
    readTime: 4,
    pageNumber: 176,
    visualKey: 'laughter',
    figureCaption: 'Şekil 4.6 — Gülme sırasında beyin, diyafram ve sosyal bağ hormonları arasındaki uyum.',
    sections: [
      {
        heading: 'Şakadan Önce İletişim',
        paragraphs: [
          'Gülmenin her zaman komik bir hikâyeden doğduğunu düşünürüz. Oysa psikoloji araştırmaları şaşırtıcı bir gerçek ortaya çıkardı: insanların yalnızken değil, başka insanların yanındayken gülme olasılığı yaklaşık 30 kat daha fazladır.',
          'Bu da gösteriyor ki kahkaha temel olarak sosyal bir davranıştır. Bebekler henüz tek bir kelime bile konuşmadan aylar önce gülümser ve güler. Bu ses “Güvendeyim, seninle olmaktan mutluyum” anlamını taşır.'
        ]
      },
      {
        heading: 'Beyin ve Vücut İçin Doğal Destek',
        paragraphs: [
          'İçten bir kahkaha sırasında diyafram kaslarımız ritmik biçimde çalışır, derin nefes alırız ve vücudumuza bol oksijen girer. Aynı anda beyin endorfin adı verilen rahatlatıcı maddeleri salgılar.',
          'Gülümsemek bile stres hormonlarını hafifletmeye ve kalp atışlarını dengelemeye yardımcı olur. Bu nedenle zorlu anlarda paylaşılan sıcak bir tebessüm insanlar arasındaki gerginliği saniyeler içinde yumuşatabilir.'
        ]
      },
      {
        heading: 'Gülmenin Bulaşıcı Gücü',
        paragraphs: [
          'Bir odada biri içtenlikle güldüğünde etraftakilerin de sebebini bilmeden gülümsemesi sık rastlanan bir durumdur. Bunun ardında beynimizdeki ayna nöronlar bulunur. Başka birinin neşesini duyduğumuzda beynimiz o duyguyu hafifçe taklit eder ve bizi gruba yakınlaştırır.'
        ]
      }
    ],
    quote: 'İki insan arasındaki en kısa mesafe, içtenlikle paylaşılan bir gülümsemedir.',
    didYouKnow: [
      'Gülme sırasındaki yüz kasları bütün kültürlerde aynı şekilde çalışır; bu evrensel bir dildir.',
      'Ortalama bir çocuk gün içinde yetişkinlerden çok daha sık güler.',
      'Zoraki değil içten gülümseme, göz çevresindeki kasların da hafifçe kırışmasıyla ayırt edilir.'
    ],
    vocabulary: [
      { word: 'evrensel', uzbek: 'umuminsoniy, universal', example: 'Gülümseme dünyanın her yerinde anlaşılan evrensel bir işarettir.', level: 'B2' },
      { word: 'içten', uzbek: 'samimiy', example: 'İçten bir kahkaha ortamdaki bütün gerginliği dağıtır.', level: 'B2' },
      { word: 'bulaşıcı', uzbek: 'yuqumli', example: 'Neşeli bir insanın gülüşü gerçekten çok bulaşıcıdır.', level: 'B2' },
      { word: 'tebessüm', uzbek: 'tabassum', example: 'Komşunun sıcak tebessümü sabahımızı aydınlattı.', level: 'B2' },
      { word: 'gerginlik', uzbek: 'taranglik, keskinlik', example: 'Küçük bir espri toplantıdaki gerginliği yumuşattı.', level: 'B2' },
      { word: 'yumuşatmak', uzbek: 'yumshatmoq', example: 'Nazik bir ses tonu en zor konuşmayı bile yumuşatır.', level: 'B1' },
      { word: 'rastlamak', uzbek: 'duch kelmoq', example: 'Bu davranışa her kültürde kolayca rastlamak mümkündür.', level: 'B1' },
      { word: 'olasılık', uzbek: 'ehtimol', example: 'Dostlarımızın yanındayken gülme olasılığımız çok daha yüksektir.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'İnsanlar başka insanların yanındayken yalnız olduklarından yaklaşık kaç kat daha fazla güler?',
        options: ['2 kat', '5 kat', '30 kat', '100 kat'],
        correctIndex: 2,
        explanation: 'Araştırmalar gülmenin sosyal bir bağ aracı olarak grup içinde 30 kat daha sık görüldüğünü bulmuştur.'
      },
      {
        question: 'İçten gülme sırasında beyin hangi rahatlatıcı maddeyi salgılar?',
        options: ['Endorfin', 'Ozon', 'Bakır', 'Klor'],
        correctIndex: 0,
        explanation: 'Endorfin stresi azaltan ve iyi hissettiren doğal kimyasallardandır.'
      },
      {
        question: 'Gülmenin bulaşıcı olmasında rol oynayan beyin hücreleri hangileridir?',
        options: ['Ayna nöronlar', 'Karaciğer hücreleri', 'Kemik hücreleri', 'Derideki pigmentler'],
        correctIndex: 0,
        explanation: 'Başkalarının duygu ve hareketlerini zihinde yansıtan ayna nöronlar bulaşıcı gülmeye katkı sağlar.'
      },
      {
        question: 'İçten bir gülümsemeyi ayırt eden küçük işaret nedir?',
        options: ['Göz çevresi kaslarının da harekete geçmesi', 'Sadece dişlerin görünmesi', 'Başı aşağı eğmek', 'Hızlı yürümek'],
        correctIndex: 0,
        explanation: 'Gerçek gülümseme göz çevresinde hafif kırışıklıklar oluşturur.'
      },
      {
        question: 'Bebekler ne zaman gülümsemeye başlar?',
        options: ['İlk kelimelerini söyledikten yıllar sonra', 'Henüz konuşmadan aylar önce', 'Okula başladıklarında', 'Yürümeyi öğrendiklerinde'],
        correctIndex: 1,
        explanation: 'Gülümseme ve kahkaha dilden çok önce gelişen doğal bir iletişim biçimidir.'
      }
    ]
  },
  {
    id: 'aliskanliklar-nasil-olusur',
    number: 31,
    chapterId: 'insan-ve-psikoloji',
    title: 'Alışkanlıklar Nasıl Oluşur?',
    subtitle: 'Sabah kahvesinden akşam okumasına kadar günümüzün neredeyse yarısı beynin kurduğu otomatik döngülerle akar.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 180,
    visualKey: 'habit-loop',
    figureCaption: 'Şekil 4.7 — İşaret, davranış (rutin) ve ödül aşamalarından oluşan alışkanlık döngüsü.',
    sections: [
      {
        heading: 'Beynin Enerji Tasarruf Yöntemi',
        paragraphs: [
          'Her sabah dişlerimizi nasıl fırçalayacağımızı ya da ayakkabımızı nasıl bağlayacağımızı sıfırdan düşünmek zorunda kalsaydık çok çabuk yorulurduk. İşte bu yüzden beynimiz sık tekrarlanan davranışları otomatik hâle getirir. Bu otomatik kalıplara alışkanlık denir.',
          'Alışkanlıkların merkezi beynin derinindeki bazal gangliya bölgesidir. Bir davranış tekrar edildikçe beyin o eylemi düşünme gerektirmeyen hızlı bir yola yerleştirir ve enerjisini yeni, zorlu kararlar için saklar.'
        ]
      },
      {
        heading: 'Üç Adımlı Alışkanlık Döngüsü',
        paragraphs: [
          'Araştırmacılar neredeyse her alışkanlığın üç aşamalı bir döngüden oluştuğunu belirlemiştir. Birincisi işarettir: örneğin akşam çayın masaya konması. İkincisi rutindir: bir makale açıp okumak. Üçüncüsü ise ödüldür: yeni bir bilgi öğrenmenin verdiği tatmin ve huzur.',
          'Bu döngü zamanla güçlenir. Bir alışkanlığı değiştirmek istediğimizde işareti fark edip eski rutinin yerine daha faydalı bir rutin koymak en etkili stratejidir.'
        ]
      },
      {
        heading: 'Küçük Adımların Büyük Gücü',
        paragraphs: [
          'Yeni bir alışkanlık kazanırken en sık yapılan hata ilk günden çok büyük hedefler koymaktır. “Günde iki saat okuyacağım” demek yerine “Her akşam bir makale okuyacağım” gibi küçük ve sürdürülebilir adımlar atmak başarıyı getirir. Çünkü devamlılık, geçici hevesten her zaman daha güçlüdür.'
        ]
      }
    ],
    quote: 'Alışkanlıklar görünmez tohumlardır; her gün atılan küçük bir adım sonunda kocaman bir ormana dönüşür.',
    didYouKnow: [
      'Araştırmalar günlük davranışlarımızın yaklaşık yüzde 40’ının bilinçli kararlardan çok alışkanlıklardan oluştuğunu gösterir.',
      'Bir davranışın otomatik hâle gelmesi kişiye ve zorluğa göre ortalama 21 günden birkaç aya kadar sürebilir.',
      'Çevreyi düzenlemek (örneğin kitabı masanın üzerine bırakmak) yeni alışkanlık kurmayı çok kolaylaştırır.'
    ],
    vocabulary: [
      { word: 'döngü', uzbek: 'sikl, davra', example: 'İşaret, rutin ve ödül alışkanlık döngüsünü oluşturur.', level: 'B2' },
      { word: 'kalıp', uzbek: 'qolip, andoza', example: 'Sık tekrarlanan eylemler zamanla otomatik kalıplara dönüşür.', level: 'B2' },
      { word: 'işaret', uzbek: 'belgi, ishora', example: 'Sabah alarmının çalması yeni bir alışkanlığın işareti olabilir.', level: 'B1' },
      { word: 'tatmin', uzbek: 'qoniqish', example: 'Küçük bir görevi tamamlamak insana güzel bir tatmin verir.', level: 'B2' },
      { word: 'sürdürülebilir', uzbek: 'barqaror, davomli', example: 'Başarının sırrı küçük ama sürdürülebilir hedefler koymaktır.', level: 'C1' },
      { word: 'devamlılık', uzbek: 'izchillik, davomiylik', example: 'Dil öğrenirken en önemli güç düzenli devamlılıktır.', level: 'B2' },
      { word: 'heves', uzbek: 'ishtiyoq, havas', example: 'Anlık heves geçebilir ama sağlam bir alışkanlık kalır.', level: 'B2' },
      { word: 'tasarruf', uzbek: 'tejamkorlik', example: 'Beyin enerji tasarrufu yapmak için rutinleri otomatikleştirir.', level: 'B2' }
    ],
    quiz: [
      {
        question: 'Beyin neden alışkanlıklar oluşturur?',
        options: ['Zaman kaybetmek için', 'Enerji tasarrufu yapıp önemli kararlara yer açmak için', 'Uykuyu azaltmak için', 'Unutmak için'],
        correctIndex: 1,
        explanation: 'Tekrarlanan işleri otomatikleştirerek bilişsel enerji tasarrufu sağlar.'
      },
      {
        question: 'Alışkanlık döngüsünün üç aşaması hangisidir?',
        options: ['Uyku, rüya, yemek', 'İşaret, rutin, ödül', 'Okuma, yazma, silme', 'Soru, hata, ceza'],
        correctIndex: 1,
        explanation: 'Tetikleyici bir işaret davranışı başlatır ve ödül döngüyü pekiştirir.'
      },
      {
        question: 'Yeni bir alışkanlık edinirken en etkili yaklaşım nedir?',
        options: ['İlk günden çok ağır hedefler koymak', 'Küçük ve sürdürülebilir adımlarla başlamak', 'Hiç plan yapmamak', 'Haftada bir gün çalışmak'],
        correctIndex: 1,
        explanation: 'Küçük hedefler devamlılığı kolaylaştırır ve direnç oluşturmaz.'
      },
      {
        question: 'Günlük davranışlarımızın yaklaşık yüzde kaçı alışkanlıklardan oluşur?',
        options: ['%5', '%15', '%40', '%95'],
        correctIndex: 2,
        explanation: 'Psikolojik gözlemler günlük eylemlerin yaklaşık beşte ikisinin alışkanlık olduğunu gösterir.'
      },
      {
        question: 'Bir alışkanlığı desteklemek için çevreyi nasıl düzenleyebiliriz?',
        options: ['Kitabı dolabın en arkasına saklayarak', 'Kitabı görünür ve ulaşılabilir bir yere bırakarak', 'Işıkları tamamen kapatarak', 'Not defterini silerek'],
        correctIndex: 1,
        explanation: 'Görünür işaretler doğru rutine başlamayı çok kolaylaştırır.'
      }
    ]
  },
  {
    id: 'dil-ogrenmek-beynimizi-nasil-etkiler',
    number: 32,
    chapterId: 'insan-ve-psikoloji',
    title: 'Dil Öğrenmek Beynimizi Nasıl Etkiler?',
    subtitle: 'Her yeni dil yeni bir pencereden bakmakla kalmaz; beynin yapısını da fiziksel olarak güçlendirir.',
    level: 'B1–B2',
    readTime: 4,
    pageNumber: 184,
    visualKey: 'language-brain',
    figureCaption: 'Şekil 4.8 — Çok dillilikte aktifleşen dil, dikkat ve bellek ağları.',
    sections: [
      {
        heading: 'Zihin İçin En Keyifli Spor',
        paragraphs: [
          'Yeni bir dil öğrenmeye başladığınızda yalnızca farklı kelimeler ve dil bilgisi kuralları ezberlemezsiniz; beyniniz için adeta çok yönlü bir spor salonunun kapısını açarsınız. İki dili aynı anda kullanabilen bireylerde farklı beyin bölgeleri arasındaki iletişim daha sıkı ve hızlı çalışır.',
          'Konuşma sırasında bir dilden diğerine geçerken beyin sürekli doğru kelimeyi seçer ve diğer dildeki benzer ifadeyi kısa süreliğine bekletir. Bu zihinsel egzersiz dikkat kontrolü ve problem çözme becerisini belirgin biçimde geliştirir.'
        ]
      },
      {
        heading: 'Yeni Bir Kültür, Yeni Bir Bakış Açısı',
        paragraphs: [
          'Diller yalnızca bilgi taşıyan araçlar değildir; aynı zamanda bir toplumun dünyayı nasıl algıladığını yansıtan aynalardır. Örneğin Türkçe ve Özbekçe gibi akraba dillerin ortak kelimelerini keşfetmek hem öğrenmeyi kolaylaştırır hem de tarihsel bağı hissettirir.',
          'Farklı dillerdeki deyimleri ve atasözlerini öğrendikçe başka kültürleri daha derin anlar, empati duygumuzu geliştirir ve kendi düşüncelerimizi daha zengin ifade ederiz.'
        ]
      },
      {
        heading: 'Uzun Vadeli Beyin Sağlığı',
        paragraphs: [
          'Bilimsel araştırmalar birden fazla dil bilmenin ileri yaşlarda zihinsel esnekliği korumaya yardımcı olduğunu gösteriyor. Üstelik bir dil öğrenmek için çocuk olmak şart değildir; yetişkinler disiplinli okuma, dinleme ve merakla her yaşta harika ilerleme kaydedebilir.'
        ]
      }
    ],
    quote: 'Bir dil daha öğrenen insan, aynı dünyada yepyeni bir gökyüzünün altında yaşamaya başlar.',
    didYouKnow: [
      'İki dilli kişilerin beyinlerinde bilişsel esneklikten sorumlu bazı bölgeler daha yoğun bağlantılara sahip olabilir.',
      'Kelimeleri bağlam içinde, yani hikâye ve makaleler okuyarak öğrenmek liste ezberlemekten çok daha kalıcıdır.',
      'Dil öğrenirken yapılan küçük hatalar başarısızlık değil, beynin doğru kalıbı bulma sürecinin doğal parçasıdır.'
    ],
    vocabulary: [
      { word: 'çok yönlü', uzbek: 'ko‘p qirrali', example: 'Dil öğrenmek zihnimiz için çok yönlü bir egzersizdir.', level: 'B2' },
      { word: 'esneklik', uzbek: 'moslashuvchanlik', example: 'İkinci bir dil bilmek zihinsel esnekliği artırır.', level: 'B2' },
      { word: 'akraba dil', uzbek: 'qardosh til', example: 'Türkçe ve Özbekçe zengin ortak köklere sahip akraba dillerdir.', level: 'B1' },
      { word: 'deyim', uzbek: 'ibora', example: 'Deyimleri bilmek günlük konuşmaları çok daha doğal kılar.', level: 'B2' },
      { word: 'ilerleme kaydetmek', uzbek: 'ilgarilash, rivojlanish', example: 'Her gün bir makale okuyarak kısa sürede büyük ilerleme kaydetti.', level: 'B2' },
      { word: 'bağlam', uzbek: 'kontekst, matn mazmuni', example: 'Kelimenin anlamını cümlenin bağlamından tahmin edebiliriz.', level: 'C1' },
      { word: 'yansıtmak', uzbek: 'aks ettirmoq', example: 'Her dil o toplumun tarihini ve yaşam biçimini yansıtır.', level: 'B2' },
      { word: 'şart', uzbek: 'shart, zarur', example: 'Dil öğrenmek için mükemmel bir hafızaya sahip olmak şart değildir.', level: 'B1' }
    ],
    quiz: [
      {
        question: 'İki dilli bireylerde hangi zihinsel beceri özellikle gelişir?',
        options: ['Sadece hızlı koşma', 'Dikkat kontrolü ve problem çözme', 'Görme mesafesi', 'Uyku süresi'],
        correctIndex: 1,
        explanation: 'Diller arasında sürekli seçim yapmak yürütücü işlevleri ve dikkati güçlendirir.'
      },
      {
        question: 'Yeni kelimeleri öğrenmenin en etkili yolu hangisidir?',
        options: ['Tek başına liste ezberlemek', 'Hikâye ve makalelerle bağlam içinde görmek', 'Hiç yüksek sesle okumamak', 'Anlamlarına bakmamak'],
        correctIndex: 1,
        explanation: 'Kelimeyi anlamlı bir metin içinde görmek hatırlamayı ve doğru kullanımı artırır.'
      },
      {
        question: 'Türkçe ve Özbekçe arasındaki ilişki nasıl tanımlanır?',
        options: ['Birbirinden tamamen ilgisiz diller', 'Ortak köklere sahip akraba diller', 'Yapay diller', 'Ölü diller'],
        correctIndex: 1,
        explanation: 'Her iki dil de Türk dil ailesine mensup yakın akraba dillerdir.'
      },
      {
        question: 'Dil öğrenirken yapılan hatalar nasıl değerlendirilmelidir?',
        options: ['Hemen vazgeçme sebebi', 'Öğrenme sürecinin doğal bir parçası', 'Büyük bir eksiklik', 'Gizlenmesi gereken bir durum'],
        correctIndex: 1,
        explanation: 'Hatalar beynin doğru dil bilgisini ve kullanımı keşfetmesine yardımcı olur.'
      },
      {
        question: 'Yetişkinler yeni bir dil öğrenebilir mi?',
        options: ['Hayır, imkânsızdır', 'Evet, düzenli okuma ve merakla her yaşta öğrenilebilir', 'Sadece kış aylarında', 'Yalnızca matematikçiler'],
        correctIndex: 1,
        explanation: 'Nöroplastisite sayesinde beyin yaşam boyu yeni diller öğrenmeye açıktır.'
      }
    ]
  }
];
