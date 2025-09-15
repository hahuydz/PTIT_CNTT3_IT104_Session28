// Hàm task1 nhận vào callback và thực thi sau 1 giây
function task1(callback) {
  setTimeout(() => {
    console.log("Task 1 được thực thi");
    if (typeof callback === "function") {
      callback();
    }
  }, 1000);
}

// Hàm task2 nhận vào callback và thực thi sau 1.5 giây
function task2(callback) {
  setTimeout(() => {
    console.log("Task 2 được thực thi");
    if (typeof callback === "function") {
      callback();
    }
  }, 1500);
}

// Hàm task3 không cần callback (kết thúc chuỗi)
function task3() {
  setTimeout(() => {
    console.log("Task 3 được thực thi! Hoàn thành");
  }, 2000);
}

// Thực thi tuần tự bằng callback
task1(() => {
  task2(() => {
    task3();
  });
});