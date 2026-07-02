<div align="center">

# 🌱 GreenBite AI Landing Page

### Smart Food Rescue Platform for Campus F&B

**Cứu món ngon cuối ngày, tiết kiệm từng bữa ăn.**  
Landing page giới thiệu nền tảng AI giúp quán F&B quanh trường đại học dự báo món dư, gợi ý giá giảm, sàng lọc rủi ro thực phẩm và kết nối sinh viên với bữa ăn cuối ngày giá tốt, minh bạch, nhận món bằng QR.

<br />

[![React](https://img.shields.io/badge/React-19.2.6-61DAFB?style=for-the-badge&logo=react&logoColor=111827)](#)
[![Vite](https://img.shields.io/badge/Vite-8.0.12-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.3.1-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827)](#)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](#)

<br />

<a href="https://greenbiteai.vercel.app/">🚀 Live Demo</a>
&nbsp;·&nbsp;
<a href="#-cai-dat-va-chay-du-an">⚙️ Cài đặt</a>
&nbsp;·&nbsp;
<a href="#-tinh-nang-noi-bat">✨ Tính năng</a>
&nbsp;·&nbsp;
<a href="#-lo-trinh-phat-trien">🗺️ Roadmap</a>

</div>

---

## 📌 Mục lục

- [Tổng quan dự án](#-tong-quan-du-an)
- [Bài toán GreenBite AI giải quyết](#-bai-toan-greenbite-ai-giai-quyet)
- [Tính năng nổi bật](#-tinh-nang-noi-bat)
- [AI Explainable Playground](#-ai-explainable-playground)
- [Công nghệ sử dụng](#-cong-nghe-su-dung)
- [Cấu trúc thư mục](#-cau-truc-thu-muc)
- [Cài đặt và chạy dự án](#-cai-dat-va-chay-du-an)
- [Kịch bản trải nghiệm landing page](#-kich-ban-trai-nghiem-landing-page)
- [Mô hình kinh doanh và tài chính](#-mo-hinh-kinh-doanh-va-tai-chinh)
- [Lộ trình phát triển](#-lo-trinh-phat-trien)
- [Định hướng phát triển kỹ thuật](#-dinh-huong-phat-trien-ky-thuat)
- [Nhóm thực hiện](#-nhom-thuc-hien)
- [Ghi chú về trách nhiệm thực phẩm](#-ghi-chu-ve-trach-nhiem-thuc-pham)
- [License](#-license)

---

## 🌱 Tổng quan dự án

**GreenBite AI** là nền tảng điều phối món ăn cuối ngày cho hệ sinh thái F&B quanh trường đại học. Dự án hướng tới việc biến món ăn còn tốt nhưng có nguy cơ dư thừa thành các bữa ăn tiết kiệm cho sinh viên, đồng thời giúp quán F&B thu hồi doanh thu và giảm lãng phí thực phẩm.

Repository này là **landing page/demo web interface** của GreenBite AI, được xây dựng để trình bày mô hình startup theo hướng trực quan, hiện đại và dễ hiểu. Giao diện tập trung vào:

- Giới thiệu vấn đề lãng phí thực phẩm cuối ngày quanh campus.
- Trình bày giải pháp GreenBite AI bằng ngôn ngữ ngắn gọn, trực quan.
- Minh họa các công nghệ cốt lõi như AI Surplus Forecasting, Dynamic Rescue Pricing, Food Risk Score, Scheduled Pickup, QR Verification và Green Impact Dashboard.
- Cung cấp **AI Explainable Playground** cho phép người xem tương tác với dữ liệu mẫu và quan sát cách hệ thống gợi ý mức giảm giá, số phần có nguy cơ dư và điểm rủi ro thực phẩm.
- Ghi nhận thông tin đăng ký dùng thử của sinh viên và quán F&B ở dạng giao diện demo.

> Dự án được định hướng trong lĩnh vực **AI · FoodTech · F&B · Chuyển đổi số · Phát triển bền vững · Giảm lãng phí thực phẩm**.

---

## 🎯 Bài toán GreenBite AI giải quyết

Mỗi ngày, nhiều quán ăn quanh trường đại học vẫn còn món tốt vào cuối ngày nhưng khó bán kịp. Các cách xử lý phổ biến như tự giảm giá, đăng bài thủ công, bán cho khách quen hoặc bỏ đi thường gặp nhiều hạn chế:

| Nhóm liên quan | Vấn đề hiện tại | GreenBite AI hỗ trợ |
|---|---|---|
| Sinh viên | Cần bữa ăn giá tốt, gần trường, rõ giờ nhận, thông tin minh bạch | Xem món còn tốt quanh trường, chọn giờ nhận, đặt món rõ ràng, nhận bằng QR |
| Quán F&B | Món còn tốt cuối ngày nhưng khó tiếp cận sinh viên đúng lúc | Đăng món, nhận gợi ý giá giảm, theo dõi món hay dư và doanh thu thu hồi |
| Admin nền tảng | Cần kiểm soát phản ánh, rủi ro món ăn và hiệu quả vận hành | Theo dõi Food Risk Score, dashboard tác động xanh, tỷ lệ no-show và phản ánh |
| Cộng đồng | Lãng phí thực phẩm tạo áp lực môi trường | Ghi nhận số phần ăn được cứu, tiền tiết kiệm, doanh thu thu hồi và tác động xanh |

---

## ✨ Tính năng nổi bật

### 1. AI Surplus Forecasting

Dự báo món ăn có nguy cơ dư cuối ngày dựa trên dữ liệu đầu vào như số lượng còn lại, tốc độ bán trung bình, thời gian còn lại trước khi đóng cửa và lịch sử đơn hàng trong giai đoạn mở rộng.

### 2. Dynamic Rescue Pricing

Gợi ý mức giảm giá phù hợp để quán có thể bán kịp món còn tốt cuối ngày. Mức giảm được đề xuất theo mức độ dư thừa, áp lực thời gian và khả năng bán hết trước khi đóng cửa.

### 3. Food Risk Score

Chỉ số sàng lọc rủi ro thực phẩm ban đầu, dựa trên loại món, thời gian từ lúc chế biến, điều kiện bảo quản và phản ánh chất lượng. Chỉ số này giúp cảnh báo rủi ro, không thay thế chứng nhận an toàn thực phẩm.

### 4. Scheduled Pickup

Sinh viên có thể chọn khung giờ nhận món phù hợp với lịch học. Cơ chế này giúp quán chủ động chuẩn bị, hạn chế giữ món quá lâu và giảm tình trạng nhận món sai thời điểm.

### 5. QR Verification

Sau khi đơn được xác nhận, hệ thống tạo mã QR/mã nhận món. Sinh viên đến quán và xác thực đơn nhanh tại quầy, giúp giảm sai đơn và tăng tính minh bạch.

### 6. No-show Control

Landing page mô tả cơ chế chống đặt ảo/no-show bằng QR, giới hạn thời gian giữ món và ghi nhận hành vi không đến nhận để bảo vệ quyền lợi của quán F&B.

### 7. Green Impact Dashboard

Dashboard mô phỏng các chỉ số tác động xanh như:

- Số phần ăn được cứu.
- Số tiền sinh viên tiết kiệm.
- Doanh thu quán thu hồi.
- Tỷ lệ no-show.
- Tỷ lệ phản ánh chất lượng.
- Dữ liệu hỗ trợ báo cáo phát triển bền vững.

---

## 🧠 AI Explainable Playground

Một điểm mạnh của landing page là phần **AI Explainable Playground**. Người dùng có thể chọn món, số lượng còn dư, thời gian còn lại, giờ chế biến và điều kiện bảo quản để xem hệ thống tính toán.

### Dữ liệu đầu vào mô phỏng

| Trường dữ liệu | Ý nghĩa |
|---|---|
| Loại món | Cơm tấm, hủ tiếu, bánh mì, trà sữa... |
| Giá gốc | Giá ban đầu của món |
| Số lượng còn dư | Số phần quán cần bán trước khi đóng cửa |
| Thời gian còn lại | Số giờ còn lại trước khi hết khung bán |
| Giờ chế biến | Ước lượng thời gian từ lúc món được chuẩn bị |
| Điều kiện bảo quản | Giữ nóng, trữ lạnh hoặc nhiệt độ thường |
| Tốc độ bán trung bình | Số phần thường bán được trong một giờ |

### Logic đề xuất trong MVP

Ở giai đoạn MVP, AI được thiết kế theo hướng **minh bạch và có thể giải thích được**:

```txt
expectedDemand = avgSalesPerHour × hoursToClose
surplusGap     = max(0, remainingQty - expectedDemand)
surplusRisk    = f(remainingPressure, timePressure, demandGap)
foodRiskScore  = foodTypeScore + timeScore + storageScore + complaintScore
```

Từ các giá trị trên, giao diện hiển thị:

- Nguy cơ ế ẩm.
- Food Risk Score.
- Mức giảm giá đề xuất.
- Giá rescue sau khi giảm.
- Giải thích ngắn bằng ngôn ngữ tự nhiên.
- Tiêu chí chấm điểm rủi ro theo từng thành phần.

---

## 🛠️ Công nghệ sử dụng

| Nhóm | Công nghệ |
|---|---|
| Frontend | ReactJS 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Language | JavaScript ES Modules |
| Linting | ESLint |
| Deploy gợi ý | Vercel |

### Dependencies chính

```json
{
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "vite": "^8.0.12",
  "tailwindcss": "^4.3.1",
  "@tailwindcss/vite": "^4.3.1",
  "lucide-react": "^1.21.0"
}
```

---

## 📁 Cấu trúc thư mục

```txt
GREENBITE_AI_LADINGPAGE/
├── public/                         # Tài nguyên tĩnh
├── src/
│   ├── assets/                     # Hình ảnh, logo, icon nếu có
│   ├── components/
│   │   └── BusinessFinanceSection.jsx
│   ├── pages/
│   │   └── LandingPage.jsx         # Trang landing chính + AI demo playground
│   ├── App.css                     # CSS bổ sung cho App
│   ├── App.jsx                     # Import và render LandingPage
│   ├── index.css                   # Tailwind CSS, font và global styles
│   └── main.jsx                    # Entry point React
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── Skill.md                        # Tài liệu prompt/spec phát triển landing page
├── vite.config.js
└── README.md
```

---

## ⚙️ Cài đặt và chạy dự án

### Yêu cầu hệ thống

- Node.js 18 trở lên.
- npm đi kèm Node.js.
- Git để clone repository.

### 1. Clone repository

```bash
git clone https://github.com/Peo051/GREENBITE_AI_LADINGPAGE.git
cd GREENBITE_AI_LADINGPAGE
```

### 2. Cài dependencies

```bash
npm install
```

### 3. Chạy ở môi trường development

```bash
npm run dev
```

Sau đó mở địa chỉ Vite hiển thị trong terminal, thường là:

```txt
http://localhost:5173
```

### 4. Kiểm tra lint

```bash
npm run lint
```

### 5. Build production

```bash
npm run build
```

Thư mục build sẽ được tạo tại:

```txt
dist/
```

### 6. Preview bản build

```bash
npm run preview
```

---

## 🧭 Kịch bản trải nghiệm landing page

Landing page được thiết kế theo luồng thuyết phục người xem từ vấn đề đến giải pháp:

1. **Hero Section**  
   Giới thiệu GreenBite AI với thông điệp “Cứu món ngon cuối ngày, tiết kiệm từng bữa ăn”, kèm mockup app đặt món.

2. **Problem Section**  
   Trình bày vấn đề của quán F&B, sinh viên và môi trường.

3. **Why Now / Timing Section**  
   Giải thích vì sao mô hình phù hợp ở thời điểm hiện tại: sinh viên quen QR, nhu cầu tiết kiệm tăng, trường học quan tâm chuyển đổi xanh.

4. **Solution Section**  
   Mô tả quy trình số hóa: AI dự báo, sàng lọc rủi ro, đặt món, nhận bằng QR và đo lường tác động.

5. **Core Technology Section**  
   Hiển thị bento grid các công nghệ cốt lõi: AI Surplus Forecasting, Dynamic Rescue Pricing, Food Risk Score, Scheduled Pickup, QR Verification.

6. **AI Explainable Playground**  
   Cho phép tương tác với dữ liệu mô phỏng và xem AI đưa ra khuyến nghị.

7. **Business & Finance Section**  
   Trình bày mô hình doanh thu, chi phí pilot và các hướng thương mại hóa.

8. **Roadmap Section**  
   Tóm tắt các giai đoạn phát triển từ khảo sát, MVP, pilot HUIT đến mở rộng liên trường.

9. **Survey & Pilot Data Section**  
   Hiển thị các chỉ số khảo sát ban đầu như tỷ lệ sẵn sàng dùng thử, quan tâm món cuối ngày, chấp nhận di chuyển dưới 500m và nhu cầu chọn giờ nhận món.

10. **Audience Benefits Section**  
    Tách lợi ích cho sinh viên và quán F&B.

11. **Green Impact Section**  
    Mô phỏng dashboard tác động xanh của campus.

12. **Registration CTA Section**  
    Form đăng ký dùng thử cho sinh viên và đăng ký đối tác cho quán F&B.

---

## 💼 Mô hình kinh doanh và tài chính

GreenBite AI được định hướng bắt đầu bằng pilot nhỏ, chi phí thấp và đo lường bằng dữ liệu thật trước khi mở rộng.

### Nguồn doanh thu dự kiến

| Nguồn doanh thu | Mô tả |
|---|---|
| Hoa hồng đơn hàng | Thu 5–10% trên mỗi đơn thành công sau khi quán thấy hiệu quả |
| Gói dashboard cho quán | Partner 99k/tháng, Smart Partner 199k/tháng |
| Green Partner | Hỗ trợ quán bằng poster QR, hướng dẫn đăng món, báo cáo hiệu quả và truyền thông xanh |
| Tài trợ bữa ăn xanh | CLB, doanh nghiệp hoặc đối tác tài trợ voucher, đổi lại dashboard tác động và truyền thông chiến dịch |

### Chi phí pilot mô phỏng trên landing page

| Hạng mục | Chi phí |
|---|---:|
| Voucher dùng thử | 10.000.000đ |
| Hạ tầng, server, database | 10.000.000đ |
| Marketing: booth, in ấn, khảo sát | 5.000.000đ |
| Thiết kế thương hiệu nhận diện | 3.000.000đ |
| Quỹ xử lý rủi ro, hoàn tiền | 2.000.000đ |
| **Tổng** | **30.000.000đ** |

---

## 🗺️ Lộ trình phát triển

| Giai đoạn | Mục tiêu |
|---|---|
| Q3/2026 | Khảo sát nhu cầu sinh viên, hoàn thiện MVP và landing page demo |
| Q4/2026 | Vận hành pilot tại HUIT với nhóm quán F&B/căn tin quanh trường |
| Q1/2027 | Mở rộng sang các trường lân cận, cải thiện AI bằng dữ liệu thật |
| Q2/2027 | Bổ sung gamification, điểm xanh, dashboard ESG và báo cáo tác động |

---

## 🔧 Định hướng phát triển kỹ thuật

Các hướng cải thiện tiếp theo cho repository:

- Tách nhỏ `LandingPage.jsx` thành nhiều component độc lập để dễ bảo trì:
  - `HeroSection.jsx`
  - `ProblemSection.jsx`
  - `SolutionSection.jsx`
  - `FeatureSection.jsx`
  - `AIDemoSection.jsx`
  - `BusinessFinanceSection.jsx`
  - `RoadmapSection.jsx`
  - `CTASection.jsx`
  - `Footer.jsx`
- Tách dữ liệu mock thành file riêng trong `src/data/`.
- Chuẩn hóa form đăng ký và kết nối Google Form, Firebase hoặc API riêng.
- Thêm ảnh preview/screenshot của landing page vào README.
- Thêm metadata SEO, Open Graph và favicon chuẩn thương hiệu.
- Bổ sung animation nhẹ bằng CSS/Tailwind hoặc Framer Motion nếu cần.
- Bổ sung kiểm thử UI cơ bản và kiểm tra accessibility.
- Tạo file `.env.example` nếu có tích hợp API hoặc Firebase trong tương lai.

---

## 👥 Nhóm thực hiện

Dự án GreenBite AI được phát triển bởi nhóm sinh viên HUIT Startup 2026:

| Thành viên | Vai trò gợi ý trong dự án |
|---|---|
| Trần Dương Gia Bảo | Trưởng nhóm, sản phẩm, nghiệp vụ, báo cáo và kịch bản demo |
| Trần Bảo Anh | Kiểm thử chức năng, rà soát giao diện và hỗ trợ vận hành demo |
| Lê Quang Bảo | Tài liệu kỹ thuật, kiểm thử quy trình và hỗ trợ triển khai |
| Trần Gia Bảo | Phát triển kỹ thuật, giao diện, luồng hệ thống và dashboard |
| Lưu Hoàn Kim | AI/data logic, dữ liệu đầu vào, Food Risk Score và khuyến nghị vận hành |

**Giảng viên hướng dẫn:** ThS. Đinh Nguyễn Trọng Nghĩa  
**Đơn vị:** Trường Đại học Công Thương TP. Hồ Chí Minh (HUIT)

---

## ⚠️ Ghi chú về trách nhiệm thực phẩm

**Food Risk Score** trong GreenBite AI là chỉ số hỗ trợ sàng lọc rủi ro ban đầu dựa trên dữ liệu người bán khai báo và phản ánh sau đơn. Chỉ số này **không phải giấy chứng nhận an toàn thực phẩm** và **không thay thế trách nhiệm chất lượng thực phẩm của quán F&B**.

GreenBite AI đóng vai trò nền tảng công nghệ hỗ trợ:

- Hiển thị thông tin món minh bạch.
- Ghi nhận giờ chế biến và điều kiện bảo quản.
- Cảnh báo rủi ro ban đầu.
- Lưu log đơn hàng và phản ánh.
- Hỗ trợ admin tạm ẩn món/quán nếu có dấu hiệu vi phạm.

---

<div align="center">

### GreenBite AI

**Smart Food Rescue Platform for Campus F&B**  
AI for food rescue · QR pickup · Dynamic pricing · Green impact dashboard

<br />

Made with React, Vite and Tailwind CSS.

</div>
