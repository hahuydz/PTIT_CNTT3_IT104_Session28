// Hàm displayNumbers nhận vào một callback function và một số nguyên delay (ms)
function displayNumbers(callback, delay) {
  // Kiểm tra tham số callback
  if (typeof callback !== "function") {
    console.log("Lỗi: callback phải là một function!");
    return;
  }

  // Kiểm tra tham số delay
  if (typeof delay !== "number" || delay <= 0) {
    console.log("Lỗi: delay phải là một số nguyên dương (ms)!");
    return;
  }

  let count = 1;

  // Sử dụng setInterval để lặp vô hạn
  setInterval(() => {
    callback(count);
    count++;
  }, delay);
}

// Callback function mẫu
function printNumber(num) {
  console.log(`Số thứ tự: ${num}`);
}

// Gọi hàm displayNumbers với delay 1000ms (1 giây)
displayNumbers(printNumber, 1000);