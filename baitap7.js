// Định nghĩa hàm myForEach
function myForEach(array, callback) {
  // Kiểm tra tham số
  if (!Array.isArray(array)) {
    console.log("Lỗi: tham số đầu tiên phải là một mảng!");
    return;
  }
  if (typeof callback !== "function") {
    console.log("Lỗi: callback phải là một function!");
    return;
  }

  // Lặp qua từng phần tử
  for (let i = 0; i < array.length; i++) {
    callback(array[i], i, array);
  }
}

// Callback function mẫu
function display(element, index, arr) {
  console.log(`Vị trí: ${index} | Phần tử: ${element} | Mảng:`, arr);
}

// Test với dữ liệu mẫu
const numbers = [1, 2, 3, 4, 5, 6];
myForEach(numbers, display);