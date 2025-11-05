const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { User } = require('../Model'); // Modèle User
const jwt = require('jsonwebtoken');
require('dotenv').config(); // doit être avant l'utilisation de process.env
const authenticate = require('../Middelware/verify'); // Ton middleware qui met req.user

// GET all users — seulement admin
router.get('/', authenticate, async function(req, res, next) {
    try {
        // Vérifie le rôle
        if (req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Accès réservé aux administrateurs.' });
        }

        const users = await User.findAll({
            attributes: ['name', 'email'] // On n’affiche pas le mot de passe
        });

        res.json(users);
    } catch (err) {
        console.error('Impossible de récupérer les utilisateurs :', err);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;


// POST create a new user (visitor/client)
router.post('/', async function(req, res) {
    const { email, password, name } = req.body;

    // Vérifications de base
    if (!email || !password) {
        return res.status(400).json({ error: 'Email et mot de passe requis.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Adresse email invalide.' });
    }
    
    if (password.length < 8) {
        return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 8 caractères.' });
    }

    try {
        // Hash du mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Création de l'utilisateur (role par défaut: customer)
        const newUser = await User.create({
            email,
            password: hashedPassword,
            name,
            role: 'customer'
        });

        res.status(201).json({
            message: 'Utilisateur créé avec succès !',
            userId: newUser.id
        });
    } catch (err) {
        console.error(err);
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ error: 'Cet email est déjà utilisé.' });
        }
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.post('/login', async (req, res) => {
    // Vérifier que le compte existe
    // OK => status 200
    // NOK => status 403

    const { email, password } = req.body;

    if(!email || !password){
        res.status(400);
        res.json({
            'error': "Fields 'email' and 'password' are mandatory"
        });
        return;
    }

    const user = await User.findOne({where: {'email': email}});

    if(!user){
        res.status(403);
        res.json({error: `Email or password incorrect`});
        return;
    }

    const passwordOk = await bcrypt.compare(password, user.password);

    if(!passwordOk){
        res.status(403);
        res.json({error: 'Email or password incorrect'});
        return;
    }

    const token = jwt.sign(
        {'userId': user.id},
        process.env.JWT_PRIVATE_TOKEN,
        {expiresIn: '1h'}
    );

    return res.status(200).json({
        'token': token
    });
});
module.exports = router;
