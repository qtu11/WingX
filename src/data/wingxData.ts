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

export const MARQUEE_ITEMS = [
  'WINGX AI ORCHESTRATION',
  'CAN GIO ↔ THANH AN',
  'VTOL AUTONOMOUS CARGO',
  'TWO-WAY SMART POOLING',
  'DECREE 288/2025 READY',
  'HUMAN-IN-THE-LOOP <120m',
  'VISION ALERT THERMAL R&D',
  'ONE-CODE LOGISTICS API',
  'PIONER 2026 • UEF HCMC',
];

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
    x: 61,
    y: 28,
    code: '02',
    titleVi: 'Hệ thống 4 Rotor nâng VTOL',
    titleEn: 'Quad-Rotor VTOL Lift',
    descVi: 'Cất hạ cánh thẳng đứng trên sân hẹp tại bến Cần Giờ và Thạnh An, chuyển tiếp bay bằng ổn định trước gió biển.',
    descEn: 'Vertical takeoff & landing on compact coastal pads with fixed-wing forward cruise efficiency.',
    spec: 'VTOL • ~10 KM',
  },
  {
    id: 'body',
    x: 78,
    y: 44,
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
    titleVi: 'Bưu chính & TMĐT',
    titleEn: 'Postal & E-Commerce',
    descVi: 'Kết nối chặng hỏa tốc qua biển cho shop phụ liệu, linh kiện và kiện nhỏ lỡ chuyến đò.',
    descEn: 'Express coastal rescue legs for light parcels and urgent same-day merchant shipments.',
    tag: 'EXPRESS',
  },
  {
    code: '02',
    titleVi: 'Vật tư Y tế',
    titleEn: 'Medical Logistics',
    descVi: 'Rút ngắn thời gian vận chuyển thuốc thiết yếu và mẫu xét nghiệm theo quy trình chuyên môn.',
    descEn: 'Rapid delivery of essential medicines and lab samples under verified handling protocols.',
    tag: 'PRIORITY',
  },
  {
    code: '03',
    titleVi: 'Kết nối Đảo & Địa hình khó',
    titleEn: 'Island & Remote Links',
    descVi: 'Cầu nối hàng không tầm thấp bổ trợ giao thông mặt nước và khu vực dễ gián đoạn.',
    descEn: 'Low-altitude bridge complementing maritime ferries and isolated communities.',
    tag: 'CORRIDOR',
  },
  {
    code: '04',
    titleVi: 'Giám sát & Cảnh báo sớm',
    titleEn: 'Early Thermal Alert',
    descVi: 'Định hướng mở rộng Vision Alert hỗ trợ phát hiện khói/nhiệt tại rừng ngập mặn, ven biển.',
    descEn: 'R&D thermal/smoke flagging supporting forest and coastal safety authorities.',
    tag: 'R&D MODULE',
  },
];

export const SERVICE_TIERS = [
  {
    id: 'pooled',
    nameVi: 'Ghép hỏa tốc',
    nameEn: 'Pooled Express',
    priceVi: '55.000đ',
    priceEn: '55,000 VND',
    unitVi: '/ kiện ≤ 0,8 kg',
    unitEn: '/ parcel ≤ 0.8 kg',
    featured: true,
    badgeVi: 'PHỔ BIẾN',
    badgeEn: 'POPULAR',
    descVi: 'Tối ưu cho cửa hàng và cá nhân cần giao gấp hai chiều Cần Giờ ↔ Thạnh An.',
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
    nameVi: 'Chuyến riêng',
    nameEn: 'Dedicated Flight',
    priceVi: '280.000đ',
    priceEn: '280,000 VND',
    unitVi: '/ vòng ưu tiên',
    unitEn: '/ dedicated round',
    featured: false,
    badgeVi: 'KHẨN CẤP',
    badgeEn: 'PRIORITY',
    descVi: 'Giữ trọn một vòng bay riêng cho vật tư quan trọng, tài liệu hoặc đơn gấp đặc biệt.',
    descEn: 'Exclusive round-trip reservation for critical supplies or urgent dispatches.',
    featuresVi: [
      'Ưu tiên lịch cất cánh sớm nhất đủ điều kiện',
      'Không ghép thêm kiện khác trên khoang hàng',
      'Xác thực bàn giao bằng mã ủy quyền riêng',
      'Giám sát trực tiếp từ trung tâm điều phối',
    ],
    featuresEn: [
      'Earliest cleared takeoff window priority',
      'Zero co-loading inside the cargo bay',
      'Authorized pickup PIN verification',
      'Dedicated Mission Hub telemetry tracking',
    ],
  },
  {
    id: 'partner',
    nameVi: 'Đối tác B2B',
    nameEn: 'Enterprise & Carrier',
    priceVi: 'Theo hợp đồng',
    priceEn: 'Custom SLA',
    unitVi: '/ chặng tích hợp',
    unitEn: '/ integrated leg',
    featured: false,
    badgeVi: 'B2B / B2G',
    badgeEn: 'B2B / B2G',
    descVi: 'Kết nối API chặng tầm thấp cho hãng chuyển phát, y tế, chuỗi cửa hàng & đơn vị hạ tầng.',
    descEn: 'API-connected low-altitude legs for postal carriers, healthcare, and enterprises.',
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
    periodVi: 'Có điều kiện phép',
    periodEn: 'Permit-Gated',
    titleVi: 'Pilot có kiểm soát',
    titleEn: 'Controlled Pilot',
    descVi: 'Bay thử nghiệm cùng đơn vị đủ năng lực sau khi hoàn tất cấp phép, bảo hiểm và thẩm định an toàn.',
    descEn: 'Supervised test flights with certified operators following full permit & safety sign-off.',
    active: false,
  },
  {
    step: '04',
    periodVi: 'Thương mại hóa',
    periodEn: 'Launch',
    titleVi: 'Vận hành tuyến A–B',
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

export const COMPLIANCE_BADGES = [
  {
    code: 'NĐ 288/2025',
    titleVi: 'Khung quản lý UAV Việt Nam',
    titleEn: 'Vietnam UAV Decree',
    descVi: 'Tuân thủ mốc 120m (Mẫu số 06), đăng ký & phép bay từng nhiệm vụ.',
    descEn: 'Respects <120m threshold (Form 06) and per-mission approvals.',
  },
  {
    code: 'CLASS B',
    titleVi: 'Giấy phép điều khiển ≥ 2 kg',
    titleEn: 'Class B Pilot License',
    descVi: 'Nhân sự vận hành đạt chuẩn theo Điều 27 trước khi bay thực địa.',
    descEn: 'Certified remote pilots per Art. 27 prior to field flight.',
  },
  {
    code: 'POSTAL LAW',
    titleVi: 'Luật Bưu chính & Bảo hiểm',
    titleEn: 'Postal Law & Liability',
    descVi: 'Minh bạch bồi thường, trách nhiệm hàng hóa và bảo hiểm bên thứ ba.',
    descEn: 'Clear cargo liability, SLA terms, and 3rd-party coverage.',
  },
  {
    code: 'NĐ 356/2025',
    titleVi: 'Bảo vệ Dữ liệu & Hình ảnh',
    titleEn: 'Data & Privacy Shield',
    descVi: 'Mã hóa ẩn danh, phân quyền RBAC và kiểm soát quyền ghi hình.',
    descEn: 'Anonymized logs, RBAC access, and imaging consent controls.',
  },
];

export const FOUNDING_TEAM = [
  {
    name: 'Nguyễn Quang Tú',
    initials: 'NT',
    roleVi: 'Founder & Team Lead',
    roleEn: 'Founder & Team Lead',
    deptVi: 'Tài chính – Ngân hàng • UEF',
    deptEn: 'Finance & Banking • UEF',
    badge: 'CEO Innovators 2026 • HIST Top 3',
  },
  {
    name: 'Nguyễn Đức Minh',
    initials: 'NM',
    roleVi: 'Product & AI Systems',
    roleEn: 'Product & AI Systems',
    deptVi: 'Tài chính – Ngân hàng • UEF',
    deptEn: 'Finance & Banking • UEF',
    badge: 'Top 6 UEF President 2026',
  },
  {
    name: 'Bùi Ngọc Thư',
    initials: 'BT',
    roleVi: 'Operations & Logistics',
    roleEn: 'Operations & Logistics',
    deptVi: 'Logistics & Chuỗi cung ứng • UEF',
    deptEn: 'Logistics & Supply Chain • UEF',
    badge: 'Cat Lai Port Study Tour',
  },
  {
    name: 'Huỳnh Ngọc Bảo Vy',
    initials: 'BV',
    roleVi: 'Planning & Governance',
    roleEn: 'Planning & Governance',
    deptVi: 'Kế toán • UEF',
    deptEn: 'Accounting • UEF',
    badge: 'Audit & Risk Modeling',
  },
  {
    name: 'Lê Yến Trang',
    initials: 'LT',
    roleVi: 'Field Data & Growth',
    roleEn: 'Field Data & Growth',
    deptVi: 'Kế toán • UEF',
    deptEn: 'Accounting • UEF',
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
    price: 55000,
    status: 'READY_PICKUP',
  },
  {
    id: 'WX-CG-1042',
    refCode: 'MED-TA-08',
    direction: 'A_TO_B',
    service: 'dedicated',
    sender: 'Điểm cung ứng y tế',
    item: 'Vật tư y tế nhẹ tiêu chuẩn',
    weightKg: 0.78,
    deadline: '13:45',
    slotTime: '13:00',
    arrivalEst: '13:20',
    price: 280000,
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
    price: 55000,
    status: 'WEIGHED',
  },
];

export const formatVnd = (n: number) =>
  new Intl.NumberFormat('vi-VN').format(Math.round(n)) + 'đ';
