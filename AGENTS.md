# AGENTS.md — Mariage Marocain 360°

## Objectif du projet

Créer une plateforme web professionnelle pour Mariage Marocain 360°, une marketplace de prestataires de mariage au Maroc.

L'application doit permettre aux futurs mariés de trouver des prestataires, comparer les offres, demander des devis, estimer leur budget et contacter les prestataires.

## Stack obligatoire

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- next-themes pour light/dark mode
- next-intl pour français/arabe
- React Hook Form + Zod pour les formulaires
- Architecture prête pour backend REST ou Spring Boot
- Mock data au début, mais services séparés pour faciliter l'intégration backend

## Langues

- Français : /fr
- Arabe : /ar
- Français en LTR
- Arabe en RTL
- Tous les textes visibles doivent venir des fichiers de traduction.
- Ne pas hardcoder les textes dans les composants principaux.

## Design

- Design premium, moderne, clair et responsive.
- Mobile first.
- Couleurs : blanc cassé, vert émeraude, doré doux, beige, gris profond.
- Support dark mode complet.
- Interface professionnelle adaptée au mariage marocain.
- Éviter les designs basiques ou trop chargés.

## Architecture attendue

src/
  app/
  components/
  features/
  lib/
  data/
  types/
  messages/

Ne pas mettre toute la logique dans les pages.
Séparer :
- UI components
- feature components
- services
- types
- mock data
- utils

## Backend futur

Préparer une couche service :

- providerService
- quoteService
- budgetService
- dashboardService

Les pages ne doivent pas lire directement les mock data.
Elles doivent passer par les services pour faciliter le remplacement par une API REST plus tard.

## Qualité

Après chaque modification importante :

- vérifier TypeScript
- vérifier lint
- vérifier build si possible
- garder l'application fonctionnelle
- ne pas supprimer des fichiers sans raison
- expliquer les changements réalisés

## Commandes

Utiliser les commandes existantes du package.json.

Avant de terminer une grande tâche, essayer de lancer :

npm run lint
npm run build

Si une commande échoue, expliquer clairement l'erreur et proposer une correction.

## Priorité MVP

Ne pas construire une application trop complexe.
Priorité :
1. Landing page
2. Marketplace prestataires
3. Détail prestataire
4. Demande de devis
5. Budget estimateur
6. Devenir prestataire
7. Dashboard simple
8. Préparation backend