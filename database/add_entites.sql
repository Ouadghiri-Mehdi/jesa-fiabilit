-- ============================================================
--  JESA Fiabilité — Ajout des 32 entités
--  phpMyAdmin > jesa_fiabilite > SQL > Coller > Exécuter
-- ============================================================

USE jesa_fiabilite;

-- ── 1. Ajouter le site Safi ──────────────────────────────────
INSERT IGNORE INTO sites (nom, code) VALUES ('Safi', 'safi');

-- ── 2. Ajouter la colonne entite sur users ───────────────────
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS entite VARCHAR(100) NULL AFTER site_id;

-- ── 3. Créer les 32 comptes entités ─────────────────────────
-- Attribuer un mot de passe unique avant activation de chaque compte.

INSERT INTO users (username, email, password, nom, prenom, role, site_id, entite, actif) VALUES

-- ── JORF ────────────────────────────────────────────────────
('JLN-SAP',              'jln-sap@entite.jesa.ma',              HEX(RANDOM_BYTES(32)),              'JLN-SAP',                              '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JLN-SAP', 0),
('JLN-PAP',              'jln-pap@entite.jesa.ma',              HEX(RANDOM_BYTES(32)),              'JLN-PAP',                              '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JLN-PAP', 0),
('MAP SOLUBLE',          'map-soluble@entite.jesa.ma',          HEX(RANDOM_BYTES(32)),          'MAP SOLUBLE',                          '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'MAP SOLUBLE', 0),
('JF05',                 'jf05@entite.jesa.ma',                 HEX(RANDOM_BYTES(32)),                 'JF05',                                 '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JF05', 0),
('ENERGY JORF',          'energy-jorf@entite.jesa.ma',          HEX(RANDOM_BYTES(32)),          'ENERGY JORF',                          '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'ENERGY JORF', 0),
('AMONIAC',              'amoniac@entite.jesa.ma',              HEX(RANDOM_BYTES(32)),              'AMONIAC',                              '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'AMONIAC', 0),
('FUSION PORT',          'fusion-port@entite.jesa.ma',          HEX(RANDOM_BYTES(32)),          'Fusion port et stockage soufre liquide','', 'user', (SELECT id FROM sites WHERE code='jorf'), 'FUSION PORT', 0),
('ACIDE PHOSPHORIQUE',   'acide-phosphorique@entite.jesa.ma',   HEX(RANDOM_BYTES(32)),   'ACIDE PHOSPHORIQUE',                   '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'ACIDE PHOSPHORIQUE', 0),
('PHOSPHATE',            'phosphate@entite.jesa.ma',            HEX(RANDOM_BYTES(32)),            'PHOSPHATE',                            '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'PHOSPHATE', 0),
('EXTENTION ENGRAIS',    'extention-engrais@entite.jesa.ma',    HEX(RANDOM_BYTES(32)),    'EXTENTION ENGRAIS',                    '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'EXTENTION ENGRAIS', 0),
('REPRISE EAU DE MER',   'reprise-eau@entite.jesa.ma',          HEX(RANDOM_BYTES(32)),   'REPRISE EAU DE MER',                   '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'REPRISE EAU DE MER', 0),
('POMPAGE',              'pompage@entite.jesa.ma',              HEX(RANDOM_BYTES(32)),              'POMPAGE',                              '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'POMPAGE', 0),
('REM4 ET DEVERSOIR',    'rem4@entite.jesa.ma',                 HEX(RANDOM_BYTES(32)),    'REM4 ET DEVERSOIR',                    '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'REM4 ET DEVERSOIR', 0),
('JFC1',                 'jfc1@entite.jesa.ma',                 HEX(RANDOM_BYTES(32)),                 'JFC1',                                 '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JFC1', 0),
('JFC2',                 'jfc2@entite.jesa.ma',                 HEX(RANDOM_BYTES(32)),                 'JFC2',                                 '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JFC2', 0),
('JFC3',                 'jfc3@entite.jesa.ma',                 HEX(RANDOM_BYTES(32)),                 'JFC3',                                 '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JFC3', 0),
('JFC4',                 'jfc4@entite.jesa.ma',                 HEX(RANDOM_BYTES(32)),                 'JFC4',                                 '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JFC4', 0),
('JLN-ENGRAIS',          'jln-engrais@entite.jesa.ma',          HEX(RANDOM_BYTES(32)),          'JLN-ENGRAIS',                          '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JLN-ENGRAIS', 0),
('JF08',                 'jf08@entite.jesa.ma',                 HEX(RANDOM_BYTES(32)),                 'JF08',                                 '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'JF08', 0),
('BLOC7 ET 8',           'bloc7-8@entite.jesa.ma',              HEX(RANDOM_BYTES(32)),           'BLOC7 ET 8',                           '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'BLOC7 ET 8', 0),
('BLOC9',                'bloc9@entite.jesa.ma',                HEX(RANDOM_BYTES(32)),                'BLOC9',                                '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'BLOC9', 0),
('BLOC10',               'bloc10@entite.jesa.ma',               HEX(RANDOM_BYTES(32)),               'BLOC10',                               '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'BLOC10', 0),
('Water Facilities JORF','wf-jorf@entite.jesa.ma',              HEX(RANDOM_BYTES(32)),'Water Facilities JORF',                '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'Water Facilities JORF', 0),
('EMAPHOS',              'emaphos@entite.jesa.ma',              HEX(RANDOM_BYTES(32)),              'EMAPHOS',                              '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'EMAPHOS', 0),
('IMACID',               'imacid@entite.jesa.ma',               HEX(RANDOM_BYTES(32)),               'IMACID',                               '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'IMACID', 0),
('PMP',                  'pmp@entite.jesa.ma',                  HEX(RANDOM_BYTES(32)),                  'PMP',                                  '', 'user', (SELECT id FROM sites WHERE code='jorf'), 'PMP', 0),

-- ── SAFI ────────────────────────────────────────────────────
('MP1',                  'mp1@entite.jesa.ma',                  HEX(RANDOM_BYTES(32)),                  'MP1',                                  '', 'user', (SELECT id FROM sites WHERE code='safi'), 'MP1', 0),
('Water Facilities Safi','wf-safi@entite.jesa.ma',              HEX(RANDOM_BYTES(32)),'Water Facilities Safi',                '', 'user', (SELECT id FROM sites WHERE code='safi'), 'Water Facilities Safi', 0),
('Maroc Chimie',         'maroc-chimie@entite.jesa.ma',         HEX(RANDOM_BYTES(32)),         'Maroc Chimie',                         '', 'user', (SELECT id FROM sites WHERE code='safi'), 'Maroc Chimie', 0),
('FEEDS',                'feeds@entite.jesa.ma',                HEX(RANDOM_BYTES(32)),                'FEEDS',                                '', 'user', (SELECT id FROM sites WHERE code='safi'), 'FEEDS', 0),
('MP2',                  'mp2@entite.jesa.ma',                  HEX(RANDOM_BYTES(32)),                  'MP2',                                  '', 'user', (SELECT id FROM sites WHERE code='safi'), 'MP2', 0),
('SAFI PORT FUSION',     'safi-port@entite.jesa.ma',            HEX(RANDOM_BYTES(32)),     'SAFI PORT FUSION',                     '', 'user', (SELECT id FROM sites WHERE code='safi'), 'SAFI PORT FUSION', 0);
