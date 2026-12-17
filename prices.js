// Цены указаны в рублях за игрушку «от». Меняйте числа в basePrice.
// Скидка и дата окончания акции задаются ниже и применяются автоматически.
window.TOY_PRICE_SETTINGS = {
  discountRate: 0.15,
  discountEndsAt: '2027-01-31T23:59:59+03:00',
  products: {
    dragon: { name: 'Дракончик', basePrice: 1200 },
    snake: { name: 'Змейка', basePrice: 900 },
    'sleepy-bear': { name: 'Мишка-соня', basePrice: 1600 },
    fawn: { name: 'Оленёнок', basePrice: 1500 },
    doll: { name: 'Кукла с кудряшками', basePrice: 2500 },
    owl: { name: 'Сова-отличница', basePrice: 1000 },
    lion: { name: 'Лёва', basePrice: 1700 },
    bather: { name: 'Банщик с веником', basePrice: 2200 },
  },
};
