# Uniform Client (React + Vite + TS + MUI)

Giao diện web cho **Uniform App** theo URS. Đã kết nối sẵn API skeleton bạn đang chạy.

## 1) Chuẩn bị
- Node.js >= 18
- Đang có API chạy ở `https://localhost:7240` (hoặc cổng bạn đang dùng) và đã cho phép CORS `http://localhost:5173`.

## 2) Cài đặt & Chạy
```bash
npm install
npm run dev
```
Mặc định đọc biến môi trường `.env.development`:
```
VITE_API_BASE_URL=https://localhost:7240/api
```
Nếu API của bạn ở cổng khác, hãy đổi giá trị này.

> Nếu trình duyệt cảnh báo HTTPS dev, bạn có thể trust cert bằng `dotnet dev-certs https --trust` từ phía API.

## 3) Tính năng đã có
- Đăng nhập/Đăng ký (dev) → lưu JWT → gọi API kèm Bearer token.
- Trang **Chọn loại yêu cầu** (4 loại theo URS).
- **Form tạo yêu cầu** (demo, 1 dòng cấp phát): Dept/Ngày cần/Lý do + chọn Item/Size/Số lượng.
- **Danh sách Yêu cầu**: lọc theo Trạng thái/Loại, nút Submit/Approve/Reject/Fulfill (tương thích API skeleton).

## 4) Ghi chú
- UI viết bằng **Material UI**; quản lý data bằng **React Query**; form dùng **MUI + state đơn giản**.
- Khi bạn sẵn danh mục thật (item/size) → gọi API `GET /catalog/items`, `GET /catalog/items/{id}/sizes` sẽ hiển thị đúng.
- Bước kế tiếp: tách form theo từng loại (New/Office/Visitor/Change), matrix phê duyệt, và gửi email.
