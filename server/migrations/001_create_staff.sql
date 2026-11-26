-- One row per staff account; the database generates each ID and timestamp.
CREATE TABLE staff (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL CHECK (btrim(name) <> ''),

  -- Store normalized lowercase email so UNIQUE also prevents case-only duplicates.
  email TEXT NOT NULL UNIQUE
    CHECK (email <> '' AND email = lower(btrim(email))),

  -- This stores an Argon2id hash, never the original password.
  password_hash TEXT NOT NULL,

  -- New accounts are staff by default; only the two defined roles are allowed.
  role TEXT NOT NULL DEFAULT 'staff'
    CHECK (role IN ('owner', 'staff')),

  -- Deactivate accounts without deleting their history.
  is_active BOOLEAN NOT NULL DEFAULT TRUE,

  -- PostgreSQL records when the account row was created.
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
