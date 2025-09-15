// Hàm checkCondition nhận vào một điều kiện (boolean) và một callback function
function checkCondition(condition, callback) {
  // Kiểm tra kiểu dữ liệu tham số
  if (typeof condition !== "boolean") {
    console.log("Lỗi: condition phải là kiểu boolean!");
    return;
  }

  if (typeof callback !== "function") {
    console.log("Lỗi: callback phải là một function!");
    return;
  }

  // Sau 1 giây thì gọi callback với kết quả điều kiện
  setTimeout(() => {
    callback(condition);
  }, 1000);
}

// Callback function mẫu
function display(result) {
  console.log("Điều kiện trả về:", result);
}

// Gọi hàm checkCondition
checkCondition(true, display);   // Sau 1 giây in ra: Điều kiện trả về: true
checkCondition(false, display);  // Sau 1 giây in ra: Điều kiện trả về: false
