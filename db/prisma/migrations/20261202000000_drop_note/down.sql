BEGIN;
SET LOCAL lock_timeout = '3s';
ALTER TABLE "Thing" ADD COLUMN "note" TEXT;
COMMIT;
