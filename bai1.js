let products = [
  { id: 1, name: "mèn mén", price: 20000, quantity: 20, category: "món ăn dân tộc Mông" },
  { id: 2, name: "mứt", price: 80000, quantity: 21, category: "món ăn dân tộc Kinh" },
  { id: 3, name: "cơm lam", price: 40000, quantity: 15, category: "món ăn dân tộc Mông" },
  { id: 4, name: "bánh đậu xanh", price: 60000, quantity: 30, category: "món ăn dân tộc Kinh" }
];

let cart = [];
let choice;

do {
  choice = +prompt(
    "1. Hiển thị sản phẩm theo danh mục\n" +
    "2. Mua sản phẩm\n" +
    "3. Sắp xếp giá tăng dần\n" +
    "4. Sắp xếp giá giảm dần\n" +
    "5. Tính tiền giỏ hàng\n" +
    "6. Thoát\n" +
    "Chọn:"
  );

  switch (choice) {

    case 1:
      for (let i = 0; i < products.length; i++) {
        console.log("Danh mục:", products[i].category);
        for (let j = 0; j < products.length; j++) {
          if (products[j].category === products[i].category) {
            console.log(products[j]);
          }
        }
        console.log("-----");
      }
      break;

    case 2:
      let id = +prompt("Nhập id:");
      let index = -1;

      for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
          index = i;
        }
      }

      if (index === -1) {
        console.log("Không có sản phẩm");
        break;
      }

      let qty = +prompt("Nhập số lượng:");

      if (qty > products[index].quantity || products[index].quantity === 0) {
        console.log("Không đủ hàng");
        break;
      }

      products[index].quantity = products[index].quantity - qty;

      let foundInCart = false;
      for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
          cart[i].quantity = cart[i].quantity + qty;
          foundInCart = true;
        }
      }

      if (foundInCart === false) {
        cart.push({
          id: products[index].id,
          name: products[index].name,
          price: products[index].price,
          quantity: qty
        });
      }

      console.log("Mua thành công");
      break;

    case 3:
      for (let i = 0; i < products.length - 1; i++) {
        for (let j = i + 1; j < products.length; j++) {
          if (products[i].price > products[j].price) {
            let temp = products[i];
            products[i] = products[j];
            products[j] = temp;
          }
        }
      }
      console.log(products);
      break;

    case 4:
      for (let i = 0; i < products.length - 1; i++) {
        for (let j = i + 1; j < products.length; j++) {
          if (products[i].price < products[j].price) {
            let temp = products[i];
            products[i] = products[j];
            products[j] = temp;
          }
        }
      }
      console.log(products);
      break;

    case 5:
      let total = 0;
      for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].quantity;
      }
      console.log("Tổng tiền:", total);
      break;

    case 6:
      console.log("Thoát chương trình");
      break;

    default:
      console.log("Chọn sai");
  }

} while (choice !== 6);

