const sequelize = require('../core/ORM.js');

const User = require('./UserModel');
const Product = require('./ProductModel');
const Tag = require('./TagModel');
const Cart = require('./CartModel');
const CartItem = require('./CartItemModel.js');
const Order = require('./OrderModel');
const OrderItem = require('./OrderItemModel');

// ---------- Relations Users ↔ Cart ----------
User.hasOne(Cart, { foreignKey: 'user_id' });
Cart.belongsTo(User, { foreignKey: 'user_id' });

// ---------- Relations Cart ↔ CartItem ----------
Cart.hasMany(CartItem, { foreignKey: 'cart_id' });
CartItem.belongsTo(Cart, { foreignKey: 'cart_id' });

// ---------- Relations Product ↔ CartItem ----------
Product.hasMany(CartItem, { foreignKey: 'product_id' });
CartItem.belongsTo(Product, { foreignKey: 'product_id' });

// ---------- Relations Orders ↔ OrderItem ----------
Order.hasMany(OrderItem, { foreignKey: 'order_id' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

// ---------- Relations Product ↔ OrderItem ----------
Product.hasMany(OrderItem, { foreignKey: 'product_id' });
OrderItem.belongsTo(Product, { foreignKey: 'product_id' });

// ---------- Relations Users ↔ Orders ----------
User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

// ---------- Relations Product ↔ Tag (Many-to-Many) ----------
Product.belongsToMany(Tag, { through: 'ProductTags' });
Tag.belongsToMany(Product, { through: 'ProductTags' });

// Synchronisation automatique
sequelize.sync({ alter: false });

module.exports = {
    'User': User,
    'Product': Product,
    'Tag': Tag,
    'Cart': Cart,
    'CartItem': CartItem,
    'Order': Order,
    'OrderItem': OrderItem
};
