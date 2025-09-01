% Step 04: Realtime & Presence

# Step 04: Realtime & Presence

## Goals
- Low‑latency messaging with Socket.IO and presence tracking.

## Tasks
- API: Socket.IO gateway; Redis adapter for scale; presence service with heartbeats.
- Web: WS client; join user/device rooms; exponential backoff reconnect; offline queue.
- Jobs: BullMQ workers for fanout and receipts.

## Acceptance Criteria
- Multiple browser sessions receive messages instantly; presence and typing update within seconds.
