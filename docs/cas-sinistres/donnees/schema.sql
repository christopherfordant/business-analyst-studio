-- Modèle de données fictif du pilote « gestion des sinistres » (lot 4).
-- Dialecte : SQLite 3 (fonctions de date strftime). Portable vers PostgreSQL en remplaçant strftime('%Y-%m', x) par to_char(x, 'YYYY-MM').
-- Toutes les données sont inventées. Dictionnaire détaillé : README.md du même dossier.

PRAGMA foreign_keys = ON;

-- Cellule de gestion : la cellule pilote reçoit l'outil, la cellule témoin travaille comme avant.
CREATE TABLE cellule (
  cellule_id   TEXT PRIMARY KEY,
  libelle      TEXT NOT NULL,
  groupe       TEXT NOT NULL CHECK (groupe IN ('pilote', 'temoin'))
);

CREATE TABLE gestionnaire (
  gestionnaire_id TEXT PRIMARY KEY,               -- pseudonyme, aucune donnée nominative
  cellule_id      TEXT NOT NULL REFERENCES cellule (cellule_id)
);

-- Calendrier : une ligne par jour. Sert à compter les jours ouvrés (KPI-02) sans logique de date dans les requêtes.
CREATE TABLE calendrier (
  jour   TEXT PRIMARY KEY,                         -- AAAA-MM-JJ
  ouvre  INTEGER NOT NULL CHECK (ouvre IN (0, 1))  -- 0 : samedi, dimanche ou jour férié
);

-- Dossier de sinistre : une ligne par déclaration. Un dossier appartient au mois de sa déclaration.
CREATE TABLE dossier (
  dossier_id             TEXT PRIMARY KEY,
  cellule_id             TEXT NOT NULL REFERENCES cellule (cellule_id),
  type_sinistre          TEXT NOT NULL CHECK (type_sinistre IN ('auto', 'habitation', 'bris_de_glace')),
  canal                  TEXT NOT NULL CHECK (canal IN ('en_ligne', 'telephone', 'email')),
  date_declaration       TEXT NOT NULL REFERENCES calendrier (jour),
  date_decision          TEXT REFERENCES calendrier (jour),  -- NULL : dossier encore ouvert à la date d'extraction
  complet_premier_depot  INTEGER NOT NULL CHECK (complet_premier_depot IN (0, 1)),
  pre_rempli             INTEGER NOT NULL CHECK (pre_rempli IN (0, 1)),
  CHECK (date_decision IS NULL OR date_decision > date_declaration),
  CHECK (pre_rempli = 0 OR canal = 'en_ligne')               -- RG : seul le canal en ligne est pré-rempli
);

-- Temps gestionnaire : une ligne par étape du processus, saisie à la clôture du dossier (US-10).
CREATE TABLE temps_passe (
  temps_id        INTEGER PRIMARY KEY,
  dossier_id      TEXT NOT NULL REFERENCES dossier (dossier_id),
  gestionnaire_id TEXT NOT NULL REFERENCES gestionnaire (gestionnaire_id),
  etape           TEXT NOT NULL CHECK (etape IN ('saisie', 'completude', 'instruction', 'decision', 'notification')),
  minutes         INTEGER NOT NULL CHECK (minutes > 0),
  UNIQUE (dossier_id, etape)
);

-- Correction d'un champ pré-rempli par le gestionnaire (US-03, KPI-07). Un dossier peut avoir plusieurs corrections.
CREATE TABLE correction (
  correction_id INTEGER PRIMARY KEY,
  dossier_id    TEXT NOT NULL REFERENCES dossier (dossier_id),
  champ         TEXT NOT NULL CHECK (champ IN ('date_sinistre', 'type_sinistre', 'description', 'liste_pieces'))
);

-- Appel « où en est mon dossier ? » reçu par le centre d'appels (KPI-04).
CREATE TABLE appel_suivi (
  appel_id    INTEGER PRIMARY KEY,
  dossier_id  TEXT NOT NULL REFERENCES dossier (dossier_id),
  date_appel  TEXT NOT NULL
);

-- Heures libérées effectivement réaffectées, par mois et par activité mesurable (plan de réaffectation, KPI-06).
CREATE TABLE reaffectation (
  reaffectation_id INTEGER PRIMARY KEY,
  cellule_id       TEXT NOT NULL REFERENCES cellule (cellule_id),
  mois             TEXT NOT NULL,                  -- AAAA-MM
  activite         TEXT NOT NULL CHECK (activite IN ('resorption_stock', 'dossiers_supplementaires')),
  heures           REAL NOT NULL CHECK (heures >= 0),
  UNIQUE (cellule_id, mois, activite)
);

CREATE INDEX idx_dossier_cellule_date ON dossier (cellule_id, date_declaration);
CREATE INDEX idx_temps_dossier ON temps_passe (dossier_id);
CREATE INDEX idx_correction_dossier ON correction (dossier_id);
CREATE INDEX idx_appel_dossier ON appel_suivi (dossier_id);
