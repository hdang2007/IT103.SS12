let phones = [
  { id: 1, name: "iPhone 13", price: 20000000, quantity: 5, company: "Apple" },
  { id: 2, name: "Samsung S22", price: 18000000, quantity: 7, company: "Samsung" },
  { id: 3, name: "Xiaomi Redmi", price: 7000000, quantity: 10, company: "Xiaomi" },
  { id: 4, name: "iPhone 11", price: 15000000, quantity: 3, company: "Apple" }
];

let cart = [];
let choice;

do {
  choice = +prompt(
    "1. Hiển thị điện thoại theo hãng\n" +
    "2. Thêm điện thoại mới\n" +
    "3. Tìm điện thoại theo tên hoặc id\n" +
    "4. Mua điện thoại\n" +
    "5. Thanh toán giỏ hàng\n" +
    "6. Sắp xếp giá tăng dần\n" +
    "7. Sắp xếp giá giảm dần\n" +
    "8. Tổng tiền điện thoại trong kho\n" +
    "9. Tổng số lượng theo hãng\n" +
    "10. Thoát\n" +
    "Chọn:"
  );

  switch (choice) {

    case 1:
      let company = prompt("Nhập hãng:");
      for (let i = 0; i < phones.length; i++) {
        if (phones[i].company === company) {
          console.log(phones[i]);
        }
      }
      break;

    case 2:
      phones.push({
        id: +prompt("Nhập id:"),
        name: prompt("Nhập tên điện thoại:"),
        price: +prompt("Nhập giá:"),
        quantity: +prompt("Nhập số lượng:"),
        company: prompt("Nhập hãng:")
      });
      console.log("Đã thêm điện thoại");
      break;

    case 3:
      let key = prompt("Nhập tên hoặc id:");
      for (let i = 0; i < phones.length; i++) {
        if (phones[i].id == key || phones[i].name.includes(key)) {
          console.log(phones[i]);
        }
      }
      break;

    case 4:
      let buyId = +prompt("Nhập id điện thoại:");
      let buyQty = +prompt("Nhập số lượng:");
      let index = -1;

      for (let i = 0; i < phones.length; i++) {
        if (phones[i].id === buyId) {
          index = i;
        }
      }

      if (index === -1 || phones[index].quantity < buyQty) {
        console.log("Không mua được");
        break;
      }

      phones[index].quantity = phones[index].quantity - buyQty;

      let exist = false;
      for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === buyId) {
          cart[i].quantity = cart[i].quantity + buyQty;
          exist = true;
        }
      }

      if (exist === false) {
        cart.push({
          id: phones[index].id,
          name: phones[index].name,
          price: phones[index].price,
          quantity: buyQty
        });
      }

      console.log("Mua thành công");
      break;

    case 5:
      if (cart.length === 0) {
        console.log("Giỏ hàng trống");
      } else {
        console.log("Thanh toán thành công");
        cart = [];
      }
      break;

    case 6:
      for (let i = 0; i < phones.length - 1; i++) {
        for (let j = i + 1; j < phones.length; j++) {
          if (phones[i].price > phones[j].price) {
            let temp = phones[i];
            phones[i] = phones[j];
            phones[j] = temp;
          }
        }
      }
      console.log(phones);
      break;

    case 7:
      for (let i = 0; i < phones.length - 1; i++) {
        for (let j = i + 1; j < phones.length; j++) {
          if (phones[i].price < phones[j].price) {
            let temp = phones[i];
            phones[i] = phones[j];
            phones[j] = temp;
          }
        }
      }
      console.log(phones);
      break;

    case 8:
      let totalMoney = 0;
      for (let i = 0; i < phones.length; i++) {
        totalMoney = totalMoney + phones[i].price * phones[i].quantity;
      }
      console.log("Tổng tiền trong kho:", totalMoney);
      break;

    case 9:
      let companies = [];
      for (let i = 0; i < phones.length; i++) {
        if (!companies.includes(phones[i].company)) {
          companies.push(phones[i].company);
        }
      }

      for (let i = 0; i < companies.length; i++) {
        let count = 0;
        for (let j = 0; j < phones.length; j++) {
          if (phones[j].company === companies[i]) {
            count = count + phones[j].quantity;
          }
        }
        console.log(companies[i] + " - " + count);
      }
      break;

    case 10:
      console.log("Thoát chương trình");
      break;

    default:
      console.log("Chọn sai");
  }

} while (choice !== 10);
