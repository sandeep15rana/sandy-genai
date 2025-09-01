% Step 03: Chat Basics

# Step 03: Chat Basics

## Goals
- 1:1 conversations, message send/receive, read receipts, typing indicators (UI stub).

## Tasks
- DB: Conversations, Memberships, Messages, Receipts tables.
- API: REST for listing conversations, messages; WS events for `message:new`, `receipt:update`, `typing`.
- Web: chat list, message thread, composer, optimistic sends.

## Acceptance Criteria
- Users can exchange text messages; receipts and typing render; reload preserves state.
