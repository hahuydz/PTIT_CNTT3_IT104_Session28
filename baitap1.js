function caculate( a, b, callbackFn) {
    let result = a + b;
    callbackFn(result);
}
// định nghĩa hàm callbackFunction để hiển thị thêm kết quả
function callbackFunction(result) {
    console.log("Kết quả là:  + ${print}");
}
caculate(5, 10, callbackFunction);