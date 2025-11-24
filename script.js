var assortmentData = [
  {
    inStock: true, // мороженое в наличии или нет
    isHit: false, // мороженое самое популярное
  },
  {
    inStock: false,
    isHit: false,
  },
  {
    inStock: true,
    isHit: true,
  },
  {
    inStock: true,
    isHit: false,
  },
  {
    inStock: false,
    isHit: false,
  },
];

var updateCards = function (assortmentData) {
  var allProduct = document.querySelectorAll(".good");
  for (var i = 0; i < allProduct.length; i++) {
    if (assortmentData[i].inStock) {
      allProduct[i].classList.add("good--available");
    } else {
      allProduct[i].classList.add("good--unavailable");
    }
  }

  for (var i = 0; i < allProduct.length; i++) {
    if (assortmentData[i].isHit) {
      allProduct[i].classList.add("good--hit");
    }
  }
  console.log(allProduct);
};

updateCards(assortmentData);

/* Техническое задание
  
  Мяу! На сайте магазина мороженого надо отображать актуальное состояние товаров: «в наличии», «нет в наличии», «хит».
  
  Данные по продуктам хранятся в массиве с объектами assortmentData, каждый объект соответствует одному товару и содержит свойства:
  
  - inStock. Если значение true — мороженое в наличии, если false — товара в наличии нет.
  - isHit. Если значение true — мороженое самое популярное среди покупателей.
  
  Каждому состоянию товара соответствует специальный класс:
  
  Товар в наличии — good--available.
  Недоступный товар — good--unavailable.
  Хит продаж — good--hit.
  
  Оформи код в виде функции updateCards, которая принимает на вход массив с данными. Вызови её, передав assortmentData.
  
  */

var cardList = document.querySelector(".products");
console.log(cardList.children);

var newTag = document.createElement("li");

newTag.classList.add("ptoducts__new");

var addElement = cardList.appendChild("newTag");
