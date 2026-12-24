import type { Article, ChapterId } from '../types/book';
import { BOOK_ASSETS } from './assets';

export interface MagazineTheme {
  badgeLabel: string;
  primaryHex: string;
  secondaryHex: string;
}

export interface InfographicPin {
  number: number;
  x: number;
  y: number;
  title: string;
  text: string;
  badge?: string;
}

export interface GalleryPhoto {
  src: string;
  caption: string;
}

export interface ArticleVisualSpec {
  /** Strictly topic-matched primary real photograph. */
  heroImage?: string;
  /** Accurate caption describing the ACTUAL contents of heroImage. */
  heroCaption?: string;
  /** Optional strictly DIFFERENT secondary real photograph. */
  secondaryImage?: string;
  secondaryCaption?: string;
  /** Optional strictly DIFFERENT tertiary real photograph. */
  tertiaryImage?: string;
  tertiaryCaption?: string;
  /** Full multi-photo gallery (1–4 unique, strictly topic-relevant real photos per article). */
  gallery: GalleryPhoto[];
  /** Title for editorial reference notes / plate heading. */
  infographicTitle: string;
  infographicSubtitle: string;
  pins: InfographicPin[];
  theme: MagazineTheme;
  extraNote?: {
    title: string;
    body: string;
  };
}

export const CHAPTER_MAGAZINE_THEMES: Record<ChapterId, MagazineTheme> = {
  'doga-ve-evren': { badgeLabel: 'Doğa ve Evren', primaryHex: '#0F5EA8', secondaryHex: '#F2B705' },
  'hayvanlar-dunyasi': { badgeLabel: 'Hayvanlar Dünyası', primaryHex: '#1F6E42', secondaryHex: '#2596D1' },
  'bilim-ve-teknoloji': { badgeLabel: 'Bilim ve Teknoloji', primaryHex: '#163A70', secondaryHex: '#D9A520' },
  'insan-ve-psikoloji': { badgeLabel: 'İnsan ve Psikoloji', primaryHex: '#22366B', secondaryHex: '#D4A024' },
  'tarih-ve-kultur': { badgeLabel: 'Tarih ve Kültür', primaryHex: '#7A3E1D', secondaryHex: '#C28A28' },
  'gunluk-yasam': { badgeLabel: 'Günlük Yaşam', primaryHex: '#8C2F1C', secondaryHex: '#1E6E78' },
  'ilginc-bilgiler': { badgeLabel: 'İlginç Bilgiler', primaryHex: '#B02E5C', secondaryHex: '#236480' },
};

interface VerifiedPhotoEntry {
  heroImage: string;
  heroCaption: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  tertiaryImage?: string;
  tertiaryCaption?: string;
  quaternaryImage?: string;
  quaternaryCaption?: string;
}

/**
 * COMPLETE 50/50 MULTI-PHOTO VERIFIED TABLE:
 * Flagship and closely related articles carry 2–4 distinct, visually authentic real photographs
 * with truthful Turkish captions so every spread looks richly illustrated like a print magazine.
 */
const VERIFIED_PHOTOS: Record<string, VerifiedPhotoEntry> = {
  // Chapter 1: Doğa ve Evren
  rainbow: {
    heroImage: BOOK_ASSETS.rainbowHero,
    heroCaption: 'Yağmur sonrasında yeşil dağ vadisi üzerinde belirgin bir çift gökkuşağı yayı.',
    secondaryImage: BOOK_ASSETS.rainbowDiagram,
    secondaryCaption: 'Beyaz güneş ışığının küresel bir su damlası içinde kırılıp tayf renklerine ayrılışının görselleştirilmesi.',
    tertiaryImage: BOOK_ASSETS.rainbowCloudsSky,
    tertiaryCaption: 'Alacakaranlıkta kutup stratosferinde ışıldayan sedefli gökkuşağı bulutları.',
    quaternaryImage: BOOK_ASSETS.natureCosmos,
    quaternaryCaption: 'Sisli dağ silsilesi üzerinde gün ışığıyla ortaya çıkan geniş gökkuşağı kemeri.',
  },
  'sky-scattering': {
    heroImage: BOOK_ASSETS.blueSky,
    heroCaption: 'Açık ve güneşli bir günde kısa dalga boylu mavi ışığın saçılmasıyla mavi görünen gökyüzü.',
    secondaryImage: BOOK_ASSETS.scienceSpace,
    secondaryCaption: 'Cam prizmadan geçen gün ışığının farklı dalga boylarına ayrılarak renk tayfını oluşturması.',
    tertiaryImage: BOOK_ASSETS.deepSpaceNebula,
    tertiaryCaption: 'Atmosferin bittiği yörünge sınırında mavi ince tabakanın ardından başlayan karanlık uzay.',
    quaternaryImage: BOOK_ASSETS.rainbowCloudsSky,
    quaternaryCaption: 'Üst atmosfer katmanlarında güneş ışığının oluşturduğu renkli ışık kırılmaları.',
  },
  lightning: {
    heroImage: BOOK_ASSETS.lightningStorm,
    heroCaption: 'Yoğun fırtına bulutları ile yeryüzü arasında gerçekleşen güçlü elektrik boşalması (şimşek).',
    secondaryImage: BOOK_ASSETS.blueSky,
    secondaryCaption: 'Fırtına öncesi ve sonrası atmosferde hızla değişen bulut katmanları.',
  },
  snowflake: {
    heroImage: BOOK_ASSETS.snowflakeMacro,
    heroCaption: 'Altıgen kristal simetrisini açıkça gösteren doğal bir kar tanesinin yakın çekimi.',
    secondaryImage: BOOK_ASSETS.iceFloatingWater,
    secondaryCaption: 'Donma sırasında düzenli kristal yapı kuran suyun doğadaki dev buz kütlesi hâli.',
  },
  volcano: {
    heroImage: BOOK_ASSETS.volcanoEruption,
    heroCaption: 'Aktif bir yanardağ patlamasında kraterden yükselen duman, kül bulutu ve akan akkor lav.',
    secondaryImage: BOOK_ASSETS.volcanoLavaCoast,
    secondaryCaption: 'Okyanus kıyısında soğuyan altıgen bazalt sütunları ve denize ulaşan akkor lav akıntıları.',
    tertiaryImage: BOOK_ASSETS.earthquakeFault,
    tertiaryCaption: 'Yer kabuğu gerilimlerinin şekillendirdiği jeolojik fay hatları ve kayaç katmanları.',
  },
  earthquake: {
    heroImage: BOOK_ASSETS.earthquakeFault,
    heroCaption: 'Yer kabuğu hareketleri sonucu kayaç katmanları boyunca belirginleşen tektonik fay hattının havadan görünümü.',
    secondaryImage: BOOK_ASSETS.volcanoLavaCoast,
    secondaryCaption: 'Levha sınırlarında oluşan volkanik kayaç yapıları ve kırıklı kıyı topografyası.',
  },
  'deep-ocean': {
    heroImage: BOOK_ASSETS.deepOcean,
    heroCaption: 'Derinleştikçe güneş ışığının sönümlendiği karanlık açık okyanus sularının su altı görünümü.',
    secondaryImage: BOOK_ASSETS.dolphinPod,
    secondaryCaption: 'Güneş ışığının ulaştığı üst okyanus katmanlarında hareket eden deniz memelileri.',
    tertiaryImage: BOOK_ASSETS.octopusReef,
    tertiaryCaption: 'Deniz tabanındaki mercan kayalıklarına uyum sağlamış derin su canlılarından ahtapot.',
  },
  aurora: {
    heroImage: BOOK_ASSETS.auroraBorealis,
    heroCaption: 'Yüklü güneş parçacıklarının kutup atmosferiyle etkileşimi sonucu gece gökyüzünde oluşan kutup ışıkları.',
    secondaryImage: BOOK_ASSETS.rainbowCloudsSky,
    secondaryCaption: 'Kutup enlemlerinde soğuk stratosfer tabakasında görülen nadir sedefli ışık bulutları.',
    tertiaryImage: BOOK_ASSETS.deepSpaceNebula,
    tertiaryCaption: 'Dünya atmosferinin uzay boşluğu ve güneş rüzgârlarıyla buluştuğu üst katman.',
  },

  // Chapter 2: Hayvanlar Dünyası
  'cat-dream': {
    heroImage: BOOK_ASSETS.catDream,
    heroCaption: 'Derin dinlenme ve REM uykusu hâlindeki bir ev kedisinin huzurlu anı.',
    secondaryImage: BOOK_ASSETS.catSleepingSunbeam,
    secondaryCaption: 'Gün ışığı alan pencere kenarında yumuşak mavi battaniye üzerinde kıvrılıp uyuyan tekir kedi.',
    tertiaryImage: BOOK_ASSETS.peacefulSleepBedroom,
    tertiaryCaption: 'Uyku düzeni ve sakin ortamın tüm memelilerde dinlenme kalitesine etkisi.',
  },
  octopus: {
    heroImage: BOOK_ASSETS.octopusReef,
    heroCaption: 'Deniz tabanındaki mercan kayalıkları arasında kollarıyla hareket eden ahtapot.',
    secondaryImage: BOOK_ASSETS.deepOcean,
    secondaryCaption: 'Işığın azaldığı ve kamuflajın hayati önem taşıdığı derin deniz ortamı.',
  },
  honeybee: {
    heroImage: BOOK_ASSETS.honeybeeComb,
    heroCaption: 'Bal peteğinin altıgen gözleri üzerinde nektar ve bal işleyen bal arısı.',
    secondaryImage: BOOK_ASSETS.honeyJar,
    secondaryCaption: 'Binlerce çiçek nektarının kovan içinde yoğunlaştırılmasıyla elde edilen doğal bal.',
  },
  dolphin: {
    heroImage: BOOK_ASSETS.dolphinPod,
    heroCaption: 'Açık deniz yüzeyinde bir arada hareket eden yunus sürüsü.',
    secondaryImage: BOOK_ASSETS.deepOcean,
    secondaryCaption: 'Yunusların ses dalgalarıyla yön bulduğu berrak açık okyanus suları.',
  },
  ants: {
    heroImage: BOOK_ASSETS.antsColony,
    heroCaption: 'Yosunlu orman dalı boyunca yaprak parçaları taşıyarak düzenli bir hat hâlinde ilerleyen işçi karıncalar.',
    secondaryImage: BOOK_ASSETS.ancientTree,
    secondaryCaption: 'Karınca kolonilerinin doğal yaşam alanı olan geniş köklü orman ağaçları.',
  },
  owl: {
    heroImage: BOOK_ASSETS.owlFlight,
    heroCaption: 'Alacakaranlıkta geniş kanatlarıyla sessizce süzülen bir baykuş.',
    secondaryImage: BOOK_ASSETS.animalsWildlife,
    secondaryCaption: 'Yosunlu meşe dalı üzerinde çevresini keskin duyularıyla gözlemleyen bir peçeli baykuş.',
  },
  chameleon: {
    heroImage: BOOK_ASSETS.chameleonLeaf,
    heroCaption: 'Kıvrık kuyruğu ve pütürlü derisiyle ince bir dal üzerinde dengede duran bukalemun.',
    secondaryImage: BOOK_ASSETS.chameleonEyeMacro,
    secondaryCaption: 'Nemli orman yaprakları arasında bağımsız dönebilen turkuaz gözü ve zümrüt pullarıyla bukalemunun yakın çekimi.',
  },
  migration: {
    heroImage: BOOK_ASSETS.migratingBirdsSky,
    heroCaption: 'Altın rengi gün doğumunda sisli sulak alanlar üzerinde V düzeninde uçan göçmen kuş sürüsü.',
    secondaryImage: BOOK_ASSETS.flamingoLagoon,
    secondaryCaption: 'Mevsimsel olarak geniş sulak alanlar ve sığ lagünler arasında konaklayan kuş toplulukları.',
  },

  // Chapter 3: Bilim ve Teknoloji
  brain: {
    heroImage: BOOK_ASSETS.aiNeural,
    heroCaption: 'İnsan beyninin sinir ağı yapısını ve nöronlar arası elektriksel iletişimi temsil eden görsel.',
    secondaryImage: BOOK_ASSETS.brainNeuronsMacro,
    secondaryCaption: 'Canlı sinir hücreleri arasında altın ve turkuaz renkli elektriksel sinyallerin sinaptik iletimi.',
    tertiaryImage: BOOK_ASSETS.brainMriScan,
    tertiaryCaption: 'Hipokampus ve korteks bölgelerini belirgin biçimde gösteren yarı saydam üç boyutlu beyin kesiti.',
    quaternaryImage: BOOK_ASSETS.brainLearningDesk,
    quaternaryCaption: 'Gün ışığında anatomi kitabı ve not defteriyle sürdürülen öğrenme ve nöroplastisite ortamı.',
  },
  'ai-network': {
    heroImage: BOOK_ASSETS.aiProcessorGlow,
    heroCaption: 'Modern yapay zekâ hesaplamalarını yürüten yüksek yoğunluklu silikon mikroişlemci yongasının makro görünümü.',
    secondaryImage: BOOK_ASSETS.aiNeural,
    secondaryCaption: 'Yapay sinir ağlarının birbirine bağlı düğüm katmanlarını simgeleyen görsel.',
  },
  'internet-packets': {
    heroImage: BOOK_ASSETS.fiberOpticInternet,
    heroCaption: 'Küresel internet verilerini ışık darbeleriyle taşıyan cam fiber optik kabloların yakın çekimi.',
    secondaryImage: BOOK_ASSETS.smartphoneRadioTower,
    secondaryCaption: 'Kablosuz ağlar üzerinden veri paketlerini dağıtan iletişim aktarım kulesi.',
  },
  robotics: {
    heroImage: BOOK_ASSETS.modernRobotLab,
    heroCaption: 'Gün ışığı alan araştırma atölyesinde hassas hareketler gerçekleştiren eklemli robotik kol.',
    secondaryImage: BOOK_ASSETS.aiProcessorGlow,
    secondaryCaption: 'Robotik kontrol sistemlerine karar gücü sağlayan gelişmiş mikroişlemci mimarisi.',
  },
  'space-silence': {
    heroImage: BOOK_ASSETS.deepSpaceNebula,
    heroCaption: 'Dünya’nın ince mavi atmosferi ve hemen ardında ses dalgalarının yayılamadığı sessiz uzay boşluğu.',
    secondaryImage: BOOK_ASSETS.spaceStation,
    secondaryCaption: 'Sessiz yörüngede görev yapan Uluslararası Uzay İstasyonu.',
  },
  'solar-energy': {
    heroImage: BOOK_ASSETS.solarDesert,
    heroCaption: 'Güneş ışığını doğrudan elektrik enerjisine dönüştüren fotovoltaik güneş paneli dizileri.',
    secondaryImage: BOOK_ASSETS.vintageLightbulbCoil,
    secondaryCaption: 'Üretilen elektrik enerjisinin aydınlatma ve günlük aygıtlarda kullanımı.',
  },
  'electricity-history': {
    heroImage: BOOK_ASSETS.vintageLightbulbCoil,
    heroCaption: 'Bakır indüksiyon bobinleri yanında parlayan klasik filamanlı ampul düzeneği.',
    secondaryImage: BOOK_ASSETS.solarDesert,
    secondaryCaption: 'Günümüzde temiz güneş panelleriyle sürdürülen küresel elektrik üretimi.',
  },
  'smartphone-waves': {
    heroImage: BOOK_ASSETS.smartphoneRadioTower,
    heroCaption: 'Gün batımında vadilere elektromanyetik iletişim sinyalleri yayan telekomünikasyon aktarım kulesi.',
    secondaryImage: BOOK_ASSETS.fiberOpticInternet,
    secondaryCaption: 'Baz istasyonlarını birbirine bağlayan yüksek hızlı fiber optik veri hatları.',
  },

  // Chapter 4: İnsan ve Psikoloji
  'memory-fade': {
    heroImage: BOOK_ASSETS.memoryJournalFade,
    heroCaption: 'Çalışma masasında üst üste duran eski defterler, solmuş fotoğraflar ve pirinç büyüteç.',
    secondaryImage: BOOK_ASSETS.woodenCardCatalog,
    secondaryCaption: 'Zihnin anıları düzenleyişine benzetilen klasik kütüphane kart arşivi.',
  },
  'sleep-cycle': {
    heroImage: BOOK_ASSETS.peacefulSleepBedroom,
    heroCaption: 'Ay ışığı alan sakin göl manzarasına açılan yüksek pencereli huzurlu uyku odası.',
    secondaryImage: BOOK_ASSETS.starryNightDreams,
    secondaryCaption: 'Gece boyunca sakinleşen doğa ritmi ve sirkadiyen döngü.',
  },
  dreams: {
    heroImage: BOOK_ASSETS.starryNightDreams,
    heroCaption: 'Durgun dağ gölünün yüzeyine yansıyan hilal ve gümüş renkli gece bulutları.',
    secondaryImage: BOOK_ASSETS.peacefulSleepBedroom,
    secondaryCaption: 'Rüyaların görüldüğü derin dinlenme evresine elverişli dingin uyku ortamı.',
  },
  'music-brain': {
    heroImage: BOOK_ASSETS.violinMusicSunlight,
    heroCaption: 'Altın rengi güneş ışığı altında eski nota yapraklarının üzerinde duran klasik keman ve yayı.',
    secondaryImage: BOOK_ASSETS.womanHeadphonesMusic,
    secondaryCaption: 'Gün ışığı alan sakin bir odada kulaklıkla müzik dinleyip zihinsel rahatlama yaşayan okur.',
    tertiaryImage: BOOK_ASSETS.pianoGuitarStudio,
    tertiaryCaption: 'Müzik atölyesinde bir arada duran akustik gitar, klasik keman, piyano tuşları ve metronom.',
    quaternaryImage: BOOK_ASSETS.aiNeural,
    quaternaryCaption: 'Ritim ve melodinin beyin bölgeleri arasında kurduğu yoğun sinirsel etkileşim.',
  },
  'memory-library': {
    heroImage: BOOK_ASSETS.woodenCardCatalog,
    heroCaption: 'Pirinç kulplu çekmeceleriyle düzenli bilgi arşivlemeyi simgeleyen klasik meşe kütüphane kart kataloğu.',
    secondaryImage: BOOK_ASSETS.ancientLibrary,
    secondaryCaption: 'Yüzyılların birikimini raflarında koruyan görkemli tarihî kütüphane salonu.',
  },
  laughter: {
    heroImage: BOOK_ASSETS.joyfulLaughterFriends,
    heroCaption: 'Güneşli bir açık hava masasında neşeyle gülerek sohbet eden arkadaşlar.',
  },
  'habit-loop': {
    heroImage: BOOK_ASSETS.morningHabitDesk,
    heroCaption: 'Sabah ışığında açık plan defteri, kalem, bitki ve sıcak fincanla kurulmuş düzenli çalışma rutini.',
    secondaryImage: BOOK_ASSETS.coffeeBeansCup,
    secondaryCaption: 'Günlük rutinlerin başlangıç işareti olarak sıkça eşlik eden sıcak sabah kahvesi.',
  },
  'language-brain': {
    heroImage: BOOK_ASSETS.multilingualBooksDesk,
    heroCaption: 'Farklı dillerden sözlükler, dünya edebiyatı ciltleri, not kartları ve pirinç yerküre.',
    secondaryImage: BOOK_ASSETS.ancientLibrary,
    secondaryCaption: 'Çok dilli yazılı kültürün saklandığı zengin arşiv ve kitap rafları.',
  },

  // Chapter 5: Tarih ve Kültür
  'paper-history': {
    heroImage: BOOK_ASSETS.humanMind,
    heroCaption: 'Doğal lif dokulu açık bir kitap sayfası, pirinç dolma kalem ve çalışma masası.',
    secondaryImage: BOOK_ASSETS.cuneiformClayTablet,
    secondaryCaption: 'Kâğıt öncesinde bilginin kaydedildiği antik Mezopotamya kil tableti.',
  },
  'library-archive': {
    heroImage: BOOK_ASSETS.ancientLibrary,
    heroCaption: 'Rafları ciltli eserlerle dolu tarihî bir kütüphane salonunun görünümü.',
    secondaryImage: BOOK_ASSETS.woodenCardCatalog,
    secondaryCaption: 'Büyük arşivlerde eserlere hızla erişmeyi sağlayan ahşap kart kataloğu sistemi.',
  },
  'turkish-coffee': {
    heroImage: BOOK_ASSETS.turkishCoffee,
    heroCaption: 'Geleneksel sunumuyla bol köpüklü Türk kahvesi fincanı.',
    secondaryImage: BOOK_ASSETS.historyCulture,
    secondaryCaption: 'Tarihî taş mekânda bakır cezve, altın yaldızlı porselen fincan, su ve lokum eşliğinde Türk kahvesi.',
    tertiaryImage: BOOK_ASSETS.coffeeBeansCup,
    tertiaryCaption: 'İnce öğütülmeden önce keten örtü üzerine serilmiş taze kavrulmuş kahve çekirdekleri.',
  },
  'sundial-time': {
    heroImage: BOOK_ASSETS.stoneSundialGarden,
    heroCaption: 'Güneşli taş avluda gölge açısıyla zamanı gösteren oymalı kireçtaşı güneş saati.',
    secondaryImage: BOOK_ASSETS.worldClocksGlobe,
    secondaryCaption: 'Güneş saatlerinden küresel mekanik saatlere uzanan zaman ölçümü tarihi.',
  },
  'ancient-city': {
    heroImage: BOOK_ASSETS.ancientCity,
    heroCaption: 'Anadolu platosunda kazılarla ortaya çıkarılmış kerpiç duvarlı Neolitik yerleşim kalıntıları.',
    secondaryImage: BOOK_ASSETS.cuneiformClayTablet,
    secondaryCaption: 'İlk kentlerde ticaret ve yaşam kayıtlarının tutulduğu pişmiş kil tabletler.',
  },
  'maps-compass': {
    heroImage: BOOK_ASSETS.compassMap,
    heroCaption: 'Eski coğrafi harita üzerinde yön tayininde kullanılan klasik pirinç pusula.',
    secondaryImage: BOOK_ASSETS.worldClocksGlobe,
    secondaryCaption: 'Meridyen ve paralellerle dünyayı ölçen klasik pirinç yerküre.',
  },
  'writing-origin': {
    heroImage: BOOK_ASSETS.cuneiformClayTablet,
    heroCaption: 'Keten bez üzerinde duran çivi yazılı antik Mezopotamya kil tableti ve kamış kalem.',
    secondaryImage: BOOK_ASSETS.humanMind,
    secondaryCaption: 'Kil tabletlerden kâğıt sayfalara ve dolma kaleme uzanan yazı kültürü.',
  },

  // Chapter 6: Günlük Yaşam
  'honey-jar': {
    heroImage: BOOK_ASSETS.honeyJar,
    heroCaption: 'Cam kavanozda saklanan doğal altın renkli bal.',
    secondaryImage: BOOK_ASSETS.honeybeeComb,
    secondaryCaption: 'Balın doğal olarak olgunlaştığı altıgen mum petekler ve bal arısı.',
  },
  'onion-tears': {
    heroImage: BOOK_ASSETS.onionKitchen,
    heroCaption: 'Ahşap kesme tahtası üzerinde katmanları belirgin ortadan bölünmüş kırmızı soğan, bütün sarı soğan ve mutfak bıçağı.',
    secondaryImage: BOOK_ASSETS.onionRingsMacro,
    secondaryCaption: 'İnce dilimlenmiş mor soğan halkalarının nem damlacıklı hücresel katman yapısı.',
  },
  'soap-molecule': {
    heroImage: BOOK_ASSETS.soapBubbles,
    heroCaption: 'Doğal taş yüzey üzerinde su damlalarıyla bir arada duran saydam sabun köpükleri.',
    secondaryImage: BOOK_ASSETS.soapFoamMacro,
    secondaryCaption: 'Gün ışığında saydam su damlasını saran yanardöner mikro sabun baloncukları.',
  },
  'ice-floating': {
    heroImage: BOOK_ASSETS.iceFloatingWater,
    heroCaption: 'Arktik sularda su yüzeyinin üzerinde ve altında belirgin biçimde yüzen doğal buz kütlesi.',
    secondaryImage: BOOK_ASSETS.snowflakeMacro,
    secondaryCaption: 'Su moleküllerinin donarken oluşturduğu geniş hacimli altıgen kristal kafes.',
  },
  'caffeine-adenosine': {
    heroImage: BOOK_ASSETS.coffeeBeansCup,
    heroCaption: 'Keten örtü üzerine yayılmış taze kavrulmuş kahve çekirdekleri ve dumanı tüten sıcak kahve fincanı.',
    secondaryImage: BOOK_ASSETS.turkishCoffee,
    secondaryCaption: 'Koyu kıvamlı geleneksel sunumuyla bol köpüklü kahve fincanı.',
  },
  'fridge-cool': {
    heroImage: BOOK_ASSETS.freshProduceFridge,
    heroCaption: 'Cam raflarında süt, taze yeşillikler, domates ve narenciye düzenli biçimde soğutulan buzdolabı.',
  },
  glassmaking: {
    heroImage: BOOK_ASSETS.glassBlowerHero,
    heroCaption: 'Sıcak fırın önünde üfleme çubuğuyla kor hâlindeki erimiş camı şekillendiren usta.',
    secondaryImage: BOOK_ASSETS.glassVaseInset,
    secondaryCaption: 'Taş kaide üzerinde el işçiliğiyle süslenmiş kobalt mavisi ve altın varaklı cam vazo.',
    tertiaryImage: BOOK_ASSETS.glassBottlesStudio,
    tertiaryCaption: 'Gün ışığında farklı renklerdeki laboratuvar şişeleri ve üfleme cam kaplar.',
  },

  // Chapter 7: İlginç Bilgiler
  flamingo: {
    heroImage: BOOK_ASSETS.flamingoLagoon,
    heroCaption: 'Gün batımında sığ lagün sularında ilerleyen pembe tüylü flamingo sürüsü.',
    secondaryImage: BOOK_ASSETS.flamingoCloseupPortrait,
    secondaryCaption: 'Altın ışıkta ayna gibi durgun turkuaz suda zarif boyunlu iki pembe flamingonun yakın görünümü.',
    tertiaryImage: BOOK_ASSETS.migratingBirdsSky,
    tertiaryCaption: 'Mevsim geçişlerinde sulak alanlar arasında göç eden kuş sürüleri.',
  },
  'ancient-tree': {
    heroImage: BOOK_ASSETS.ancientTree,
    heroCaption: 'Geniş gövdesi ve derin kök yapısıyla uzun ömürlü kadim bir ağaç.',
    secondaryImage: BOOK_ASSETS.antsColony,
    secondaryCaption: 'Kadim ağaçların gövde ve dallarında yaşam süren orman ekosistemi.',
  },
  'space-station': {
    heroImage: BOOK_ASSETS.spaceStation,
    heroCaption: 'Dünya yörüngesinde görev yapan Uluslararası Uzay İstasyonu’nun uzay boşluğundaki görünümü.',
    secondaryImage: BOOK_ASSETS.deepSpaceNebula,
    secondaryCaption: 'İstasyondan görülen Dünya’nın mavi atmosfer kuşağı ve yıldızlı karanlık uzay.',
  },
  'time-zones': {
    heroImage: BOOK_ASSETS.worldClocksGlobe,
    heroCaption: 'Farklı şehirlerin yerel saatlerini gösteren pirinç duvar saatleriyle çevrili antik yerküre.',
    secondaryImage: BOOK_ASSETS.stoneSundialGarden,
    secondaryCaption: 'Yerel güneş zamanının ilk ölçüm aracı olan oymalı taş güneş saati.',
    tertiaryImage: BOOK_ASSETS.compassMap,
    tertiaryCaption: 'Boylam ve yön hesabında kullanılan klasik harita ve pirinç pusula.',
  },
};

const SPECIAL_PINS: Partial<
  Record<
    string,
    {
      infographicTitle: string;
      infographicSubtitle: string;
      pins: InfographicPin[];
      extraNote?: { title: string; body: string };
    }
  >
> = {
  rainbow: {
    infographicTitle: 'Gökyüzündeki Renkler',
    infographicSubtitle: 'Yağmur damlaları ışığı nasıl kırar ve gökkuşağını nasıl oluşturur?',
    pins: [
      { number: 1, x: 24, y: 62, title: 'Gözlemci Konumu', text: 'Gökkuşağını görebilmek için Güneş mutlaka gözlemcinin arkasında olmalıdır.' },
      { number: 2, x: 50, y: 20, title: 'Su Kaynağı', text: 'Gökkuşağı yağmur, sis veya pus içindeki küresel su damlacıklarıyla oluşur.' },
      { number: 3, x: 38, y: 44, title: 'Kırmızı (42°)', text: 'En uzun dalga boyuna sahip kırmızı ışık damladan yaklaşık 42 derecelik açıyla çıkar.' },
      { number: 4, x: 45, y: 52, title: 'Mor (40°)', text: 'En kısa dalga boyuna sahip mor ışık yaklaşık 40 derecelik açıyla ayrılır.' },
      { number: 5, x: 58, y: 40, title: 'İç Yansıma', text: 'Işık damla içine girdikten sonra arka yüzeyden yansıyarak geri döner.' },
      { number: 6, x: 70, y: 60, title: 'Yedi Renk', text: 'Renkler kırmızıdan mora doğru dalga boylarına göre düzenli sıralanır.' },
    ],
    extraNote: {
      title: 'Gökkuşağı Bulutları',
      body: 'Kutup stratosfer bulutları çok soğuk havalarda gün ışığını kırarak büyüleyici bir inci parlaklığı oluşturur.',
    },
  },
  aurora: {
    infographicTitle: 'Kutup Işıklarının Fiziği',
    infographicSubtitle: 'Güneş rüzgârı ile Dünya atmosferinin ışıklı buluşması.',
    pins: [
      { number: 1, x: 22, y: 38, title: 'Güneş Rüzgârı', text: 'Güneş’ten kopan yüklü parçacıklar uzay boşluğunda hızla Dünya’ya ulaşır.' },
      { number: 2, x: 48, y: 28, title: 'Manyetik Kalkan', text: 'Dünya’nın manyetik alanı bu parçacıkları kutup bölgelerine doğru yönlendirir.' },
      { number: 3, x: 70, y: 44, title: 'Yeşil ve Mor Işık', text: 'Oksijen yeşil ve kırmızı, azot molekülleri ise mor ve mavi ışık saçar.' },
      { number: 4, x: 52, y: 74, title: 'Atmosfer Yüksekliği', text: 'Işıma genellikle yerden 100 ila 300 kilometre yükseklikteki katmanlarda gerçekleşir.' },
    ],
  },
  volcano: {
    infographicTitle: 'Yanardağın Anatomisi',
    infographicSubtitle: 'Yerin derinliklerinden yüzeye yükselen magma ve lav katmanları.',
    pins: [
      { number: 1, x: 50, y: 78, title: 'Magma Basıncı', text: 'Yerin derinliklerinde erimiş kayaçlar gaz basıncıyla yukarı doğru zorlanır.' },
      { number: 2, x: 49, y: 52, title: 'Krater Ağzı', text: 'Sıcaklık 1.100 °C’yi aşan magma, yüzeye çıktığında lav adını alır.' },
      { number: 3, x: 68, y: 68, title: 'Lav Akıntısı', text: 'Soğuyan lav katmanları zamanla yeni bazalt kayalar ve verimli topraklar oluşturur.' },
      { number: 4, x: 42, y: 26, title: 'Kül Bulutu', text: 'Yüksek basınçlı gazlar ince kül tanelerini kilometrelerce gökyüzüne taşır.' },
    ],
  },
  octopus: {
    infographicTitle: 'Ahtapotun Anatomisi',
    infographicSubtitle: 'Üç kalbi ve mavi kanıyla denizlerin en dikkat çekici omurgasızı.',
    pins: [
      { number: 1, x: 40, y: 24, title: 'Üç Kalp', text: 'İki kalp solungaçlara, üçüncü kalp ise tüm vücuda bakır bazlı mavi kan pompalar.' },
      { number: 2, x: 24, y: 60, title: 'Akıllı Kollar', text: 'Nöronların üçte ikisi kollarda bulunur; her kol dokunup tat alabilir.' },
      { number: 3, x: 68, y: 54, title: 'Anında Kamuflaj', text: 'Deri altındaki kromatofor hücreleri saniyeler içinde renk ve desen değiştirir.' },
      { number: 4, x: 50, y: 78, title: 'Vantuz Gücü', text: 'Her vantuz bağımsız hareket ederek kaygan yüzeylere sıkıca tutunur.' },
    ],
  },
  'turkish-coffee': {
    infographicTitle: 'Türk Kahvesi Geleneği',
    infographicSubtitle: 'Bakır cezvede ağır pişirme ve beş yüz yıllık sohbet kültürü.',
    pins: [
      { number: 1, x: 40, y: 58, title: 'İnce Öğütüm ve Köpük', text: 'Pudra inceliğindeki kahve yavaş ısıda pişerken yoğun ve aromatik köpük verir.' },
      { number: 2, x: 64, y: 50, title: 'Bakır Cezve', text: 'Bakır ısıyı eşit dağıtarak kahve çekirdeğinin tüm kokusunu açığa çıkarır.' },
      { number: 3, x: 78, y: 76, title: 'İkram Geleneği', text: 'Kahvenin yanında sunulan su ve lokum, damak tadını tazeleyen zarif bir adettir.' },
      { number: 4, x: 43, y: 34, title: 'UNESCO Mirası', text: '2013 yılında İnsanlığın Somut Olmayan Kültürel Mirası listesine kaydedildi.' },
    ],
  },
  glassmaking: {
    infographicTitle: 'Üretim Aşamaları',
    infographicSubtitle: 'Doğal hammaddeden saydam cama uzanan yüksek ısılı dönüşüm.',
    pins: [
      { number: 1, x: 20, y: 40, title: 'Hammadde Hazırlığı', text: 'Silis kumu, soda külü, kireç taşı ve feldspat belirli oranlarda karıştırılır.' },
      { number: 2, x: 42, y: 40, title: 'Eritme', text: 'Karışım dev fırınlarda yaklaşık 1.500 °C sıcaklıkta homojen sıvıya dönüşür.' },
      { number: 3, x: 65, y: 40, title: 'Şekillendirme', text: 'Erimiş cam üfleme çubuğu, kalıp veya yüzdürme yöntemiyle biçimlendirilir.' },
      { number: 4, x: 86, y: 40, title: 'Soğutma', text: 'İç gerilimi önlemek için cam kontrollü olarak yavaşça soğutulup tavlanır.' },
    ],
    extraNote: {
      title: 'Geri Dönüşüm',
      body: 'Cam, kalitesini ve saflığını hiç kaybetmeden %100 oranında sonsuz kez geri dönüştürülebilir.',
    },
  },
};

function buildDefaultPins(article: Article): InfographicPin[] {
  const s1 = article.sections[0]?.heading ?? 'Giriş';
  const s2 = article.sections[1]?.heading ?? 'Temel Mekanizma';
  const s3 = article.sections[2]?.heading ?? 'Örnekler ve Etki';

  return [
    { number: 1, x: 22, y: 34, title: s1, text: article.didYouKnow[0] ?? article.subtitle },
    { number: 2, x: 52, y: 26, title: s2, text: article.didYouKnow[1] ?? article.quote },
    { number: 3, x: 74, y: 54, title: s3, text: article.didYouKnow[2] ?? article.subtitle },
    { number: 4, x: 34, y: 70, title: 'Öne Çıkan Görüş', text: article.quote },
  ];
}

export function getArticleVisualSpec(article: Article): ArticleVisualSpec {
  const theme = CHAPTER_MAGAZINE_THEMES[article.chapterId];
  const verified = VERIFIED_PHOTOS[article.visualKey];
  const special = SPECIAL_PINS[article.visualKey];

  const gallery: GalleryPhoto[] = [];
  if (verified) {
    const seen = new Set<string>();
    const add = (src?: string, caption?: string) => {
      if (src && caption && !seen.has(src)) {
        seen.add(src);
        gallery.push({ src, caption });
      }
    };
    add(verified.heroImage, verified.heroCaption);
    add(verified.secondaryImage, verified.secondaryCaption);
    add(verified.tertiaryImage, verified.tertiaryCaption);
    add(verified.quaternaryImage, verified.quaternaryCaption);
  }

  return {
    heroImage: gallery[0]?.src,
    heroCaption: gallery[0]?.caption,
    secondaryImage: gallery[1]?.src,
    secondaryCaption: gallery[1]?.caption,
    tertiaryImage: gallery[2]?.src,
    tertiaryCaption: gallery[2]?.caption,
    gallery,
    infographicTitle: special?.infographicTitle ?? article.title,
    infographicSubtitle: special?.infographicSubtitle ?? article.subtitle,
    pins: special?.pins ?? buildDefaultPins(article),
    extraNote: special?.extraNote,
    theme,
  };
}
