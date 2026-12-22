// Menu transcribed from the two printed menus (China BBQ + Dong Fanghong Noodle).
// `id` is also the photo file name in /public/menu and the AR model name in /public/models.
// Prices are in PKR (Rs). Edit freely; the landing page and the AR viewer read from here.

export const bbq = [
  { id: 'lamb-leg', name: 'Roasted Lamb Leg', zh: '烤羊腿', price: '4,800', unit: 'per kg' },
  { id: 'lamb-chops', name: 'Roasted Lamb Chops', zh: '烤羊排', price: '4,800', unit: 'per kg' },
  { id: 'mutton-bbq', name: 'Mutton BBQ', zh: '羊肉串', price: '400', unit: 'per piece' },
  { id: 'beef-bbq', name: 'Beef BBQ', zh: '牛肉串', price: '200', unit: 'per piece' },
  { id: 'chicken-wings', name: 'Grilled Chicken Wings', zh: '烤鸡翅', price: '200', unit: 'per piece' },
  { id: 'chicken-sausage', name: 'Grilled Chicken Sausage', zh: '烤鸡肉肠', price: '200', unit: 'per piece' },
  { id: 'potato-bbq', name: 'Potato BBQ', zh: '烤土豆', price: '1,200', unit: 'per dozen' },
  { id: 'pancake', name: 'Pancake', zh: '烤饼', price: '300', unit: 'per piece' },
  { id: 'boiled-lamb', name: 'Special Boiled Lamb', zh: '白切手抓羊肉', price: '4,800', unit: 'per half kg' },
  { id: 'prawn-bbq', name: 'Prawn BBQ', zh: '烤虾', price: '1,500', unit: 'per dish' },
];

export const noodles = [
  { id: 'beef-noodles', name: 'Beef Noodles', zh: '牛肉面', price: '1,100' },
  { id: 'sauce-noodles', name: 'Sauce Tossed Noodles', zh: '干拌面', price: '1,100' },
  {
    id: 'fried-beef-noodles',
    name: 'Fried Beef Noodles',
    zh: '过油肉拌面',
    price: '1,800',
<<<<<<< HEAD
=======
    // Real restaurant footage: square clip used for AR placement and a second angle for the preview.
    video: '/video/fried-beef-noodles-ar.mp4',
    spinVideo: '/video/fried-beef-noodles-spin.mp4',
>>>>>>> origin/main
    gallery: ['/gallery/fried-beef-noodles-2.jpg'],
  },
  { id: 'stir-fried-noodles', name: 'Stir-Fried Noodles', zh: '干煸炒面', price: '1,800' },
  { id: 'cold-beef-noodles', name: 'Cold Beef Noodles', zh: '凉拌牛肉面', price: '1,100' },
  { id: 'chicken-fried-noodles', name: 'Chicken Fried Noodles', zh: '鸡肉炒面', price: '1,800' },
  { id: 'egg-fried-rice', name: 'Egg Fried Rice', zh: '鸡蛋炒饭', price: '1,680' },
  { id: 'beef-polao', name: 'Chinese Beef Polao', zh: '抓饭', price: '1,500', gallery: ['/gallery/beef-polao-2.jpg', '/gallery/beef-polao-3.jpg'] },
  { id: 'chinese-rice', name: 'Chinese Rice', zh: '白米饭', price: '500' },
];

export const wok = [
  { id: 'kung-pao-chicken', name: 'Kung Pao Chicken', zh: '宫保鸡丁', price: '3,200' },
  { id: 'plate-of-chicken', name: 'Plate of Chicken', zh: '大盘鸡', price: '4,800' },
  { id: 'spicy-chicken', name: 'Spicy Chicken', zh: '辣子鸡', price: '4,800' },
  { id: 'beef-chilli-dry', name: 'Beef Chilli Dry', zh: '辣子炒肉', price: '2,180' },
  { id: 'beef-black-fungus', name: 'Beef Fried with Black Fungus', zh: '木耳炒肉', price: '2,180' },
  { id: 'vermicelli', name: 'Stir-fried Vermicelli', zh: '爆炒粉条', price: '2,480' },
  { id: 'hot-sour-potato', name: 'Hot & Sour Potato Shreds', zh: '酸辣土豆丝', price: '1,280' },
  { id: 'potato-chips', name: 'Flavored Potato Chips', zh: '风味土豆片', price: '1,280' },
  { id: 'braised-cabbage', name: 'Braised Cabbage in Vinegar', zh: '醋熘白菜', price: '1,280' },
  { id: 'mushroom-bok-choy', name: 'Mushroom & Baby Bok Choy', zh: '香菇炒油白菜', price: '1,680' },
  { id: 'eggs-tomato', name: 'Scrambled Eggs with Tomatoes', zh: '西红柿炒鸡蛋', price: '1,680' },
  { id: 'spicy-tofu', name: 'Spicy Tofu', zh: '麻辣豆腐', price: '1,880' },
];

export const dumplings = [
  { id: 'beef-dumplings', name: 'Beef Dumplings', zh: '牛肉饺', price: '1,500' },
  { id: 'chicken-dumplings', name: 'Chicken Dumplings', zh: '鸡肉饺', price: '1,500' },
  { id: 'fried-dumplings', name: 'Fried Dumplings', zh: '煎饺', price: '1,500' },
  { id: 'hot-sour-dumplings', name: 'Hot Sour Dumplings', zh: '酸辣水饺', price: '1,800' },
];

export const cold = [
  { id: 'cold-beef-salad', name: 'Beef Salad', zh: '凉拌牛肉', price: '2,180' },
  { id: 'cucumber-salad', name: 'Cucumber Salad', zh: '凉拌黄瓜', price: '1,280' },
  { id: 'cold-three-shreds', name: 'Cold Three Shreds', zh: '凉拌三丝', price: '1,280' },
  { id: 'cold-potato', name: 'Cold Potato Salad', zh: '凉拌土豆丝', price: '1,280' },
  { id: 'cold-gluten', name: 'Cold Gluten', zh: '凉拌面筋', price: '1,680' },
  { id: 'cold-black-fungus', name: 'Cold Black Fungus', zh: '凉拌木耳', price: '1,680' },
  { id: 'cold-tofu-skin', name: 'Cold Tofu Skin', zh: '凉拌豆腐皮', price: '1,680' },
  { id: 'cold-broccoli', name: 'Cold Broccoli', zh: '凉拌西蓝花', price: '1,680' },
  { id: 'cold-soybean', name: 'Cold Soybean', zh: '凉拌豆芽', price: '1,680' },
];

export const menuTabs = [
  { id: 'bbq', label: 'BBQ Grill', items: bbq },
  { id: 'noodles', label: 'Noodles & Rice', items: noodles },
  { id: 'wok', label: 'Wok & Dumplings', items: [...wok, ...dumplings] },
  { id: 'cold', label: 'Cold Plates', items: cold },
];

export const arDishes = [...bbq, ...noodles, ...wok, ...dumplings, ...cold];

export const drinks = [
  { name: 'Sprite Can', zh: '雪碧', price: '200' },
  { name: 'Pepsi Can', zh: '百事', price: '200' },
  { name: 'Fanta Can', zh: '芬达', price: '200' },
  { name: 'Cola Can', zh: '可乐', price: '200' },
  { name: 'Fresh Apple Juice', zh: '新鲜苹果汁', price: '649' },
  { name: 'Fresh Mango Juice', zh: '新鲜芒果汁', price: '549' },
  { name: 'Mango Shake', zh: '芒果奶昔', price: '599' },
  { name: 'Pomegranate Juice', zh: '石榴汁', price: '650' },
  { name: 'Fresh Lime', zh: '新鲜的光亮', price: '399' },
  { name: 'Banana Shake', zh: '香蕉奶昔', price: '499' },
  { name: 'Mint Margarita', zh: '薄荷玛格丽塔', price: '499' },
  { name: 'Green Tea', zh: '绿茶', price: '90' },
  { name: 'Flower Tea', zh: '花茶', price: '90' },
  { name: 'China Famous Tea (Gaiwan, 3 infusions)', zh: '盖碗茶（三泡台）', price: '1,080' },
  { name: 'Mineral Water (small / large)', zh: '水', price: '100 / 200' },
];

export const combos = [
  {
    name: 'Combo A',
    price: '2,000',
    items: ['Beef noodles', 'Five-spice beef (1 portion)', 'Small side dish', 'Bottle drink', 'Egg'],
  },
  {
    name: 'Combo B',
    price: '2,000',
    items: ['Beef noodles', '3 beef skewers', 'Bottle drink', 'Small side dish', 'Egg'],
  },
];
