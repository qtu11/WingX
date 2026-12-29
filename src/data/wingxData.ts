export type Lang = 'vi' | 'en';

export type OrderStatus =
  | 'RECEIVED'
  | 'WEIGHED'
  | 'IN_FLIGHT'
  | 'READY_PICKUP'
  | 'DELIVERED'
  | 'REFUNDED';

export interface DispatchOrder {
  id: string;
  refCode: string;
  direction: 'A_TO_B' | 'B_TO_A';
  service: 'pooled' | 'dedicated' | 'partner';
  sender: string;
  item: string;
  weightKg: number;
  deadline: string;
  slotTime: string;
  arrivalEst: string;
  price: number;
  status: OrderStatus;
}

export const DRONE_HOTSPOTS = [
  {
    id: 'gimbal',
    x: 36,
    y: 52,
    code: '01',
    titleVi: 'Cụm cảm biến quang học & nhiệt',
    titleEn: 'Optical & Thermal Gimbal',
    descVi: 'Hỗ trợ quan sát hành lang, nhận diện chướng ngại vật và phát hiện sớm dấu hiệu khói/điểm nhiệt (mô-đun R&D).',
    descEn: 'Assists corridor perception, obstacle awareness, and early smoke/thermal anomaly flagging (R&D module).',
    spec: 'EO / IR • R&D',
  },
  {
    id: 'rotors',
    x: 55,
    y: 33,
    code: '02',
    titleVi: 'Hệ thống 4 Rotor nâng VTOL',
    titleEn: 'Quad-Rotor VTOL Lift',
    descVi: 'Cất hạ cánh thẳng đứng trên sân hẹp tại bến Cần Giờ và Thạnh An, chuyển tiếp bay bằng ổn định trước gió biển.',
    descEn: 'Vertical takeoff & landing on compact coastal pads with fixed-wing forward cruise efficiency.',
    spec: 'VTOL • ~10 KM',
  },
  {
    id: 'body',
    x: 62,
    y: 47,
    code: '03',
    titleVi: 'Khí động học sợi carbon',
    titleEn: 'Carbon Aerodynamic Frame',
    descVi: 'Tối ưu trọng lượng và độ bền trong môi trường hơi ẩm ven biển, tích hợp telemetry trực tiếp về trung tâm.',
    descEn: 'Lightweight marine-resilient airframe streaming encrypted flight telemetry to Mission Hub.',
    spec: 'CEILING <120m',
  },
  {
    id: 'pod',
    x: 49,
    y: 67,
    code: '04',
    titleVi: 'Khoang hàng kín tháo nhanh',
    titleEn: 'Sealed Quick-Release Pod',
    descVi: 'Tải trọng mục tiêu 3–5 kg, chứa tối đa 3 kiện tiêu chuẩn (≤0,8 kg/kiện) kèm niêm phong chống ẩm qua biển.',
    descEn: '3–5 kg payload bay carrying up to 3 sealed parcels (≤0.8 kg each) across coastal weather.',
    spec: '3–5 KG PAYLOAD',
  },
];

export const MISSIONS = [
  {
    code: '01',
    titleVi: 'Giao nhận hỏa tốc',
    titleEn: 'Express Parcels',
    descVi: 'Bưu kiện nhỏ, linh kiện thay thế, giấy tờ và đơn hàng cần giao trong ngày chỉ từ 40.000đ/đơn.',
    descEn: 'Light parcels, spare parts, documents and urgent same-day orders from 40,000 VND per order.',
    tag: 'EXPRESS',
  },
  {
    code: '02',
    titleVi: 'Sự kiện & Treo băng rôn',
    titleEn: 'Events & Banner Towing',
    descVi: 'Bay treo băng rôn quảng bá, khai trương, lễ hội, kích hoạt thương hiệu và trình diễn UAV theo giờ.',
    descEn: 'Aerial banner towing, grand openings, festivals, brand activations and hourly UAV displays.',
    tag: 'EVENTS & ADS',
  },
  {
    code: '03',
    titleVi: 'Quay chụp & Khảo sát',
    titleEn: 'Aerial Media & Survey',
    descVi: 'Ghi hình sự kiện, tiến độ công trình, du lịch ven biển và khảo sát hiện trường trên không theo giờ thuê.',
    descEn: 'Event filming, construction progress, coastal tourism media and on-demand aerial site surveys.',
    tag: 'AERIAL MEDIA',
  },
  {
    code: '04',
    titleVi: 'Vật tư y tế',
    titleEn: 'Medical Logistics',
    descVi: 'Rút ngắn thời gian vận chuyển thuốc thiết yếu và mẫu xét nghiệm theo quy trình chuyên môn.',
    descEn: 'Rapid delivery of essential medicines and lab samples under verified handling protocols.',
    tag: 'PRIORITY',
  },
  {
    code: '05',
    titleVi: 'Hàng thiết yếu & Tuyến đảo',
    titleEn: 'Island & Remote Links',
    descVi: 'Đồ dùng gọn nhẹ và hồ sơ cần gửi gấp giữa các chuyến đò kết nối đất liền – xã đảo.',
    descEn: 'Low-altitude bridge complementing maritime ferries between mainland and island communities.',
    tag: 'CORRIDOR',
  },
  {
    code: '06',
    titleVi: 'Cảnh báo nhiệt & Giám sát',
    titleEn: 'Early Thermal Alert',
    descVi: 'Hướng nghiên cứu bổ sung giúp phát hiện sớm khói, điểm nóng tại rừng ngập mặn và giám sát an toàn hành lang.',
    descEn: 'R&D thermal/smoke flagging supporting forest monitoring and coastal corridor safety.',
    tag: 'R&D MODULE',
  },
];

export const SERVICE_TIERS = [
  {
    id: 'pooled',
    nameVi: 'Giao hàng ghép đơn',
    nameEn: 'Pooled Delivery',
    priceVi: '40.000đ',
    priceEn: '40,000 VND',
    unitVi: '/ đơn (≤ 0,8 kg)',
    unitEn: '/ order (≤ 0.8 kg)',
    featured: true,
    badgeVi: 'THEO ĐƠN',
    badgeEn: 'PER ORDER',
    descVi: 'Tối ưu cho cửa hàng và cá nhân gửi bưu kiện, giấy tờ hỏa tốc hai chiều Cần Giờ ↔ Thạnh An.',
    descEn: 'Ideal for merchants and urgent personal parcels across both shores.',
    featuresVi: [
      'Biết trước giờ sẵn sàng nhận tại trạm',
      'Ghép hai chiều chia sẻ chi phí bay',
      'Một mã tra cứu xuyên suốt toàn trình',
      'Hoàn cước minh bạch nếu dừng vì thời tiết',
    ],
    featuresEn: [
      'Confirmed station pickup ETA before paying',
      '2-way pooling keeps express fares accessible',
      'Single tracking ID from counter to handover',
      'Transparent refund on weather holds',
    ],
  },
  {
    id: 'dedicated',
    nameVi: 'Thuê UAV theo giờ',
    nameEn: 'Hourly UAV Services',
    priceVi: '199.000đ',
    priceEn: '199,000 VND',
    unitVi: '/ giờ dịch vụ',
    unitEn: '/ service hour',
    featured: false,
    badgeVi: 'ĐA DỊCH VỤ',
    badgeEn: 'MULTI-SERVICE',
    descVi: 'Dịch vụ bay theo giờ không phụ thuộc đơn lẻ: tổ chức sự kiện, treo băng rôn quảng cáo, quay chụp & khảo sát.',
    descEn: 'Flexible hourly UAV hire beyond parcel orders: events, banner towing, aerial filming & site surveys.',
    featuresVi: [
      'Tổ chức sự kiện, khai trương, treo băng rôn quảng bá trên không',
      'Quay chụp sự kiện, khảo sát công trình & địa hình ven biển',
      'Đa dạng nguồn khai thác, chủ động lịch bay không phụ thuộc lượng đơn',
      'Kèm điều phối viên, kiểm tra gió & giám sát trực tiếp từ Hub',
    ],
    featuresEn: [
      'Event activations, grand openings & aerial banner towing',
      'Aerial filming, construction progress & coastal site surveys',
      'Diversified utilization independent of parcel order volume',
      'Includes operator, wind check & live Mission Hub monitoring',
    ],
  },
  {
    id: 'partner',
    nameVi: 'Đối tác B2B',
    nameEn: 'Enterprise & B2B',
    priceVi: 'Theo hợp đồng',
    priceEn: 'Custom SLA',
    unitVi: '/ gói tích hợp',
    unitEn: '/ custom package',
    featured: false,
    badgeVi: 'B2B / B2G',
    badgeEn: 'B2B / B2G',
    descVi: 'Giải pháp thuê định kỳ & kết nối API cho hãng chuyển phát, đơn vị sự kiện, y tế & chuỗi cửa hàng.',
    descEn: 'Recurring fleet contracts & API legs for carriers, event agencies, healthcare & retail chains.',
    featuresVi: [
      'Đồng bộ mã vận đơn & trạng thái thời gian thực',
      'Bảng kê đối soát tự động theo kỳ',
      'Hợp tác sau khi hoàn tất thẩm định pháp lý',
      'Tùy chỉnh hành lang và khung giờ lặp lại',
    ],
    featuresEn: [
      'Real-time order code & status webhook sync',
      'Automated periodic settlement statements',
      'Deployed upon full regulatory clearance',
      'Configurable corridors & recurring windows',
    ],
  },
];

export const ROADMAP_STEPS = [
  {
    step: '01',
    periodVi: 'Giai đoạn hiện tại',
    periodEn: 'Current Phase',
    titleVi: 'Khảo sát & Kiểm chứng',
    titleEn: 'Field Discovery',
    descVi: 'Thu thập nhật ký nhu cầu hai bờ Cần Giờ – Thạnh An, kiểm thử báo giá và chuẩn hóa luồng vận hành mặt đất.',
    descEn: 'Dual-shore demand discovery, willingness-to-pay validation, and ground SOP design.',
    active: true,
  },
  {
    step: '02',
    periodVi: 'Tiếp theo',
    periodEn: 'Next',
    titleVi: 'MVP & Mô phỏng AI',
    titleEn: 'AI MVP & Simulation',
    descVi: 'Hoàn thiện bộ 3 phân hệ Mission Desk, AI Route Planner & Safety Monitor với kiểm thử ngoại lệ đa kịch bản.',
    descEn: 'Ship Mission Desk, AI Route Planner & Safety Monitor validated across edge-case sims.',
    active: false,
  },
  {
    step: '03',
    periodVi: 'Bay thử',
    periodEn: 'Pilot',
    titleVi: 'Thử nghiệm có kiểm soát',
    titleEn: 'Controlled Pilot',
    descVi: 'Bay thử nghiệm cùng đơn vị đủ năng lực sau khi hoàn tất cấp phép, bảo hiểm và thẩm định an toàn.',
    descEn: 'Supervised test flights with certified operators following full permit & safety sign-off.',
    active: false,
  },
  {
    step: '04',
    periodVi: 'Thương mại hóa',
    periodEn: 'Launch',
    titleVi: 'Vận hành tuyến Cần Giờ – Thạnh An',
    titleEn: 'Corridor A–B Live',
    descVi: 'Cung ứng dịch vụ hỏa tốc lặp lại cho cửa hàng, cá nhân và đối tác trên hành lang được phê duyệt.',
    descEn: 'Recurring express service for local shops, residents, and authorized partners.',
    active: false,
  },
  {
    step: '05',
    periodVi: 'Tầm nhìn 5 năm',
    periodEn: '5-Year Vision',
    titleVi: 'Mạng lưới đa chặng',
    titleEn: 'Multi-Hub Network',
    descVi: 'Mở rộng các hành lang đảo, y tế, nông nghiệp và cảnh báo sớm khi từng tuyến chứng minh đủ an toàn & hiệu quả.',
    descEn: 'Scale island, medical, agri, and thermal alert corridors through strict stage-gates.',
    active: false,
  },
];

export interface FoundingMember {
  name: string;
  initials: string;
  avatar?: string;
  roleVi: string;
  roleEn: string;
  deptVi: string;
  deptEn: string;
  badge: string;
}

export const FOUNDING_TEAM: FoundingMember[] = [
  {
    name: 'Nguyễn Quang Tú',
    initials: 'NT',
    avatar: '/images/team-quang-tu.jpg?v=2',
    roleVi: 'Đội trưởng',
    roleEn: 'Team Lead',
    deptVi: 'Tài chính – Ngân hàng – Năm 2',
    deptEn: 'Finance & Banking – Year 2',
    badge: 'CEO Innovators 2026 • HIST Top 3',
  },
  {
    name: 'Nguyễn Đức Minh',
    initials: 'NM',
    avatar: '/images/team-duc-minh.jpg',
    roleVi: 'Sản phẩm',
    roleEn: 'Product',
    deptVi: 'Tài chính – Ngân hàng – Năm 3',
    deptEn: 'Finance & Banking – Year 3',
    badge: 'Top 6 UEF President 2026',
  },
  {
    name: 'Bùi Ngọc Thư',
    initials: 'BT',
    avatar: '/images/team-ngoc-thu.jpg',
    roleVi: 'Vận hành',
    roleEn: 'Operations',
    deptVi: 'Logistics – Năm 4',
    deptEn: 'Logistics – Year 4',
    badge: 'Cat Lai Port Study Tour',
  },
  {
    name: 'Huỳnh Ngọc Bảo Vy',
    initials: 'BV',
    avatar: '/images/team-bao-vy.jpg',
    roleVi: 'Tài chính',
    roleEn: 'Finance',
    deptVi: 'Kế toán – Năm 1',
    deptEn: 'Accounting – Year 1',
    badge: 'Audit & Risk Modeling',
  },
  {
    name: 'Lê Yến Trang',
    initials: 'LT',
    avatar: '/images/team-yen-trang.jpg',
    roleVi: 'Thực địa',
    roleEn: 'Field Ops',
    deptVi: 'Kế toán – Năm 1',
    deptEn: 'Accounting – Year 1',
    badge: 'Dual-Shore Insights',
  },
];

export const INITIAL_ORDERS: DispatchOrder[] = [
  {
    id: 'WX-CG-1041',
    refCode: 'SHOP-MAI-01',
    direction: 'A_TO_B',
    service: 'pooled',
    sender: 'Phụ liệu Tắc Suất',
    item: 'Khóa kéo áo dài mẫu hiếm',
    weightKg: 0.45,
    deadline: '14:00',
    slotTime: '13:00',
    arrivalEst: '13:35',
    price: 40000,
    status: 'READY_PICKUP',
  },
  {
    id: 'WX-CG-1042',
    refCode: 'MED-TA-08',
    direction: 'A_TO_B',
    service: 'dedicated',
    sender: 'Đơn vị sự kiện Cần Giờ',
    item: 'Treo băng rôn khai trương (1 giờ)',
    weightKg: 0.78,
    deadline: '13:45',
    slotTime: '13:00',
    arrivalEst: '13:20',
    price: 199000,
    status: 'IN_FLIGHT',
  },
  {
    id: 'WX-TA-1043',
    refCode: 'SHOP-DAO-04',
    direction: 'B_TO_A',
    service: 'pooled',
    sender: 'Xưởng thủ công Thạnh An',
    item: 'Mẫu hàng gửi đất liền',
    weightKg: 0.62,
    deadline: '15:30',
    slotTime: '14:00',
    arrivalEst: '14:35',
    price: 40000,
    status: 'WEIGHED',
  },
];

export const formatVnd = (n: number) =>
  new Intl.NumberFormat('vi-VN').format(Math.round(n)) + 'đ';
