// Callback function type removed for JS compatibility

function myFilter(arr, searchValue, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], searchValue)) {
      result.push(arr[i]);
    }
  }
  return result;
}

// Sử dụng thử
const numbers = [1, 2, 2, 3, 4, 5, 6];

const callback = (element, searchValue) => {
  return element === searchValue;
};

console.log(myFilter(numbers, 2, callback));   // [2, 2]
console.log(myFilter(numbers, 10, callback));  // []