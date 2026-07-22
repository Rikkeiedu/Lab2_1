// 1. INPUT - Nhận dữ liệu và ép kiểu
let soA = Number(prompt("Nhập vào số A:"));
let soB = Number(prompt("Nhập vào số B:"));
let phepTinh = prompt("Nhập phép tính bạn muốn thực hiện (+, -, *, /):");

// Khai báo sẵn biến ketQua nhưng chưa gán giá trị
let ketQua;
let hopLe = true; // Cờ (flag) để kiểm tra xem phép tính có hợp lệ không

// 2. PROCESS - Xử lý tính toán dựa trên rẽ nhánh
if (phepTinh === "+") {
  ketQua = soA + soB;
} else if (phepTinh === "-") {
  ketQua = soA - soB;
} else if (phepTinh === "*") {
  ketQua = soA * soB;
} else if (phepTinh === "/") {
  // Xử lý ngoại lệ: Không thể chia cho 0
  if (soB === 0) {
    ketQua = "Không thể chia cho 0!";
    hopLe = false;
  } else {
    ketQua = soA / soB;
  }
} else {
  // Bắt lỗi nếu người dùng nhập linh tinh (ví dụ: gõ chữ vào)
  ketQua = "Phép tính không hợp lệ!";
  hopLe = false;
}

// 3. OUTPUT - Xuất kết quả theo định dạng yêu cầu
if (hopLe === true) {
  // Sử dụng nối chuỗi truyền thống hoặc Template Literals
  let thongBao =
    "Kết quả của " + soA + " " + phepTinh + " " + soB + " là: " + ketQua;
  alert(thongBao);
  console.log(thongBao);
} else {
  // Nếu phép tính lỗi (chia 0 hoặc nhập sai dấu), chỉ in ra thông báo lỗi
  alert(ketQua);
  console.error(ketQua);
}
