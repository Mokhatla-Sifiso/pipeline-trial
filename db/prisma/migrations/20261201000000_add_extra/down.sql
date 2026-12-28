BEGIN;
SET LOCAL lock_timeout = '3s';
ALTER TABLE "Thing" DROP COLUMN "extra";
COMMIT;
