import type {
  DiseaseCatalogEntry,
  SampleSpecimen,
  VietnamCropProfile,
} from '../types/diagnosis';

export const BOTANICAL_IMAGES = {
  heroSpecimen: '/src/assets/images/hero_botanical_specimen_1798274845313.jpg',
  tomatoBlight: '/src/assets/images/sample_tomato_blight_1798274846139.jpg',
  healthyLeaf: '/src/assets/images/sample_healthy_leaf_1798274844406.jpg',
  powderyMildew: '/src/assets/images/sample_powdery_mildew_1798274844669.jpg',
  appleScab: '/src/assets/images/sample_apple_scab_1798274846229.jpg',
  rootStemCare: '/src/assets/images/guide_root_stem_care_1798274847111.jpg',
  durianLeaf: '/src/assets/images/vietnam_durian_leaf_1798276083543.jpg',
  riceBlast: '/src/assets/images/vietnam_rice_blast_1798276083014.jpg',
  dragonFruit: '/src/assets/images/vietnam_dragon_fruit_1798276083890.jpg',
} as const;

export const SAMPLE_SPECIMENS: SampleSpecimen[] = [
  {
    id: 'specimen-durian-leaf',
    title: {
      vi: 'Lá sầu riêng — Cháy lá & đốm rong',
      en: 'Durian Leaf — Blight & Algal Spots',
    },
    species: 'Durio zibethinus',
    plantPart: 'leaf',
    description: {
      vi: 'Đầu lá cháy nâu không đều kèm các đốm tảo cam nâu trên phiến lá sầu riêng.',
      en: 'Irregular dark tip blight lesions alongside rusty orange-brown algal spots.',
    },
    imagePath: BOTANICAL_IMAGES.durianLeaf,
    note: {
      vi: 'Ánh sáng tán vườn miền Nam Việt Nam.',
      en: 'Diffused orchard light in Southern Vietnam.',
    },
  },
  {
    id: 'specimen-rice-blast',
    title: {
      vi: 'Lá lúa — Đốm hình thoi',
      en: 'Rice Leaf — Diamond Blast Lesions',
    },
    species: 'Oryza sativa',
    plantPart: 'leaf',
    description: {
      vi: 'Vết bệnh hình thoi tâm xám tro, viền nâu đậm điển hình trên lá lúa ĐBSCL.',
      en: 'Spindle-shaped lesions with pale gray centers and dark brown borders.',
    },
    imagePath: BOTANICAL_IMAGES.riceBlast,
    note: {
      vi: 'Ruộng lúa sáng sớm độ ẩm cao.',
      en: 'Humid morning rice paddy backdrop.',
    },
  },
  {
    id: 'specimen-dragon-fruit',
    title: {
      vi: 'Cành thanh long — Đốm nâu lõm',
      en: 'Dragon Fruit Stem — Sunken Brown Spots',
    },
    species: 'Hylocereus spp.',
    plantPart: 'stem',
    description: {
      vi: 'Cành tam giác xanh xuất hiện đốm tròn lõm tâm sáng, viền vàng cam.',
      en: 'Circular sunken tan lesions with orange-yellow margins on green cladodes.',
    },
    imagePath: BOTANICAL_IMAGES.dragonFruit,
    note: {
      vi: 'Trụ thanh long ngoài trời Bình Thuận.',
      en: 'Sunlit trellis field setting in Binh Thuan.',
    },
  },
  {
    id: 'specimen-tomato-blight',
    title: {
      vi: 'Lá cà chua — Đốm vòng nâu',
      en: 'Tomato Leaf — Concentric Lesions',
    },
    species: 'Solanum lycopersicum',
    plantPart: 'leaf',
    description: {
      vi: 'Lá già tầng dưới có vết đốm vòng đồng tâm kèm quầng vàng đặc trưng.',
      en: 'Lower foliage showing concentric dark rings with pale yellow halos.',
    },
    imagePath: BOTANICAL_IMAGES.tomatoBlight,
    note: {
      vi: 'Nền đất vườn tự nhiên ban ngày.',
      en: 'Natural garden soil background in daylight.',
    },
  },
  {
    id: 'specimen-healthy-pepper',
    title: {
      vi: 'Lá ớt chuông — Mẫu đối chứng khỏe',
      en: 'Bell Pepper — Healthy Control',
    },
    species: 'Capsicum annuum',
    plantPart: 'leaf',
    description: {
      vi: 'Phiến lá xanh đều, cân đối, gân lá rõ và không có đốm tổn thương.',
      en: 'Uniform green leaf blade with intact symmetry and clean venation.',
    },
    imagePath: BOTANICAL_IMAGES.healthyLeaf,
    note: {
      vi: 'Nền sáng đồng nhất dùng làm mẫu đối chứng.',
      en: 'Neutral diffused backdrop reference control.',
    },
  },
  {
    id: 'specimen-cucumber-mildew',
    title: {
      vi: 'Lá dưa leo — Phấn trắng bề mặt',
      en: 'Cucumber Leaf — Powdery Coating',
    },
    species: 'Cucumis sativus',
    plantPart: 'leaf',
    description: {
      vi: 'Các mảng nấm trắng dạng bột phấn bám rải rác trên mặt trên lá.',
      en: 'White dusty fungal colonies distributed across the upper leaf blade.',
    },
    imagePath: BOTANICAL_IMAGES.powderyMildew,
    note: {
      vi: 'Thời tiết râm mát độ ẩm tán cao.',
      en: 'Overcast field lighting with humid canopy.',
    },
  },
];

// Vietnam-focused bilingual plant disease knowledge base
export const DISEASE_CATALOG: DiseaseCatalogEntry[] = [
  {
    id: 'durian-leaf-blight',
    commonName: { vi: 'Bệnh cháy lá sầu riêng', en: 'Durian Leaf Blight' },
    scientificName: 'Rhizoctonia solani / Lasiodiplodia spp.',
    category: 'Fungal',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Sầu riêng'], en: ['Durian'] },
    affectedParts: ['leaf', 'stem'],
    regions: ['south', 'central'],
    typicalSeverity: 'high',
    summary: {
      vi: 'Bệnh phổ biến tại các vùng trồng sầu riêng miền Nam và Tây Nguyên vào mùa mưa ẩm, làm khô cháy đầu lá và rụng lá non, giảm khả năng nuôi trái.',
      en: 'A major rainy-season foliar disease in Southern Vietnam and Central Highlands durian orchards, causing necrotic leaf scorch and premature defoliation.',
    },
    symptoms: {
      vi: [
        'Vết bệnh khởi phát dạng úng nước ở chóp hoặc rìa lá rồi chuyển nâu đậm khô cháy',
        'Nhiều lá bị dính chụm lại với nhau bởi tơ nấm trắng xám khi ẩm độ cao',
        'Chồi non và lá non dễ khô héo, rụng hàng loạt khi bệnh nặng',
      ],
      en: [
        'Water-soaked margins starting at leaf tips before turning dark necrotic brown',
        'Adjacent blighted leaves sticking together via fine mycelial webs in high humidity',
        'Severe defoliation of young flushes weakening fruit set',
      ],
    },
    causes: {
      vi: [
        'Nấm Rhizoctonia solani lưu tồn trong lá rụng ẩm ướt dưới gốc và đất mặt',
        'Tán cây quá rậm rạp, trồng dày, ít ánh nắng lọt vào trong tán',
        'Mưa dầm kéo dài kết hợp bón thừa phân đạm kích thích chồi non yếu',
      ],
      en: [
        'Rhizoctonia solani persisting on damp orchard litter and soil surface',
        'Overcrowded unpruned canopies trapping leaf wetness',
        'Prolonged monsoon rains paired with excessive nitrogen promoting tender flushes',
      ],
    },
    transmission: {
      vi: 'Bào tử và tơ nấm lan truyền qua nước mưa bắn, lá bệnh rụng tiếp xúc tán thấp, gió ẩm và dụng cụ cắt tỉa chưa vệ sinh.',
      en: 'Spreads through rain splash, fallen infected foliage touching low branches, humid airflow, and uncleaned pruning shears.',
    },
    treatments: {
      vi: [
        'Cắt bỏ và thu gom cành lá bệnh ra khỏi vườn để giảm nguồn bào tử',
        'Tỉa thông thoáng tán trong, ưu tiên vệ sinh vườn và thoát nước nhanh vùng rễ',
        'Sử dụng thuốc BVTV sinh học hoặc hoạt chất được Cục BVTV cho phép theo đúng nhãn và thời gian cách ly',
      ],
      en: [
        'Prune and remove infected leaves and twigs away from the orchard floor',
        'Open interior canopy branches and clear drainage channels around tree basins',
        'Apply biological or PPD-registered protective fungicides strictly according to label directions',
      ],
    },
    prevention: {
      vi: [
        'Tỉa tán định kỳ sau thu hoạch, khống chế chiều cao và khoảng cách hợp lý',
        'Bón phân cân đối NPK, bổ sung trung vi lượng và hữu cơ hoai mục ủ Trichoderma',
        'Hạn chế tưới phun trực tiếp lên tán vào chiều tối',
      ],
      en: [
        'Perform post-harvest structural pruning to maintain sunlit, airy canopies',
        'Balance NPK with organic compost inoculated with Trichoderma spp.',
        'Avoid overhead canopy irrigation late in the afternoon or evening',
      ],
    },
    references: [
      { label: 'Viện BVTV (PPRI)', url: 'https://ppri.org.vn/' },
      { label: 'Cục BVTV (PPD)', url: 'https://www.ppd.gov.vn/' },
      { label: 'CABI PlantwisePlus', url: 'https://plantwiseplusknowledgebank.org/' },
    ],
    imagePath: BOTANICAL_IMAGES.durianLeaf,
    datasetSource: 'Vietnam Durian Leaf Datasets & PPRI',
  },
  {
    id: 'durian-algal-spot',
    commonName: { vi: 'Bệnh đốm rong (tảo đỏ) sầu riêng', en: 'Durian Algal Leaf Spot' },
    scientificName: 'Cephaleuros virescens',
    category: 'Algal',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Sầu riêng', 'Chôm chôm', 'Nhãn', 'Hồ tiêu'], en: ['Durian', 'Longan', 'Black Pepper'] },
    affectedParts: ['leaf', 'stem', 'trunk_bark'],
    regions: ['south', 'central'],
    typicalSeverity: 'moderate',
    summary: {
      vi: 'Do tảo ký sinh gây ra trong vườn ẩm ướt, râm mát và cây suy yếu. Thường gặp song song với cháy lá hoặc nấm hồng trên tán già.',
      en: 'Caused by a parasitic green alga thriving in humid, shaded, nutrient-stressed orchards; often co-occurs with foliar blights on older canopies.',
    },
    symptoms: {
      vi: [
        'Đốm tròn nổi nhẹ màu xanh xám rồi chuyển cam nâu như nhung trên mặt trên lá',
        'Có thể bám mảng sần sùi trên vỏ cành, thân gỗ già làm suy giảm quang hợp',
        'Lá già khô dần và rụng sớm khi mật độ đốm cao',
      ],
      en: [
        'Slightly raised circular velvety spots shifting from gray-green to rusty orange-brown',
        'Crusty patches developing along shaded twigs and woody bark',
        'Reduced photosynthesis and premature drop of mature leaves',
      ],
    },
    causes: {
      vi: [
        'Tảo Cephaleuros virescens phát triển mạnh ở độ ẩm cao, thiếu ánh sáng',
        'Vườn trồng xen dày, ít thoát nước hoặc bón phân thiếu cân đối khiến cây suy',
      ],
      en: [
        'Cephaleuros virescens proliferating under persistent humidity and dense shade',
        'Poorly drained soil and stressed, under-ventilated orchards',
      ],
    },
    transmission: {
      vi: 'Bào tử tảo di động lây lan mạnh nhờ giọt mưa bắn và gió trong mùa mưa.',
      en: 'Motile zoospores disperse readily via rain splash and wind during wet monsoon periods.',
    },
    treatments: {
      vi: [
        'Tỉa bỏ cành tăm, cành khuất tán và dọn sạch cỏ dại để tăng nắng thông thoáng',
        'Phun dung dịch gốc đồng theo nồng độ khuyến cáo của nhà sản xuất và không phun khi trời nắng gắt/nở hoa',
        'Bồi bổ dinh dưỡng cân đối giúp cây bật bộ lá mới khỏe',
      ],
      en: [
        'Thin interior shading branches and remove dense weeds to improve airflow',
        'Apply copper-based products strictly per label guidance, avoiding bloom and hot midday sun',
        'Support vigorous recovery with balanced soil nutrition and drainage',
      ],
    },
    prevention: {
      vi: [
        'Giữ khoảng cách trồng chuẩn và thoát nước rãnh vườn trước mùa mưa',
        'Kiểm tra định kỳ lá tầng dưới và cành thân gỗ già để xử lý sớm',
      ],
      en: [
        'Maintain proper tree spacing and clear drainage furrows ahead of monsoon onset',
        'Scout shaded inner foliage and bark periodically during rainy months',
      ],
    },
    references: [
      { label: 'CABI Compendium', url: 'https://www.cabidigitallibrary.org/product/qc' },
      { label: 'Viện BVTV (PPRI)', url: 'https://ppri.org.vn/' },
    ],
    imagePath: BOTANICAL_IMAGES.durianLeaf,
    datasetSource: 'Vietnam Orchard Datasets & CABI',
  },
  {
    id: 'rice-blast',
    commonName: { vi: 'Bệnh đạo ôn lá lúa', en: 'Rice Leaf Blast' },
    scientificName: 'Pyricularia oryzae (Magnaporthe oryzae)',
    category: 'Fungal',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Lúa'], en: ['Rice'] },
    affectedParts: ['leaf', 'stem'],
    regions: ['north', 'central', 'south'],
    typicalSeverity: 'high',
    summary: {
      vi: 'Một trong những bệnh nguy hiểm nhất trên lúa tại cả ba miền Việt Nam, đặc biệt khi trời se lạnh, nhiều sương mù, bón thừa đạm hoặc sạ dày.',
      en: 'One of the most destructive rice diseases across Vietnam, escalating rapidly in cool humid weather, morning fog, dense seeding, and excess nitrogen.',
    },
    symptoms: {
      vi: [
        'Vết bệnh hình thoi đặc trưng, giữa xám tro, viền nâu đỏ đậm và có thể kèm quầng vàng nhạt',
        'Khi nặng các vết liên kết làm cháy khô toàn bộ lá (cháy lá đạo ôn)',
        'Cần phân biệt và theo dõi cổ bông để phòng đạo ôn cổ bông giai đoạn trổ',
      ],
      en: [
        'Classic spindle-shaped diamond lesions with pale gray centers and dark brown borders',
        'Coalescing lesions causing whole-leaf scorching in severe outbreaks',
        'Monitor panicle necks closely during heading to prevent neck blast',
      ],
    },
    causes: {
      vi: [
        'Nấm Pyricularia oryzae tồn lưu trên rơm rạ bệnh và lúa chét',
        'Thời tiết ẩm cao, sáng có sương mù, nhiệt độ 20–28°C',
        'Sạ/cấy dày, bón thừa phân đạm và để ruộng khô cạn kéo dài',
      ],
      en: [
        'Pyricularia oryzae surviving in infected crop stubble and volunteer rice',
        'Cool humid nights (20–28°C) with heavy morning dew',
        'Excess nitrogen fertilization, dense planting, and drought stress',
      ],
    },
    transmission: {
      vi: 'Bào tử nấm phát tán rất nhanh qua gió trong đêm và sáng sớm, xâm nhập khi mặt lá ướt lâu.',
      en: 'Airborne conidia disperse rapidly overnight and germinate whenever prolonged dew coats leaves.',
    },
    treatments: {
      vi: [
        'Ngưng bón phân đạm và giữ mực nước ổn định trên ruộng ngay khi chớm bệnh',
        'Không phun phân bón lá giàu đạm khi ổ bệnh đang hoạt động',
        'Nếu tỷ lệ bệnh vượt ngưỡng phòng trừ, dùng thuốc đặc trị trong danh mục Cục BVTV theo nguyên tắc 4 đúng',
      ],
      en: [
        'Halt nitrogen top-dressing immediately and maintain steady shallow paddy water',
        'Avoid foliar nitrogen boosters while active lesions are expanding',
        'Use PPD-approved blast fungicides only when economic thresholds are reached',
      ],
    },
    prevention: {
      vi: [
        'Chọn giống lúa kháng/chống chịu đạo ôn phù hợp từng vùng sinh thái',
        'Áp dụng “1 phải 5 giảm”, sạ thưa và bón phân cân đối N-P-K bổ sung Silic',
        'Vệ sinh đồng ruộng, cày vùi rơm rạ nhiễm bệnh sau thu hoạch',
      ],
      en: [
        'Grow regionally recommended blast-tolerant rice cultivars',
        'Follow balanced fertilization (including silicon) and avoid overly dense sowing',
        'Incorporate or remove infected straw stubble after harvest',
      ],
    },
    references: [
      { label: 'FAO — Rice Pest Management', url: 'https://www.fao.org/plant-production-protection/en/' },
      { label: 'Cục BVTV (PPD)', url: 'https://www.ppd.gov.vn/' },
      { label: 'CABI — Magnaporthe oryzae', url: 'https://plantwiseplusknowledgebank.org/' },
    ],
    imagePath: BOTANICAL_IMAGES.riceBlast,
    datasetSource: 'PPRI, FAO & Field Reference',
  },
  {
    id: 'dragon-fruit-brown-spot',
    commonName: { vi: 'Bệnh đốm nâu (tắc kè) thanh long', en: 'Dragon Fruit Brown Spot' },
    scientificName: 'Neoscytalidium dimidiatum',
    category: 'Fungal',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Thanh long'], en: ['Dragon Fruit'] },
    affectedParts: ['stem', 'fruit'],
    regions: ['central', 'south'],
    typicalSeverity: 'high',
    summary: {
      vi: 'Bệnh hại trọng điểm trên cành và trái thanh long tại Bình Thuận, Long An và Tiền Giang trong mùa mưa ẩm.',
      en: 'A major economic disease affecting dragon fruit stems (cladodes) and fruits across Binh Thuan and Mekong Delta orchards during rainy months.',
    },
    symptoms: {
      vi: [
        'Khởi đầu chấm nhỏ màu trắng đục rồi nổi mụn mắt cua màu nâu cam',
        'Vết bệnh mở rộng thành đốm tròn lõm tâm xám nâu có chấm đen li ti (ổ bào tử)',
        'Trái bị nhiễm xuất hiện đốm sần sùi làm giảm mạnh giá trị thương phẩm',
      ],
      en: [
        'Tiny white specks evolving into raised orange-brown blister spots',
        'Enlarging circular sunken tan-gray lesions dotted with dark fruiting bodies',
        'Scabby fruit blemishes reducing market grade severely',
      ],
    },
    causes: {
      vi: [
        'Nấm Neoscytalidium dimidiatum xâm nhập vào mô non và vết thương cơ học',
        'Mưa ẩm kéo dài, sương đêm và vườn rậm rạp thiếu nắng',
      ],
      en: [
        'Neoscytalidium dimidiatum infecting young shoots and micro-wounds',
        'Sustained rainfall, heavy dew, and dense shaded trellises',
      ],
    },
    transmission: {
      vi: 'Lây lan qua nước mưa, cành cắt tỉa bỏ vương vãi dưới gốc và dụng cụ làm vườn.',
      en: 'Disperses via rain splash, uncollected pruned stems left on the soil, and contaminated pruning tools.',
    },
    treatments: {
      vi: [
        'Cắt tỉa cành bệnh nặng, thu gom tiêu hủy xa vườn (không chất đống dưới trụ)',
        'Khử khuẩn dao kéo cắt cành giữa các trụ',
        'Phun phòng trị luân phiên hoạt chất được khuyến cáo bởi địa phương khi dự báo mưa ẩm kéo dài',
      ],
      en: [
        'Prune out heavily infected cladodes and dispose of debris far from trellis posts',
        'Sanitize cutting blades between posts',
        'Rotate recommended protectant treatments ahead of sustained wet spells',
      ],
    },
    prevention: {
      vi: [
        'Cắt tỉa cành già, tạo tán thoáng nắng cho từng trụ thanh long',
        'Bón vôi, phân hữu cơ hoai mục ủ nấm đối kháng và tránh thừa đạm',
      ],
      en: [
        'Thin old overcrowded stems so sunlight reaches the full pillar canopy',
        'Apply lime and composted organic matter enriched with antagonistic microbes',
      ],
    },
    references: [
      { label: 'CABI PlantwisePlus', url: 'https://plantwiseplusknowledgebank.org/' },
      { label: 'Viện BVTV (PPRI)', url: 'https://ppri.org.vn/' },
    ],
    imagePath: BOTANICAL_IMAGES.dragonFruit,
    datasetSource: 'Vietnam Orchard Guidance & CABI',
  },
  {
    id: 'coffee-leaf-rust',
    commonName: { vi: 'Bệnh gỉ sắt cà phê', en: 'Coffee Leaf Rust' },
    scientificName: 'Hemileia vastatrix',
    category: 'Fungal',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Cà phê'], en: ['Coffee'] },
    affectedParts: ['leaf'],
    regions: ['central', 'north'],
    typicalSeverity: 'high',
    summary: {
      vi: 'Bệnh nấm bắt buộc phổ biến trên cà phê Tây Nguyên, làm vàng rụng lá sớm và giảm năng suất niên vụ kế tiếp.',
      en: 'An obligate fungal disease widespread in Vietnam’s Central Highlands coffee belt, causing early defoliation and reduced next-season yield.',
    },
    symptoms: {
      vi: [
        'Mặt dưới lá xuất hiện các đốm bột bào tử màu vàng cam giống gỉ sắt',
        'Mặt trên lá tương ứng có vết ố vàng nhạt sau chuyển nâu khô',
        'Cây rụng lá hàng loạt cuối mùa mưa khi bệnh không được kiểm soát',
      ],
      en: [
        'Orange-yellow powdery pustules forming on the underside of leaves',
        'Corresponding pale yellow chlorotic patches visible on the upper surface',
        'Severe late-season leaf drop weakening berry development',
      ],
    },
    causes: {
      vi: [
        'Nấm Hemileia vastatrix phát triển mạnh ở 21–25°C và độ ẩm cao',
        'Cây mang nhiều trái nhưng dinh dưỡng suy kiệt, tán rậm ẩm thấp',
      ],
      en: [
        'Hemileia vastatrix favored by mild humid temperatures (21–25°C)',
        'Heavy fruit loads combined with low nutrient reserves and shaded canopies',
      ],
    },
    transmission: {
      vi: 'Bào tử phát tán rất xa nhờ gió và nước mưa bắn giữa các hàng cây.',
      en: 'Spores spread easily across plots via wind currents and rain splash.',
    },
    treatments: {
      vi: [
        'Tạo hình thông thoáng tán và chăm sóc phục hồi rễ ngay sau thu hoạch',
        'Khi ổ bệnh chớm xuất hiện đầu mùa mưa, tham khảo lịch phun phòng gốc đồng hoặc hoạt chất cho phép của Cục BVTV',
      ],
      en: [
        'Prune overcrowded branches and restore tree vigor after harvest',
        'Follow PPD-approved early rainy-season protectant schedules when thresholds appear',
      ],
    },
    prevention: {
      vi: [
        'Tái canh dần bằng các dòng cà phê kháng/chống chịu gỉ sắt',
        'Bón phân cân đối NPK, tăng cường hữu cơ và giữ tầng cỏ che phủ giữ ẩm hợp lý',
      ],
      en: [
        'Replant aging blocks with rust-tolerant coffee selections',
        'Maintain balanced NPK + organic matter and managed groundcover',
      ],
    },
    references: [
      { label: 'FAO — Coffee Plant Health', url: 'https://www.fao.org/plant-production-protection/en/' },
      { label: 'CABI — Hemileia vastatrix', url: 'https://www.cabidigitallibrary.org/product/qc' },
    ],
    datasetSource: 'CABI & Central Highlands Research',
  },
  {
    id: 'black-pepper-quick-wilt',
    commonName: { vi: 'Bệnh chết nhanh hồ tiêu', en: 'Black Pepper Quick Wilt' },
    scientificName: 'Phytophthora capsici',
    category: 'Oomycete',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Hồ tiêu', 'Ớt'], en: ['Black Pepper', 'Chili Pepper'] },
    affectedParts: ['root', 'stem', 'trunk_bark', 'leaf'],
    regions: ['central', 'south'],
    typicalSeverity: 'critical',
    summary: {
      vi: 'Bệnh nguy hiểm nhất trên hồ tiêu mùa mưa do nấm giả đất gây thối rễ, thối cổ rễ và làm héo rũ dây tiêu nhanh chóng.',
      en: 'The most severe rainy-season disease of black pepper in Vietnam, causing rapid root rot, basal stem lesions, and sudden vine collapse.',
    },
    symptoms: {
      vi: [
        'Đọt và lá vẫn xanh hoặc hơi tái nhưng rũ xuống nhanh trong 1–2 tuần',
        'Cổ rễ sát mặt đất thâm đen, mềm nhũn khi bóc vỏ kiểm tra',
        'Rễ tơ và rễ chính thối nâu đen, bốc mùi ẩm mốc',
      ],
      en: [
        'Rapid wilting of green leaves and shoots collapsing within 1–2 weeks',
        'Darkened, soft water-soaked rot near the basal stem collar',
        'Blackened decayed feeder and main roots',
      ],
    },
    causes: {
      vi: [
        'Phytophthora capsici tích tụ mạnh trong đất úng nước, pH thấp',
        'Làm đất và xới gốc gây tổn thương rễ trong mùa mưa',
      ],
      en: [
        'Phytophthora capsici accumulating in waterlogged, acidic soils',
        'Mechanical root injuries during wet-season cultivation',
      ],
    },
    transmission: {
      vi: 'Động bào tử bơi theo dòng nước chảy tràn từ trụ bệnh sang trụ khỏe hoặc theo đất bám công cụ.',
      en: 'Motile zoospores move rapidly through surface runoff water and muddy footwear/tools.',
    },
    treatments: {
      vi: [
        'Khơi rãnh thoát nước ngay, cô lập không để nước từ gốc bệnh chảy sang gốc khỏe',
        'Dây chết nặng nên đào bỏ, xử lý vôi hố trồng và không trồng lại ngay cùng vị trí',
        'Phối hợp chế phẩm sinh học Trichoderma vùng rễ cho các trụ liền kề còn khỏe',
      ],
      en: [
        'Cut immediate diversion drains so runoff bypasses healthy vines',
        'Remove dead vines, lime the basin, and avoid immediate replanting in the same spot',
        'Apply Trichoderma biocontrol amendments to protect neighboring healthy roots',
      ],
    },
    prevention: {
      vi: [
        'Trồng trên mô cao thoát nước tốt, duy trì pH đất 5.5–6.5',
        'Hạn chế cuốc xới sát gốc mùa mưa; che phủ sinh học hợp lý',
      ],
      en: [
        'Establish vines on well-drained raised mounds at soil pH 5.5–6.5',
        'Avoid digging near root zones during the monsoon season',
      ],
    },
    references: [
      { label: 'Viện BVTV (PPRI)', url: 'https://ppri.org.vn/' },
      { label: 'CABI — Phytophthora capsici', url: 'https://www.cabidigitallibrary.org/product/qc' },
    ],
    imagePath: BOTANICAL_IMAGES.rootStemCare,
    datasetSource: 'PPRI & CABI Field Guides',
  },
  {
    id: 'early-blight',
    commonName: { vi: 'Bệnh đốm vòng (cháy sớm) cà chua', en: 'Tomato Early Blight' },
    scientificName: 'Alternaria solani',
    category: 'Fungal',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Cà chua', 'Khoai tây', 'Cà tím'], en: ['Tomato', 'Eggplant'] },
    affectedParts: ['leaf', 'stem', 'fruit'],
    regions: ['north', 'central', 'south'],
    typicalSeverity: 'moderate',
    summary: {
      vi: 'Bệnh nấm phổ biến trên cà chua và họ cà tại Việt Nam, gây đốm nâu đồng tâm ở lá già tầng dưới rồi lan dần lên trên.',
      en: 'Widespread foliar and fruit fungal disease favoring warm humid conditions, starting on lower older leaves and progressing upward.',
    },
    symptoms: {
      vi: [
        'Đốm nâu đậm có các vòng đồng tâm giống bia tập bắn',
        'Quầng vàng hẹp bao quanh vết bệnh trưởng thành',
        'Vết lõm nâu đen sần gần cuống quả khi bệnh ăn sang trái',
      ],
      en: [
        'Circular dark brown lesions with concentric target-like rings',
        'Narrow yellow chlorotic halo encircling mature spots',
        'Sunken dark leathery lesions near the stem end of fruits',
      ],
    },
    causes: {
      vi: [
        'Bào tử Alternaria solani lưu tồn trong đất và tàn dư cây cũ',
        'Tưới nước phun lên lá làm bắn bào tử từ đất lên tán dưới',
      ],
      en: [
        'Overwintering spores in infected debris and soil',
        'Overhead irrigation splashing spores onto lower leaves',
      ],
    },
    transmission: {
      vi: 'Phát tán qua nước tưới bắn, gió ẩm và tay người thu hoạch chạm vào lá ướt.',
      en: 'Spreads through water splash, humid air currents, and handling wet foliage.',
    },
    treatments: {
      vi: [
        'Tỉa bỏ sớm các lá già tầng dưới bị đốm và mang khỏi ruộng',
        'Chuyển sang tưới gốc buổi sáng và phủ rơm/màng phủ nông nghiệp',
        'Sử dụng thuốc bảo vệ gốc đồng hoặc sinh học theo nhãn hướng dẫn khi cần',
      ],
      en: [
        'Prune and discard heavily affected lower leaves away from beds',
        'Switch to morning soil-level irrigation and mulch bare soil',
        'Use registered copper or biofungicide protectants strictly per label directions',
      ],
    },
    prevention: {
      vi: [
        'Luân canh khác họ cà 2–3 vụ liên tiếp',
        'Làm giàn cao, tỉa nhánh gốc giữ tán thoáng gió',
      ],
      en: [
        'Rotate away from solanaceous crops for 2–3 seasons',
        'Stake and prune lower suckers for rapid canopy drying',
      ],
    },
    references: [
      { label: 'FAO — Integrated Pest Management', url: 'https://www.fao.org/plant-production-protection/en/' },
      { label: 'Cornell Vegetable Extension', url: 'https://www.vegetables.cornell.edu/' },
    ],
    imagePath: BOTANICAL_IMAGES.tomatoBlight,
    datasetSource: 'PlantVillage, PlantDoc & FAO',
  },
  {
    id: 'powdery-mildew',
    commonName: { vi: 'Bệnh phấn trắng (dưa leo, bí, rau)', en: 'Powdery Mildew' },
    scientificName: 'Podosphaera xanthii / Erysiphe spp.',
    category: 'Fungal',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Dưa leo', 'Bí đỏ', 'Dưa hấu', 'Ớt'], en: ['Cucumber', 'Pumpkin', 'Watermelon', 'Chili Pepper'] },
    affectedParts: ['leaf', 'stem', 'flower'],
    regions: ['north', 'central', 'south'],
    typicalSeverity: 'moderate',
    summary: {
      vi: 'Tạo lớp bột trắng mịn bám trên bề mặt lá bầu bí và rau màu, phát triển mạnh ngay cả khi trời khô nếu tán cây bí ẩm.',
      en: 'Surface fungal infection forming dusty white coatings on cucurbits and garden crops even without standing rain when canopy humidity is high.',
    },
    symptoms: {
      vi: [
        'Mảng nấm màu trắng xám như phấn bám rải rác trên và dưới lá',
        'Lá dần ngả vàng, giòn và quăn mép khi bị phủ dày',
        'Hoa và chồi non có thể biến dạng, giảm đậu quả',
      ],
      en: [
        'White powdery patches on upper and lower leaf surfaces',
        'Gradual yellowing, brittleness, and curling of heavily coated leaves',
        'Distorted flower buds and reduced fruit set',
      ],
    },
    causes: {
      vi: [
        'Bào tử gió lan từ cây ký chủ lân cận',
        'Trồng dày thiếu nắng, bón thừa đạm làm mô lá mềm',
      ],
      en: [
        'Windborne conidia dispersing from neighboring hosts',
        'Shaded overcrowded canopies and excess nitrogen fertilizer',
      ],
    },
    transmission: {
      vi: 'Phát tán chủ yếu qua gió nhẹ và tiếp xúc trực tiếp giữa lá cây bệnh với lá khỏe.',
      en: 'Disperses primarily via gentle wind currents and direct leaf contact.',
    },
    treatments: {
      vi: [
        'Cắt bỏ lá phủ nặng nhẹ nhàng vào túi kín tránh rung phát tán bào tử',
        'Tăng cường thông thoáng giàn và ánh sáng buổi sáng',
        'Có thể dùng chế phẩm sinh học, kali bicacbonat hoặc dầu khoáng theo khuyến cáo nhiệt độ',
      ],
      en: [
        'Carefully bag severely coated leaves without shaking spores onto healthy foliage',
        'Improve trellis spacing and morning sunlight exposure',
        'Apply biologicals, potassium bicarbonate, or horticultural oil within safe temperature limits',
      ],
    },
    prevention: {
      vi: [
        'Chọn giống dưa bí kháng/ít nhiễm phấn trắng',
        'Bón cân đối phân NPK và giữ khoảng cách leo giàn thông thoáng',
      ],
      en: [
        'Select tolerant cucurbit cultivars recommended for local seasons',
        'Avoid excessive nitrogen and keep vines well spaced',
      ],
    },
    references: [
      { label: 'UC IPM — Powdery Mildew', url: 'https://ipm.ucanr.edu/' },
      { label: 'CABI PlantwisePlus', url: 'https://plantwiseplusknowledgebank.org/' },
    ],
    imagePath: BOTANICAL_IMAGES.powderyMildew,
    datasetSource: 'PlantVillage & PlantDoc',
  },
  {
    id: 'banana-panama-wilt',
    commonName: { vi: 'Bệnh héo rũ Panama trên chuối', en: 'Banana Panama Wilt' },
    scientificName: 'Fusarium oxysporum f. sp. cubense',
    category: 'Fungal',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Chuối'], en: ['Banana'] },
    affectedParts: ['leaf', 'stem', 'root', 'whole_plant'],
    regions: ['north', 'central', 'south'],
    typicalSeverity: 'critical',
    summary: {
      vi: 'Bệnh nấm đất cực kỳ dai dẳng gây vàng lá, gãy gục cuống và thâm đen mạch dẫn thân giả chuối.',
      en: 'A persistent soil-borne vascular wilt fungus causing leaf yellowing, petiole collapse, and dark pseudostem vascular discoloration.',
    },
    symptoms: {
      vi: [
        'Lá già ngả vàng từ mép vào trong rồi gục sát xuống thân giả giống “váy rách”',
        'Cắt ngang thân giả thấy các bó mạch dẫn nâu đỏ hoặc đen sẫm',
        'Thân giả có thể nứt dọc gần gốc ở giai đoạn nặng',
      ],
      en: [
        'Older leaves yellowing along margins and collapsing around the pseudostem like a skirt',
        'Reddish-brown to black discoloration in internal vascular bundles',
        'Longitudinal splitting near the base of the pseudostem',
      ],
    },
    causes: {
      vi: [
        'Nấm Fusarium lưu tồn trong đất nhiều năm dưới dạng bào tử hậu bền vững',
        'Cây giống chồi bị nhiễm tiềm ẩn hoặc đất chua thoát nước kém',
      ],
      en: [
        'Soil-borne chlamydospores persisting for years in infested soil',
        'Infected planting suckers and acidic poorly drained land',
      ],
    },
    transmission: {
      vi: 'Lây lan qua cây giống, đất dính bánh xe/giày ủng, dụng cụ và nước tưới chảy tràn.',
      en: 'Moves via infected planting material, soil on tools/boots, and runoff water.',
    },
    treatments: {
      vi: [
        'Không có thuốc chữa khỏi hoàn toàn cây đã nhiễm mạch dẫn; cần cách ly vùng bệnh ngay',
        'Rửa sạch công cụ và giày ủng bằng dung dịch khử khuẩn trước khi sang lô khác',
        'Chuyển đổi cơ cấu cây trồng hoặc dùng giống chuối kháng (như một số dòng cấy mô được khuyến cáo)',
      ],
      en: [
        'No curative fungicide restores infected vascular tissue; isolate affected clumps promptly',
        'Disinfect boots and tools before moving between blocks',
        'Rotate to non-host crops or adopt verified resistant tissue-culture lines',
      ],
    },
    prevention: {
      vi: [
        'Sử dụng 100% cây chuối giống nuôi cấy mô sạch bệnh',
        'Nâng pH đất bằng vôi và tăng hữu cơ vi sinh',
      ],
      en: [
        'Plant certified disease-free tissue-culture banana seedlings',
        'Lime acidic soils and build organic microbial diversity',
      ],
    },
    references: [
      { label: 'FAO — Fusarium Wilt TR4 Guidance', url: 'https://www.fao.org/plant-production-protection/en/' },
      { label: 'CABI Compendium', url: 'https://www.cabidigitallibrary.org/product/qc' },
    ],
    datasetSource: 'FAO, CABI & PPRI',
  },
  {
    id: 'citrus-hlb',
    commonName: { vi: 'Bệnh vàng lá gân xanh cây có múi (HLB)', en: 'Citrus Greening (HLB)' },
    scientificName: 'Candidatus Liberibacter asiaticus',
    category: 'Bacterial',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Cam, quýt, bưởi, chanh'], en: ['Citrus Fruits'] },
    affectedParts: ['leaf', 'fruit', 'whole_plant'],
    regions: ['north', 'central', 'south'],
    typicalSeverity: 'critical',
    summary: {
      vi: 'Bệnh vi khuẩn nội sinh cực kỳ nghiêm trọng lây qua rầy chổng cánh châu Á, dễ nhầm với thiếu vi lượng nếu không quan sát kỹ tính bất đối xứng của đốm vàng.',
      en: 'A devastating phloem-limited bacterial disease vectored by the Asian citrus psyllid; mottled yellowing is asymmetric across the midrib.',
    },
    symptoms: {
      vi: [
        'Vết vàng lốm đốm không đối xứng qua gân chính (khác với thiếu sắt/kẽm thường đối xứng)',
        'Trái nhỏ, méo mó, chín ngược từ cuống xuống đít trái và hạt lép đen',
        'Cành khô ngọn dần và tán cây suy kiệt',
      ],
      en: [
        'Asymmetric blotchy yellow mottling across opposite sides of the leaf midrib',
        'Small lopsided fruit with inverted coloration and aborted dark seeds',
        'Progressive twig dieback and canopy decline',
      ],
    },
    causes: {
      vi: [
        'Vi khuẩn lây truyền qua môi giới rầy chổng cánh Diaphorina citri',
        'Sử dụng mắt ghép hoặc cây giống không sạch bệnh',
      ],
      en: [
        'Transmission via the Asian citrus psyllid vector (Diaphorina citri)',
        'Propagating infected budwood or uncertified seedlings',
      ],
    },
    transmission: {
      vi: 'Rầy chổng cánh chích hút nhựa cây bệnh rồi bay truyền sang chồi non cây khỏe.',
      en: 'Psyllids acquire the bacterium while feeding on infected shoots and transmit it to healthy flushes.',
    },
    treatments: {
      vi: [
        'Hiện chưa có thuốc đặc trị khỏi hoàn toàn vi khuẩn HLB ngoài vườn',
        'Cần xác nhận qua cơ quan BVTV địa phương; loại bỏ cây bệnh nặng để tránh lây cho vườn',
        'Quản lý chặt chẽ rầy chổng cánh bằng thiên địch, bẫy vàng và chăm sóc chồi tập trung',
      ],
      en: [
        'No cure exists for HLB-infected field trees; confirm suspicious trees via local plant clinics',
        'Remove confirmed severely infected trees to eliminate inoculum reservoirs',
        'Strictly manage psyllid vectors during synchronized flushing periods',
      ],
    },
    prevention: {
      vi: [
        'Chỉ trồng cây giống sạch bệnh trong nhà lưới có kiểm định',
        'Kiểm tra đọt non định kỳ và giữ vườn thông thoáng',
      ],
      en: [
        'Use exclusively certified disease-free nursery stock grown under insect-proof screening',
        'Scout young shoots regularly for psyllid nymphs and eggs',
      ],
    },
    references: [
      { label: 'Viện BVTV (PPRI)', url: 'https://ppri.org.vn/' },
      { label: 'FAO — Citrus Greening Management', url: 'https://www.fao.org/plant-production-protection/en/' },
    ],
    datasetSource: 'PPRI, FAO & CABI',
  },
  {
    id: 'cassava-mosaic',
    commonName: { vi: 'Bệnh khảm lá sắn (khoai mì)', en: 'Cassava Mosaic Disease' },
    scientificName: 'Sri Lankan cassava mosaic virus (SLCMV)',
    category: 'Viral',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: { vi: ['Sắn (Khoai mì)'], en: ['Cassava'] },
    affectedParts: ['leaf', 'whole_plant'],
    regions: ['south', 'central', 'north'],
    typicalSeverity: 'high',
    summary: {
      vi: 'Bệnh virus lây truyền qua hom giống và bọ phấn trắng, gây khảm vàng xoăn lá và làm giảm nghiêm trọng trữ lượng tinh bột củ.',
      en: 'A viral disease transmitted by whiteflies and infected stem cuttings, causing yellow mosaic distortion and sharp root-yield loss.',
    },
    symptoms: {
      vi: [
        'Lá khảm loang lổ xanh đậm xen vàng nhạt không đều',
        'Phiến lá xoăn vặn, nhăn nhúm, biến dạng thu hẹp',
        'Cây lùn, củ nhỏ và ít tinh bột hơn rõ rệt',
      ],
      en: [
        'Irregular mottled patches of pale yellow and dark green across leaflets',
        'Curled, twisted, and narrowed distorted foliage',
        'Stunted plant stature and markedly smaller storage roots',
      ],
    },
    causes: {
      vi: [
        'Dùng hom giống lấy từ ruộng đã nhiễm virus',
        'Mật độ bọ phấn trắng Bemisia tabaci cao trong mùa khô nóng',
      ],
      en: [
        'Replanting stem cuttings harvested from infected fields',
        'High populations of whitefly vectors (Bemisia tabaci)',
      ],
    },
    transmission: {
      vi: 'Truyền qua hom giống nhân vô tính và bọ phấn trắng chích hút.',
      en: 'Spreads through infected vegetative cuttings and whitefly feeding.',
    },
    treatments: {
      vi: [
        'Nhổ bỏ, tiêu hủy cây bệnh khi mới xuất hiện lẻ tẻ trên ruộng còn trẻ',
        'Tuyệt đối không giữ hom giống từ ruộng có tỷ lệ khảm lá cao',
      ],
      en: [
        'Rogue and destroy isolated infected plants early in the season',
        'Never retain stem cuttings from mosaic-affected plots',
      ],
    },
    prevention: {
      vi: [
        'Ưu tiên nguồn hom sạch bệnh và giống kháng/chống chịu do viện nghiên cứu khuyến cáo',
        'Vệ sinh cỏ dại ký chủ của bọ phấn trắng quanh bờ ruộng',
      ],
      en: [
        'Source verified clean cuttings and recommended tolerant varieties',
        'Control alternate weed hosts harboring whiteflies around field margins',
      ],
    },
    references: [
      { label: 'Cục BVTV (PPD)', url: 'https://www.ppd.gov.vn/' },
      { label: 'CABI PlantwisePlus', url: 'https://plantwiseplusknowledgebank.org/' },
    ],
    datasetSource: 'PPD, PPRI & CABI',
  },
  {
    id: 'iron-chlorosis',
    commonName: { vi: 'Vàng lá gân xanh (sinh lý / thiếu vi lượng)', en: 'Interveinal Chlorosis (Abiotic)' },
    scientificName: 'Physiological nutrient deficiency',
    category: 'Abiotic',
    evidenceBasis: 'field_reference',
    affectedCrops: {
      vi: ['Cây có múi', 'Sầu riêng', 'Cà chua', 'Rau màu'],
      en: ['Citrus Fruits', 'Durian', 'Tomato', 'Vegetables'],
    },
    affectedParts: ['leaf', 'whole_plant'],
    regions: ['north', 'central', 'south'],
    typicalSeverity: 'low',
    summary: {
      vi: 'Rối loạn không lây nhiễm do pH đất không phù hợp, úng rễ hoặc thiếu sắt/magiê. Thường đối xứng đều qua gân giữa lá.',
      en: 'Non-infectious nutrient imbalance linked to soil pH, poor root aeration, or iron/magnesium deficiency, usually symmetric across the midrib.',
    },
    symptoms: {
      vi: [
        'Mô thịt lá chuyển vàng nhạt trong khi hệ gân lá vẫn giữ màu xanh rõ',
        'Thiếu sắt xuất hiện trước ở lá non; thiếu magiê xuất hiện trước ở lá già',
        'Không có bào tử nấm, ổ loét hay dịch nhầy vi khuẩn',
      ],
      en: [
        'Interveinal yellowing while major veins stay distinctly green',
        'Iron deficiency starts on young tips; magnesium starts on older leaves',
        'No fungal spores, concentric lesions, or bacterial ooze',
      ],
    },
    causes: {
      vi: [
        'Đất kiềm hoặc bón quá nhiều vôi làm khóa khả năng hấp thu sắt',
        'Đất nén chặt, úng nước làm rễ thiếu oxy hấp thu khoáng',
      ],
      en: [
        'Alkaline soil pH restricting micronutrient solubility',
        'Waterlogged or compacted soil reducing root uptake efficiency',
      ],
    },
    transmission: {
      vi: 'Không lây truyền giữa các cây (tác nhân phi sinh học).',
      en: 'Non-transmissible abiotic disorder.',
    },
    treatments: {
      vi: [
        'Đo kiểm pH đất và độ ẩm vùng rễ trước khi bổ sung thêm phân',
        'Cải tạo thoát nước, bổ sung hữu cơ và vi lượng dạng chelate theo hướng dẫn kỹ thuật',
      ],
      en: [
        'Test soil pH and moisture before applying corrective fertilizers',
        'Improve drainage and apply targeted chelated micronutrients as guided by soil tests',
      ],
    },
    prevention: {
      vi: [
        'Bón phân cân đối hữu cơ – vô cơ, tránh lạm dụng vôi hoặc lân quá mức',
        'Duy trì tơi xốp đất mặt định kỳ',
      ],
      en: [
        'Balance organic and mineral inputs and avoid over-liming',
        'Maintain aerated, well-structured root zones',
      ],
    },
    references: [
      { label: 'FAO — Soil Fertility Guide', url: 'https://www.fao.org/soils-portal/en/' },
      { label: 'UC IPM — Abiotic Disorders', url: 'https://ipm.ucanr.edu/' },
    ],
    datasetSource: 'FAO & University Extension',
  },
  {
    id: 'healthy-reference',
    commonName: { vi: 'Mẫu lá khỏe mạnh chuẩn', en: 'Healthy Foliage Baseline' },
    scientificName: '',
    category: 'Healthy Reference',
    evidenceBasis: 'confirmed_scientific',
    affectedCrops: {
      vi: ['Ớt chuông', 'Cà chua', 'Sầu riêng', 'Cây trồng phổ biến'],
      en: ['Bell Pepper', 'Tomato', 'Durian', 'Broadleaf Crops'],
    },
    affectedParts: ['leaf', 'stem', 'root', 'fruit', 'flower', 'trunk_bark', 'whole_plant'],
    regions: ['north', 'central', 'south'],
    typicalSeverity: 'none',
    summary: {
      vi: 'Mẫu đối chứng thể hiện sắc tố diệp lục đồng đều, mép lá nguyên vẹn, gân lá sắc nét và bộ rễ trắng khỏe không có dấu hiệu sâu bệnh.',
      en: 'Baseline control showing uniform chlorophyll, intact margins, crisp venation, and firm healthy roots free of visible stress.',
    },
    symptoms: {
      vi: [
        'Màu xanh đồng đều đặc trưng theo giống và tuổi lá',
        'Bề mặt lá sạch, không đốm hoại tử, không phủ phấn hay tảo',
        'Thân cứng vững, rễ tơ trắng sáng khi kiểm tra',
      ],
      en: [
        'Uniform species-typical green coloration',
        'Clean leaf lamina without necrotic spots, powder, or algal crust',
        'Firm stems and crisp white feeder root tips',
      ],
    },
    causes: {
      vi: ['Tưới tiêu cân đối, đất thoát nước tốt, đủ ánh sáng và dinh dưỡng hợp lý'],
      en: ['Balanced irrigation, aerated soil, adequate light, and proper nutrition'],
    },
    transmission: {
      vi: 'Không áp dụng.',
      en: 'Not applicable.',
    },
    treatments: {
      vi: ['Không cần xử lý thuốc; tiếp tục theo dõi định kỳ mỗi tuần'],
      en: ['No treatment required; maintain routine weekly scouting'],
    },
    prevention: {
      vi: [
        'Lưu ảnh cây khỏe vào lịch sử để dễ so sánh khi thời tiết chuyển mùa',
        'Kiểm tra mặt dưới lá và cổ rễ định kỳ',
      ],
      en: [
        'Save healthy baseline photos in History for seasonal comparisons',
        'Scout leaf undersides and basal stems routinely',
      ],
    },
    references: [
      { label: 'PlantVillage Reference', url: 'https://plantvillage.psu.edu/' },
      { label: 'FAO — GAP Practices', url: 'https://www.fao.org/agriculture/en/' },
    ],
    imagePath: BOTANICAL_IMAGES.healthyLeaf,
    datasetSource: 'PlantVillage Control Baseline',
  },
];

// Vietnam-focused crop care guide & species directory covering all requested crops
export const VIETNAM_CROP_PROFILES: VietnamCropProfile[] = [
  {
    id: 'rice',
    name: { vi: 'Lúa', en: 'Rice' },
    scientificName: 'Oryza sativa',
    group: 'commercial',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Điều tiết nước ướt – khô xen kẽ (AWD), giữ ẩm ổn định lúc đẻ nhánh và làm đòng; rút nước trước thu hoạch 7–10 ngày.',
      en: 'Use alternate wetting and drying (AWD); hold steady shallow water during tillering and panicle initiation; drain before harvest.',
    },
    fertilization: {
      vi: 'Bón phân theo bảng so màu lá, cân đối N-P-K và bổ sung Silic giúp cứng cây hạn chế đạo ôn.',
      en: 'Apply split nitrogen using leaf color charts, balanced with P, K, and silicon to strengthen stalks.',
    },
    pruning: {
      vi: 'Không tỉa tán; sạ thưa hợp lý (1 phải 5 giảm) để tán thông thoáng ánh sáng.',
      en: 'Maintain moderate sowing density to improve airflow and lower canopy humidity.',
    },
    diseasePrevention: {
      vi: 'Chọn giống kháng đạo ôn/rầy nâu, xử lý rơm rạ sau gặt và theo dõi sát khi sáng nhiều sương.',
      en: 'Select blast-tolerant varieties, manage stubble post-harvest, and scout closely after cool foggy mornings.',
    },
    keyDiseaseIds: ['rice-blast'],
  },
  {
    id: 'durian',
    name: { vi: 'Sầu riêng', en: 'Durian' },
    scientificName: 'Durio zibethinus',
    group: 'commercial',
    regions: ['south', 'central'],
    watering: {
      vi: 'Lên mô cao thoát nước tốt mùa mưa; tưới đủ ẩm đều giai đoạn nuôi bông và nuôi trái, tránh sốc nước.',
      en: 'Grow on high well-drained mounds; irrigate steadily during flowering and fruit fill to avoid stress cracking.',
    },
    fertilization: {
      vi: 'Tăng phân hữu cơ hoai mục ủ Trichoderma sau thu hoạch; hạn chế bón thừa đạm khi sắp mưa dầm.',
      en: 'Replenish compost inoculated with Trichoderma post-harvest; avoid heavy nitrogen ahead of continuous rains.',
    },
    pruning: {
      vi: 'Tỉa bỏ cành vượt, cành sát đất và cành sâu bệnh sau mỗi vụ để ánh nắng lọt vào thân gỗ chính.',
      en: 'Remove water shoots, low drooping limbs, and dead twigs post-harvest so sunlight dries the main trunk.',
    },
    diseasePrevention: {
      vi: 'Kiểm tra sớm vết xì mủ thân, cháy lá và đốm rong vào đầu mùa mưa.',
      en: 'Inspect bark collars, inner canopies, and tips early in the rainy season.',
    },
    keyDiseaseIds: ['durian-leaf-blight', 'durian-algal-spot', 'iron-chlorosis'],
  },
  {
    id: 'coffee',
    name: { vi: 'Cà phê', en: 'Coffee' },
    scientificName: 'Coffea canephora / C. arabica',
    group: 'commercial',
    regions: ['central', 'north'],
    watering: {
      vi: 'Tưới phân hóa mầm hoa đúng thời điểm mùa khô Tây Nguyên, tránh tưới tràn gây úng cục bộ.',
      en: 'Time dry-season bloom irrigation carefully without saturating basins.',
    },
    fertilization: {
      vi: 'Chia nhỏ NPK 3–4 đợt trong mùa mưa, kết hợp hữu cơ giữ ẩm và trung vi lượng kẽm, bo.',
      en: 'Split NPK across 3–4 rainy-season applications alongside organic mulch and zinc/boron.',
    },
    pruning: {
      vi: 'Tỉa cành tăm, cành già vô hiệu và hãm ngọn để duy trì khung tán thông thoáng.',
      en: 'Remove unproductive interior twigs and suckers to optimize airflow and light.',
    },
    diseasePrevention: {
      vi: 'Tập trung phòng gỉ sắt đầu mùa mưa và tuyến trùng rễ trên vườn già.',
      en: 'Prioritize early wet-season leaf rust monitoring and root health checks.',
    },
    keyDiseaseIds: ['coffee-leaf-rust'],
  },
  {
    id: 'black-pepper',
    name: { vi: 'Hồ tiêu', en: 'Black Pepper' },
    scientificName: 'Piper nigrum',
    group: 'commercial',
    regions: ['central', 'south'],
    watering: {
      vi: 'Thoát nước rãnh nhanh mùa mưa; tưới nhỏ giọt tiết kiệm vào mùa khô.',
      en: 'Guarantee rapid drainage during rains; switch to controlled drip watering in dry months.',
    },
    fertilization: {
      vi: 'Bón hữu cơ vi sinh và vôi nông nghiệp duy trì pH 5.5–6.5, tránh làm xước rễ khi bón.',
      en: 'Apply microbial compost and lime to keep pH 5.5–6.5 without disturbing surface roots.',
    },
    pruning: {
      vi: 'Tỉa bớt cành sát đất cách mặt đất tối thiểu 30–40 cm tránh bắn bào tử nấm.',
      en: 'Lift lower lateral vines 30–40 cm above soil to prevent rain-splash infection.',
    },
    diseasePrevention: {
      vi: 'Cô lập trụ bệnh chết nhanh sớm, không để nước mưa chảy tràn qua nhiều hàng.',
      en: 'Isolate suspect quick-wilt posts immediately and redirect surface runoff.',
    },
    keyDiseaseIds: ['black-pepper-quick-wilt', 'durian-algal-spot'],
  },
  {
    id: 'dragon-fruit',
    name: { vi: 'Thanh long', en: 'Dragon Fruit' },
    scientificName: 'Hylocereus spp.',
    group: 'commercial',
    regions: ['central', 'south'],
    watering: {
      vi: 'Cây chịu hạn tốt nhưng rất dễ thối nếu đọng nước; tưới vừa ẩm rễ nông.',
      en: 'Drought-tolerant yet sensitive to waterlogging; irrigate shallow roots moderately.',
    },
    fertilization: {
      vi: 'Ưu tiên hữu cơ hoai mục, kali và canxi giai đoạn nuôi trái để cứng vỏ.',
      en: 'Supply compost, potassium, and calcium during fruit fill for firm peel quality.',
    },
    pruning: {
      vi: 'Tỉa cành già, cành chồng chéo và thu gom sạch cành bệnh khỏi chân trụ.',
      en: 'Thin overlapping mature stems and haul pruned diseased tissue out of the plot.',
    },
    diseasePrevention: {
      vi: 'Phòng sớm đốm nâu/tắc kè trước các đợt mưa kéo dài.',
      en: 'Scout young cladodes closely before extended monsoon rain spells.',
    },
    keyDiseaseIds: ['dragon-fruit-brown-spot'],
  },
  {
    id: 'rubber',
    name: { vi: 'Cao su', en: 'Rubber' },
    scientificName: 'Hevea brasiliensis',
    group: 'commercial',
    regions: ['south', 'central'],
    watering: {
      vi: 'Phụ thuộc nước mưa tự nhiên; ưu tiên giữ ẩm bằng thảm cỏ phủ và mương chống xói mòn.',
      en: 'Mostly rainfed; protect soil moisture using legume cover crops and contour trenches.',
    },
    fertilization: {
      vi: 'Bón cân đối NPK theo tuổi cây và giai đoạn ra lá non sau mùa rụng lá.',
      en: 'Apply balanced NPK aligned with tree age and post-wintering refoliation.',
    },
    pruning: {
      vi: 'Tỉa cành thấp giai đoạn kiến thiết cơ bản để tạo thân cạo thẳng, thoáng.',
      en: 'Prune low side branches during establishment for clean straight tapping trunks.',
    },
    diseasePrevention: {
      vi: 'Theo dõi phấn trắng, rụng lá mùa mưa và loét sọc mặt cạo bằng vệ sinh dao cạo.',
      en: 'Monitor powdery mildew, abnormal leaf fall, and sanitize tapping knives regularly.',
    },
    keyDiseaseIds: ['powdery-mildew'],
  },
  {
    id: 'mango',
    name: { vi: 'Xoài', en: 'Mango' },
    scientificName: 'Mangifera indica',
    group: 'commercial',
    regions: ['south', 'central', 'north'],
    watering: {
      vi: 'Ngưng tưới tạo khô hạn ngắn trước xử lý ra hoa; tưới đều khi đậu trái non.',
      en: 'Moderate soil moisture prior to flowering induction; resume even irrigation during fruit fill.',
    },
    fertilization: {
      vi: 'Bổ sung hữu cơ và NPK cân đối sau thu hoạch, thêm canxi-bo giai đoạn ra bông.',
      en: 'Apply post-harvest compost and balanced NPK, adding calcium and boron before bloom.',
    },
    pruning: {
      vi: 'Tạo tán thấp hình chén thoáng giữa giúp giảm thán thư bông và trái.',
      en: 'Keep an open-center canopy to minimize blossom and fruit anthracnose.',
    },
    diseasePrevention: {
      vi: 'Bao trái sớm để hạn chế ruồi đục quả và đốm đen vỏ.',
      en: 'Bag developing fruits early to protect against fruit flies and peel spotting.',
    },
    keyDiseaseIds: ['durian-algal-spot', 'powdery-mildew'],
  },
  {
    id: 'banana',
    name: { vi: 'Chuối', en: 'Banana' },
    scientificName: 'Musa spp.',
    group: 'commercial',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Cần ẩm đều nhưng thoát nước tốt; rãnh thoát nước sâu ở vùng đất trũng ĐBSCL.',
      en: 'Needs steady moisture paired with good drainage ditches to avoid root hypoxia.',
    },
    fertilization: {
      vi: 'Bón kali cao khi trổ buồng và phân hữu cơ quanh tán rễ nông.',
      en: 'Emphasize potassium during bunch development alongside organic mulches.',
    },
    pruning: {
      vi: 'Tỉa bớt chồi con, giữ 1–2 chồi khỏe; cắt bỏ lá khô héo sát gốc.',
      en: 'Manage followers carefully and remove old dry leaf skirts promptly.',
    },
    diseasePrevention: {
      vi: 'Dùng cây cấy mô sạch bệnh để ngăn ngừa Panama lây lan qua đất.',
      en: 'Start exclusively with clean tissue-culture plants to keep Panama wilt out.',
    },
    keyDiseaseIds: ['banana-panama-wilt'],
  },
  {
    id: 'citrus',
    name: { vi: 'Cây có múi (Cam, Bưởi, Chanh)', en: 'Citrus Fruits' },
    scientificName: 'Citrus spp.',
    group: 'commercial',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Giữ ẩm đều vùng rễ cám, tránh úng kéo dài mùa mưa gây vàng lá thối rễ.',
      en: 'Keep shallow roots evenly moist without waterlogging during monsoon seasons.',
    },
    fertilization: {
      vi: 'Bổ sung hữu cơ hoai mục, magie, kẽm và sắt hợp lý theo pH đất.',
      en: 'Pair organic compost with magnesium, zinc, and iron matched to soil pH.',
    },
    pruning: {
      vi: 'Tỉa cành vượt, cành sâu bệnh và giữ tán thông thoáng tránh rệp sáp, rầy chổng cánh.',
      en: 'Prune crowded interior branches to discourage scale and citrus psyllids.',
    },
    diseasePrevention: {
      vi: 'Kiểm soát chặt rầy chổng cánh và chỉ trồng giống sạch bệnh trong nhà lưới.',
      en: 'Control Asian citrus psyllid and plant certified clean nursery stock.',
    },
    keyDiseaseIds: ['citrus-hlb', 'iron-chlorosis'],
  },
  {
    id: 'longan',
    name: { vi: 'Nhãn', en: 'Longan' },
    scientificName: 'Dimocarpus longan',
    group: 'commercial',
    regions: ['north', 'south'],
    watering: {
      vi: 'Tưới giữ ẩm đều giai đoạn phát triển trái tránh nứt quả khi mưa lớn đột ngột.',
      en: 'Maintain uniform soil moisture during fruit growth to prevent cracking.',
    },
    fertilization: {
      vi: 'Phục hồi cây bằng phân hữu cơ sau thu hoạch; tăng kali trước chín.',
      en: 'Feed organic matter after harvest and boost potassium ahead of ripening.',
    },
    pruning: {
      vi: 'Tỉa cành sau thu hoạch giúp đón sáng và hạn chế sâu đục cuống, đốm rong.',
      en: 'Prune back fruiting shoots after harvest to keep light throughout the crown.',
    },
    diseasePrevention: {
      vi: 'Theo dõi sớm bệnh chổi rồng và bọ xít nhãn vào đợt lộc non.',
      en: 'Monitor emerging flushes closely for witches’ broom and stink bugs.',
    },
    keyDiseaseIds: ['durian-algal-spot'],
  },
  {
    id: 'lychee',
    name: { vi: 'Vải thiều', en: 'Lychee' },
    scientificName: 'Litchi chinensis',
    group: 'commercial',
    regions: ['north'],
    watering: {
      vi: 'Cần giai đoạn khô lạnh phân hóa mầm hoa miền Bắc, sau đó giữ ẩm đều lúc nuôi quả.',
      en: 'Allow cool dry dormancy in Northern VN for flowering, then keep steady moisture.',
    },
    fertilization: {
      vi: 'Bón cân đối NPK theo từng đợt lộc và bổ sung bo giai đoạn trước nở hoa.',
      en: 'Time NPK around flush cycles and add boron prior to flowering.',
    },
    pruning: {
      vi: 'Tỉa tán hình bán cầu thông thoáng sau thu hoạch để giảm ẩm đọng chùm quả.',
      en: 'Thin interior branches post-harvest to lower cluster humidity.',
    },
    diseasePrevention: {
      vi: 'Phòng bệnh sương mai chùm quả khi mùa xuân miền Bắc nồm ẩm kéo dài.',
      en: 'Watch closely for downy blight during persistent humid spring drizzle.',
    },
    keyDiseaseIds: ['durian-algal-spot'],
  },
  {
    id: 'coconut',
    name: { vi: 'Dừa', en: 'Coconut' },
    scientificName: 'Cocos nucifera',
    group: 'commercial',
    regions: ['south', 'central'],
    watering: {
      vi: 'Giữ ẩm chân liếp tốt và ngăn mặn xâm nhập cực đoan trong mùa khô ĐBSCL.',
      en: 'Preserve fresh moisture in delta beds and manage severe salinity spikes.',
    },
    fertilization: {
      vi: 'Bón NPK giàu kali, clo và hữu cơ xung quanh hình chiếu tán rễ.',
      en: 'Supply potassium-rich balanced NPK and organic matter along the drip line.',
    },
    pruning: {
      vi: 'Dọn tàu lá khô và buồng rụng để hạn chế nơi trú ẩn bọ cánh cứng và đuông dừa.',
      en: 'Clear dead fronds promptly to reduce beetle and weevil breeding sites.',
    },
    diseasePrevention: {
      vi: 'Theo dõi sớm sâu đầu đen và bọ vòi voi trên đọt non.',
      en: 'Scout fronds early for black-headed caterpillar and red palm weevil.',
    },
    keyDiseaseIds: ['healthy-reference'],
  },
  {
    id: 'cassava',
    name: { vi: 'Sắn (Khoai mì)', en: 'Cassava' },
    scientificName: 'Manihot esculenta',
    group: 'commercial',
    regions: ['central', 'south', 'north'],
    watering: {
      vi: 'Chịu hạn tốt; đất cần thoát nước cao để tránh thối củ mùa mưa.',
      en: 'Drought-hardy; avoid poorly drained clay soils that rot storage roots.',
    },
    fertilization: {
      vi: 'Bón cân đối N-P-K kết hợp hữu cơ để tránh thoái hóa đất trồng lâu năm.',
      en: 'Rotate or supplement organic matter alongside NPK to preserve soil fertility.',
    },
    pruning: {
      vi: 'Chọn hom khỏe sạch bệnh từ thân bánh tẻ, tỉa bớt mầm yếu.',
      en: 'Select clean mature stem cuttings and keep strong main shoots.',
    },
    diseasePrevention: {
      vi: 'Nhổ bỏ sớm cây có dấu hiệu khảm lá và kiểm soát bọ phấn trắng.',
      en: 'Rogue mosaic-affected plants early and manage whitefly populations.',
    },
    keyDiseaseIds: ['cassava-mosaic'],
  },
  {
    id: 'sweet-potato',
    name: { vi: 'Khoai lang', en: 'Sweet Potato' },
    scientificName: 'Ipomoea batatas',
    group: 'commercial',
    regions: ['south', 'central', 'north'],
    watering: {
      vi: 'Giữ ẩm nhẹ trên luống cao, giảm nước trước thu hoạch để vỏ củ bền.',
      en: 'Irrigate raised ridges moderately and reduce moisture before digging.',
    },
    fertilization: {
      vi: 'Bón vừa phải đạm, tăng cường kali giúp xuống củ nhiều và ít dây.',
      en: 'Moderate nitrogen and emphasize potassium to favor root yield over excess vines.',
    },
    pruning: {
      vi: 'Nhấc dây nhẹ tránh ra rễ phụ quá nhiều làm phân tán dinh dưỡng.',
      en: 'Periodically lift trailing vines to discourage unproductive side roots.',
    },
    diseasePrevention: {
      vi: 'Luân canh lúa hoặc ngô để giảm sùng hà đục củ.',
      en: 'Rotate with flooded rice or corn to suppress sweet potato weevils.',
    },
    keyDiseaseIds: ['healthy-reference'],
  },
  {
    id: 'corn',
    name: { vi: 'Ngô (Bắp)', en: 'Corn / Maize' },
    scientificName: 'Zea mays',
    group: 'commercial',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Đảm bảo đủ ẩm nhất vào giai đoạn trổ cờ, phun râu và ngậm sữa.',
      en: 'Prioritize moisture during tasseling, silking, and grain filling.',
    },
    fertilization: {
      vi: 'Bón lót lân/hữu cơ, bón thúc đạm-kali 2 lần theo giai đoạn 4–6 lá và trước trổ cờ.',
      en: 'Split nitrogen and potassium at 4–6 leaves and prior to tasseling.',
    },
    pruning: {
      vi: 'Mật độ hàng hợp lý giúp thông thoáng và thụ phấn đều.',
      en: 'Keep even row spacing for good airflow and wind pollination.',
    },
    diseasePrevention: {
      vi: 'Theo dõi sớm sâu keo mùa thu và bệnh đốm lá lớn/gỉ sắt.',
      en: 'Scout whorls early for fall armyworm and foliar leaf blights.',
    },
    keyDiseaseIds: ['healthy-reference'],
  },
  {
    id: 'tomato',
    name: { vi: 'Cà chua', en: 'Tomato' },
    scientificName: 'Solanum lycopersicum',
    group: 'vegetable',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Tưới trực tiếp vào gốc buổi sáng, tránh tưới ướt lá và giữ ẩm đều chống nứt/thối đít quả.',
      en: 'Water soil directly each morning; avoid wet foliage and erratic swings.',
    },
    fertilization: {
      vi: 'Bón hữu cơ hoai mục, canxi và kali khi cây đậu trái.',
      en: 'Balance organic compost with calcium and potassium during fruiting.',
    },
    pruning: {
      vi: 'Tỉa nhánh nách và lá già sát đất khi cây lên giàn.',
      en: 'Remove suckers and lower aging leaves once staked.',
    },
    diseasePrevention: {
      vi: 'Luân canh khác họ cà và phòng sớm đốm vòng/mốc sương.',
      en: 'Rotate away from nightshades and monitor early/late blight closely.',
    },
    keyDiseaseIds: ['early-blight', 'iron-chlorosis'],
  },
  {
    id: 'chili',
    name: { vi: 'Ớt', en: 'Chili Pepper' },
    scientificName: 'Capsicum annuum / C. frutescens',
    group: 'vegetable',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Ưa ẩm vừa, đất tơi thoát nước nhanh; tránh úng rễ mùa mưa.',
      en: 'Prefer evenly moist, well-aerated ridges with zero standing water.',
    },
    fertilization: {
      vi: 'Chia nhỏ NPK và canxi-bo giúp bền hoa, hạn chế rụng trái non.',
      en: 'Apply split NPK with calcium and boron to reduce blossom drop.',
    },
    pruning: {
      vi: 'Tỉa nhánh gốc dưới điểm phân cành đầu tiên giúp thoáng gốc.',
      en: 'Clear small shoots below the first main fork for airflow.',
    },
    diseasePrevention: {
      vi: 'Quản lý bọ trĩ truyền virus xoăn lá và thán thư quả.',
      en: 'Monitor thrips/aphids transmitting curl viruses and fruit anthracnose.',
    },
    keyDiseaseIds: ['black-pepper-quick-wilt', 'powdery-mildew'],
  },
  {
    id: 'cucumber',
    name: { vi: 'Dưa leo', en: 'Cucumber' },
    scientificName: 'Cucumis sativus',
    group: 'vegetable',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Tưới sáng sớm vào gốc, hạn chế tưới phun lá buổi chiều.',
      en: 'Water roots in early morning rather than wetting foliage overnight.',
    },
    fertilization: {
      vi: 'Bổ sung kali và hữu cơ đều khi thu hái liên tục.',
      en: 'Feed light frequent potassium and organic nutrients during harvest.',
    },
    pruning: {
      vi: 'Tạo giàn đứng và tỉa bớt lá già tầng dưới.',
      en: 'Train on vertical trellises and remove worn lower leaves.',
    },
    diseasePrevention: {
      vi: 'Theo dõi sát mặt trên/dưới lá phòng phấn trắng và giả sương mai.',
      en: 'Check upper and lower leaves regularly for powdery and downy mildew.',
    },
    keyDiseaseIds: ['powdery-mildew'],
  },
  {
    id: 'eggplant',
    name: { vi: 'Cà tím', en: 'Eggplant' },
    scientificName: 'Solanum melongena',
    group: 'vegetable',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Giữ ẩm ổn định, phủ rơm hoặc màng phủ chống bốc hơi.',
      en: 'Keep soil steadily moist under organic or film mulch.',
    },
    fertilization: {
      vi: 'Ưa đất giàu hữu cơ hoai mục và bón thúc sau mỗi đợt hái.',
      en: 'Supply rich compost and side-dress lightly after harvest flushes.',
    },
    pruning: {
      vi: 'Tỉa bớt cành tăm bên trong tán để tránh rầy và sâu đục quả.',
      en: 'Thin shaded interior shoots to deter borers and leafhoppers.',
    },
    diseasePrevention: {
      vi: 'Luân canh khác họ cà giảm héo xanh vi khuẩn.',
      en: 'Rotate away from tomato/pepper to limit bacterial wilt.',
    },
    keyDiseaseIds: ['early-blight'],
  },
  {
    id: 'cabbage',
    name: { vi: 'Bắp cải', en: 'Cabbage' },
    scientificName: 'Brassica oleracea var. capitata',
    group: 'vegetable',
    regions: ['north', 'central'],
    watering: {
      vi: 'Giữ ẩm nhẹ đều, tránh tưới quá đẫm giai đoạn cuốn bắp gây nứt đầu.',
      en: 'Maintain gentle uniform moisture; avoid sudden saturation during heading.',
    },
    fertilization: {
      vi: 'Bón lót hữu cơ, ngưng bón đạm trước thu hoạch ít nhất 15–20 ngày.',
      en: 'Feed compost early and stop nitrogen top-dressing 15–20 days pre-harvest.',
    },
    pruning: {
      vi: 'Vệ sinh lá già thối quanh gốc để phòng thối nhũn vi khuẩn.',
      en: 'Remove decaying outer wrapper leaves to discourage soft rot.',
    },
    diseasePrevention: {
      vi: 'Trồng vụ mát, luân canh và kiểm soát sâu tơ, bọ nhảy.',
      en: 'Grow in cool seasons and rotate against brassica clubroot and diamondback moth.',
    },
    keyDiseaseIds: ['healthy-reference'],
  },
  {
    id: 'lettuce',
    name: { vi: 'Xà lách', en: 'Lettuce' },
    scientificName: 'Lactuca sativa',
    group: 'vegetable',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Tưới phun sương nhẹ buổi sáng, giữ thoát nước nhanh tránh úng cổ rễ.',
      en: 'Use light morning watering on fast-draining beds to avoid basal rot.',
    },
    fertilization: {
      vi: 'Ưu tiên hữu cơ hoai mục và dung dịch dinh dưỡng nhẹ.',
      en: 'Use mild organic nutrients rather than heavy raw salts.',
    },
    pruning: {
      vi: 'Thu hoạch tỉa lá ngoài hoặc cắt cả cây khi lá còn non mềm.',
      en: 'Harvest outer leaves gently before bolting starts.',
    },
    diseasePrevention: {
      vi: 'Che lưới giảm nhiệt vào mùa nắng và giữ khoảng cách thoáng.',
      en: 'Provide light shade cloth in hot periods and adequate spacing.',
    },
    keyDiseaseIds: ['healthy-reference'],
  },
  {
    id: 'watermelon',
    name: { vi: 'Dưa hấu', en: 'Watermelon' },
    scientificName: 'Citrullus lanatus',
    group: 'vegetable',
    regions: ['south', 'central', 'north'],
    watering: {
      vi: 'Tưới vừa đủ khi nuôi trái, giảm dần nước 7–10 ngày trước thu hoạch tăng độ ngọt.',
      en: 'Irrigate steadily during sizing, then taper water 7–10 days before harvest.',
    },
    fertilization: {
      vi: 'Tăng kali, giảm đạm khi trái bắt đầu lớn.',
      en: 'Shift toward potassium as fruits expand.',
    },
    pruning: {
      vi: 'Chọn giữ 1–2 trái khỏe/dây, tỉa nhánh phụ rối.',
      en: 'Retain 1–2 strong fruits per vine and manage stray runners.',
    },
    diseasePrevention: {
      vi: 'Phủ màng nông nghiệp tránh trái chạm đất ẩm và phòng nứt thân chảy nhựa.',
      en: 'Mulch beds to prevent ground rot and monitor gummy stem blight.',
    },
    keyDiseaseIds: ['powdery-mildew'],
  },
  {
    id: 'pumpkin',
    name: { vi: 'Bí đỏ', en: 'Pumpkin' },
    scientificName: 'Cucurbita moschata',
    group: 'vegetable',
    regions: ['north', 'central', 'south'],
    watering: {
      vi: 'Tưới gốc đều khi ra hoa và nuôi quả, tránh ứ nước.',
      en: 'Keep root zones evenly moist during flowering and fruit set.',
    },
    fertilization: {
      vi: 'Bón hữu cơ hoai mục quanh gốc kết hợp NPK cân đối.',
      en: 'Supply aged compost and balanced NPK along the vine base.',
    },
    pruning: {
      vi: 'Hướng dây gọn và tỉa lá già bệnh tiếp xúc mặt đất.',
      en: 'Direct vines neatly and pull diseased soil-touching leaves.',
    },
    diseasePrevention: {
      vi: 'Theo dõi phấn trắng và khảm lá truyền qua rầy/rệp.',
      en: 'Scout for powdery mildew and aphid-vectored mosaic viruses.',
    },
    keyDiseaseIds: ['powdery-mildew'],
  },
];

export interface BenchmarkDatasetProfile {
  id: 'durian_vietnam' | 'lab_baseline' | 'field_validation';
  title: { vi: string; en: string };
  subtitle: { vi: string; en: string };
  tabLabel: { vi: string; en: string };
  sourceNote: { vi: string; en: string };
  split: { train: number; validation: number; test: number };
  augmentations: { vi: string[]; en: string[] };
  labels: { vi: string[]; en: string[] };
  matrix: number[][];
}

export const BENCHMARK_PROFILES: BenchmarkDatasetProfile[] = [
  {
    id: 'durian_vietnam',
    tabLabel: { vi: 'Lá sầu riêng VN', en: 'VN Durian Leaf' },
    title: {
      vi: 'Giao thức lá sầu riêng Việt Nam',
      en: 'Vietnam Durian Leaf Protocol',
    },
    subtitle: {
      vi: 'Minh họa đánh giá đa lớp trên ảnh lá sầu riêng ngoài vườn Việt Nam',
      en: 'Illustrative multi-class evaluation scheme for Vietnamese orchard durian leaves',
    },
    sourceNote: {
      vi: 'Khung đánh giá minh họa cho nhóm lá khỏe và các bệnh lá sầu riêng phổ biến (cháy lá, đốm rong, thán thư/đốm lá) — chỉ xác nhận chính thức sau khi hoàn tất huấn luyện và kiểm định độc lập.',
      en: 'Illustrative reference matrix covering healthy durian leaves alongside blight, algal spot, and anthracnose — dedicated model claims require completed verified fine-tuning.',
    },
    split: { train: 70, validation: 15, test: 15 },
    augmentations: {
      vi: ['Thay đổi ánh sáng tán vườn', 'Xoay nhẹ (±20°)', 'Cắt ngẫu nhiên vùng tổn thương', 'Cân bằng trắng tự nhiên'],
      en: ['Orchard canopy lighting jitter', 'Rotation (±20°)', 'Lesion-preserving random crop', 'Natural white-balance shift'],
    },
    labels: {
      vi: ['Khỏe mạnh', 'Cháy lá', 'Đốm rong', 'Thán thư'],
      en: ['Healthy', 'Leaf Blight', 'Algal Spot', 'Anthracnose'],
    },
    matrix: [
      [118, 4, 3, 5],
      [5, 111, 6, 8],
      [4, 7, 114, 5],
      [6, 9, 5, 110],
    ],
  },
  {
    id: 'lab_baseline',
    tabLabel: { vi: 'Phòng thí nghiệm', en: 'Lab Backdrop' },
    title: {
      vi: 'Giao thức nền đồng nhất (PlantVillage)',
      en: 'Controlled Backdrop Protocol',
    },
    subtitle: {
      vi: 'Minh họa tách tập đơn lá nền chuẩn phòng thí nghiệm',
      en: 'Illustrative PlantVillage-style single-leaf studio split',
    },
    sourceNote: {
      vi: 'Ví dụ tham khảo cho thấy nền đơn sắc giúp chỉ số phòng thí nghiệm cao hơn thực tế ngoài đồng.',
      en: 'Reference example showing how clean uniform backgrounds elevate apparent classifier metrics.',
    },
    split: { train: 70, validation: 15, test: 15 },
    augmentations: {
      vi: ['Lật ngang ngẫu nhiên', 'Xoay (±15°)', 'Biến thiên màu (±10%)', 'Chuẩn hóa 224×224'],
      en: ['Random horizontal flip', 'Rotation (±15°)', 'Color jitter (±10%)', 'Normalized 224×224 resize'],
    },
    labels: {
      vi: ['Khỏe mạnh', 'Đốm vòng', 'Phấn trắng', 'Đốm vảy táo'],
      en: ['Healthy', 'Early Blight', 'Powdery Mildew', 'Apple Scab'],
    },
    matrix: [
      [142, 3, 2, 3],
      [4, 139, 5, 2],
      [2, 3, 143, 2],
      [3, 4, 2, 141],
    ],
  },
  {
    id: 'field_validation',
    tabLabel: { vi: 'Ngoài đồng thực tế', en: 'Field Conditions' },
    title: {
      vi: 'Giao thức ảnh thực địa (PlantDoc)',
      en: 'Real-World Field Protocol',
    },
    subtitle: {
      vi: 'Minh họa lệch miền khi ánh sáng thay đổi và nền vườn phức tạp',
      en: 'Illustrative PlantDoc-style variable daylight & background split',
    },
    sourceNote: {
      vi: 'Ví dụ lý giải vì sao PlantCare AI chủ động cảnh báo khi độ tin cậy thấp trên ảnh vườn thực tế.',
      en: 'Reference example illustrating domain shift under shadows, soil clutter, and overlapping leaves.',
    },
    split: { train: 70, validation: 15, test: 15 },
    augmentations: {
      vi: ['Dịch chuyển nền thực địa', 'Biến thiên bóng râm', 'Che khuất một phần', 'Đa dạng độ tương phản'],
      en: ['Background crop jitter', 'Exposure & shadow shifts', 'Partial occlusion cutout', 'Contrast variance'],
    },
    labels: {
      vi: ['Khỏe mạnh', 'Đốm vòng', 'Phấn trắng', 'Đốm vảy táo'],
      en: ['Healthy', 'Early Blight', 'Powdery Mildew', 'Apple Scab'],
    },
    matrix: [
      [126, 9, 8, 7],
      [11, 118, 12, 9],
      [9, 10, 123, 8],
      [8, 13, 7, 122],
    ],
  },
];

export const TRAINING_PIPELINE_STEPS = [
  {
    number: '01',
    title: {
      vi: 'Kiểm định nguồn, nhãn & giấy phép',
      en: 'Source Curation & Licensing Check',
    },
    description: {
      vi: 'Ưu tiên bộ ảnh PlantVillage, PlantDoc và bộ dữ liệu thực địa Việt Nam (bao gồm lá sầu riêng) kết hợp tri thức từ Viện BVTV (PPRI), Cục BVTV (PPD), FAO và CABI.',
      en: 'Combine PlantVillage, PlantDoc, and Vietnamese farm datasets (including durian leaves) with verified PPRI, PPD, FAO, and CABI knowledge.',
    },
  },
  {
    number: '02',
    title: {
      vi: 'Lọc chất lượng & tiền xử lý',
      en: 'Quality Filtering & Preprocessing',
    },
    description: {
      vi: 'Loại bỏ ảnh mờ, trùng lặp, sai nhãn; chuẩn hóa kích thước và cân bằng sáng trong khi giữ nguyên màu sắc đặc trưng của vết bệnh.',
      en: 'Remove corrupted, blurred, or mislabeled frames; normalize luminance while preserving diagnostic lesion color halos.',
    },
  },
  {
    number: '03',
    title: {
      vi: 'Tăng cường dữ liệu thích ứng vườn VN',
      en: 'Domain-Robust Augmentation',
    },
    description: {
      vi: 'Mô phỏng điều kiện bóng râm tán cây, sương ẩm, góc chụp đa dạng và nền đất thực tế để tránh overfitting vào ảnh phòng thí nghiệm.',
      en: 'Apply shadow shifts, rotation, mild blur, and varied natural backgrounds so models generalize to real Vietnamese farms.',
    },
  },
  {
    number: '04',
    title: {
      vi: 'Tách tập chống rò rỉ & kiểm toán chỉ số',
      en: 'Leakage-Free Split & Evaluation',
    },
    description: {
      vi: 'Phân tách Train (70%) / Validation (15%) / Test (15%) theo từng mẫu cây độc lập; đánh giá Accuracy, Precision, Recall, F1-score và ma trận nhầm lẫn.',
      en: 'Partition strictly by specimen into Train (70%), Validation (15%), and Test (15%) sets, auditing Accuracy, Precision, Recall, F1, and confusion matrix.',
    },
  },
];
