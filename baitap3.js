function processArray(arr, callback) {
  // Kiểm tra mảng hợp lệ
  if (!Array.isArray(arr)) {
    console.log("Lỗi: tham số đầu tiên phải là một mảng!");
    return;
  }

  // Kiểm tra callback hợp lệ
  if (typeof callback !== "function") {
    console.log("Lỗi: callback phải là một function!");
    return;
  }

  // Duyệt từng phần tử, in ra sau mỗi 1 giây
  arr.forEach((element, index) => {
    setTimeout(() => {
      callback(element, index);
    }, 1000 * (index + 1));
  });
}

// Callback function mẫu
function printElement(element, index) {
  console.log(`Phần tử thứ: ${index + 1}   ${element}`);
}

// Gọi hàm processArray
const numbers = [1, 2, 3, 4, 5];
processArray(numbers, printElement);