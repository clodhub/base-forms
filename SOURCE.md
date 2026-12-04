# Sources

- Original form adapter and declarations, 2 December 2026: `classes/form_adapter.tsx` and `classes/form_base_provider.tsx`.
- `classes/bundle_form_clients.py` compiles the adapter with Base UI 1.9.0, React 19.2.4 and their dependencies.
- Every compiled dependency input matches its checksum-pinned archive. `tests/fixtures/vendor-inputs.json`, `form-source.lock.json` and `vendor-proof.json` retain the source identities and digests.
- `component.json` records bundled dependencies and supplied notices under `notices/npm/`.
