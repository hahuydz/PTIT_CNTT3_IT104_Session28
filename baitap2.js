// Hàm delayedCallback nhận callback function và số nguyên delay (ms)
function delayedCallback(callback, delay) {
  // Kiểm tra kiểu dữ liệu hợp lệ
  if (typeof callback !== "function") {
    console.log("Lỗi: callback phải là một function!");
    return;
  }

  if (!Number.isInteger(delay) || delay < 0) {
    console.log("Lỗi: delay phải là một số nguyên dương (ms)!");
    return;
  }

  // Thực hiện delay bằng setTimeout
  setTimeout(() => {
    callback();
  }, delay);
}

// Callback function mẫu
function sayHello() {
  console.log("Xin chào sau khi delay!");
}

// Gọi hàm delayedCallback
delayedCallback(sayHello, 2000); // In ra sau 2 giây
delayedCallback(() => console.log("Callback bằng arrow function"), 1000); // In ra sau 1 giây