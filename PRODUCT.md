# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Priorité : Renaud et ses proches ; ensuite, toute personne qui arrive par un lien. L'application doit se comprendre sans explication de la part de Renaud.

Des personnes qui créent leurs grilles de bingo et jouent, seules ou en groupe, pendant un événement.

## Product Purpose

Créer un bingo avec ses propres mots, jouer en cochant et détecter automatiquement le gagnant.

## Positioning

Les mots sont les vôtres, tout marche hors ligne, sans compte.

## Operating Context

Préparation des grilles en amont, jeu en direct sur téléphone ; impression des grilles possible.

## Capabilities and Constraints

- Grilles 3×3, 4×4, 5×5 ; victoire configurable (ligne, grille complète, coins).
- PWA hors ligne, grilles en `localStorage` ; synchronisation optionnelle par code (Worker Cloudflare), invisible si non configurée.
- React, TypeScript, Vite ; quine.douzeensemble.app.

## Brand Commitments

- Nom : Quine.
- Fait partie d'une seule famille douzeEnsemble, reconnaissable d'un produit à l'autre.
- La référence est l'identité actuelle du site douzeensemble.fr (dépôt `Website`) : monogramme, orange de marque, police Bricolage Grotesque auto-hébergée. L'application s'aligne dessus au fil des chantiers ; son apparence actuelle n'est pas forcément conforme.
- Interface en français.

## Evidence on Hand

- Captures dans `Website/realisations/quine/`, page de présentation sur douzeensemble.fr.
- Aucun témoignage, chiffre d'usage ou retour utilisateur disponible : ne pas en inventer.

## Product Principles

1. Cocher une case est immédiat et sans erreur possible à corriger péniblement.
2. Hors ligne d'abord.
3. La synchronisation reste facultative et discrète.
4. Le moment du bingo se voit.

## Accessibility & Inclusion

Cible : WCAG 2.2 AA. axe-core tourne dans les tests e2e.

Thème Auto / Clair / Sombre, focus piégé dans les modales, états annoncés. Pas de réglages de texte ou de contraste repérés dans le code.
