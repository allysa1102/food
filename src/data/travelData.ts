export type RegionCategory = '全部' | '古都禪寺' | '現代建築' | '山林溫泉' | '海島藝術';
export type CulinaryCategory = '全部' | '懷石料理' | '手打蕎麥' | '茶菓與精進';
export type SeasonTag = '四季皆宜' | '春' | '夏' | '秋' | '冬';
export type ItineraryDay = 'Day 1' | 'Day 2' | 'Day 3' | '待定';

export interface Destination {
  id: string;
  index: string;
  name: string;
  japaneseName: string;
  prefecture: string;
  regionLabel: string;
  category: Exclude<RegionCategory, '全部'> | Exclude<CulinaryCategory, '全部'>;
  kind?: 'place' | 'culinary';
  bestSeasons: Exclude<SeasonTag, '四季皆宜'>[];
  coordinates: string;
  bestHours: string;
  stayDuration: string;
  access: string;
  reservationNote?: string;
  pairingNote?: string;
  summary: string;
  essay: string[];
  quietNote: string;
  imageUrl?: string;
  imageAspect?: '4/3' | '3/4';
  figureCaption?: string;
  archivalMotif: 'torii' | 'lattice' | 'horizon' | 'mountain' | 'waves';
}

export interface SeasonGuide {
  id: 'spring' | 'summer' | 'autumn' | 'winter';
  kanji: string;
  title: string;
  subtitle: string;
  months: string;
  philosophy: string;
  narrative: string;
  sensory: {
    light: string;
    scent: string;
    sound: string;
    tea: string;
  };
  rhythmAdvice: string;
  recommendedIds: string[];
}

export interface ZenEssay {
  id: string;
  number: string;
  kanji: string;
  title: string;
  subtitle: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  marginNoteTitle: string;
  marginNoteBody: string;
}

export interface EtiquetteGroup {
  number: string;
  title: string;
  japaneseTitle: string;
  items: {
    term: string;
    detail: string;
  }[];
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'kyoto-daitokuji',
    index: '01',
    name: '紫野大德寺塔頭群',
    japaneseName: '大徳寺 塔頭',
    prefecture: '京都府',
    regionLabel: '京都 · 北區',
    category: '古都禪寺',
    bestSeasons: ['春', '夏', '秋', '冬'],
    coordinates: '35.0439° N, 135.7460° E',
    bestHours: '09:00–10:30（開門初時最靜）',
    stayDuration: '半日 · 約 3 小時',
    access: '京都市營巴士至「大德寺前」步行 5 分鐘',
    summary: '避開主寺參道人潮，走入高桐院與大仙院的枯山水與青苔緣側，體會枯淡幽玄的禪門時間。',
    essay: [
      '大德寺並非單一座寺院，而是由二十餘座塔頭組成的禪意聚落。穿過高大的三門後，石板路在松影與土塀之間緩慢延伸，城市的車聲迅速退居背景。',
      '坐在大仙院或龍源院的杉木緣側上，視線被屋簷壓低，只餘下白砂耙出的水紋與青苔覆蓋的景石。日本庭園中的「間」在此成為具體的距離：不急於填滿視線，讓風穿過木廊，讓時間以光影移動的速度前進。'
    ],
    quietNote: '塔頭內部多禁止攝影，正是將手機收起、純粹以雙眼記憶光影的難得時刻。入堂前請留意脫鞋處的方向整齊。',
    imageUrl: '/src/assets/images/hero_kyoto_garden_1796722290424.jpg',
    imageAspect: '4/3',
    figureCaption: 'Fig. 01 — 晨霧未散時的杉木緣側、苔庭與枯山水白砂',
    archivalMotif: 'lattice',
  },
  {
    id: 'naoshima-art',
    index: '02',
    name: '直島地中與海岬美術館',
    japaneseName: '直島 · 瀬戸内海',
    prefecture: '香川縣',
    regionLabel: '瀨戶內 · 直島',
    category: '現代建築',
    bestSeasons: ['春', '夏', '秋'],
    coordinates: '34.4589° N, 133.9873° E',
    bestHours: '15:30–17:30（海面斜陽時刻）',
    stayDuration: '全日 · 建議留宿一晚',
    access: 'JR 宇野線至宇野港，轉乘渡輪約 20 分鐘抵達宮浦港',
    summary: '清水混凝土埋入山丘之中，以天窗與幾何開口引入瀨戶內海的潮光，讓建築成為自然光的容器。',
    essay: [
      '建築師安藤忠雄刻意不破壞直島的海岸天際線，將量體深埋於地底，旅人必須沿著光影交錯的坡道下行，才得以與作品相遇。',
      '當混凝土長廊突然開出一扇面向海峽的矩形開口，平靜無波的瀨戶內海與遠方島嶼便成了會呼吸的畫作。黃昏前海面泛起金銅微光，最適合獨自站在轉角處靜聽海潮。'
    ],
    quietNote: '建議避開單日往返的最後一班船潮，留宿本村町家改建的小宿，次日清晨騎單車獨享無人的海岸線。',
    imageUrl: '/src/assets/images/spot_naoshima_architecture_1796722288793.jpg',
    imageAspect: '4/3',
    figureCaption: 'Fig. 02 — 清水混凝土長廊框取的瀨戶內海暮色',
    archivalMotif: 'horizon',
  },
  {
    id: 'kanazawa-teahouse',
    index: '03',
    name: '金澤町家障子茶寮',
    japaneseName: '金沢 · 茶屋街裏',
    prefecture: '石川縣',
    regionLabel: '北陸 · 金澤',
    category: '古都禪寺',
    bestSeasons: ['春', '秋', '冬'],
    coordinates: '36.5725° N, 136.6669° E',
    bestHours: '10:00–11:30 或午後細雨時',
    stayDuration: '1.5 小時 · 靜坐品茶',
    access: '北陸新幹線至金澤站，步行或乘周遊巴士至東山地區',
    summary: '越過主街的繁華，轉入深巷老町家，透過和紙障子的柔光，在黑樂茶碗與炭火微煙裡重尋日常侘寂。',
    essay: [
      '金澤因未受戰火波及，保留了細緻的木格窗（木蟲籠）與深邃的坪庭構造。光線並不直接刺入室內，而是先穿過屋簷、經過庭院苔石反射，最後才透過障子紙漫射在藺草榻榻米上。',
      '在這樣的微暗之中，一只手工捏製的黑樂茶碗顯得格外溫潤。點茶時茶筅輕觸碗壁的細響，與屋外偶爾落下的北陸細雨相互呼應。'
    ],
    quietNote: '進入榻榻米茶室前請著乾淨襪子，避免赤足踩踏藺草，並以雙手捧起茶碗轉動後再飲。',
    imageUrl: '/src/assets/images/spot_kanazawa_teahouse_1796722291014.jpg',
    imageAspect: '4/3',
    figureCaption: 'Fig. 03 — 障子紙透入的柔光與町家木桌上的黑樂抹茶',
    archivalMotif: 'lattice',
  },
  {
    id: 'kurashiki-ryokan',
    index: '04',
    name: '倉敷燒杉白砂靜宿',
    japaneseName: '倉敷 · 坪庭の宿',
    prefecture: '岡山縣',
    regionLabel: '山陽 · 倉敷',
    category: '海島藝術',
    bestSeasons: ['春', '秋', '冬'],
    coordinates: '34.5955° N, 133.7712° E',
    bestHours: '14:00–16:30（午後斜影落庭）',
    stayDuration: '一泊二食 · 靜心旅宿',
    access: 'JR 山陽本線至倉敷站，南口步行 12 分鐘入美觀地區深處',
    summary: '以炭化燒杉板圍塑出的內向庭院，一株楓樹與圓形白砂石紋對話，展現江戶町商建築的節制美感。',
    essay: [
      '倉敷美觀地區的白壁土藏在清晨與日暮後最為迷人。藏身其中的町家旅宿，將外部街道的喧囂隔絕於厚重的漆喰白牆之外，只把天空與微風留給中庭的坪庭。',
      '黑色的燒杉牆面襯托出白砂的潔淨與青楓的脆弱線條。當陽光角度西斜，枝葉的投影在砂紋上緩慢位移，讓人體會建築與自然共同書寫的無聲詩行。'
    ],
    quietNote: '美觀地區清晨 07:00 前運河倒影最為澄澈，建議早起沿柳樹岸邊漫步後再回宿用朝食。',
    imageUrl: '/src/assets/images/spot_kurashiki_ryokan_1796722289436.jpg',
    imageAspect: '4/3',
    figureCaption: 'Fig. 04 — 燒杉木牆、孤楓與同心圓白砂枯山水庭院',
    archivalMotif: 'waves',
  },
  {
    id: 'kumano-forest',
    index: '05',
    name: '熊野古道大門坂杉林',
    japaneseName: '熊野古道 · 大門坂',
    prefecture: '和歌山縣',
    regionLabel: '紀伊半島 · 那智勝浦',
    category: '山林溫泉',
    bestSeasons: ['春', '夏', '秋'],
    coordinates: '33.6673° N, 135.8758° E',
    bestHours: '06:30–08:30（朝霧穿林光束）',
    stayDuration: '半日 · 步行約 2.5 小時',
    access: 'JR 紀勢本線至紀伊勝浦站，轉乘熊野交通巴士至「大門坂」',
    summary: '踏上八百年歷史的苔蘚石階，穿行於樹齡數百年的夫婦杉與巨木林間，感受日本山岳信仰的原始靜謐。',
    essay: [
      '與日本庭園的精雕細琢不同，熊野古道展現的是自然本身的尺度。大門坂保存最完整的古石階兩側，濕潤的青苔包覆著每一塊石棱，巨杉筆直刺入晨霧。',
      '沿著石階緩步上行，呼吸裡滿是杉木樹脂與濕土的氣味。當第一道斜陽穿透樹冠，光柱落在古老參道上，步行本身便成了一場不需要言語的修行。'
    ],
    quietNote: '山區石階多雨濕滑，務必穿著防滑健行鞋，並隨身攜帶折疊雨衣與飲水，保持山林無痕。',
    imageUrl: '/src/assets/images/spot_kumano_forest_1796722290173.jpg',
    imageAspect: '3/4',
    figureCaption: 'Fig. 05 — 晨霧光束落於大門坂千年苔蘚石階',
    archivalMotif: 'mountain',
  },
  {
    id: 'hakone-onsen',
    index: '06',
    name: '箱根強羅山嵐檜木湯',
    japaneseName: '箱根 · 強羅湯宿',
    prefecture: '神奈川縣',
    regionLabel: '關東 · 箱根外輪山',
    category: '山林溫泉',
    bestSeasons: ['秋', '冬', '春'],
    coordinates: '35.2494° N, 139.0485° E',
    bestHours: '05:30–07:00（黎明山嵐初湧）',
    stayDuration: '一泊二食 · 建議連住兩晚',
    access: '小田急浪漫特快至箱根湯本，轉乘登山電車至強羅站',
    summary: '面向箱根連峰的露天檜木湯池，清晨山霧在山谷間流轉，唯有原木芳香與水聲陪伴身心歸零。',
    essay: [
      '日本溫泉文化的核心並非奢華設備，而是「湯治」——讓身體透過溫熱泉水與山嵐空氣重新找回節律。',
      '天未全亮時走入露天湯屋，木料被泉水浸潤散發出淡雅檜香，遠方山脊層疊如水墨淡彩。湯氣與山霧在欄杆外融合，世界在此縮減為溫度與呼吸兩件事。'
    ],
    quietNote: '入池前請於洗浴區徹底沖洗身體，毛巾不可浸入溫泉池水之中；清晨湯屋請保持低語靜默。',
    imageUrl: '/src/assets/images/spot_hakone_onsen_1796722290930.jpg',
    imageAspect: '4/3',
    figureCaption: 'Fig. 06 — 拂曉山嵐與黑石檜木露天湯池',
    archivalMotif: 'mountain',
  },
  {
    id: 'towada-aomori',
    index: '07',
    name: '十和田現代美術館與奧入瀨',
    japaneseName: '十和田 · 奥入瀬渓流',
    prefecture: '青森縣',
    regionLabel: '東北 · 青森',
    category: '現代建築',
    bestSeasons: ['夏', '秋'],
    coordinates: '40.6138° N, 141.2094° E',
    bestHours: '10:00–13:00',
    stayDuration: '全日 · 結合溪流散步',
    access: '東北新幹線至七戶十和田站，轉乘巴士約 40 分鐘',
    summary: '西澤立衛以分散式白色方盒串起街道與藝術，午後再深入奧入瀨溪流的十餘座瀑布與苔岩之間。',
    essay: [
      '十和田市的美術館沒有傳統封閉的巨型建築，而是化整為零，將一座座純白展館散落在綠意草坪上，以玻璃走廊彼此相連。人走在展廳之間，同時也走在城市的日常風景裡。',
      '驅車半小時即可抵達奧入瀨溪流，山毛櫸林篩出沁涼綠意，木道貼著清澈溪水前行，是盛夏避暑與深秋觀楓的雙重靜境。'
    ],
    quietNote: '奧入瀨溪流沿途路段無便利商店，建議於十和田湖畔或出發前備妥輕食與保暖薄外套。',
    archivalMotif: 'horizon',
  },
  {
    id: 'koyasan-shukubo',
    index: '08',
    name: '高野山宿坊與奧之院朝拜',
    japaneseName: '高野山 · 宿坊と奥の院',
    prefecture: '和歌山縣',
    regionLabel: '紀伊 · 高野山',
    category: '古都禪寺',
    bestSeasons: ['春', '夏', '秋', '冬'],
    coordinates: '34.2134° N, 135.5867° E',
    bestHours: '06:00 晨課 · 07:30 奧之院參道',
    stayDuration: '一泊 · 宿坊體驗',
    access: '南海電鐵高野線至極樂橋站，轉乘高野山纜車上山',
    summary: '在海拔九百公尺的山上佛都留宿寺院宿坊，品嚐精進料理、參與黎明阿字觀與護摩晨課。',
    essay: [
      '入夜後的高野山寂靜無聲，宿坊內沒有電視與娛樂設施，只有障子門外松風微響。晚餐的精進料理遵循五味五法，以胡麻豆腐與山菜呈現極簡的滋味。',
      '清晨五點半跟隨僧侶誦經後，漫步前往兩公里長的奧之院參道。數十萬座歷代石塔靜立在千年高野槙巨木之下，令人對時間生出敬畏與平靜。'
    ],
    quietNote: '宿坊門禁通常為晚間 21:00，請於日落前辦理入住，並尊重清晨寺院作息。',
    archivalMotif: 'torii',
  },
  {
    id: 'onomichi-hills',
    index: '09',
    name: '尾道古寺石階與海峽微風',
    japaneseName: '尾道 · 坂の街',
    prefecture: '廣島縣',
    regionLabel: '瀨戶內 · 尾道',
    category: '海島藝術',
    bestSeasons: ['春', '秋'],
    coordinates: '34.4089° N, 133.2049° E',
    bestHours: '16:00–18:00（黃昏海峽渡輪）',
    stayDuration: '半日 · 徒步巡禮',
    access: 'JR 山陽本線至尾道站，出站即抵山坡古寺小徑',
    summary: '依山面海的坡道小鎮，二十五座古寺沿山勢錯落，聽著鐵道列車與對岸向島渡輪的汽笛聲慢步上下。',
    essay: [
      '尾道不適合按表操課，最適合隨意走進一條沒有路標的石階小巷。老屋瓦頂、晾曬的衣物、慵懶打盹的街貓與突然出現的木造小書店，構成最貼近生活的日本日常詩意。',
      '當走到千光寺山腰回望，細長如河的尾道水道與對岸造船廠吊車在暮色裡安靜閃爍，那種略帶懷舊的溫柔正是旅途最好的收尾。'
    ],
    quietNote: '坡道巷弄多為當地居民生活空間，請勿隨意推開私人庭院木門或大聲喧嘩。',
    archivalMotif: 'waves',
  },
];

export const SEASON_GUIDES: SeasonGuide[] = [
  {
    id: 'spring',
    kanji: '春',
    title: '桜と若葉 · 花落後的清綠時刻',
    subtitle: '三月下旬至五月中旬',
    months: '03 — 05 月',
    philosophy: '日本賞花之美不在繁盛頂點，而在微風吹起「花吹雪」與接踵而至的「葉櫻」——生命流轉的短暫與接續。',
    narrative:
      '避開清明連假的熱門櫻花大道，試著在四月下旬至五月造訪京都北區或倉敷運河。當喧囂隨著落櫻散去，新綠（新緑）正以近乎透明的翠色覆蓋古寺屋簷。清晨的空氣仍帶微寒，最適合在庭園緣側靜坐，看光線穿透嫩葉。',
    sensory: {
      light: '清澈透亮的斜射晨光，穿透半透明的新綠楓葉',
      scent: '濕潤泥土、嫩葉青草與淡淡焙茶香',
      sound: '渡輪離岸水波與庭園竹筒添水（鹿威し）的輕響',
      tea: '手揉新茶搭配微甜道明寺櫻餅',
    },
    rhythmAdvice: '每日僅安排上午與黃昏兩處停留，正午留給小巷茶室或午睡。',
    recommendedIds: ['kyoto-daitokuji', 'kurashiki-ryokan', 'onomichi-hills'],
  },
  {
    id: 'summer',
    kanji: '夏',
    title: '苔と涼風 · 梅雨和山林的深翠',
    subtitle: '六月至八月下旬',
    months: '06 — 08 月',
    philosophy: '在暑氣與濕潤之間，日本發展出「涼感美學」——以聽覺（風鈴）、視覺（青苔與流水）與陰翳木屋來降溫。',
    narrative:
      '六月梅雨季是造訪京都青苔庭園與熊野古道的絕佳時機。雨水讓每一片地衣飽滿發亮，古寺石階呈現深沉的墨綠。盛夏時分則可北上青森奧入瀨溪流，或前往四國瀨戶內海島嶼，在清水混凝土長廊裡感受海風穿堂而過的涼意。',
    sensory: {
      light: '被濃密樹冠與深屋簷柔化後的陰翳微光',
      scent: '雨後杉木樹脂、濕潤苔蘚與天然藺草榻榻米',
      sound: '山澗流水、遠方山蟬與木窗風鈴的清脆回音',
      tea: '冰滴宇治玉露或水羊羹',
    },
    rhythmAdvice: '善用清晨六點半至九點半戶外步行，午後退入美術館或木造茶寮避暑。',
    recommendedIds: ['kumano-forest', 'naoshima-art', 'towada-aomori'],
  },
  {
    id: 'autumn',
    kanji: '秋',
    title: '紅葉と月 · 漸變與收斂的季節',
    subtitle: '十月下旬至十二月初',
    months: '10 — 12 月',
    philosophy: '秋日不只有滿山紅葉，更是「名月」與「枯寂」的序曲。萬物收斂色彩，提醒旅人向內沉澱。',
    narrative:
      '十月的東北溪流率先轉為金黃，十一月中下旬紅葉才沿著高野山與京都北山緩慢降落。此時白晝漸短，午後四點鐘的陽光便已染上琥珀暖色。在倉敷或金澤的老町家內，看紅葉片片落於白砂之上，是極致克制的視覺節奏。',
    sensory: {
      light: '低角度金色斜陽，拉長建築格子窗的幾何投影',
      scent: '乾爽秋風、線香木質調與烤栗子香氣',
      sound: '乾燥落葉踩踏聲與傍晚寺院鐘聲',
      tea: '深焙京番茶與栗子蒸羊羹',
    },
    rhythmAdvice: '日落時間提前至 16:45 左右，務必將主要庭園與建築觀賞排在午後三點半前。',
    recommendedIds: ['koyasan-shukubo', 'kanazawa-teahouse', 'hakone-onsen'],
  },
  {
    id: 'winter',
    kanji: '冬',
    title: '雪と湯煙 · 至極的留白與靜默',
    subtitle: '十二月中旬至二月下旬',
    months: '12 — 02 月',
    philosophy: '白雪覆蓋掉多餘的色彩與輪廓，將世界還原為墨與紙的對比——這是日本美學中最接近「無」的時刻。',
    narrative:
      '冬天的日本遊客最少，卻最能貼近「靜寂」的本質。在金澤屋簷垂掛的雪吊（雪吊り）之下喝一碗熱抹茶，或在箱根清晨零度空氣裡浸入冒著白煙的檜木露天溫泉，冷熱之間的巨大反差讓感官格外敏銳。',
    sensory: {
      light: '雪地反射出的柔和散射銀光，沒有刺眼陰影',
      scent: '冷冽清新的山間空氣、炭火與溫熱檜木',
      sound: '雪落無聲的徹底靜默，與泉水細微流動',
      tea: '現點濃抹茶與熱紅豆善哉',
    },
    rhythmAdvice: '縮減移動距離，選擇同一城鎮或一泊二食湯宿連住兩晚，減少奔波。',
    recommendedIds: ['hakone-onsen', 'kanazawa-teahouse', 'kyoto-daitokuji'],
  },
];

export const ZEN_ESSAYS: ZenEssay[] = [
  {
    id: 'essay-ma',
    number: '01',
    kanji: '間',
    title: '留白與呼吸的尺度',
    subtitle: '建築、音樂與行程規劃中的「餘白」',
    readTime: '3 分鐘閱讀',
    excerpt: '「間」（Ma）並非空白的缺失，而是兩個動作或物件之間得以讓氣息流動的張力場。',
    paragraphs: [
      '現代旅行最常見的疲憊，來自於把每一小時都當成待填滿的格子。然而在日本美學中，真正決定空間靈魂的往往不是實體本身，而是實體之間的「間」（Ma）——茶室中掛軸與插花之間的牆面、能劇演員轉身前的短暫停頓、或是枯山水石組之間的大片白砂。',
      '將「間」放進日本旅途，意味著刻意不在兩座寺院之間塞入過多移動。當你從大德寺出來，不急著搭計程車趕往下一處名勝，而是沿著鴨川或住宅區安靜步行二十分鐘，這段沒有明確目的地的過渡，正是讓方才所見沉澱為記憶的關鍵時刻。'
    ],
    marginNoteTitle: '行程節奏提案',
    marginNoteBody: '每天只設定「一個核心目的地」與「一個備選茶屋」，其餘時間交給步行與偶然的日光變化。',
  },
  {
    id: 'essay-inei',
    number: '02',
    kanji: '陰翳',
    title: '微光下的木造空間',
    subtitle: '重讀谷崎潤一郎與傳統町家的光影哲學',
    readTime: '4 分鐘閱讀',
    excerpt: '日本建築的美不在于迎向強光，而在于透過深簷與障子紙，把刺眼日光馴服為柔潤的陰影層次。',
    paragraphs: [
      '走進一座傳統京都町家或金澤茶室，初入眼簾的總是比現代建築暗上幾分。然而只要靜坐五分鐘待瞳孔適應，便會驚訝於暗處蘊含的豐富層次：漆器碗緣反射的微弱光點、和紙纖維裡透出的溫潤漫射光、以及未上漆杉木在歲月裡呈現出的絲緞光澤。',
      '這便是《陰翳禮讚》所描述的東方空間感——美不靠強烈照明彰顯，而是在幽微處緩緩浮現。旅途中試著關掉旅宿房間過於明亮的吸頂白燈，只保留一盞落於榻榻米邊角的行燈（あんどん），你會立刻感受到空間安靜下來。'
    ],
    marginNoteTitle: '觀賞時刻建議',
    marginNoteBody: '木造寺院與老町家在陰天、細雨或日落前一小時最能看出陰翳層次，遠勝正午強光。',
  },
  {
    id: 'essay-shakkei',
    number: '03',
    kanji: '借景',
    title: '將遠山納入庭園',
    subtitle: '界線的消融與內外景觀的對話',
    readTime: '3 分鐘閱讀',
    excerpt: '優秀的日本造園師不企圖佔有風景，而是透過精準的樹冠修剪與低矮圍牆，借來十公里外的山嵐。',
    paragraphs: [
      '「借景」（Shakkei）是日本造園與現代建築共通的秘訣。無論是京都圓通寺以比叡山作為庭園背景，還是直島美術館以清水混凝土窗框截出瀨戶內海的平靜海面，設計者都把建築的邊界處理得極為謙卑。',
      '在旅行中學會「借景」的眼光，能讓我們在看似平凡的巷口找到驚喜：一扇拉開的木窗剛好框住遠方寺廟屋脊，或是一杯冰水裡倒映出天花板的杉木紋理。當視野懂得聚焦與借景，整趟旅程處處都是無聲的美術館。'
    ],
    marginNoteTitle: '實地體會處',
    marginNoteBody: '大德寺群、直島地中美術館與倉敷坪庭皆是觀察框景（額縁庭園）與借景的絕佳範例。',
  },
];

export const ETIQUETTE_GROUPS: EtiquetteGroup[] = [
  {
    number: '01',
    title: '禪寺與庭園',
    japaneseTitle: '拝観の心得',
    items: [
      {
        term: '門檻不可踩踏',
        detail: '跨入山門或和室拉門（敷居）時，請直接跨過木門檻，勿踩踏其上，以示對建築與道場之敬重。',
      },
      {
        term: '緣側靜坐觀景',
        detail: '於庭園走廊欣賞枯山水時，請輕聲移動並留意背後動線，避免長時佔據最佳視角或將背包置於榻榻米邊緣。',
      },
      {
        term: '攝影節制原則',
        detail: '塔頭內部及佛像多禁止拍攝或禁用腳架，請先確認門口木牌標示，把更多時間留給肉眼觀察。',
      },
    ],
  },
  {
    number: '02',
    title: '茶室與町家',
    japaneseTitle: '茶席と町家',
    items: [
      {
        term: '襪履與隨身物品',
        detail: '入榻榻米空間務必脫鞋並穿潔淨襪子；尖銳金屬飾品或手錶建議暫收，避免刮傷漆器茶碗與木桌。',
      },
      {
        term: '和菓子與品茶順序',
        detail: '若提供生菓子與抹茶，傳統上先以黑文字（木籤）分食和菓子後，再捧起茶碗品茶，甘苦相襯。',
      },
      {
        term: '緣邊禮儀',
        detail: '行走於榻榻米時，習慣上避免踩踏織錦或深色布邊（畳の縁），保持步伐輕緩。',
      },
    ],
  },
  {
    number: '03',
    title: '溫泉與宿坊',
    japaneseTitle: '湯屋と宿坊',
    items: [
      {
        term: '入浴前徹底潔身',
        detail: '進入湯池前須先坐於洗浴區淋浴洗淨身體；長髮請盤起，小毛巾可置於池邊石上，切勿浸入池水。',
      },
      {
        term: '一泊二食的準時哲學',
        detail: '旅宿與寺院宿坊會依客人抵達時間精準準備熱食，若班車延誤請務必提前致電告知。',
      },
      {
        term: '共用空間的靜默',
        detail: '木造旅宿隔音自然透聲，夜間九點後請放低談話與開關拉門的力道，共同守護山夜的寧靜。',
      },
    ],
  },
];

export const CULINARY_SPOTS: Destination[] = [
  {
    id: 'food-kyoto-kaiseki',
    index: 'A1',
    kind: 'culinary',
    name: '京都下鴨 · 時令割烹晝席',
    japaneseName: '下鴨 · 旬の割烹',
    prefecture: '京都府',
    regionLabel: '京都 · 下鴨糺之森',
    category: '懷石料理',
    bestSeasons: ['春', '夏', '秋', '冬'],
    coordinates: '35.0394° N, 135.7726° E',
    bestHours: '12:00–14:00（午間障子自然光最美）',
    stayDuration: '約 2 小時 · 八道時令旬味',
    access: '京阪電車至「出町柳」站步行 10 分鐘，穿過糺之森參道',
    reservationNote: '完全預約制 · 晝席 ¥6,800 起（建議提前 2–3 週預約）',
    pairingNote: '昆布柴魚一番高湯 · 京都地酒或冷泡煎茶',
    summary: '僅設八席原木吧台的町家割烹，以當晨汲取的京都地下水熬煮高湯，隨二十四節氣微調器皿與旬味。',
    essay: [
      '懷石料理最初源於禪宗寺院的「溫石」——為抵禦寒意而在懷中抱石，餐食則講求不過飽、只取當令食材最純粹的旨味。在京都下鴨安靜的住宅巷弄裡，老派割烹依然保留這份克制。',
      '坐在未上漆的檜木吧台前，先上桌的是一碗清澈見底的椀物：真昆布與現刨鰹節在瞬間融合的香氣，隨熱氣從漆碗邊緣升起。沒有繁複醬汁，唯有山菜微苦、烤白身魚的酥香與土鍋白飯的甘甜。'
    ],
    quietNote: '木造吧台空間親密，請避免噴灑濃烈香水入席，以免掩蓋高湯與柚子皮的細緻香氣。',
    imageUrl: '/src/assets/images/food_kaiseki_kyoto_1796722580262.jpg',
    imageAspect: '4/3',
    figureCaption: 'Fig. 07 — 檜木吧台上的季節椀物、鹽烤旬魚與信樂燒器皿',
    archivalMotif: 'lattice',
  },
  {
    id: 'food-matsumoto-soba',
    index: 'A2',
    kind: 'culinary',
    name: '信州松本 · 石臼手打十割蕎麥',
    japaneseName: '松本 · 手打ち十割蕎麦',
    prefecture: '長野縣',
    regionLabel: '信州 · 松本城下町',
    category: '手打蕎麥',
    bestSeasons: ['春', '夏', '秋', '冬'],
    coordinates: '36.2380° N, 137.9720° E',
    bestHours: '11:30–13:30（每日限量手打，售罄即止）',
    stayDuration: '約 45 分鐘 · 清爽午食',
    access: 'JR 篠之井線至松本站，東口步行 12 分鐘至繩手通北側',
    reservationNote: '不設訂位 · 建議 11:15 開店前抵達候位（約 ¥1,600）',
    pairingNote: '安曇野現磨生山葵 · 餐末溫熱蕎麥湯（蕎麦湯）',
    summary: '清晨以石臼慢磨信州帶殼蕎麥，僅以阿爾卑斯山系融雪水揉製成純十割蕎麥麵，入口清冽彈韌。',
    essay: [
      '真正講究的蕎麥麵館，往往開在好水匯聚的山麓小城。信州松本承接北阿爾卑斯山的清冽伏流水，使十割蕎麥（100% 蕎麥粉無小麥混入）仍能保持斷面俐落與淡淡堅果香氣。',
      '麵條盛於竹編圓篩（ざる）端上桌時，內行吃法是先夾一箸不沾醬汁直接入口，感受穀物本身的清香；接著取少許現磨安曇野山葵點在麵梢，輕蘸醬油露後吸吮而入。最後將濃郁的煮麵水「蕎麥湯」倒入餘下的沾醬中溫飲收尾。'
    ],
    quietNote: '蕎麥麵講求剛起鍋冰鎮後的瞬間口感，上桌後建議五分鐘內享用完畢，切勿久放拍照。',
    imageUrl: '/src/assets/images/food_soba_artisan_1796722581855.jpg',
    imageAspect: '4/3',
    figureCaption: 'Fig. 08 — 竹篩十割蕎麥麵、手捏沾醬豬口杯與現磨山葵',
    archivalMotif: 'mountain',
  },
  {
    id: 'food-kanazawa-wagashi',
    index: 'A3',
    kind: 'culinary',
    name: '金澤武家 · 季節上生菓子茶席',
    japaneseName: '金沢 · 上生菓子と一服',
    prefecture: '石川縣',
    regionLabel: '北陸 · 長町武家屋敷旁',
    category: '茶菓與精進',
    bestSeasons: ['春', '秋', '冬'],
    coordinates: '36.5642° N, 136.6502° E',
    bestHours: '14:00–16:00（午後茶歇時刻）',
    stayDuration: '約 1 小時 · 一菓一茶',
    access: '金澤站乘巴士至「香林坊」，步行 6 分鐘入長町土塀巷弄',
    reservationNote: '現場候位為主 · 一菓一茶席約 ¥1,800',
    pairingNote: '手工煉切上生菓子 · 現刷宇治濃茶或薄茶',
    summary: '承襲加賀藩茶道傳統，和菓子職人將雪景、山茶花與初楓化為指尖大小的煉切，與微苦抹茶達成平衡。',
    essay: [
      '京都、松江與金澤並稱日本三大和菓子之都。金澤的上生菓子不只是甜食，而是「用五感食用的季節詩」——每逢半月便隨七十二候更換一次造型與銘名。',
      '端坐在面對苔庭的舊式木廊，職人當場以竹茶筅刷出細緻翡翠泡沫。先用黑文字木籤切下一小口細膩綿密的白豆沙煉切，在舌尖化開清甜後，隨即啜飲溫熱苦甘的抹茶，整座城市的時間彷彿跟著慢了下來。'
    ],
    quietNote: '店內常設和菓子外帶禮盒，但生菓子賞味期限極短，建議當日午後即於茶席細品。',
    imageUrl: '/src/assets/images/food_wagashi_matcha_1796722582360.jpg',
    imageAspect: '4/3',
    figureCaption: 'Fig. 09 — 粗陶皿上的季節煉切上生菓子與手刷薄茶',
    archivalMotif: 'lattice',
  },
  {
    id: 'food-koyasan-shojin',
    index: 'A4',
    kind: 'culinary',
    name: '高野山 · 胡麻豆腐與精進本膳',
    japaneseName: '高野山 · 精進料理',
    prefecture: '和歌山縣',
    regionLabel: '紀伊 · 高野山壇上伽藍旁',
    category: '茶菓與精進',
    bestSeasons: ['春', '夏', '秋', '冬'],
    coordinates: '34.2145° N, 135.5798° E',
    bestHours: '11:30–13:30（晝膳）／ 17:30（宿坊晚膳）',
    stayDuration: '約 1 小時',
    access: '高野山纜車「高野山站」轉乘南海林間巴士至「千手院橋」',
    reservationNote: '晝膳建議當日上午預約 · 約 ¥3,500',
    pairingNote: '高野山湧水手工胡麻豆腐 · 昆布香菇素高湯',
    summary: '不見任何魚肉辛香，僅憑去皮白芝麻與吉野葛粉反覆攪拌一小時製成的胡麻豆腐，展現寺院素食的極致純粹。',
    essay: [
      '高野山上的精進料理（寺院素食）依循「五味、五色、五法」，在極端簡樸的食材限制中追求味覺平衡。其中最令人難忘的莫過於熱騰騰或冰鎮的「胡麻豆腐」。',
      '真正的胡麻豆腐不含黃豆，而是將研磨至出油的白芝麻與奈良吉野本葛粉以山泉水慢火手攪成型，入口如絲綢般綿密化開，僅點綴一抹山葵與淡口醬油便餘韻無窮。'
    ],
    quietNote: '精進料理講求「不剩食、惜物」，餐後請將碗蓋如原狀蓋回以表感謝。',
    archivalMotif: 'torii',
  },
  {
    id: 'food-kurashiki-sake',
    index: 'A5',
    kind: 'culinary',
    name: '瀨戶內 · 小魚乾清湯與町家地酒',
    japaneseName: '倉敷 · 瀬戸内の小皿',
    prefecture: '岡山縣',
    regionLabel: '山陽 · 倉敷美觀夜巷',
    category: '懷石料理',
    bestSeasons: ['春', '秋', '冬'],
    coordinates: '34.5948° N, 133.7718° E',
    bestHours: '18:00–21:00（白壁點燈後的夜晚）',
    stayDuration: '約 1.5 小時 · 微醺慢食',
    access: '倉敷美觀地區本町通往東側石板巷步行 3 分鐘',
    reservationNote: '建議旅宿代訂 · 晚間小皿套餐約 ¥5,200',
    pairingNote: '雄町米生酛純米酒 · 瀨戶內鰆魚西京燒',
    summary: '入夜後觀光客散盡，老酒藏改建的小料理屋點起暖黃門燈，端出瀨戶內海當日捕獲的鰆魚與岡山雄町米清酒。',
    essay: [
      '倉敷白壁街道在傍晚五點半後迎來截然不同的寧靜。此時走進由江戶米倉改建的小料理屋，吧台後僅有主廚一人靜靜照看炭火與冷酒溫壺。',
      '岡山是日本清酒名米「雄町」的故鄉，酒體圓潤帶有穀物甘甜，搭配瀨戶內海肉質細嫩的漬烤鰆魚與黃韮玉子燒，正是旅程夜裡最踏實的慰藉。'
    ],
    quietNote: '日本小料理屋多為 6–10 席小型空間，點完酒餚後請輕聲交談，配合店家最後點餐時間。',
    archivalMotif: 'waves',
  },
];

