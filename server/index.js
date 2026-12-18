import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/sneakers-shop')
  .then(() => console.log('✅ MongoDB (sneakers-shop) подключена'))
  .catch((err) => console.error('❌ Ошибка MongoDB:', err));

const sneakerSchema = new mongoose.Schema({
  title: String,
  price: Number,
  imageUrl: String
});

const favoriteSchema = new mongoose.Schema({
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sneaker' }
});

const orderSchema = new mongoose.Schema({
  items: Array,
  totalPrice: Number
}, { timestamps: true });

const Sneaker = mongoose.model('Sneaker', sneakerSchema);
const Favorite = mongoose.model('Favorite', favoriteSchema);
const Order = mongoose.model('Order', orderSchema);

app.get('/items', async (req, res) => {
  try {
    const count = await Sneaker.countDocuments();
    if (count === 0) {
      await Sneaker.insertMany([
        { title: 'Мужские Кроссовки Nike Blazer Mid Suede', price: 12999, imageUrl: '/sneakers/sneakers-1.jpg' },
        { title: 'Мужские Кроссовки Nike Air Max 270', price: 15600, imageUrl: '/sneakers/sneakers-2.jpg' },
        { title: 'Мужские Кроссовки Nike Blazer Mid Suede White', price: 8499, imageUrl: '/sneakers/sneakers-3.jpg' },
        { title: 'Кроссовки Puma X Aka Boku Future Rider', price: 8999, imageUrl: '/sneakers/sneakers-4.jpg' },
        { title: 'Мужские Кроссовки Under Armour Curry 8', price: 15199, imageUrl: '/sneakers/sneakers-5.jpg' },
        { title: 'Мужские Кроссовки Nike Kyrie 7', price: 11299, imageUrl: '/sneakers/sneakers-6.jpg' },
        { title: 'Мужские Кроссовки Jordan Air Jordan 11', price: 10799, imageUrl: '/sneakers/sneakers-7.jpg' },
        { title: 'Мужские Кроссовки Nike LeBron XVIII', price: 16499, imageUrl: '/sneakers/sneakers-8.jpg' },
        { title: 'Мужские Кроссовки Nike Lebron XVIII Low', price: 13999, imageUrl: '/sneakers/sneakers-9.jpg' },
        { title: 'Мужские Кроссовки Nike Blazer Mid Suede Green', price: 8499, imageUrl: '/sneakers/sneakers-10.jpg' },
        { title: 'Кроссовки Puma X Aka Boku Future Rider Blue', price: 8999, imageUrl: '/sneakers/sneakers-11.jpg' },
        { title: 'Мужские Кроссовки Nike Kyrie Flytrap IV', price: 11299, imageUrl: '/sneakers/sneakers-12.jpg' }
      ]);
    }

    const { sortBy, title } = req.query;
    const filter = title ? { title: { $regex: title, $options: 'i' } } : {};

    let sortOption = { title: 1 };
    if (sortBy === 'price') sortOption = { price: 1 };
    if (sortBy === '-price') sortOption = { price: -1 };

    const items = await Sneaker.find(filter).sort(sortOption);
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Ошибка загрузки кроссовок' });
  }
});

app.get('/favorites', async (req, res) => {
  const favorites = await Favorite.find();
  res.json(favorites);
});

app.post('/favorites', async (req, res) => {
  const fav = await Favorite.create({ parentId: req.body.parentId });
  res.status(201).json(fav);
});

app.delete('/favorites/:id', async (req, res) => {
  await Favorite.findByIdAndDelete(req.params.id);
  res.json({ message: 'Удалено из закладок' });
});

app.post('/orders', async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
});

app.get('/orders', async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

app.listen(3000, () => {
  console.log('🚀 Сервер Sneakers Shop запущен на http://localhost:3000');
});
