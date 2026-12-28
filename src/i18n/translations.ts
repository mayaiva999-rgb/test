import type { AppLanguage, DiseaseCategory, PlantPart, SeverityLevel, VietnamRegionId } from '../types/diagnosis';

export const SUPPORTED_LANGUAGES: AppLanguage[] = ['vi', 'en'];

export interface TranslationSchema {
  appName: string;
  nav: {
    diagnose: string;
    guide: string;
    methodology: string;
    history: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    languageSwitchAria: string;
  };
  parts: Record<PlantPart, string>;
  categories: Record<DiseaseCategory | 'all', string>;
  severity: Record<SeverityLevel, { label: string; description: string }>;
  regions: Record<VietnamRegionId, { label: string; short: string }>;
  home: {
    kicker: string;
    heroTitle: string;
    heroSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    statOrgansLabel: string;
    statOrgansValue: string;
    statRefsLabel: string;
    statRefsValue: string;
    statPolicyLabel: string;
    statPolicyValue: string;
    statSavedLabel: string;
    statSavedValue: (count: number) => string;
    capHeading: string;
    capSubtitle: string;
    cap1Label: string;
    cap1Title: string;
    cap1Body: string;
    cap1Meta: string;
    cap2Label: string;
    cap2Title: string;
    cap2Body: string;
    cap2Link: string;
    cap3Label: string;
    cap3Title: string;
    cap3Body: string;
    cap4Label: string;
    cap4Title: string;
    cap4Body: string;
    cap4Link: string;
    samplesTitle: string;
    samplesSubtitle: string;
    samplesUploadLink: string;
    vietnamCropsTitle: string;
    vietnamCropsSubtitle: string;
    vietnamCropsAction: string;
    commercialLabel: string;
    vegetableLabel: string;
  };
  diagnose: {
    kicker: string;
    title: string;
    subtitle: string;
    dropTitle: string;
    dropLoading: string;
    dropHint: string;
    chooseImages: string;
    addMoreImages: string;
    useCamera: string;
    imagesCount: (count: number, max: number) => string;
    removeImageAria: (name: string) => string;
    clearAll: string;
    analyzingTitle: string;
    analyzingSubtitle: string;
    plantPartLabel: string;
    regionLabel: string;
    regionNone: string;
    provinceLabel: string;
    provinceNone: string;
    weatherNoteLabel: string;
    weatherNotePlaceholder: string;
    notesLabel: string;
    notesHint: string;
    notesPlaceholder: string;
    regionDisclaimer: string;
    analyzeBtn: string;
    analyzingBtn: string;
    disclaimer: string;
    checklistTitle: string;
    checklist: string[];
    samplesHeading: string;
    samplesDesc: string;
    errors: {
      noImage: string;
      maxImages: (max: number) => string;
      invalidType: string;
      emptyFile: string;
      fileTooLarge: string;
      readFailed: string;
      sampleLoadFailed: string;
      apiFallback: string;
    };
  };
  results: {
    scanAnother: string;
    printReport: string;
    saveTop: string;
    savedCloud: string;
    savedLocal: string;
    modelPredictionTag: string;
    imagesAnalyzed: (count: number) => string;
    statusHealthy: string;
    statusUncertain: string;
    statusDiseased: string;
    evidenceEstablished: string;
    evidencePreliminary: string;
    evidenceInsufficient: string;
    confidenceLabel: string;
    confidenceBand: { high: string; moderate: string; low: string };
    confidenceNote: string;
    severityLabel: string;
    affectedPartsLabel: string;
    retakeHeading: string;
    retakeFallback: string;
    retakeBtn: string;
    symptomsTitle: string;
    symptomsEmpty: string;
    causesTitle: string;
    causesEmpty: string;
    transmissionTitle: string;
    treatmentsTitle: string;
    treatmentsEmpty: string;
    preventionTitle: string;
    preventionEmpty: string;
    additionalCareTitle: string;
    alternativesTitle: string;
    alternativesSubtitle: string;
    likelihoodModerate: string;
    likelihoodLow: string;
    saveSectionTitle: string;
    saveSignedInHint: string;
    saveGuestHint: string;
    signInGoogle: string;
    saveNotesPlaceholder: string;
    saveWithNotesBtn: string;
    referencesTitle: string;
    disclaimerPrefix: string;
    imageQualityPrefix: string;
    regionalContextPrefix: string;
  };
  guide: {
    kicker: string;
    title: string;
    subtitle: string;
    tabDiseases: string;
    tabCrops: string;
    searchPlaceholder: string;
    searchCropsPlaceholder: string;
    allParts: string;
    allRegions: string;
    allGroups: string;
    commercialGroup: string;
    vegetableGroup: string;
    showingCount: (shown: number, total: number) => string;
    emptyTitle: string;
    emptyBody: string;
    resetFilters: string;
    viewGuide: string;
    hideGuide: string;
    confirmedScience: string;
    fieldReference: string;
    symptoms: string;
    causes: string;
    transmission: string;
    management: string;
    prevention: string;
    datasetPrefix: string;
    wateringLabel: string;
    fertilizationLabel: string;
    pruningLabel: string;
    diseasePreventionLabel: string;
    commonDiseasesLabel: string;
  };
  methodology: {
    kicker: string;
    title: string;
    subtitle: string;
    noticeStrong: string;
    noticeBody: string;
    pipelineTitle: string;
    benchmarkKicker: string;
    transparencyPrefix: string;
    transparencySuffix: string;
    accuracyLabel: string;
    f1Label: string;
    samplesLabel: string;
    splitLabel: string;
    matrixTitle: string;
    matrixHint: string;
    actualPred: string;
    hoverPrompt: string;
    hoverDetail: (actual: string, pred: string, count: number) => string;
    perClassTitle: string;
    colClass: string;
    colPrecision: string;
    colRecall: string;
    colF1: string;
    colSupport: string;
    augmentationsTitle: string;
    datasetsTitle: string;
    authoritiesTitle: string;
    durianNoteTitle: string;
    durianNoteBody: string;
  };
  history: {
    kicker: string;
    title: string;
    subtitleCloud: (email: string) => string;
    subtitleLocal: string;
    signIn: string;
    signOut: string;
    newScan: string;
    statTotal: string;
    statHealthy: string;
    statDiseased: string;
    statConfirmed: string;
    filterAll: string;
    filterHealthy: string;
    filterDiseased: string;
    filterUncertain: string;
    searchPlaceholder: string;
    loading: string;
    emptyTitle: string;
    emptyFilteredTitle: string;
    emptyBody: string;
    emptyFilteredBody: string;
    startBtn: string;
    cloudBadge: string;
    localBadge: string;
    confidenceText: (score: number) => string;
    confirmedLabel: string;
    predictionLabel: string;
    openReport: string;
    editNotes: string;
    cancelEdit: string;
    confirmDelete: string;
    cancel: string;
    deleteAria: (name: string) => string;
    editPlaceholder: string;
    specialistCheckbox: string;
    saveChanges: string;
    saving: string;
    loadError: string;
    signInError: string;
    signOutError: string;
    saveCloudError: string;
    saveLocalError: string;
  };
  footer: {
    tagline: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationSchema> = {
  vi: {
    appName: 'PlantCare AI',
    nav: {
      diagnose: 'Chẩn đoán',
      guide: 'Cẩm nang',
      methodology: 'Phương pháp',
      history: 'Lịch sử',
      cta: 'Chẩn đoán cây',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu điều hướng',
      languageSwitchAria: 'Chuyển đổi ngôn ngữ',
    },
    parts: {
      leaf: 'Lá',
      stem: 'Thân / cành',
      root: 'Rễ',
      fruit: 'Quả / trái',
      flower: 'Hoa',
      trunk_bark: 'Thân gỗ / vỏ',
      whole_plant: 'Toàn cây',
    },
    categories: {
      all: 'Tất cả nhóm',
      Fungal: 'Nấm bệnh',
      Bacterial: 'Vi khuẩn',
      Viral: 'Virus',
      Oomycete: 'Nấm giả (Oomycete)',
      Algal: 'Tảo gây hại',
      Pest: 'Sâu hại',
      Abiotic: 'Sinh lý / phi sinh học',
      'Healthy Reference': 'Mẫu khỏe mạnh',
    },
    severity: {
      none: {
        label: 'Không có dấu hiệu bệnh',
        description: 'Mô cây đồng đều, chưa thấy vết bệnh đặc trưng.',
      },
      low: {
        label: 'Mức độ nhẹ',
        description: 'Triệu chứng khu trú sớm; biện pháp canh tác thường hiệu quả.',
      },
      moderate: {
        label: 'Mức độ trung bình',
        description: 'Bệnh đang lan rộng; cần tỉa bỏ, vệ sinh và theo dõi sát.',
      },
      high: {
        label: 'Mức độ nặng',
        description: 'Tổn thương lan nhiều trên tán hoặc thân quả; nên tham khảo khuyến nông.',
      },
      critical: {
        label: 'Mức độ nghiêm trọng',
        description: 'Suy kiệt nhanh hoặc có nguy cơ lây lan mạnh; cách ly cây bệnh ngay.',
      },
      unknown: {
        label: 'Chưa xác định',
        description: 'Chưa đủ chi tiết ảnh để ước lượng mức độ bệnh tin cậy.',
      },
    },
    regions: {
      north: { label: 'Miền Bắc (Đồng bằng sông Hồng & Trung du)', short: 'Miền Bắc' },
      central: { label: 'Miền Trung & Tây Nguyên', short: 'Miền Trung / Tây Nguyên' },
      south: { label: 'Miền Nam & Đồng bằng sông Cửu Long', short: 'Miền Nam / ĐBSCL' },
    },
    home: {
      kicker: 'Sàng lọc bệnh cây trồng cho nông nghiệp Việt Nam',
      heroTitle: 'Chẩn đoán bệnh cây bằng khoa học thực tiễn',
      heroSubtitle:
        'Tải lên một hoặc nhiều ảnh lá, thân cành, rễ, quả, hoa hoặc vỏ cây. PlantCare AI phân tích triệu chứng trực quan, cảnh báo trung thực khi ảnh mờ, và gợi ý biện pháp phòng trị dựa trên Viện BVTV, Cục BVTV, FAO và CABI.',
      primaryCta: 'Chẩn đoán cây của bạn',
      secondaryCta: 'Tra cứu thư viện bệnh',
      statOrgansLabel: 'Bộ phận hỗ trợ',
      statOrgansValue: 'Lá, thân, vỏ, rễ, quả, hoa',
      statRefsLabel: 'Nguồn tri thức',
      statRefsValue: 'Viện BVTV, Cục BVTV, FAO, CABI',
      statPolicyLabel: 'Nguyên tắc tin cậy',
      statPolicyValue: 'Yêu cầu chụp lại dưới 50%',
      statSavedLabel: 'Hồ sơ đã lưu',
      statSavedValue: (count) => `${count} lần chẩn đoán`,
      capHeading: 'Thiết kế cho chẩn đoán đáng tin cậy',
      capSubtitle:
        'Mọi dự đoán AI đều được tách biệt rõ khỏi kết quả giám định phòng thí nghiệm và đi kèm quy trình quản lý dịch hại tổng hợp (IPM) phù hợp khí hậu nhiệt đới Việt Nam.',
      cap1Label: '01. Phân tích đa ảnh & đa bộ phận',
      cap1Title: 'Phân biệt cây khỏe, dấu hiệu bệnh và ảnh chưa rõ',
      cap1Body:
        'Hỗ trợ tải tối đa 4 ảnh cùng lúc từ nhiều góc chụp (lá mặt trên, mặt dưới, thân vỏ, rễ hoặc quả). Khi ảnh bị ngược sáng, mờ nét hoặc không phải cây trồng, hệ thống sẽ báo rõ giới hạn thay vì đoán mò.',
      cap1Meta: 'Phân tích AI phía máy chủ · JPEG, PNG, WebP tối đa 6 MB/ảnh',
      cap2Label: '02. Hướng dẫn dựa trên bằng chứng',
      cap2Title: 'Ưu tiên canh tác và IPM trước khi dùng thuốc',
      cap2Body:
        'Mỗi bệnh trình bày rõ tên tiếng Việt, tên tiếng Anh, tên khoa học tác nhân, cơ chế lây lan, mức độ và hướng dẫn phòng trị bám sát khuyến cáo của Viện BVTV, FAO và CABI.',
      cap2Link: 'Xem dữ liệu & phương pháp đánh giá',
      cap3Label: '03. Thích ứng vùng khí hậu Việt Nam',
      cap3Title: 'Ghi nhận bối cảnh Bắc – Trung – Nam',
      cap3Body:
        'Tùy chọn vùng miền, tỉnh thành và ghi chú thời tiết (mưa ẩm, nắng nóng) giúp tham chiếu sát mùa vụ, đồng thời không suy diễn bệnh chỉ từ địa lý.',
      cap4Label: '04. Thư viện bệnh & chăm sóc theo loài',
      cap4Title: 'Tập trung các cây trồng chủ lực tại Việt Nam',
      cap4Body:
        'Bao phủ từ lúa, cà phê, hồ tiêu, sầu riêng, thanh long, xoài, chuối, cây có múi đến cà chua, ớt, dưa leo và rau màu phổ biến.',
      cap4Link: 'Mở thư viện & cẩm nang',
      samplesTitle: 'Thử nhanh với mẫu bệnh Việt Nam & đối chứng',
      samplesSubtitle:
        'Chọn một ảnh mẫu thực tế bên dưới để nạp trực tiếp vào bộ quét AI và xem báo cáo phân tích đầy đủ.',
      samplesUploadLink: 'Hoặc tải ảnh của bạn',
      vietnamCropsTitle: 'Danh mục cây trồng trọng tâm tại Việt Nam',
      vietnamCropsSubtitle:
        'Hệ thống ưu tiên các nhóm cây công nghiệp, cây ăn quả và rau màu phổ biến cùng các bệnh đặc trưng theo điều kiện nhiệt đới gió mùa.',
      vietnamCropsAction: 'Xem hướng dẫn chăm sóc',
      commercialLabel: 'Cây nông nghiệp & thương phẩm',
      vegetableLabel: 'Rau màu & cây vườn nhà',
    },
    diagnose: {
      kicker: 'Bộ quét sức khỏe cây trồng',
      title: 'Tải lên hoặc chụp ảnh mẫu cây',
      subtitle:
        'Bạn có thể gửi tối đa 4 ảnh từ các góc khác nhau (mặt trên/dưới lá, thân cành, rễ, quả hoặc vỏ cây) để phân tích toàn diện hơn.',
      dropTitle: 'Kéo thả ảnh cây trồng vào đây',
      dropLoading: 'Đang nạp ảnh mẫu…',
      dropHint: 'Hỗ trợ JPEG, PNG, WebP (tối đa 6 MB/ảnh, chọn tối đa 4 ảnh cùng lúc).',
      chooseImages: 'Chọn ảnh từ thiết bị',
      addMoreImages: 'Thêm ảnh khác',
      useCamera: 'Chụp bằng camera',
      imagesCount: (count, max) => `Đã chọn ${count}/${max} ảnh`,
      removeImageAria: (name) => `Xóa ảnh ${name}`,
      clearAll: 'Xóa tất cả',
      analyzingTitle: 'Đang phân tích triệu chứng cây trồng…',
      analyzingSubtitle:
        'Đánh giá loài cây, bộ phận tổn thương, đốm bệnh, nấm mốc và độ rõ nét của bộ ảnh.',
      plantPartLabel: 'Bộ phận cây cần kiểm tra',
      regionLabel: 'Vùng miền (tùy chọn)',
      regionNone: 'Không chọn vùng miền',
      provinceLabel: 'Tỉnh / thành phố (tùy chọn)',
      provinceNone: 'Chọn tỉnh / thành phố',
      weatherNoteLabel: 'Bối cảnh thời tiết (tùy chọn)',
      weatherNotePlaceholder: 'Ví dụ: Mưa liên tục 5 ngày, độ ẩm cao, nhiệt độ khoảng 26°C.',
      notesLabel: 'Ghi chú thực địa (tùy chọn)',
      notesHint: 'Mô tả vị trí (ngoài ruộng/trong chậu), lịch tưới bón hoặc thời gian xuất hiện triệu chứng.',
      notesPlaceholder: 'Ví dụ: Lá tầng dưới có đốm nâu lan nhanh từ chóp lá sau đợt mưa đầu mùa.',
      regionDisclaimer:
        'Lưu ý: Thông tin vùng miền và thời tiết chỉ mang tính tham khảo mùa vụ, không dùng để suy đoán bệnh nếu ảnh không có triệu chứng rõ.',
      analyzeBtn: 'Phân tích ảnh cây trồng',
      analyzingBtn: 'Đang phân tích…',
      disclaimer:
        'Kết quả là sàng lọc sơ bộ từ hình ảnh, không thay thế giám định phòng thí nghiệm hoặc khuyến cáo của cán bộ BVTV địa phương.',
      checklistTitle: 'Mẹo chụp ảnh cho kết quả chính xác',
      checklist: [
        'Chụp dưới ánh sáng tự nhiên đều, tránh nắng gắt hoặc bóng che dày.',
        'Lấy nét rõ rìa vết bệnh và bao phủ khoảng 60–80% khung hình.',
        'Gửi kèm ảnh mặt dưới lá, thân vỏ hoặc tổng thể cây nếu triệu chứng phức tạp.',
      ],
      samplesHeading: 'Thử với ảnh mẫu tham khảo',
      samplesDesc: 'Chọn một ảnh mẫu dưới đây (sầu riêng, lúa, thanh long, cà chua, ớt chuông…) để thử nghiệm trực tiếp.',
      errors: {
        noImage: 'Vui lòng tải ít nhất một ảnh cây trồng hoặc chọn ảnh mẫu trước khi phân tích.',
        maxImages: (max) => `Bạn chỉ có thể gửi tối đa ${max} ảnh trong mỗi lần phân tích.`,
        invalidType: 'Chỉ hỗ trợ ảnh định dạng JPEG, PNG hoặc WebP.',
        emptyFile: 'Tệp ảnh được chọn không có dữ liệu.',
        fileTooLarge: 'Mỗi ảnh không được vượt quá 6 MB.',
        readFailed: 'Không thể đọc tệp ảnh đã chọn.',
        sampleLoadFailed: 'Không thể tải ảnh mẫu tham khảo.',
        apiFallback: 'Dịch vụ chẩn đoán đang gặp sự cố. Vui lòng thử lại.',
      },
    },
    results: {
      scanAnother: 'Phân tích ảnh khác',
      printReport: 'In báo cáo',
      saveTop: 'Lưu lịch sử',
      savedCloud: 'Đã lưu đám mây',
      savedLocal: 'Đã lưu trên thiết bị',
      modelPredictionTag: 'Dự đoán mô hình AI',
      imagesAnalyzed: (count) => `Phân tích từ ${count} ảnh`,
      statusHealthy: 'Cây có biểu hiện khỏe mạnh',
      statusUncertain: 'Chưa chắc chắn — cần bổ sung ảnh',
      statusDiseased: 'Phát hiện dấu hiệu nghi bệnh',
      evidenceEstablished: 'Tương đồng triệu chứng rõ ràng',
      evidencePreliminary: 'Sàng lọc sơ bộ — nên xác minh thêm',
      evidenceInsufficient: 'Bằng chứng hình ảnh chưa đủ',
      confidenceLabel: 'Mức độ tin cậy ước tính',
      confidenceBand: { high: 'Cao', moderate: 'Trung bình', low: 'Thấp' },
      confidenceNote: 'Chỉ là ước lượng trực quan từ mô hình',
      severityLabel: 'Đánh giá mức độ nghiêm trọng',
      affectedPartsLabel: 'Bộ phận nghi bị ảnh hưởng',
      retakeHeading: 'Khuyến nghị chụp thêm ảnh rõ hơn',
      retakeFallback:
        'Dữ liệu hình ảnh chưa đủ tin cậy để đưa ra kết luận chính xác. Vui lòng tránh xử lý thuốc khi chưa xác minh rõ bệnh.',
      retakeBtn: 'Tải lại ảnh rõ hơn',
      symptomsTitle: 'Triệu chứng quan sát được',
      symptomsEmpty: 'Chưa ghi nhận triệu chứng bệnh lý rõ rệt.',
      causesTitle: 'Nguyên nhân có thể & yếu tố thuận lợi',
      causesEmpty: 'Chưa đủ cơ sở để suy luận nguyên nhân từ ảnh này.',
      transmissionTitle: 'Phát triển & cơ chế lây lan',
      treatmentsTitle: 'Biện pháp xử lý khuyến nghị',
      treatmentsEmpty: 'Chưa khuyến nghị điều trị khi chưa xác minh được triệu chứng.',
      preventionTitle: 'Phòng ngừa lâu dài',
      preventionEmpty: 'Tiếp tục theo dõi định kỳ và giữ vệ sinh vườn cây.',
      additionalCareTitle: 'Chăm sóc bổ sung & theo dõi',
      alternativesTitle: 'Chẩn đoán phân biệt có thể cân nhắc',
      alternativesSubtitle:
        'Một số bệnh hoặc rối loạn sinh lý có biểu hiện tương tự nhau ngoài đồng ruộng:',
      likelihoodModerate: 'Khả năng trung bình',
      likelihoodLow: 'Khả năng thấp',
      saveSectionTitle: 'Lưu vào lịch sử chẩn đoán',
      saveSignedInHint: 'Bạn đang đăng nhập — bản ghi sẽ lưu riêng tư trên đám mây Firestore.',
      saveGuestHint: 'Khách lưu trực tiếp trên trình duyệt này, hoặc đăng nhập Google để đồng bộ đa thiết bị.',
      signInGoogle: 'Đăng nhập Google',
      saveNotesPlaceholder: 'Ghi chú tùy chọn: lô/vườn, lượng mưa gần đây hoặc ngày kiểm tra lại.',
      saveWithNotesBtn: 'Lưu kèm ghi chú',
      referencesTitle: 'Nguồn tham khảo khoa học & nông nghiệp',
      disclaimerPrefix: 'Lưu ý quan trọng',
      imageQualityPrefix: 'Chất lượng ảnh',
      regionalContextPrefix: 'Bối cảnh vùng miền',
    },
    guide: {
      kicker: 'Thư viện bệnh cây & Cẩm nang chăm sóc',
      title: 'Cẩm nang bệnh cây trồng Việt Nam & phòng ngừa',
      subtitle:
        'Tra cứu tên bệnh tiếng Việt/Anh, triệu chứng, cơ chế lây lan, biện pháp xử lý phù hợp điều kiện canh tác Việt Nam và hướng dẫn chăm sóc theo loài cây.',
      tabDiseases: 'Thư viện bệnh hại',
      tabCrops: 'Chăm sóc theo cây trồng',
      searchPlaceholder: 'Tìm theo tên cây (sầu riêng, lúa, thanh long…), tên bệnh hoặc triệu chứng…',
      searchCropsPlaceholder: 'Tìm tên cây trồng (cà phê, hồ tiêu, xoài, cà chua…)',
      allParts: 'Mọi bộ phận',
      allRegions: 'Mọi vùng',
      allGroups: 'Tất cả nhóm cây',
      commercialGroup: 'Cây nông nghiệp & thương phẩm',
      vegetableGroup: 'Rau màu & vườn nhà',
      showingCount: (shown, total) => `Hiển thị ${shown}/${total} mục`,
      emptyTitle: 'Không tìm thấy mục phù hợp',
      emptyBody: 'Hãy thử bỏ bớt bộ lọc hoặc dùng từ khóa ngắn hơn.',
      resetFilters: 'Đặt lại bộ lọc',
      viewGuide: 'Xem chi tiết',
      hideGuide: 'Thu gọn',
      confirmedScience: 'Tri thức khoa học xác lập',
      fieldReference: 'Tham khảo thực địa',
      symptoms: 'Triệu chứng nhận biết',
      causes: 'Nguyên nhân & điều kiện phát sinh',
      transmission: 'Phát triển & lây lan',
      management: 'Xử lý khuyến nghị (IPM)',
      prevention: 'Phòng ngừa lâu dài',
      datasetPrefix: 'Nguồn mô tả',
      wateringLabel: 'Tưới nước',
      fertilizationLabel: 'Bón phân',
      pruningLabel: 'Tỉa cành & tán',
      diseasePreventionLabel: 'Phòng bệnh trọng tâm',
      commonDiseasesLabel: 'Bệnh thường gặp liên quan',
    },
    methodology: {
      kicker: 'Dữ liệu huấn luyện & Đánh giá mô hình',
      title: 'Quy trình khoa học, minh bạch nguồn dữ liệu và kiểm chứng',
      subtitle:
        'Dự đoán trực tiếp trên PlantCare AI chạy qua mô hình thị giác đa phương thức phía máy chủ, được chỉ thị không suy diễn khi thiếu bằng chứng. Bên dưới là khung đánh giá tiêu chuẩn cho PlantVillage, PlantDoc và bộ dữ liệu lá sầu riêng Việt Nam.',
      noticeStrong: 'Dự đoán AI khác với chẩn đoán xác nhận:',
      noticeBody:
        'Mọi kết quả từ mô hình là sàng lọc trực quan ban đầu. Không sử dụng để tự kết luận dịch hại kiểm dịch hay quyết định phun thuốc quy mô lớn khi chưa kiểm chứng tại chi cục BVTV.',
      pipelineTitle: 'Quy trình xây dựng & tối ưu dữ liệu',
      benchmarkKicker: 'Ma trận đánh giá minh họa (tự động tính từ số liệu bảng)',
      transparencyPrefix: 'Lưu ý minh bạch:',
      transparencySuffix:
        'Các ma trận này minh họa công thức tính Accuracy, Precision, Recall, F1 và hiện tượng lệch miền (domain shift) giữa ảnh phòng thí nghiệm và ảnh vườn Việt Nam — không phải cam kết độ chính xác tuyệt đối trên ảnh người dùng tải lên.',
      accuracyLabel: 'Độ chính xác (Accuracy)',
      f1Label: 'Macro F1-score',
      samplesLabel: 'Mẫu kiểm thử độc lập',
      splitLabel: 'Phân chia Train / Val / Test',
      matrixTitle: 'Ma trận nhầm lẫn (Confusion Matrix)',
      matrixHint: 'Hàng: Thực tế · Cột: Dự đoán',
      actualPred: 'Thực tế \\ Dự đoán',
      hoverPrompt: 'Di chuột vào từng ô để xem số lượng mẫu phân loại.',
      hoverDetail: (actual, pred, count) => `Thực tế "${actual}" được dự đoán là "${pred}": ${count} mẫu.`,
      perClassTitle: 'Precision, Recall & F1 theo từng lớp',
      colClass: 'Lớp bệnh',
      colPrecision: 'Precision',
      colRecall: 'Recall',
      colF1: 'F1-Score',
      colSupport: 'Số mẫu',
      augmentationsTitle: 'Phép tăng cường dữ liệu (Data Augmentation)',
      datasetsTitle: 'Bộ dữ liệu hình ảnh uy tín',
      authoritiesTitle: 'Cơ quan & tài liệu chuyên môn ưu tiên',
      durianNoteTitle: 'Trọng tâm bộ dữ liệu lá sầu riêng Việt Nam',
      durianNoteBody:
        'Các nghiên cứu tại Việt Nam đã công bố bộ ảnh lá sầu riêng ngoài vườn gồm nhóm lá khỏe mạnh và nhiều bệnh hại đặc trưng (cháy lá, đốm rong, thán thư, đốm lá). PlantCare AI nhấn mạnh nguyên tắc chỉ công bố hỗ trợ huấn luyện chính thức cho từng lớp bệnh sau khi đã xác minh giấy phép, chất lượng nhãn, phân tách tập Train/Val/Test độc lập tránh rò rỉ dữ liệu và đánh giá ngoài vườn thực tế.',
    },
    history: {
      kicker: 'Lịch sử chẩn đoán',
      title: 'Hồ sơ đánh giá cây trồng đã lưu',
      subtitleCloud: (email) => `Đang đồng bộ đám mây riêng tư cho ${email}.`,
      subtitleLocal: 'Đang hiển thị bản ghi lưu trên trình duyệt này. Đăng nhập Google để đồng bộ đám mây.',
      signIn: 'Đăng nhập Google',
      signOut: 'Đăng xuất',
      newScan: 'Chẩn đoán mới',
      statTotal: 'Tổng bản ghi',
      statHealthy: 'Khỏe mạnh',
      statDiseased: 'Nghi bệnh',
      statConfirmed: 'Chuyên gia xác nhận',
      filterAll: 'Tất cả',
      filterHealthy: 'Khỏe mạnh',
      filterDiseased: 'Nghi bệnh',
      filterUncertain: 'Chưa rõ',
      searchPlaceholder: 'Lọc theo loài cây, tên bệnh hoặc ghi chú…',
      loading: 'Đang tải lịch sử…',
      emptyTitle: 'Chưa có hồ sơ chẩn đoán nào',
      emptyFilteredTitle: 'Không có bản ghi khớp bộ lọc',
      emptyBody: 'Phân tích ảnh cây trồng và chọn “Lưu lịch sử” để theo dõi diễn biến bệnh theo thời gian.',
      emptyFilteredBody: 'Thử xóa từ khóa hoặc chuyển trạng thái lọc để xem toàn bộ lịch sử.',
      startBtn: 'Chẩn đoán cây ngay',
      cloudBadge: 'Đám mây',
      localBadge: 'Thiết bị',
      confidenceText: (score) => `Độ tin cậy: ${score}%`,
      confirmedLabel: 'Chuyên gia đã xác nhận',
      predictionLabel: 'Dự đoán AI',
      openReport: 'Mở báo cáo',
      editNotes: 'Sửa ghi chú',
      cancelEdit: 'Hủy sửa',
      confirmDelete: 'Xác nhận xóa',
      cancel: 'Hủy',
      deleteAria: (name) => `Xóa bản ghi ${name}`,
      editPlaceholder: 'Thêm ghi chú theo dõi, ngày tỉa cành hoặc thời tiết…',
      specialistCheckbox: 'Đã xác nhận bởi cán bộ kỹ thuật / phòng khám thực vật',
      saveChanges: 'Lưu thay đổi',
      saving: 'Đang lưu…',
      loadError: 'Chưa thể tải lịch sử từ đám mây. Vui lòng thử lại sau.',
      signInError: 'Đăng nhập Google đã bị hủy hoặc trình duyệt chặn cửa sổ.',
      signOutError: 'Không thể đăng xuất lúc này.',
      saveCloudError: 'Không thể lưu bản ghi lên đám mây. Vui lòng thử lại.',
      saveLocalError: 'Không thể lưu bản ghi vào bộ nhớ trình duyệt.',
    },
    footer: {
      tagline:
        'Nền tảng sàng lọc bệnh cây trồng cho Việt Nam dựa trên nguồn tham khảo Viện BVTV (PPRI), Cục BVTV (PPD), FAO và CABI. Không thay thế giám định phòng thí nghiệm.',
    },
  },
  en: {
    appName: 'PlantCare AI',
    nav: {
      diagnose: 'Diagnose',
      guide: 'Care Guide',
      methodology: 'Methodology',
      history: 'History',
      cta: 'Diagnose Plant',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageSwitchAria: 'Switch language',
    },
    parts: {
      leaf: 'Leaf',
      stem: 'Stem / Branch',
      root: 'Root',
      fruit: 'Fruit',
      flower: 'Flower',
      trunk_bark: 'Trunk / Bark',
      whole_plant: 'Whole Plant',
    },
    categories: {
      all: 'All types',
      Fungal: 'Fungal',
      Bacterial: 'Bacterial',
      Viral: 'Viral',
      Oomycete: 'Oomycete',
      Algal: 'Algal',
      Pest: 'Pest',
      Abiotic: 'Abiotic / Physiological',
      'Healthy Reference': 'Healthy Reference',
    },
    severity: {
      none: {
        label: 'No disease signs',
        description: 'Tissue appears uniform and free of visible lesions.',
      },
      low: {
        label: 'Low severity',
        description: 'Early or localized symptoms; cultural care is usually effective.',
      },
      moderate: {
        label: 'Moderate severity',
        description: 'Spreading symptoms requiring prompt pruning, sanitation, and monitoring.',
      },
      high: {
        label: 'High severity',
        description: 'Significant tissue involvement; consult local agricultural extension guidance.',
      },
      critical: {
        label: 'Critical severity',
        description: 'Rapid decline or severe spread risk; isolate affected plants promptly.',
      },
      unknown: {
        label: 'Undetermined',
        description: 'Image clarity or visual cues are insufficient to estimate severity reliably.',
      },
    },
    regions: {
      north: { label: 'Northern Vietnam (Red River Delta & Midlands)', short: 'Northern VN' },
      central: { label: 'Central Vietnam & Central Highlands', short: 'Central / Highlands' },
      south: { label: 'Southern Vietnam & Mekong Delta', short: 'Southern / Mekong' },
    },
    home: {
      kicker: 'Vietnam-focused visual plant pathology screening',
      heroTitle: 'Diagnose plant stress with scientific care',
      heroSubtitle:
        'Upload one or more photos of leaves, stems, bark, roots, fruits, or flowers. PlantCare AI evaluates visible symptoms, flags uncertain captures honestly, and offers care guidance aligned with PPRI, PPD, FAO, and CABI.',
      primaryCta: 'Diagnose Your Plant',
      secondaryCta: 'Browse Disease Library',
      statOrgansLabel: 'Supported organs',
      statOrgansValue: 'Leaf, stem, bark, root, fruit, flower',
      statRefsLabel: 'Knowledge sources',
      statRefsValue: 'PPRI, PPD, FAO & CABI',
      statPolicyLabel: 'Uncertainty policy',
      statPolicyValue: 'Retake requested below 50%',
      statSavedLabel: 'Saved records',
      statSavedValue: (count) => `${count} ${count === 1 ? 'diagnosis saved' : 'diagnoses saved'}`,
      capHeading: 'Built for trustworthy plant screening',
      capSubtitle:
        'Visual predictions are always separated from confirmed laboratory diagnoses and paired with integrated pest management (IPM) guidance suited to Vietnam’s tropical climate.',
      cap1Label: '01. Multi-Image & Multi-Part Screening',
      cap1Title: 'Distinguish healthy tissue from disease and unclear photos',
      cap1Body:
        'Upload up to 4 angles at once covering upper/lower leaves, stems, trunks, roots, or fruits. When lighting is harsh, focus is soft, or non-plant objects appear, PlantCare AI explains the limitation instead of guessing.',
      cap1Meta: 'Server-side vision analysis · JPEG, PNG, WebP up to 6 MB per photo',
      cap2Label: '02. Evidence-Based Guidance',
      cap2Title: 'Cultural practices before chemical escalation',
      cap2Body:
        'Each entry pairs Vietnamese and English names, scientific pathogen names, transmission pathways, and practical management grounded in PPRI, FAO, and CABI PlantwisePlus.',
      cap2Link: 'Read dataset & evaluation methodology',
      cap3Label: '03. Vietnam Regional Context',
      cap3Title: 'Adapted for Northern, Central, and Southern climates',
      cap3Body:
        'Optional region, province, and weather notes help tailor seasonal prevention while never inferring a disease solely from geography.',
      cap4Label: '04. Disease Library & Species Care',
      cap4Title: 'Prioritizing key Vietnamese crops and garden plants',
      cap4Body:
        'Covers rice, coffee, black pepper, durian, dragon fruit, mango, banana, citrus, tomato, chili, cucumber, and other staple crops.',
      cap4Link: 'Open library & care guide',
      samplesTitle: 'Try a Vietnam & reference specimen',
      samplesSubtitle:
        'Select any real photograph below to load it directly into the live scanner for full AI evaluation.',
      samplesUploadLink: 'Or upload your own photos',
      vietnamCropsTitle: 'Priority Vietnamese crop directory',
      vietnamCropsSubtitle:
        'Tailored to commercial crops and home garden vegetables widely cultivated across Vietnam’s monsoon climate zones.',
      vietnamCropsAction: 'View species care guide',
      commercialLabel: 'Agricultural & commercial crops',
      vegetableLabel: 'Vegetables & garden crops',
    },
    diagnose: {
      kicker: 'Plant Health Scanner',
      title: 'Upload or capture plant specimens',
      subtitle:
        'Submit up to 4 images from multiple angles (leaf top/underside, stem, bark, root, or fruit) for a more reliable visual assessment.',
      dropTitle: 'Drop your plant photos here',
      dropLoading: 'Loading reference specimen…',
      dropHint: 'Supports JPEG, PNG, and WebP photographs (up to 6 MB each, max 4 images per scan).',
      chooseImages: 'Choose Images',
      addMoreImages: 'Add Another Photo',
      useCamera: 'Use Camera',
      imagesCount: (count, max) => `${count}/${max} images selected`,
      removeImageAria: (name) => `Remove image ${name}`,
      clearAll: 'Clear all',
      analyzingTitle: 'Analyzing visible plant symptoms…',
      analyzingSubtitle:
        'Evaluating species cues, affected organs, lesions, mold growth, and photo clarity.',
      plantPartLabel: 'Primary plant part inspected',
      regionLabel: 'Vietnam region (optional)',
      regionNone: 'No region selected',
      provinceLabel: 'Province / City (optional)',
      provinceNone: 'Select province / city',
      weatherNoteLabel: 'Weather & humidity context (optional)',
      weatherNotePlaceholder: 'Example: Heavy rain for 5 days, high humidity, around 26°C.',
      notesLabel: 'Field notes (optional)',
      notesHint: 'Share growing setup (field/container), irrigation changes, or symptom timeline.',
      notesPlaceholder: 'Example: Lower leaves developed brown tip blight after early monsoon rains.',
      regionDisclaimer:
        'Note: Region and weather provide seasonal context only — diseases are never inferred solely from location or weather.',
      analyzeBtn: 'Analyze Plant Images',
      analyzingBtn: 'Analyzing…',
      disclaimer:
        'Screening yields preliminary visual predictions, not confirmed laboratory diagnoses. Consult local plant protection officers for major crop decisions.',
      checklistTitle: 'Photo quality checklist',
      checklist: [
        'Shoot in even, diffused daylight to avoid glare or harsh shadows.',
        'Keep lesion borders in sharp focus filling 60–80% of the frame.',
        'Add extra angles (leaf underside, stem/bark, or whole canopy) for complex symptoms.',
      ],
      samplesHeading: 'Test with a reference specimen',
      samplesDesc: 'Load a sample image (durian, rice, dragon fruit, tomato, bell pepper…) to test live classification.',
      errors: {
        noImage: 'Please upload at least one plant photo or pick a sample specimen first.',
        maxImages: (max) => `You can analyze up to ${max} images per scan.`,
        invalidType: 'Please upload JPEG, PNG, or WebP photographs only.',
        emptyFile: 'The selected image file appears to be empty.',
        fileTooLarge: 'Each image must be 6 MB or smaller.',
        readFailed: 'Could not read the selected image file.',
        sampleLoadFailed: 'Could not load the sample specimen image.',
        apiFallback: 'Diagnosis service returned an error. Please try again.',
      },
    },
    results: {
      scanAnother: 'Scan another image',
      printReport: 'Print Report',
      saveTop: 'Save to History',
      savedCloud: 'Saved to Cloud',
      savedLocal: 'Saved on Device',
      modelPredictionTag: 'AI model prediction',
      imagesAnalyzed: (count) => `${count} ${count === 1 ? 'image' : 'images'} analyzed`,
      statusHealthy: 'Healthy plant',
      statusUncertain: 'Uncertain — additional images needed',
      statusDiseased: 'Potential disease detected',
      evidenceEstablished: 'Clear visual symptom match',
      evidencePreliminary: 'Preliminary screening — verify further',
      evidenceInsufficient: 'Insufficient visual evidence',
      confidenceLabel: 'Estimated confidence',
      confidenceBand: { high: 'High', moderate: 'Moderate', low: 'Low' },
      confidenceNote: 'Visual estimate only',
      severityLabel: 'Severity assessment',
      affectedPartsLabel: 'Affected plant parts',
      retakeHeading: 'Additional or clearer images recommended',
      retakeFallback:
        'Visual evidence is insufficient for a dependable screening prediction. Avoid chemical treatments until verified.',
      retakeBtn: 'Upload clearer photos',
      symptomsTitle: 'Visible symptoms',
      symptomsEmpty: 'No distinct pathological symptoms reported.',
      causesTitle: 'Possible causes & environmental factors',
      causesEmpty: 'Insufficient evidence to infer a causal agent.',
      transmissionTitle: 'Disease development & transmission',
      treatmentsTitle: 'Recommended treatment steps',
      treatmentsEmpty: 'No treatment advised until symptoms are confirmed.',
      preventionTitle: 'Prevention & long-term care',
      preventionEmpty: 'Continue routine scouting and clean irrigation practices.',
      additionalCareTitle: 'Additional plant care recommendations',
      alternativesTitle: 'Alternative possible diagnoses',
      alternativesSubtitle:
        'Conditions with overlapping field symptoms to rule out before confirming treatment:',
      likelihoodModerate: 'Moderate likelihood',
      likelihoodLow: 'Lower likelihood',
      saveSectionTitle: 'Save to Diagnosis History',
      saveSignedInHint: 'Signed in — this record will be saved privately in your cloud history.',
      saveGuestHint: 'Guests save locally on this browser, or sign in with Google to sync across devices.',
      signInGoogle: 'Sign in with Google',
      saveNotesPlaceholder: 'Optional note: plot location, recent rainfall, or follow-up check date.',
      saveWithNotesBtn: 'Save with Notes',
      referencesTitle: 'Scientific & agricultural references',
      disclaimerPrefix: 'Important notice',
      imageQualityPrefix: 'Image quality note',
      regionalContextPrefix: 'Regional context',
    },
    guide: {
      kicker: 'Disease Library & Plant Care Guide',
      title: 'Vietnam plant diseases & prevention guide',
      subtitle:
        'Search bilingual disease profiles, transmission pathways, IPM recommendations tailored for Vietnam, and practical care guides organized by crop species.',
      tabDiseases: 'Disease Library',
      tabCrops: 'Care by Species',
      searchPlaceholder: 'Search crop (durian, rice, dragon fruit…), disease, or symptom…',
      searchCropsPlaceholder: 'Search plant species (coffee, pepper, mango, tomato…)',
      allParts: 'All Parts',
      allRegions: 'All Regions',
      allGroups: 'All Crops',
      commercialGroup: 'Commercial crops',
      vegetableGroup: 'Vegetables & garden',
      showingCount: (shown, total) => `Showing ${shown} of ${total} entries`,
      emptyTitle: 'No matching entries found',
      emptyBody: 'Try clearing a filter or broadening your search keyword.',
      resetFilters: 'Reset filters',
      viewGuide: 'View details',
      hideGuide: 'Collapse',
      confirmedScience: 'Established scientific reference',
      fieldReference: 'Field reference note',
      symptoms: 'Common symptoms',
      causes: 'Causes & environmental factors',
      transmission: 'Development & transmission',
      management: 'Recommended management (IPM)',
      prevention: 'Long-term prevention',
      datasetPrefix: 'Source descriptors',
      wateringLabel: 'Watering',
      fertilizationLabel: 'Fertilization',
      pruningLabel: 'Pruning & canopy',
      diseasePreventionLabel: 'Disease prevention',
      commonDiseasesLabel: 'Key associated diseases',
    },
    methodology: {
      kicker: 'Training Data & Model Optimization',
      title: 'Scientific pipeline, transparent evaluation, and real-world limits',
      subtitle:
        'Live screenings run through a server-side multimodal vision model instructed to report uncertainty honestly. Below is the validation protocol covering PlantVillage, PlantDoc, and a Vietnam durian leaf disease reference framework.',
      noticeStrong: 'Model prediction vs. confirmed diagnosis:',
      noticeBody:
        'All outputs are preliminary visual predictions. They must not replace laboratory confirmation for quarantine pests or major fungicide decisions.',
      pipelineTitle: 'Dataset & optimization workflow',
      benchmarkKicker: 'Illustrative evaluation benchmark (computed dynamically from matrix)',
      transparencyPrefix: 'Transparency note:',
      transparencySuffix:
        'These matrices illustrate metric calculation and domain shift between studio backdrops and Vietnamese orchard conditions — they are not claimed live accuracy guarantees.',
      accuracyLabel: 'Overall accuracy',
      f1Label: 'Macro F1-score',
      samplesLabel: 'Held-out test samples',
      splitLabel: 'Train / Val / Test split',
      matrixTitle: 'Confusion matrix',
      matrixHint: 'Rows: Actual · Columns: Predicted',
      actualPred: 'Actual \\ Pred',
      hoverPrompt: 'Hover any cell to inspect exact classification counts.',
      hoverDetail: (actual, pred, count) => `Actual "${actual}" predicted as "${pred}": ${count} specimens.`,
      perClassTitle: 'Per-class precision, recall & F1',
      colClass: 'Class',
      colPrecision: 'Precision',
      colRecall: 'Recall',
      colF1: 'F1-Score',
      colSupport: 'Support',
      augmentationsTitle: 'Data augmentation transforms',
      datasetsTitle: 'Reputable image datasets',
      authoritiesTitle: 'Prioritized agricultural authorities',
      durianNoteTitle: 'Vietnam durian leaf disease dataset focus',
      durianNoteBody:
        'Peer-reviewed Vietnamese orchard datasets document healthy durian foliage alongside major leaf disorders (leaf blight, algal leaf spot, anthracnose, Phomopsis). PlantCare AI never claims dedicated fine-tuned support for any species or disease class unless dataset licensing, labeling accuracy, leakage-free Train/Val/Test splits, and field evaluation have been completed.',
    },
    history: {
      kicker: 'Diagnosis History',
      title: 'Saved plant assessments',
      subtitleCloud: (email) => `Synced to private cloud storage for ${email}.`,
      subtitleLocal: 'Showing records saved on this browser. Sign in with Google to sync across devices.',
      signIn: 'Sign in with Google',
      signOut: 'Sign out',
      newScan: 'New Scan',
      statTotal: 'Total saved',
      statHealthy: 'Healthy',
      statDiseased: 'Potential disease',
      statConfirmed: 'Specialist confirmed',
      filterAll: 'All',
      filterHealthy: 'Healthy',
      filterDiseased: 'Diseased',
      filterUncertain: 'Uncertain',
      searchPlaceholder: 'Filter by species, disease, or notes…',
      loading: 'Loading saved diagnoses…',
      emptyTitle: 'No saved diagnoses yet',
      emptyFilteredTitle: 'No records match your filters',
      emptyBody: 'Analyze a plant photo and choose “Save to History” to track changes over time.',
      emptyFilteredBody: 'Clear your search query or pick another status tab.',
      startBtn: 'Diagnose Your Plant',
      cloudBadge: 'Cloud',
      localBadge: 'Local device',
      confidenceText: (score) => `Confidence: ${score}%`,
      confirmedLabel: 'Confirmed by specialist',
      predictionLabel: 'AI prediction',
      openReport: 'Open Report',
      editNotes: 'Edit Notes',
      cancelEdit: 'Cancel Edit',
      confirmDelete: 'Confirm Delete',
      cancel: 'Cancel',
      deleteAria: (name) => `Delete diagnosis for ${name}`,
      editPlaceholder: 'Add follow-up observations, pruning date, or weather notes…',
      specialistCheckbox: 'Confirmed by local agronomist or plant clinic',
      saveChanges: 'Save Changes',
      saving: 'Saving…',
      loadError: 'Could not load cloud diagnosis history right now. Please try again shortly.',
      signInError: 'Google sign-in was cancelled or blocked by the browser.',
      signOutError: 'Unable to sign out right now.',
      saveCloudError: 'Could not save this diagnosis to cloud history. Please try again.',
      saveLocalError: 'Could not save this diagnosis in browser storage.',
    },
    footer: {
      tagline:
        'Vietnam-focused AI plant disease screening grounded in PPRI, PPD, FAO, and CABI references. Not a substitute for laboratory pathology confirmation.',
    },
  },
};
