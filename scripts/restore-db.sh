#!/usr/bin/env bash
set -euo pipefail

# Khôi phục database PostgreSQL từ file .dump hoặc .sql.gz
# Cách dùng: ./scripts/restore-db.sh <duong_dan_file_backup> [DATABASE_URL]

BACKUP_FILE="${1:-}"
TARGET_URL="${2:-${DATABASE_URL:-}}"

if [[ -z "$BACKUP_FILE" || ! -f "$BACKUP_FILE" ]]; then
  echo "Usage: $0 <file.dump | file.sql.gz> [DATABASE_URL]"
  exit 1
fi

if [[ -z "$TARGET_URL" ]]; then
  echo "Missing DATABASE_URL (pass as second argument or environment variable)."
  exit 1
fi

ABS_FILE="$(cd "$(dirname "$BACKUP_FILE")" && pwd)/$(basename "$BACKUP_FILE")"
NAME="$(basename "$BACKUP_FILE")"

NET_ARGS=()
if printf '%s' "$TARGET_URL" | grep -qE '(@|//)(localhost|127\.0\.0\.1)(:|/)'; then
  NET_ARGS=(--network host)
fi

if [[ "$NAME" == *.dump ]]; then
  docker run --rm "${NET_ARGS[@]}" -v "$ABS_FILE:/backup.dump:ro" -e DATABASE_URL="$TARGET_URL" postgres:18-alpine \
    pg_restore --clean --if-exists --no-owner --no-acl -d "$TARGET_URL" /backup.dump
elif [[ "$NAME" == *.sql.gz ]]; then
  docker run --rm -i "${NET_ARGS[@]}" -e DATABASE_URL="$TARGET_URL" postgres:18-alpine \
    sh -c 'gunzip -c | psql "$DATABASE_URL"' < "$ABS_FILE"
else
  echo "Only .dump or .sql.gz files are supported."
  exit 1
fi

echo "Successfully restored database from $BACKUP_FILE"

