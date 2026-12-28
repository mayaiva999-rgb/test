import type { LocalizedText, VietnamRegionId } from '../types/diagnosis';

export interface VietnamRegionInfo {
  id: VietnamRegionId;
  name: LocalizedText;
  climateNote: LocalizedText;
  seasonalRisk: LocalizedText;
  provinces: string[];
}

export const VIETNAM_REGIONS: VietnamRegionInfo[] = [
  {
    id: 'north',
    name: {
      vi: 'Miền Bắc (ĐB sông Hồng & Trung du)',
      en: 'Northern Vietnam (Red River Delta & Midlands)',
    },
    climateNote: {
      vi: 'Nhiệt đới gió mùa có mùa đông lạnh và nồm ẩm đầu xuân (độ ẩm thường >85%).',
      en: 'Monsoon climate with cool winters and humid spring drizzle (humidity often >85%).',
    },
    seasonalRisk: {
      vi: 'Lưu ý đạo ôn lúa vụ Xuân, sương mai/mốc sương rau màu, và bệnh trên nhãn – vải giai đoạn ra hoa.',
      en: 'Watch for spring rice blast, downy/late blight on vegetables, and blossom blight on longan/lychee.',
    },
    provinces: [
      'Hà Nội',
      'Bắc Giang',
      'Hải Dương',
      'Hưng Yên',
      'Thái Bình',
      'Nam Định',
      'Sơn La',
      'Lào Cai',
      'Phú Thọ',
      'Nghệ An (giáp vùng Bắc Trung Bộ)',
    ],
  },
  {
    id: 'central',
    name: {
      vi: 'Miền Trung & Tây Nguyên',
      en: 'Central Vietnam & Central Highlands',
    },
    climateNote: {
      vi: 'Phân hóa rõ mùa mưa – khô; Tây Nguyên mát hơn về đêm, biên độ nhiệt ngày đêm lớn.',
      en: 'Distinct wet and dry seasons; Central Highlands feature cooler nights and wide diurnal swings.',
    },
    seasonalRisk: {
      vi: 'Mùa mưa lưu ý chết nhanh hồ tiêu, gỉ sắt cà phê, đốm nâu thanh long (Bình Thuận) và Phytophthora trên sầu riêng.',
      en: 'During rains watch for pepper quick wilt, coffee rust, dragon fruit brown spot, and durian Phytophthora.',
    },
    provinces: [
      'Đắk Lắk',
      'Lâm Đồng',
      'Gia Lai',
      'Đắk Nông',
      'Kon Tum',
      'Bình Thuận',
      'Khánh Hòa',
      'Quảng Nam',
      'Thanh Hóa',
      'Thừa Thiên Huế',
    ],
  },
  {
    id: 'south',
    name: {
      vi: 'Miền Nam & ĐBSCL',
      en: 'Southern Vietnam & Mekong Delta',
    },
    climateNote: {
      vi: 'Nóng ẩm quanh năm (25–34°C), mùa mưa kéo dài từ tháng 5 đến tháng 11, mực nước ngầm cao ở vùng trũng.',
      en: 'Warm and humid year-round (25–34°C), rainy season May–November with high water tables in delta orchards.',
    },
    seasonalRisk: {
      vi: 'Lưu ý cháy lá/xì mủ sầu riêng, đạo ôn & bạc lá lúa, vàng lá gân xanh cây có múi, và Panama trên chuối.',
      en: 'Watch for durian leaf blight/gummosis, rice blast/bacterial blight, citrus greening, and banana wilt.',
    },
    provinces: [
      'Tiền Giang',
      'Bến Tre',
      'Đồng Tháp',
      'Cần Thơ',
      'An Giang',
      'Vĩnh Long',
      'Sóc Trăng',
      'Đồng Nai',
      'Bình Phước',
      'Tây Ninh',
    ],
  },
];

export function getProvincesForRegion(regionId: VietnamRegionId | ''): string[] {
  if (!regionId) return [];
  return VIETNAM_REGIONS.find((r) => r.id === regionId)?.provinces ?? [];
}
