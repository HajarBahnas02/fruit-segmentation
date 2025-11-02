Détection et Segmentation de Fruits — Projet Roboflow
---------------------------------------------------------------
Ce projet développe un modèle d’apprentissage automatique capable d’identifier (détection) et de délimiter (segmentation) des fruits dans des images. L’intégralité du cycle de vie du modèle, de la préparation des données à l’inférence, est gérée via Roboflow.

** Technologies Clés **

Roboflow : gestion des datasets, annotation, augmentation, entraînement et déploiement.

Modèle : YOLOv8 pour détection et segmentation.

Frontend : interface simple permettant d’uploader des images et de visualiser les prédictions.

** Flux de Travail  **
1. Préparation du Dataset

Collecte : images variées de fruits (angles, éclairages, fonds).

Annotation : bounding boxes pour détection, masques/polygones pour segmentation.

Augmentation & Prétraitement : rotations, flips, ajustements de luminosité et crop.

Division : séparation en ensembles Train, Validation, Test.

2- Entraînement & Évaluation 

Sélection du modèle : YOLOv8 pour sa rapidité et précision.

Configuration : hyperparamètres (epochs, batch size, learning rate).

Entraînement cloud : sur l’infrastructure Roboflow.

Évaluation automatique : Precision, Recall, mAP, mIOU.

3. Déploiement & Utilisation

Exportation : serverless endpoint ou formats pour appareils.

Inférence via API : envoi d’image en JSON ou form-data.

Résultats : classe du fruit et coordonnées de la boîte englobante ou du masque.

4. Frontend

Interface utilisateur simple pour uploader une image.

Visualisation directe des prédictions du modèle.

Interaction avec l’API Roboflow pour récupérer les résultats en temps réel.
