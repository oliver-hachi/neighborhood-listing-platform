-- 1. Create user profiles
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    role VARCHAR(20) NOT NULL DEFAULT 'user'
        CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. Add ownership and approval to properties
-- Existing properties remain approved.
ALTER TABLE properties
ADD COLUMN IF NOT EXISTS owner_id UUID
REFERENCES profiles(id) ON DELETE SET NULL;

ALTER TABLE properties
ADD COLUMN IF NOT EXISTS approved BOOLEAN NOT NULL DEFAULT TRUE;

-- New properties will require approval.
ALTER TABLE properties
ALTER COLUMN approved SET DEFAULT FALSE;

-- 3. Add active status to sponsors
ALTER TABLE sponsors
ADD COLUMN IF NOT EXISTS active BOOLEAN NOT NULL DEFAULT TRUE;

-- 4. Connect properties and sponsors
CREATE TABLE IF NOT EXISTS property_sponsors (
    property_id UUID NOT NULL
        REFERENCES properties(id) ON DELETE CASCADE,
    sponsor_id UUID NOT NULL
        REFERENCES sponsors(id) ON DELETE CASCADE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (property_id, sponsor_id)
);

-- 5. Create property inquiries
CREATE TABLE IF NOT EXISTS inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID NOT NULL
        REFERENCES properties(id) ON DELETE CASCADE,
    sender_id UUID
        REFERENCES profiles(id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_properties_owner_id
ON properties(owner_id);

CREATE INDEX IF NOT EXISTS idx_properties_approved
ON properties(approved);

CREATE INDEX IF NOT EXISTS idx_inquiries_property_id
ON inquiries(property_id);
