const express = require('express');
const router = express.Router();
const Quote = require('../models/schema');


router.get('/', async (req, res) => {
  const allQuotes = await Quote.find({});
  res.render('index.ejs', { quotes: allQuotes });
});

// 2. New
router.get('/new', (req, res) => {
  res.render('new.ejs');
});

// 3. Create
router.post('/', async (req, res) => {
  await Quote.create(req.body);
  res.redirect('/quotes');
});

// 4. Show
router.get('/:id', async (req, res) => {
  const foundQuote = await Quote.findById(req.params.id);
  res.render('show.ejs', { quote: foundQuote });
});

// 5. Edit
router.get('/:id/edit', async (req, res) => {
  const foundQuote = await Quote.findById(req.params.id);
  res.render('edit.ejs', { quote: foundQuote });
});

// 6. Update
router.post('/:id/update', async (req, res) => {
  await Quote.findByIdAndUpdate(req.params.id, req.body);
  res.redirect(`/quotes/${req.params.id}`);
});

// 7. Delete
router.post('/:id/delete', async (req, res) => {
  await Quote.findByIdAndDelete(req.params.id);
  res.redirect('/quotes');
});

module.exports = router;