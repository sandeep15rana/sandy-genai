% Step 05: Media Pipeline

# Step 05: Media Pipeline

## Goals
- Send/receive images and videos with client‑side encryption and presigned uploads.

## Tasks
- API: endpoints to request presigned URL; webhook/queue to generate thumbnails.
- Web: encrypt file (AES‑GCM), upload to S3/MinIO, attach metadata to message.
- Storage: MinIO local dev; CDN placeholder documented.

## Acceptance Criteria
- Users can send images; thumbnails render in chat; originals downloadable.
