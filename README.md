# Ứng dụng Quản lý Sản phẩm - ReactJS + Express

Ứng dụng quản lý sản phẩm được xây dựng bằng ReactJS (Frontend) và Express.js (Backend) với đầy đủ các chức năng CRUD (Create, Read, Update, Delete).

## Tính năng

### Màn hình 1: Xem danh sách sản phẩm
- Hiển thị bảng danh sách sản phẩm với các cột: Số thứ tự, Tên sản phẩm, Mô tả, Giá
- Tên sản phẩm là link có thể click để xem chi tiết
- Nút "Thêm mới" để tạo sản phẩm mới
- Nút "Sửa" và "Xoá" cho mỗi sản phẩm
- Popup xác nhận khi xóa sản phẩm

### Màn hình 2: Xem chi tiết sản phẩm
- Hiển thị đầy đủ thông tin sản phẩm: Tên, Giá, Mô tả
- Nút "Trở lại" để quay về danh sách

### Màn hình 3: Thêm sản phẩm
- Form nhập thông tin sản phẩm mới
- Validation đầy đủ các trường
- Nút "Thêm" để lưu sản phẩm
- Nút "Trở lại" để quay về danh sách

### Màn hình 4: Cập nhật sản phẩm
- Form hiển thị thông tin sản phẩm hiện tại
- Cho phép chỉnh sửa tất cả các trường
- Nút "Sửa" để cập nhật
- Nút "Trở lại" để quay về danh sách

### Màn hình 5: Xóa sản phẩm
- Popup xác nhận xóa sản phẩm
- Nút "Cancel" để hủy
- Nút "OK" để xác nhận xóa

## Cài đặt và Chạy

### Yêu cầu hệ thống
- Node.js (version 14 trở lên)
- npm hoặc yarn

### Bước 1: Cài đặt dependencies
```bash
npm install
npm install express cors concurrently
```

### Bước 2: Chạy ứng dụng

#### Cách 1: Chạy cả frontend và backend cùng lúc
```bash
npm run dev
```

#### Cách 2: Chạy riêng lẻ

**Chạy backend server:**
```bash
npm run backend
```

**Chạy frontend (trong terminal khác):**
```bash
npm start
```

### Bước 3: Truy cập ứng dụng
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Cấu trúc dự án

```
├── src/
│   ├── components/
│   │   ├── ProductList.js          # Màn hình danh sách sản phẩm
│   │   ├── ProductList.css
│   │   ├── ProductDetail.js        # Màn hình chi tiết sản phẩm
│   │   ├── ProductDetail.css
│   │   ├── AddProduct.js           # Màn hình thêm sản phẩm
│   │   ├── AddProduct.css
│   │   ├── EditProduct.js          # Màn hình sửa sản phẩm
│   │   └── EditProduct.css
│   ├── App.js                      # Component chính với routing
│   ├── App.css                     # CSS tổng thể
│   └── index.js                    # Entry point
├── backend.js                      # Backend Express server
├── package.json                    # Dependencies và scripts
└── README.md                       # Hướng dẫn sử dụng
```

## API Endpoints

- `GET /products` - Lấy danh sách tất cả sản phẩm
- `GET /products/:id` - Lấy thông tin một sản phẩm
- `POST /products` - Tạo sản phẩm mới
- `PUT /products/:id` - Cập nhật sản phẩm
- `DELETE /products/:id` - Xóa sản phẩm

## Công nghệ sử dụng

- **Frontend:** ReactJS, React Router DOM
- **Backend:** Express.js, Node.js
- **Styling:** CSS3 với responsive design
- **Data Storage:** In-memory array (có thể dễ dàng thay thế bằng database)

## Tính năng bổ sung

- **Responsive Design:** Ứng dụng hoạt động tốt trên desktop và mobile
- **Error Handling:** Xử lý lỗi khi API không khả dụng
- **Loading States:** Hiển thị trạng thái loading khi tải dữ liệu
- **Form Validation:** Validation đầy đủ cho các form
- **Modern UI:** Giao diện đẹp với gradient background và card design
- **RESTful API:** Giao tiếp với backend qua RESTful API

## Mở rộng

Ứng dụng có thể dễ dàng mở rộng với:
- Authentication và Authorization
- Database integration (MySQL, MongoDB, etc.)
- Image upload cho sản phẩm
- Search và filter sản phẩm
- Pagination cho danh sách sản phẩm
- Export/Import dữ liệu

## Lưu ý

- Backend server chạy trên port 3001
- Frontend React app chạy trên port 3000
- Dữ liệu được lưu trong memory, sẽ mất khi restart server
- Có thể thay thế bằng database để lưu trữ dữ liệu vĩnh viễn
