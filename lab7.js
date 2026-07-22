// 1. INPUT - Nhận dữ liệu đầu vào
let chuyenCan = Number(prompt("Nhập tỷ lệ chuyên cần của sinh viên (%):"));
let diemTrungBinh = Number(prompt("Nhập điểm trung bình tích lũy:"));

// Hộp thoại confirm sẽ trả về true nếu chọn OK, false nếu chọn Cancel
let coGiayPhep = confirm(
  "Sinh viên có giấy phép dự thi đặc biệt không? (OK = Có, Cancel = Không)",
);

// 2. PROCESS - Tính toán điều kiện logic bằng && và ||
// Dùng dấu ngoặc đơn ( ) để gom nhóm điều kiện chính, giúp code dễ đọc và tính toán đúng thứ tự
let duocDuThi = (chuyenCan > 80 && diemTrungBinh >= 5) || coGiayPhep;

// 3. OUTPUT - Xuất kết quả
console.log("--- KẾT QUẢ KIỂM TRA ĐIỀU KIỆN ---");
console.log("Chuyên cần > 80%: ", chuyenCan > 80);
console.log("Điểm TB >= 5: ", diemTrungBinh >= 5);
console.log("Có giấy phép: ", coGiayPhep);
console.log("-> Quyết định cuối cùng (Được dự thi): ", duocDuThi);
