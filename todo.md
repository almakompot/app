# CareLink AI — Frontend TODO

## Backend Integration Gaps

- [ ] **Alertness & Energy scores**: The backend only returns `moodScore` and `stressLevel`. The frontend currently derives `alertness` and `energy` values client-side with random jitter based on `moodScore`. These should be replaced with real values once the backend adds support for them.

- [ ] **Mark notification as read**: The backend doesn't expose a mark-as-read endpoint for patient notifications. Currently handled client-side only (state update, no API call).

- [ ] **Pagination**: The backend `GET /api/Patient/{patientId}/diary` returns all entries as a flat array. Client-side pagination/filtering is applied. If the dataset grows, the backend should support pagination query params.

- [ ] **Input type detection**: The backend doesn't return whether an entry was voice or text input. Currently defaulting to `'text'` in the adapter. Consider asking the backend to include an `inputType` field.

- [ ] **Category & severity**: The backend doesn't return category (info/injury/illness) or severity. These are defaulted to `'info'` / `null` in the adapter. Consider adding these to the AI analysis on the backend.
