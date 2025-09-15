function askForPhoneNumber() {
    let sđt;
    console.log("Mời bạn nhập số điện thoại: ");
    console.log("Đang chờ bạn nhập số điện thoại...");
    setTimeout(() => {
        console.log("Bạn đã nhập xong số điện thoại.");
        sđt = "0123456789"; 
       
    }, 3000);
     console.log("Bạn đã nhập số điện thoại: " + sđt);

    }
    askForPhoneNumber()