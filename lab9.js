// 1. Khai báo hằng số hệ thống (Sử dụng const vì thông tin này cố định)
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

// 2. INPUT - Nhận dữ liệu từ người dùng qua prompt()
let inputUser = prompt("Vui lòng nhập tên đăng nhập:");
let inputPass = prompt("Vui lòng nhập mật khẩu:");

// 3. PROCESS & OUTPUT - Xử lý logic và Thông báo
// Kiểm tra nghiêm ngặt cả 2 điều kiện phải cùng lúc trả về true
if (inputUser === ADMIN_USER && inputPass === ADMIN_PASS) {
  // Nếu đúng (true), thực thi khối lệnh này
  alert("Chào mừng " + ADMIN_USER + "! Bạn đã đăng nhập thành công.");
  console.log("Hệ thống: Truy cập hợp lệ.");
} else {
  // Nếu sai (false), thực thi khối lệnh này
  alert("Thất bại! Tên đăng nhập hoặc mật khẩu không chính xác.");
  console.log("Hệ thống: Cảnh báo truy cập trái phép!");
}
