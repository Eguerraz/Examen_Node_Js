const express = require('express');
const router = express.Router();
const { Tag } = require('../Model/Index'); // Assure-toi que ce chemin est bon

// GET — afficher tous les tags
router.get('/', async (req, res) => {
  try {
    const tags = await Tag.findAll();
    res.json(tags);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST — ajouter un nouveau tag
router.post('/', async (req, res) => {
  const { name } = req.body;

  if (!name) return res.status(400).json({ error: 'Nom du tag requis.' });

  try {
    const newTag = await Tag.create({ name });
    res.status(201).json({ message: 'Tag créé avec succès.', tag: newTag });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// PUT — modifier un tag existant
router.put('/:id', async (req, res) => {
  const { name } = req.body;
  const { id } = req.params;

  try {
    const tag = await Tag.findByPk(id);
    if (!tag) return res.status(404).json({ error: 'Tag introuvable.' });

    tag.name = name || tag.name;
    await tag.save();

    res.json({ message: 'Tag mis à jour.', tag });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// DELETE — supprimer un tag
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const tag = await Tag.findByPk(id);
    if (!tag) return res.status(404).json({ error: 'Tag introuvable.' });

    await tag.destroy();
    res.json({ message: 'Tag supprimé avec succès.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
