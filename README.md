🛠 Projet API E-commerce
1. Description

Ce projet est une API pour une application e-commerce construite avec Node.js, Express et Sequelize.
Elle gère les utilisateurs, les produits, les paniers, les commandes et les tags, avec une authentification basée sur JWT.

2. Modèles réalisés
User

Permet de gérer les utilisateurs (clients et administrateurs).

Stocke le nom, l’email, le mot de passe haché et le rôle (customer ou admin).

Permet de sécuriser certaines routes pour les administrateurs uniquement.

Product

Stocke les produits disponibles à la vente.

Contient le titre, le prix, la description et le stock disponible.

Tag

Permet de catégoriser les produits.

Chaque tag a un nom unique.

Cart & CartItem

Cart représente le panier d’un utilisateur.

CartItem représente un produit dans le panier avec sa quantité.

Prévu pour gérer les paniers avant la validation de la commande.

Order & OrderItem

Order représente une commande passée par un utilisateur avec l’adresse de livraison, le statut et le total.

OrderItem contient les produits commandés, leur quantité et le prix unitaire.

Permet de garder un historique des commandes.

3. Fonctionnalités déjà implémentées

Gestion des utilisateurs :

Création d’un compte client

Login avec génération de token JWT

Liste des utilisateurs accessible uniquement aux administrateurs

Gestion des tags :

Création, modification, suppression et affichage des tags

Sécurité :

Middleware d’authentification avec JWT pour sécuriser certaines routes

Vérification des rôles pour les routes sensibles

Infrastructure :

Configuration .env pour gérer les variables sensibles

.gitignore pour éviter de versionner les fichiers inutiles ou sensibles

Tous les modèles ont été définis avec Sequelize et les tables sont configurées pour avoir des noms fixes et pas de timestamps automatiques

4. Avancement du projet

✅ Ce qui est fait :

Modèles principaux (User, Product, Tag, Cart, CartItem, Order, OrderItem)

Routes CRUD pour les Users et Tags

Middleware JWT pour sécuriser certaines routes

⚡ À venir :

Routes CRUD pour les produits

Gestion complète du panier (Cart et CartItem)

Gestion des commandes (Order et OrderItem)

Ajout de validations supplémentaires et protection admin pour toutes les routes sensibles

5. Objectif

L’objectif est d’avoir une API fonctionnelle et sécurisée, prête à recevoir des routes front-end pour gérer un site e-commerce complet avec utilisateurs, produits, panier et commandes.