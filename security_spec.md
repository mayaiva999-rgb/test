# PlantCare AI — Firestore Security Specification

## 1. Data Invariants
1. Every saved diagnosis record under `/users/{userId}/diagnoses/{diagnosisId}` belongs strictly to the authenticated user whose UID matches both the path parameter `{userId}` and the document field `ownerId`.
2. Unauthenticated users cannot read, list, create, update, or delete any cloud diagnosis document.
3. All write operations require a verified Google account email (`request.auth.token.email_verified == true`).
4. No base64 image blobs are stored in Firestore; all string fields and array fields have strict upper bounds to prevent storage exhaustion.
5. `ownerId`, `createdAt`, `status`, `diseaseName`, `scientificName`, `confidenceScore`, `confidenceLabel`, `severity`, `plantSpecies`, `plantPart`, `summary`, `visibleSymptoms`, `possibleCauses`, `treatments`, `prevention`, `references`, `imageQualityNote`, `sampleImagePath`, and `modelName` are immutable after creation. Users may only update `notes`, `confirmedBySpecialist`, and `updatedAt`.
6. Both `createdAt` (on create) and `updatedAt` (on create/update) must strictly equal server `request.time`.
7. Path variables `{userId}` and `{diagnosisId}` must pass `isValidId()` (`^[a-zA-Z0-9_-]+$`, max length 128).
8. `list` queries explicitly enforce `resource.data.ownerId == request.auth.uid && userId == request.auth.uid`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Cross-user read**: Authenticated User B attempts `get` on `/users/userA/diagnoses/diag1` -> DENIED.
2. **Cross-user list**: Authenticated User B attempts `list` on `/users/userA/diagnoses` -> DENIED.
3. **Owner spoofing on create**: User A creates `/users/userA/diagnoses/diag1` with `ownerId: "userB"` -> DENIED.
4. **Unverified email write**: User A with `email_verified: false` attempts `create` -> DENIED.
5. **Shadow / ghost field injection**: User A creates a diagnosis containing an extra field `isAdmin: true` -> DENIED.
6. **ID poisoning**: User A creates `/users/userA/diagnoses/<150-char-invalid-id>` -> DENIED.
7. **Confidence out of range**: User A creates a diagnosis with `confidenceScore: 150` or `-5` -> DENIED.
8. **Array overflow**: User A creates a diagnosis with 25 items in `treatments` (max 12) -> DENIED.
9. **Client timestamp forgery**: User A creates a diagnosis with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` -> DENIED.
10. **Immutable prediction tampering**: User A attempts `update` changing `diseaseName` or `confidenceScore` -> DENIED.
11. **Value poisoning on update**: User A attempts `update` setting `notes` to a 5,000-character string or non-string -> DENIED.
12. **Blanket cross-user delete**: User B attempts `delete` on `/users/userA/diagnoses/diag1` -> DENIED.

## 3. Verification Mapping
All 12 attack scenarios are codified in `firestore.rules.test.ts` and statically checked against `eslint.config.mjs` (`@firebase/eslint-plugin-security-rules`).
