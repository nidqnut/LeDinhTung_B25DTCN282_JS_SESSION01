let bookName = prompt("Mời nhập tên sách");
let bookAuthor = prompt("Mời nhập tên tác giả");
let year = prompt("Mời nhập năm xuất bản");
let bookId = bookAuthor.slice(0, 3) + year + (Math.floor(Math.random() * 1000) + 1);
let price = prompt("Mời nhập giá sách");
let quantity = prompt("Nhập số lượng sách");
let bookAge = 2026 - year;
let total = price * quantity
let shelf = Math.floor(Math.random() * 10) + 1;
console.log("--- PHIẾU NHẬP KHO ---");
console.log("Mã sách: " + bookId);
console.log("Tên sách: " + bookName.toUpperCase().trim());
console.log("Tác giả: " + bookAuthor.toUpperCase().trim());
console.log("Năm xuất bản: " + year);
console.log("Tuổi sách: " + bookAge + "năm");
console.log("Tổng giá trị: " + total + "VNĐ");
console.log("Ngăn kệ gợi ý: Kệ số " + shelf);






