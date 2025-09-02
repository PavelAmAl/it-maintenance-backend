const express = require('express');
const app = express();

app.use(express.json()); // для парсинга JSON в теле запроса

app.get('/', (req, res) => {
  res.send('Привет! Сервер работает.');
});

// Данные храним в памяти (массив)
let items = [
  { id: 1, name: 'Карточка 1', category: 'A', price: 100 },
  { id: 2, name: 'Карточка 2', category: 'B', price: 200 },
  { id: 3, name: 'Карточка 3', category: 'A', price: 150 },
];
let nextId = 4;

// 1. Получить список карточек с фильтрацией по category и минимальной цене
app.get('/items', (req, res) => {
  let result = items;

  if (req.query.category) {
    result = result.filter(item => item.category === req.query.category);
  }

  if (req.query.priceMin) {
    const priceMin = parseFloat(req.query.priceMin);
    if (!isNaN(priceMin)) {
      result = result.filter(item => item.price >= priceMin);
    }
  }

  res.json(result);
});

// 2. Получить одну карточку по ID
app.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ message: 'Неверный ID' });

  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ message: 'Карточка не найдена' });

  res.json(item);
});

// 3. Добавить новую карточку
app.post('/items', (req, res) => {
  const { name, category, price } = req.body;

  if (!name || !category || typeof price !== 'number') {
    return res.status(400).json({ message: 'Некорректные данные' });
  }

  const newItem = { id: nextId++, name, category, price };
  items.push(newItem);

  res.status(201).json(newItem);
});

// 4. Редактировать существующую карточку
app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ message: 'Неверный ID' });

  const itemIndex = items.findIndex(i => i.id === id);
  if (itemIndex === -1) return res.status(404).json({ message: 'Карточка не найдена' });

  const { name, category, price } = req.body;

  if (name !== undefined) items[itemIndex].name = name;
  if (category !== undefined) items[itemIndex].category = category;
  if (price !== undefined) {
    if (typeof price !== 'number') {
      return res.status(400).json({ message: 'Цена должна быть числом' });
    }
    items[itemIndex].price = price;
  }

  res.json(items[itemIndex]);
});

// 5. Удалить карточку по ID
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ message: 'Неверный ID' });

  const itemIndex = items.findIndex(i => i.id === id);
  if (itemIndex === -1) return res.status(404).json({ message: 'Карточка не найдена' });

  const deletedItem = items.splice(itemIndex, 1)[0];
  res.json(deletedItem);
});

// Запуск сервера
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
