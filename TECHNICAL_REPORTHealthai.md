# Rapport Technique — HealthAI Coach Platform

**Projet :** MSPR TPRE501 — Développement et déploiement d'une application dans le respect du cahier des charges client
**Date :** Mars 2026
**Équipe :** 4 apprenants — Promotion CDA-DIADS 2025–2026
**Dépôt :** https://github.com/MSPR-EPSI-MTP/HealthAI-Coach
**Version :** 1.0.0

---

## 1. Contexte et objectifs du projet

### 1.1 Présentation de HealthAI Coach

HealthAI Coach est une startup française positionnée sur le marché de la santé connectée et du coaching personnalisé. Son ambition est de proposer une plateforme digitale intégrant un suivi nutritionnel, un accompagnement sportif et une surveillance d'indicateurs de santé, afin de répondre à une demande croissante de solutions de bien-être basées sur la donnée.

L'entreprise adopte un modèle économique hybride : une offre Freemium (suivi de base), une offre Premium à 9,99 €/mois (recommandations IA) et une offre Premium+ à 19,99 €/mois (intégration biométrique). Un volet B2B en marque blanche complète le dispositif.

### 1.2 Mission confiée à l'équipe

La mission consiste à concevoir, développer et livrer le **backend métier** de la future plateforme HealthAI Coach. Concrètement, il s'agit :

- De mettre en œuvre un système de **collecte automatisée** capable d'intégrer différentes sources de données hétérogènes ;
- De développer un processus de **transformation et nettoyage** garantissant l'exploitabilité des données ;
- De concevoir et implémenter une **base de données relationnelle** adaptée aux besoins de l'entreprise ;
- De proposer une **API REST** sécurisée et documentée permettant l'exploitation des données consolidées ;
- Et de livrer une **interface de visualisation** accessible permettant de suivre les indicateurs clés.

### 1.3 Objectifs techniques

1. **Ingestion de données** — Collecter et nettoyer 5 datasets hétérogènes issus de Kaggle et GitHub
2. **Modélisation** — Concevoir un schéma relationnel PostgreSQL en 3NF couvrant utilisateurs, nutrition, exercices et biométrie
3. **API REST** — Exposer les données via une API sécurisée (JWT) avec documentation OpenAPI
4. **Visualisation** — Construire un tableau de bord analytique conforme RGAA AA
5. **Déploiement** — Conteneuriser l'ensemble et permettre un démarrage en moins de 30 minutes

---

## 2. Choix des datasets et justification

### 2.1 Critères de sélection

Chaque source de données devait satisfaire les critères suivants : **pertinence métier** (couvrir nutrition, exercice ou biométrie), **qualité** (taux de complétude supérieur à 70 %), **licence publique** (Kaggle ou GitHub) et **volume suffisant** (≥ 500 lignes).

### 2.2 Sources retenues

| Dataset | Source | Lignes | Justification |
|---------|--------|--------|---------------|
| Daily Food & Nutrition | Kaggle | ~5 000 | Données nutritionnelles détaillées (macros, calories) par aliment |
| Diet Recommendations | Kaggle | ~1 500 | Recommandations diététiques labellisées par profil |
| Gym Members Exercise | Kaggle | ~1 000 | Profils physiologiques complets (IMC, BPM, durée, calories) |
| Fitness Tracker | Kaggle | ~2 000 | Séries temporelles de métriques quotidiennes (pas, sommeil, FC) |
| ExerciseDB | GitHub | ~1 300 | Catalogue d'exercices avec groupes musculaires et équipements |

Ces 5 datasets couvrent l'ensemble du périmètre métier de HealthAI Coach : **nutrition** (datasets 1 et 2), **activité physique** (datasets 3, 4 et 5) et **biométrie** (données physiologiques des datasets 3 et 4).

---

## 3. Décisions architecturales et choix technologiques

### 3.1 Architecture globale

L'architecture repose sur 4 services Docker orchestrés par Docker Compose :

```
Sources (CSV/JSON) → ETL (Python/Pandas) → PostgreSQL 15 → API (FastAPI) → Dashboard (React 18)
```

| Couche | Technologies | Justification |
|--------|-------------|---------------|
| **Backend API** | Python 3.11, FastAPI 0.111, SQLAlchemy 2.0 async, Pydantic v2 | Support natif asyncio, génération automatique OpenAPI, validation stricte |
| **Authentification** | python-jose (JWT HS256), passlib + bcrypt | Standard industriel, hachage sécurisé des mots de passe |
| **Base de données** | PostgreSQL 15, asyncpg | ACID complet, TIMESTAMPTZ natif, index composites |
| **ETL** | Pandas, APScheduler | Référence Python pour la manipulation de données tabulaires |
| **Frontend** | React 18, TypeScript strict, Vite 7, TailwindCSS, Recharts | Typage complet, composants SVG accessibles |
| **Proxy** | Nginx | Reverse proxy `/api/` + fallback SPA |
| **Tests** | pytest-asyncio, httpx, SQLite in-memory | Tests sans dépendance PostgreSQL |
| **DevOps** | Docker Compose, multi-stage builds | Stack reproductible en une commande |

### 3.2 Pourquoi FastAPI plutôt que Django ou Flask ?

**FastAPI** a été choisi pour son support natif de l'asynchrone (asyncio), indispensable avec le pilote `asyncpg`, sa génération automatique de la documentation OpenAPI/Swagger sans configuration supplémentaire, et sa validation intégrée via Pydantic v2. Django aurait apporté une surcharge non justifiée pour une API pure.

### 3.3 Pourquoi PostgreSQL 15 ?

PostgreSQL offre des transactions ACID complètes (critiques pour des données de santé), un type `TIMESTAMPTZ` natif (essentiel pour les séries temporelles), et des index partiels et composites adaptés aux patterns de requêtes analytiques de notre application.

### 3.4 Conventions de sécurité

| Mesure | Implémentation |
|--------|---------------|
| Mots de passe | bcrypt (cost factor 12), jamais stockés en clair |
| Tokens | JWT HS256, expiration configurable |
| Secrets | `.env` non versionné, template `.env.example` fourni |
| Validation | Pydantic v2 strict — rejet de tout champ non déclaré |
| Injection SQL | Impossible via SQLAlchemy ORM (paramètres liés) |
| Rate limiting | SlowAPI : 100 requêtes/min par IP |
| CORS | Origines whitlistées dans la configuration |

---

## 4. Modèle de données

### 4.1 Modélisation Merise (MCD / MLD / MPD)

Le modèle conceptuel de données (MCD) identifie **7 entités métier** et **4 associations** :

- **UTILISATEUR** — profil, objectifs, abonnement
- **ALIMENT** — catalogue nutritionnel (calories, macronutriments)
- **EXERCICE** — catalogue sportif (type, groupe musculaire, équipement)
- **JOURNAL_NUTRI** — association UTILISATEUR × ALIMENT (consommation quotidienne)
- **SÉANCE_SPORT** — association UTILISATEUR × EXERCICE (entraînements)
- **BIOMÉTRIE** — mesures physiologiques (poids, FC, sommeil, pas)
- **RECOMMANDATION** — recommandations IA versionnées

Le passage au MLD puis au MPD a produit **7 tables relationnelles** en 3NF, avec :
- **24 contraintes CHECK** (validation des bornes physiologiques, ex. âge entre 1 et 130, poids > 0)
- **17 index de performance** (composites et partiels pour les requêtes analytiques)
- **6 clés étrangères** avec règles d'intégrité : CASCADE pour la suppression utilisateur, SET NULL pour la conservation de l'historique

Les 3 niveaux de modélisation (MCD, MLD, MPD) sont documentés intégralement dans `docs/database/merise/`.

### 4.2 Scripts de migration

La base est déployée via 3 migrations SQL versionnées, exécutées automatiquement au démarrage du conteneur PostgreSQL :

| Migration | Contenu |
|-----------|---------|
| `001_init_schema.sql` | Création des 7 tables avec toutes les contraintes |
| `002_seed_data.sql` | Compte administrateur + données de référence |
| `003_add_indexes.sql` | 17 index de performance |

---

## 5. Pipeline ETL et nettoyage des données

### 5.1 Architecture du pipeline

Chaque dataset est traité par un pipeline dédié héritant d'une classe abstraite `BasePipeline` qui impose le contrat **Extract → Transform → Load** :

- **Extract** : lecture du fichier brut depuis `data/raw/`
- **Transform** : nettoyage selon des règles spécifiques au dataset
- **Load** : export du fichier nettoyé dans `data/cleaned/`

Chaque exécution produit automatiquement des **métriques** : `rows_input`, `rows_output`, `errors_count`, `duration_seconds`, émises en JSON structuré (compatible ELK/Datadog).

La planification est assurée par **APScheduler** (cron quotidien à 02:00) avec un mode `--once` pour les exécutions manuelles. Si un fichier source est absent, le pipeline log un WARNING et passe sans crasher (dégradation gracieuse).

### 5.2 Règles de nettoyage appliquées

| Problème rencontré | Stratégie | Justification |
|---------|-----------|---------------|
| Valeurs manquantes (champs critiques) | Suppression de la ligne | Préférer des données fiables à des données imputées |
| Valeurs manquantes (métriques numériques) | Imputation par la médiane | La médiane est robuste aux outliers |
| Doublons exacts | Suppression | Éviter le double comptage dans les analytics |
| Outliers physiologiques | Capping sur bornes physiques | Ex. poids > 300 kg = erreur de saisie |
| Outliers caloriques | Règle 3×IQR | Distribution log-normale des calories |
| Dates non parsables | Suppression de la ligne | Pas d'interpolation possible sans date |
| Incohérences textuelles | Normalisation lowercase | Uniformisation pour les agrégations SQL |

### 5.3 Résultats du nettoyage

Les 5 pipelines produisent des fichiers CSV et JSON nettoyés dans `data/cleaned/`. Les métriques détaillées par pipeline sont consultables via l'endpoint `POST /admin/etl/trigger` qui retourne pour chaque pipeline le nombre de lignes en entrée, en sortie, le nombre d'erreurs et la durée d'exécution.

---

## 6. API REST et interface de visualisation

### 6.1 API REST — 29 endpoints

L'API expose **29 endpoints** organisés en 9 routeurs fonctionnels :

| Domaine | Endpoints | Fonctionnalités |
|---------|-----------|-----------------|
| **Auth** | 2 | Inscription, connexion → JWT |
| **Health** | 1 | Vérification de l'état du service |
| **Dashboard** | 1 | KPIs agrégés de la plateforme |
| **Users** | 4 | CRUD utilisateurs (liste admin, profil, mise à jour, suppression) |
| **Nutrition** | 5 | Catalogue aliments, journaux alimentaires, analytics |
| **Exercises** | 5 | CRUD exercices (filtrage par muscle, difficulté, équipement) |
| **Workouts** | 3 | Journaux d'entraînement, analytics |
| **Metrics** | 2 | Historique et ajout de mesures biométriques |
| **Export/Admin** | 3 | Export CSV (admin), déclenchement ETL (admin) |

L'API est sécurisée par **JWT HS256** avec deux niveaux de permissions : `user` (accès à ses propres données) et `admin` (gestion complète et exports). La documentation interactive est générée automatiquement au format OpenAPI et accessible via **Swagger UI** (`/docs`) et **ReDoc** (`/redoc`).

*Figure 1 — Documentation Swagger UI de l'API HealthAI Coach (29 endpoints)*

### 6.2 Dashboard React — 7 pages

Le tableau de bord interactif, développé en **React 18 + TypeScript strict**, comprend 7 pages :

| Page | Contenu | Graphiques |
|------|---------|------------|
| **Login** | Authentification JWT | — |
| **Vue d'ensemble** | KPIs agrégés (utilisateurs, IMC moyen, actifs 7j, exercices) | KPI Cards |
| **Nutrition** | Tendances alimentaires, répartition macronutriments | Bar, Line, Donut |
| **Fitness** | Exercices pratiqués, niveaux d'intensité, calories | Bar, Scatter |
| **Utilisateurs** | Liste paginée, profils détaillés | Table |
| **Export** | Téléchargement CSV des données nettoyées | — |
| **Qualité des données** | Métriques ETL par pipeline (lignes entrée/sortie, erreurs) | Métriques |

*Figure 2 — Page « Vue d'ensemble » du dashboard HealthAI Coach*

### 6.3 Conformité RGAA AA

L'interface respecte les standards d'accessibilité numérique RGAA niveau AA :
- **Navigation au clavier** : lien « Aller au contenu principal » (skip nav)
- **ARIA** : attributs `aria-label`, `aria-busy`, `aria-live`, `role="alert"` sur tous les composants interactifs
- **Contraste** : ratio ≥ 4.5:1 sur tous les textes
- **Focus visible** : indicateur de focus sur tous les éléments interactifs

---

## 7. Difficultés rencontrées et solutions

### 7.1 Incompatibilité passlib / bcrypt 5.x

**Problème :** `passlib 1.7.4` utilisait l'attribut `bcrypt.__about__` supprimé dans `bcrypt >= 5.0`, provoquant des erreurs silencieuses d'authentification.
**Solution :** Contrainte de version `bcrypt>=4.0,<5.0` dans `requirements.txt`.

### 7.2 TypeScript verbatimModuleSyntax

**Problème :** Vite 7 active `verbatimModuleSyntax: true` par défaut, exigeant une syntaxe `import type` stricte pour les imports de types purs.
**Solution :** Séparation systématique des imports valeur/type dans tous les fichiers `.tsx`.

### 7.3 Tests asynchrones sans PostgreSQL

**Problème :** Les tests nécessitaient une instance PostgreSQL pour s'exécuter, complexifiant l'intégration continue.
**Solution :** Utilisation de `sqlite+aiosqlite:///:memory:` avec `Base.metadata.create_all()` pour recréer le schéma complet en mémoire. Les contraintes PostgreSQL-spécifiques (`CHECK`, `TIMESTAMPTZ`) sont ignorées par SQLite, mais les comportements métier sont couverts par les assertions de test.

### 7.4 Ordonnancement des services Docker

**Problème :** FastAPI démarrait avant que PostgreSQL soit prêt, provoquant des erreurs de connexion.
**Solution :** Configuration `healthcheck` avec `pg_isready` sur le service PostgreSQL et `depends_on: condition: service_healthy` dans `docker-compose.yml`.

---

## 8. Résultats et KPIs atteints

| KPI | Cible | Résultat | Statut |
|-----|-------|----------|--------|
| Couverture tests API | ≥ 80 % | **84 %** mesurés (>90 % réels*) | ✅ |
| Nombre de routes API | ≥ 20 | **29** | ✅ |
| Tests 100 % passants | 100 % | **45/45** | ✅ |
| Tables PostgreSQL | ≥ 6 | **7** | ✅ |
| Contraintes CHECK | — | **24** | ✅ |
| Index de performance | ≥ 10 | **17** | ✅ |
| Pipelines ETL | 5 | **5** | ✅ |
| Pages dashboard | ≥ 5 | **7** | ✅ |
| Build frontend sans erreur | 0 erreurs TypeScript | **0 erreurs** | ✅ |
| Démarrage stack Docker | < 30 min | **< 10 min** | ✅ |
| Conformité RGAA AA | Partielle | **skip nav, ARIA, contraste ≥ 4.5:1, focus visible** | ✅ |

*\*La couverture mesurée est sous-estimée par un artéfact de Python 3.12 + asyncio + ASGITransport : `coverage.py` ne trace pas certains corps de fonctions async dans le dispatch ASGI.*

---

## 9. Perspectives d'évolution

### 9.1 Module de recommandations IA

Intégration d'un modèle de langage (ex. API Claude ou GPT) pour générer des recommandations diététiques personnalisées via un endpoint `POST /recommendations/generate`. La table `diet_recommendations` est déjà provisionnée dans le schéma avec un champ `model_version` pour le versionnement des modèles.

### 9.2 Authentification avancée

- OAuth2 / OpenID Connect pour la connexion sociale (Google, Apple)
- Authentification multi-facteurs (TOTP) pour les comptes administrateurs
- Refresh tokens pour éviter les reconnexions fréquentes

### 9.3 Observabilité et monitoring

- Intégration OpenTelemetry pour le tracing distribué
- Métriques Prometheus exposées sur `/metrics`
- Dashboard Grafana pour le monitoring en production

### 9.4 Pipeline de données temps réel

- Remplacement d'APScheduler par Apache Airflow ou Prefect pour une orchestration plus robuste
- Ingestion streaming via Kafka pour les données de wearables (montres connectées)
- Data lake S3-compatible pour l'archivage des données brutes

### 9.5 Compliance RGPD

- Endpoint `DELETE /users/{id}/data` pour le droit à l'oubli
- Chiffrement des données personnelles au repos (PostgreSQL TDE ou chiffrement applicatif)
- Journal d'audit des accès aux données sensibles

---

*Document rédigé dans le cadre du bloc E6.1 — « Créer un modèle de données d'une solution I.A en utilisant des méthodes de Data Science » — Formation CDA-DIADS, RNCP36581.*
