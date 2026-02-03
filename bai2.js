let books = [
  { id: 1, name: "JS cơ bản", price: 50000, quantity: 10, category: "Lập trình" },
  { id: 2, name: "HTML CSS", price: 40000, quantity: 8, category: "Lập trình" },
  { id: 3, name: "Doraemon", price: 30000, quantity: 20, category: "Truyện tranh" },
  { id: 4, name: "Conan", price: 35000, quantity: 15, category: "Truyện tranh" }
];

let cart = [];
let choice;

do {
  choice = +prompt(
    "1. Xem sách theo thể loại\n" +
    "2. Thêm sách mới\n" +
    "3. Tìm sách theo tên hoặc id\n" +
    "4. Mua sách\n" +
    "5. Sắp xếp giá tăng dần\n" +
    "6. Sắp xếp giá giảm dần\n" +
    "7. Tổng số sách mua + tiền\n" +
    "8. Tổng số sách trong kho\n" +
    "9. Thoát\n" +
    "Chọn:"
  );

  switch (choice) {

    case 1:
      let cate = prompt("Nhập thể loại:");
      for (let i = 0; i < books.length; i++) {
        if (books[i].category === cate) {
          console.log(books[i]);
        }
      }
      break;

    case 2:
      let newBook = {
        id: +prompt("id:"),
        name: prompt("Tên sách:"),
        price: +prompt("Giá:"),
        quantity: +prompt("Số lượng:"),
        category: prompt("Thể loại:")
      };
      books.push(newBook);
      console.log("Đã thêm sách");
      break;

    case 3:
      let key = prompt("Nhập tên hoặc id:");
      for (let i = 0; i < books.length; i++) {
        if (books[i].id == key || books[i].name.includes(key)) {
          console.log(books[i]);
        }
      }
      break;

    case 4:
      let id = +prompt("Nhập id sách:");
      let qty = +prompt("Nhập số lượng:");
      let index = -1;

      for (let i = 0; i < books.length; i++) {
        if (books[i].id === id) {
          index = i;
        }
      }

      if (index === -1 || books[index].quantity < qty) {
        console.log("Không mua được");
        break;
      }

      books[index].quantity -= qty;

      let exist = false;
      for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
          cart[i].quantity += qty;
          exist = true;
        }
      }

      if (!exist) {
        cart.push({
          id: books[index].id,
          name: books[index].name,
          price: books[index].price,
          quantity: qty
        });
      }

      console.log("Mua thành công");
      break;

    case 5:
      for (let i = 0; i < books.length - 1; i++) {
        for (let j = i + 1; j < books.length; j++) {
          if (books[i].price > books[j].price) {
            let temp = books[i];
            books[i] = books[j];
            books[j] = temp;
          }
        }
      }
      console.log(books);
      break;

    case 6:
      for (let i = 0; i < books.length - 1; i++) {
        for (let j = i + 1; j < books.length; j++) {
          if (books[i].price < books[j].price) {
            let temp = books[i];
            books[i] = books[j];
            books[j] = temp;
          }
        }
      }
      console.log(books);
      break;

    case 7:
      let totalQty = 0;
      let totalMoney = 0;
      for (let i = 0; i < cart.length; i++) {
        totalQty += cart[i].quantity;
        totalMoney += cart[i].price * cart[i].quantity;
      }
      console.log("Số sách đã mua:", totalQty);
      console.log("Tổng tiền:", totalMoney);
      break;

    case 8:
      let stock = 0;
      for (let i = 0; i < books.length; i++) {
        stock += books[i].quantity;
      }
      console.log("Tổng sách trong kho:", stock);
      break;

    case 9:
      console.log("Thoát");
      break;

    default:
      console.log("Chọn sai");
  }

} while (choice !== 9);

// BÀI NÀY ĐÃ CÓ MỘT TÍ AI VÀO BÀI(THỪA NHẬN)