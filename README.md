<p align="center">
  <img src="./public/images/wingx-flight.webp" alt="Minh họa UAV chở hàng của WingX" width="100%" />
</p>

# WingX — AI-Integrated Autonomous UAV Logistics Platform

**Nền tảng điều phối logistics tầm thấp ứng dụng UAV & AI.**  
Hành lang khảo sát tiên phong: **Đất liền Cần Giờ ↔ Xã đảo Thạnh An (~10 km)** — Dự án **PIONER 2026**, Trường Đại học Kinh tế – Tài chính TP.HCM (UEF).

![Next.js](https://img.shields.io/badge/Next.js-15.5-000000?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.1-0ea5e9?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript)
![Styling](https://img.shields.io/badge/Styling-Vanilla%20CSS-22d3ee?style=flat-square)
![Status](https://img.shields.io/badge/Status-Executive%20Demo%20v2.0-10b981?style=flat-square)

---

## 1. Tổng quan dự án

WingX không thay thế tàu thuyền, xe tải hay mạng lưới bưu chính hiện hữu. Dự án tập trung xây dựng **lớp phần mềm điều phối thông minh cho logistics tầm thấp**, kết nối phương tiện bay không người lái (UAV) với hạ tầng giao nhận mặt đất ở các chặng gấp, nhẹ, lặp lại và khó tiếp cận.

Định vị cốt lõi:
- **Lớp điều phối & dữ liệu độc lập phần cứng**: linh hoạt tích hợp phương tiện và đối tác vận tải.
- **Ghép chuyến hai chiều thông minh**: tối ưu đồng thời tải thực (gồm hộp chung `0,3 kg`), thời tiết, năng lượng và hạn nhận thực tế của khách hàng.
- **An toàn con người trong vòng lặp (HITL)**: vận hành dưới mốc `<120m AGL` theo khung pháp lý hiện hành; con người giữ quyền phê duyệt cuối cùng.
- **Một mã đơn toàn trình**: liên thông đặt đơn, cân niêm phong, giao nhận và chống thu trùng.

---

## 2. Giao diện thực tế & Bộ hình ảnh hệ thống

### Trang giới thiệu song ngữ

[Ảnh chụp trên máy tính](./docs/WingX-desktop.jpg) · [Ảnh chụp trên điện thoại](./docs/WingX-mobile.jpg)

Ba cảnh tương tác giới thiệu phương tiện bay, trạm giao nhận và trung tâm điều phối. Bấm đường bay trên ảnh mở đầu để mở mô phỏng. Người dùng có thể vuốt ngang hoặc chọn nút chuyển cảnh. Hình ảnh quan sát từ trên cao là minh họa ý tưởng.

### Thư viện hình ảnh ý tưởng & cảm biến

| Trạm mặt đất ven biển (`station-hub.jpg`) | Cảm biến ảnh nhiệt FLIR R&D (`thermal-scan.jpg`) |
| :---: | :---: |
| <img src="./public/images/station-hub.jpg" alt="Coastal UAV Ground Station" width="100%" /> | <img src="./public/images/thermal-scan.jpg" alt="Thermal Infrared Sensor Preview" width="100%" /> |
| **Hành lang biển đêm (`mission-coastal.jpg`)** | **Trung tâm điều hành (`team-control.jpg`)** |
| <img src="./public/images/mission-coastal.jpg" alt="Coastal Corridor Twilight" width="100%" /> | <img src="./public/images/team-control.jpg" alt="Mission Operations Center" width="100%" /> |

---

## 3. Tính năng & Hiệu ứng nổi bật

- **Thanh điều hướng** đánh dấu khu vực đang xem, hỗ trợ tiếng Việt và tiếng Anh.
- **Phần mở đầu** dùng ảnh WebP, chuyển động theo con trỏ và đường bay tương tác. Hiệu ứng tự giảm khi bật chế độ giảm chuyển động trên thiết bị.
- **Hành trình kiện hàng** cho phép chọn từng bước từ nhận kiện, ghép chuyến đến bàn giao và ghép chiều về.
- **Bento Grid phát sáng theo chuột** (`TechBentoSection.tsx`, `SpotlightCard.tsx`):
  - [Radar mô phỏng trên máy tính](./docs/WingX-radar.png) và [điện thoại](./docs/WingX-radar-mobile.png) có ba chế độ `Bay thường`, `Gió lớn`, `Điểm nhiệt`. Truy cập `/#radar` để xem thẳng phần này.
  - Kéo thanh tiến trình để xem một vị trí trên chặng bay và nhấn phát để tiếp tục. Nét liền thể hiện đoạn đã bay. Nét đứt thể hiện đoạn còn lại. Chế độ gió lớn giữ nguyên vị trí và khóa thanh kéo.
  - Nền vùng cửa biển do AI tạo để minh họa. Quãng đường tính theo tiến trình mô phỏng trên chặng 10 km. Thời gian phát được rút ngắn và thông số hiển thị là dữ liệu minh họa.
  - Thanh kéo so sánh trực tiếp lớp **Quang học (EO)** và **Ảnh nhiệt (FLIR)**.
  - Mô phỏng ghép chỗ 2 chiều `A → B` / `B → A`, vòng sóng an toàn HITL `<120m` và luồng dữ liệu API.
- **Đội bay tương tác Hotspot** (`DroneShowcaseSection.tsx`): 4 điểm chạm trực tiếp trên thân `drone-cargo.jpg`.
- **Ứng dụng & 3 gói dịch vụ dự kiến** (`MissionsSection.tsx`):
  - `Ghép hỏa tốc`: `55.000đ / kiện ≤ 0,8 kg`
  - `Chuyến riêng`: `280.000đ / vòng ưu tiên`
  - `Đối tác B2B`: `Theo hợp đồng SLA`
- **Mission Hub Demo & Executive Briefing dạng Modal** (`Modals.tsx`): trải nghiệm radar điều phối, thử gió vượt ngưỡng / nút dừng khẩn cấp (`HOLD`), xác minh cảnh báo nhiệt Vision Alert (R&D) và tính cước mô phỏng qua API. Danh sách đơn thử chỉ tồn tại trong phiên trang hiện tại.

---

## 4. Kiến trúc dự án (Next.js 15 App Router)

```text
Wingx/
├── docs/                                # Tài liệu nghiên cứu gốc (Business, Marketing, Financial, PIONER)
├── public/
│   └── images/                          # Tài nguyên ảnh 16:9 & ảnh chụp website thực tế
│       ├── drone-cargo.jpg
│       ├── hero-uav.jpg
│       ├── mission-coastal.jpg
│       ├── preview-fleet.jpg
│       ├── station-hub.jpg
│       ├── team-control.jpg
│       └── thermal-scan.jpg
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── briefing/route.ts        # API tiếp nhận yêu cầu kết nối đối tác
│   │   │   └── missions/quote/route.ts  # API báo giá, kiểm tải & chống trùng mã
│   │   ├── layout.tsx                   # Root layout, SEO metadata, Fontsource
│   │   └── page.tsx                     # Entry point prerender tĩnh
│   ├── components/
│   │   ├── DroneShowcaseSection.tsx     # Sân khấu UAV & 4 hotspot tương tác
│   │   ├── FlightRadar.tsx & .css       # Bản đồ mô phỏng dùng chung cho trang và Mission Hub
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx & .css
│   │   ├── MissionsSection.tsx
│   │   ├── Modals.tsx & .css            # Mission Hub Demo & Briefing Modal
│   │   ├── Navbar.tsx & .css
│   │   ├── RoadmapSection.tsx
│   │   ├── Sections.css
│   │   ├── SpotlightCard.tsx            # Thẻ kính phát sáng theo con trỏ
│   │   ├── TeamSection.tsx
│   │   ├── TechBentoSection.tsx         # Bento Grid, mini radar & EO/FLIR slider
│   │   ├── VisionSection.tsx
│   │   ├── WingXApp.tsx                 # Client shell điều phối trạng thái & modal
│   │   └── WingXLogo.tsx                # Biểu trưng SVG hình học WingX
│   ├── data/
│   │   └── wingxData.ts                 # Dữ liệu sản phẩm, tuyến bay, lộ trình & đội ngũ
│   ├── hooks/
│   │   └── useMotion.ts                 # useScrollReveal, useFlightProgress
│   └── styles/
│       ├── global.css
│       └── tokens.css                   # Hệ biến thiết kế dark aerospace
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 5. Cài đặt & Vận hành

### Yêu cầu môi trường
- Node.js `>= 18.18` (khuyến nghị `20+` hoặc `22+`)
- npm `>= 9`

### Chạy môi trường phát triển (Development)
```powershell
npm install
npm run dev
```
Truy cập tại: `http://127.0.0.1:3000`

### Build & chạy Production
```powershell
npm run build
npm run start
```

### Xử lý nhanh khi trùng cổng 3000 (Windows PowerShell)
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID_HIEN_THI> /F
```

### Triển khai

Chạy Next.js với Node.js và thư mục làm việc có quyền ghi. Biểu mẫu hợp tác ghi từng yêu cầu thành một dòng JSON trong `.wingx/briefings.jsonl` ở thư mục gốc, ngoài `public` và được Git bỏ qua. Chỉ cấp quyền đọc cho người phụ trách. Website chưa gửi email thông báo. Nếu máy chủ không ghi được, biểu mẫu báo lỗi và API trả HTTP 503.

Khi triển khai trên môi trường không có ổ đĩa bền vững, hãy thay phần lưu tệp trong `src/app/api/briefing/route.ts` bằng kho dữ liệu dùng chung trước khi nhận thông tin thật.

---

## 6. Tài liệu API (Next.js Route Handlers)

### `POST /api/missions/quote`
Xác thực tải trọng, tính tổng tải kèm hộp chung `0,3 kg` và kiểm tra chống trùng mã tham chiếu (idempotency).

Request:
```json
{
  "tier": "pooled",
  "weightKg": 0.5,
  "refCode": "WX-DEMO-209",
  "direction": "A_TO_B"
}
```

Response hợp lệ (`200 OK`):
```json
{
  "ok": true,
  "idempotentHit": false,
  "orderId": "WX-CG-1341",
  "fareVnd": 55000,
  "grossCheckKg": 0.8
}
```

Trường hợp đặc biệt:
- Trùng mã `SHOP-MAI-01`: trả `idempotentHit: true`, kèm `existingOrderId: "WX-CG-1041"` (không tạo hóa đơn thứ hai).
- Kiện ghép `weightKg > 0.8`: trả HTTP `422 Unprocessable Entity`.

### `POST /api/briefing`
Tiếp nhận lời mời trao đổi đối tác, nhà đầu tư hoặc cố vấn chuyên môn.

Request:
```json
{
  "name": "Nguyen Quang Tu",
  "email": "tu@wingx.vn",
  "role": "Đối tác doanh nghiệp / B2B",
  "message": "Đề nghị lịch trao đổi tuyến thử nghiệm."
}
```

Response (`201 Created`):
```json
{
  "ok": true,
  "requestId": "WX-BRF-MXW10G9U",
  "role": "Đối tác doanh nghiệp / B2B",
  "receivedAt": "2026-12-20T15:54:05.538Z",
  "messageLength": 38
}
```

---

## 7. Tuân thủ & Lộ trình phát triển

| Hạng mục | Cơ sở tham chiếu | Nguyên tắc áp dụng |
| :--- | :--- | :--- |
| **Quản lý bay UAV** | Nghị định 288/2025/NĐ-CP | Đối chiếu mốc `120m` (Mẫu số 06) và phép bay theo từng nhiệm vụ. |
| **Nhân sự điều khiển** | Điều 27, NĐ 288/2025 | Giấy phép hạng B cho phương tiện có trọng lượng cất cánh `>= 2 kg`. |
| **Dịch vụ có thu phí** | Luật Bưu chính & Bảo hiểm | Rà soát thủ tục bưu chính, trách nhiệm hàng hóa và bảo hiểm bên thứ ba. |
| **Dữ liệu & hình ảnh** | Luật BVDLCN & NĐ 356/2025 | Ẩn danh dữ liệu khảo sát, phân quyền RBAC và kiểm soát quyền ghi hình. |

Lộ trình 5 giai đoạn theo cổng quyết định (Stage-Gate): **Khảo sát & Kiểm chứng** → **MVP & Mô phỏng AI** → **Pilot có kiểm soát** → **Vận hành tuyến A–B** → **Mạng lưới đa chặng**.

---

## 8. Đội ngũ sáng lập (UEF TP.HCM)

| Thành viên | Vai trò | Chuyên ngành |
| :--- | :--- | :--- |
| **Nguyễn Quang Tú** | Founder & Team Lead | Tài chính – Ngân hàng, năm 2 (UEF) |
| **Nguyễn Đức Minh** | Product & AI Systems | Tài chính – Ngân hàng, năm 3 (UEF) |
| **Bùi Ngọc Thư** | Operations & Logistics | Logistics & Chuỗi cung ứng, năm 4 (UEF) |
| **Huỳnh Ngọc Bảo Vy** | Planning & Governance | Kế toán, năm 1 (UEF) |
| **Lê Yến Trang** | Field Data & Growth | Kế toán, năm 1 (UEF) |

---

## 9. Nguồn dữ liệu & Minh bạch

- Tài liệu gốc đặt tại thư mục `./docs/`:
  - `PIONER_WingX-NỀN-TẢNG-ĐIỀU-PHỐI-LOGISTICS-UAV-THÔNG-MINH.docx`
  - `WingX_Business_Plan.docx`
  - `WingX_Marketing_Plan.docx`
  - `WingX_Financial_Plan.xlsx`
- **Lưu ý phạm vi demo**: toàn bộ hình ảnh phương tiện, ảnh nhiệt FLIR, telemetry bay và báo giá trên bản web mang tính minh họa khái niệm/mô phỏng phục vụ thuyết trình **PIONER 2026**, không đại diện cho chuyến bay thương mại hoặc hợp đồng đã ký kết.
