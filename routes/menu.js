const express = require('express');
const router = express.Router();

const donuts = [
  { name: 'Classic Glazed', description: 'Light, airy, and perfectly sweet.', price: '$2.25' },
  { name: 'Maple Old-Fashioned', description: 'Crisp edges with a maple glaze.', price: '$2.75' },
  { name: 'Chocolate Sprinkle', description: 'Chocolate icing with rainbow sprinkles.', price: '$2.50' },
  { name: 'Seasonal Special', description: 'Ask about our rotating seasonal flavors!', price: 'Varies' }
];

const drinks = [
  { name: 'House Drip Coffee', description: 'Freshly brewed, medium roast.', price: '$2.00' },
  { name: 'Latte', description: 'Espresso with steamed milk.', price: '$4.25' },
  { name: 'Cold Brew', description: 'Slow-steeped and extra smooth.', price: '$4.00' },
  { name: 'Hot Chocolate', description: 'Rich cocoa topped with whipped cream.', price: '$3.50' }
];

router.get('/', (req, res) => {
  res.render('menu', {
    title: 'Menu',
    donuts,
    drinks
  });
});

module.exports = router;
