var express = require('express');
var router = express.Router();
const { Product, Tag } = require('../Model'); // <-- assure-toi que ça pointe vers tes bons modèles

// GET /products — liste des produits (visiteurs et admin)
router.get('/', async (req, res) => {
    try {
        console.log("Route /products appelée");

        // Testons d’abord la connexion
        await Product.sequelize.authenticate();
        console.log("Connecté à la base de données");
        // On récupère tous les produits + leurs tags
        const products = await Product.findAll({
            include: [{ model: Tag, through: { attributes: [] } }]
        });

        console.log(" Produits trouvés :", products.length);
        res.json(products);

    } catch (err) {
        console.error("ERREUR SQL :", err);
        res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
});

router.post('/', async (req, res) => {
    const { title, price, description, stock, tags } = req.body;

    // Vérifications basiques
    if (!title || !price || stock == null) {
        return res.status(400).json({ error: 'Title, price et stock sont requis.' });
    }

    try {
        // Crée le produit
        const newProduct = await Product.create({
            title,
            price,
            description: description || '',
            stock
        });

        // Si on a des tags, on les associe
        if (tags && Array.isArray(tags) && tags.length > 0) {
            const tagInstances = await Promise.all(
                tags.map(name => Tag.findOrCreate({ where: { name } }))
            );
            await newProduct.addTags(tagInstances.map(t => t[0]));
        }

        res.status(201).json({
            message: 'Produit créé avec succès !',
            product: newProduct
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
});

// PUT /products/:id — modifier un produit
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { title, price, description, stock, tags } = req.body;

    try {
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ error: 'Produit non trouvé' });
        }

        // Mise à jour des champs si fournis
        if (title !== undefined) product.title = title;
        if (price !== undefined) product.price = price;
        if (description !== undefined) product.description = description;
        if (stock !== undefined) product.stock = stock;

        await product.save();

        // Mise à jour des tags si fournis
        if (tags && Array.isArray(tags)) {
            const tagInstances = await Promise.all(
                tags.map(name => Tag.findOrCreate({ where: { name } }))
            );
            await product.setTags(tagInstances.map(t => t[0])); // remplace les tags existants
        }

        res.json({
            message: 'Produit mis à jour avec succès !',
            product
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ error: 'Produit non trouvé' });
        }

        await product.destroy(); // Supprime le produit de la BDD

        res.json({ message: 'Produit supprimé avec succès !' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
});

module.exports = router;
