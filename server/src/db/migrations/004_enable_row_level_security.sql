-- Enable Row-Level Security on all application tables.
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Public visitors can read approved properties.
CREATE POLICY public_read_approved_properties
ON properties
FOR SELECT
TO app_anon
USING (approved = TRUE);

-- Public visitors can read active sponsors.
CREATE POLICY public_read_active_sponsors
ON sponsors
FOR SELECT
TO app_anon
USING (active = TRUE);

-- Public visitors can see sponsor relationships
-- only for approved properties and active sponsors.
GRANT SELECT ON property_sponsors TO app_anon;

CREATE POLICY public_read_property_sponsors
ON property_sponsors
FOR SELECT
TO app_anon
USING (
    EXISTS (
        SELECT 1
        FROM properties p
        JOIN sponsors s ON s.id = property_sponsors.sponsor_id
        WHERE p.id = property_sponsors.property_id
        AND p.approved = TRUE
        AND s.active = TRUE
    )
);

-- Authenticated users can read approved properties
-- and their own properties.
CREATE POLICY user_read_properties
ON properties
FOR SELECT
TO app_user
USING (
    approved = TRUE
    OR owner_id = NULLIF(current_setting('app.user_id', TRUE), '')::UUID
);

-- Users can insert only their own unapproved properties.
CREATE POLICY user_insert_own_properties
ON properties
FOR INSERT
TO app_user
WITH CHECK (
    owner_id = NULLIF(current_setting('app.user_id', TRUE), '')::UUID
    AND approved = FALSE
);

-- Users can update only their own unapproved properties.
CREATE POLICY user_update_own_properties
ON properties
FOR UPDATE
TO app_user
USING (
    owner_id = NULLIF(current_setting('app.user_id', TRUE), '')::UUID
    AND approved = FALSE
)
WITH CHECK (
    owner_id = NULLIF(current_setting('app.user_id', TRUE), '')::UUID
    AND approved = FALSE
);

-- Authenticated users can read active sponsors.
CREATE POLICY user_read_active_sponsors
ON sponsors
FOR SELECT
TO app_user
USING (active = TRUE);

-- Authenticated users can read public property-sponsor relationships.
GRANT SELECT ON property_sponsors TO app_user;

CREATE POLICY user_read_property_sponsors
ON property_sponsors
FOR SELECT
TO app_user
USING (
    EXISTS (
        SELECT 1
        FROM properties p
        JOIN sponsors s ON s.id = property_sponsors.sponsor_id
        WHERE p.id = property_sponsors.property_id
        AND p.approved = TRUE
        AND s.active = TRUE
    )
);

-- Users can read only their own profile.
GRANT SELECT ON profiles TO app_user;

CREATE POLICY user_read_own_profile
ON profiles
FOR SELECT
TO app_user
USING (
    id = NULLIF(current_setting('app.user_id', TRUE), '')::UUID
);

-- Users can read only inquiries they sent.
CREATE POLICY user_read_own_inquiries
ON inquiries
FOR SELECT
TO app_user
USING (
    sender_id = NULLIF(current_setting('app.user_id', TRUE), '')::UUID
);

-- Users can submit inquiries about approved properties.
CREATE POLICY user_insert_inquiries
ON inquiries
FOR INSERT
TO app_user
WITH CHECK (
    sender_id = NULLIF(current_setting('app.user_id', TRUE), '')::UUID
    AND EXISTS (
        SELECT 1
        FROM properties p
        WHERE p.id = inquiries.property_id
        AND p.approved = TRUE
    )
);

-- Server-side operations are allowed through RLS.
-- The server must authorize each operation before using app_service.
CREATE POLICY service_access_properties
ON properties
FOR ALL
TO app_service
USING (TRUE)
WITH CHECK (TRUE);

CREATE POLICY service_access_sponsors
ON sponsors
FOR ALL
TO app_service
USING (TRUE)
WITH CHECK (TRUE);

CREATE POLICY service_access_profiles
ON profiles
FOR ALL
TO app_service
USING (TRUE)
WITH CHECK (TRUE);

CREATE POLICY service_access_property_sponsors
ON property_sponsors
FOR ALL
TO app_service
USING (TRUE)
WITH CHECK (TRUE);

CREATE POLICY service_access_inquiries
ON inquiries
FOR ALL
TO app_service
USING (TRUE)
WITH CHECK (TRUE);
