# Base UI forms component

## Purpose and facilities
Mounts an isolated web form using the pinned upstream controls and React renderer. No application-wide React context is required or shared.

Facilities: `form` (Accessible web forms).

## User inputs
No installation settings. The application supplies fields, labels, validation messages, button labels and a submission handler.

## Artefacts and dependencies
`component.json` maps every `implementation/` source into `components/base-forms/`:

- `implementation/web/form.d.mts` -> `components/base-forms/web/form.d.mts`
- `implementation/web/form.mjs` -> `components/base-forms/web/form.mjs`
- `implementation/web/index.ts` -> `components/base-forms/web/index.ts`

Dependencies: none.
`tools.lock.json` pins verification tools: node 26.5. Licence: `Apache-2.0` (`LICENCE`, `NOTICE`).

## Provided interfaces
- `interfaces/form.json` defines `form` (com.clodhub/form) version 1.0.0.

## Required interfaces
None.

## Integration
Call createForm in an empty web element. The handle reads values, focuses named fields, validates, submits, resets and destroys the form. Disabled fields are omitted. Supply autocomplete and inputMode for input hints. Validation is synchronous; a promise-returning submission handler blocks duplicates until settlement.

## Visual definition and connected examples
`visual/definition.json` maps its ports to the provided and required interfaces. `visual/examples/connected.json` connects the component to an illustrative application consumer. Both image formats and a text description are retained under `visual/output/`.

## Infrastructure
No account, service, network access or runtime dependency installation. React 19.2.4 and the form library are bundled into an isolated renderer.

## Verification
Independent class checks exercise validation, refusal, immutability and disabled-field omission. Browser checks cover actual labels, errors, focus, keyboard submission, reset and provider substitution separately.

- `node --test tests/form.test.ts` (forms, required-local; tools: node 26.5)

## Scenarios and presentation
An example enquiry form validates an email and message before invoking its application's handler. The application decides whether and where to send those values.

## Updates and removal
Updates replace owned code. Form state is in memory only; mounting a different provider starts a new form.
