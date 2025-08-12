-- Migration script to update Product Master table for local storage
-- This script removes S3 URLs and keeps only filenames in the image column
-- Step 1: Update existing image URLs to extract only filenames
-- Remove S3 URLs and keep only the filename part
UPDATE product_master
SET image = CASE
        WHEN image LIKE '%/%' THEN SUBSTRING(
            image
            FROM '[^/]*$'
        ) -- Extract filename after last slash
        ELSE image -- Keep as is if already just filename
    END
WHERE image IS NOT NULL
    AND image != '';
-- Step 2: Ensure image column is properly sized for filenames only
-- (Optional: Reduce column size since we no longer store full URLs)
-- ALTER TABLE product_master ALTER COLUMN image TYPE VARCHAR(255);
-- Step 3: Add comment to document the change
COMMENT ON COLUMN product_master.image IS 'Product image filename (stored in local gallery folder)';
-- Step 4: Create index for better performance on image lookups
CREATE INDEX IF NOT EXISTS idx_product_master_image ON product_master(image);
-- Verification query - run this to check the migration
-- SELECT id, name, image FROM product_master WHERE image IS NOT NULL LIMIT 10;