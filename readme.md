# TH02 - Ứng dụng danh sách học liệu REST API

## 1. Thông tin sinh viên

- **Họ và tên:** Lâm Minh Khang
- **Lớp:** CĐ_CNTT18A
- **Bài thực hành:** TH02 – Course-api

## Thông tin bài thực hành

- **Môn học:** Lập trình ứng dụng di động
- **Bài thực hành:** TH02
- **Tên ứng dụng:** Course API
- **Ngôn ngữ:** JavaScript
- **Công nghệ:** React Native, Expo, REST API
- **Công cụ:** Visual Studio Code

## 1. Chức năng

- Lấy dữ liệu học liệu từ REST API.
- Hiển thị danh sách học liệu.
- Hiển thị số lượng học liệu.
- Tìm kiếm theo tiêu đề và nội dung.
- Xóa từ khóa tìm kiếm.
- Hiển thị trạng thái đang tải.
- Xử lý lỗi kết nối.
- Tải lại dữ liệu và thử lại khi gặp lỗi.
- Thông báo khi không có kết quả.

## 2. API sử dụng

https://jsonplaceholder.typicode.com/posts

Dữ liệu được sử dụng gồm:

- `id`: Mã học liệu.
- `title`: Tiêu đề.
- `body`: Nội dung.

## 3. Cấu trúc thư mục

```text
th02-course-api/
├── App.js
├── package.json
├── README.md
├── .gitignore
├── images/
└── src/
    ├── api/
    │   └── coursesApi.js
    └── components/
        └── CourseCard.js
```

## 4. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- REST API
- Fetch API
- useState
- useEffect
- FlatList
- ActivityIndicator
- TextInput

## 5. Hướng dẫn chạy ứng dụng

Cài đặt các thư viện:

```bash
npm install
```

Khởi động ứng dụng:

```bash
npx expo start
```

Chạy trên trình duyệt:

```bash
npx expo start --web
```

## 6. Hình ảnh minh chứng

### 6.1. Danh sách học liệu

![alt text](th02.1.jpg)

### 6.2. Tìm kiếm học liệu

![alt text](th02.2.jpg)

### 6.3. Không có kết quả

![alt text](th02.3.jpg)

### 6.4. Lỗi kết nối

![alt text](th02.4.jpg)

### 6.5. Tải lại dữ liệu

![alt text](th02.5.jpg)

## 7. Kết quả

Ứng dụng hiển thị danh sách học liệu từ REST API, hỗ trợ tìm kiếm, tải lại dữ liệu và xử lý các trạng thái tải, lỗi kết nối, không có kết quả.