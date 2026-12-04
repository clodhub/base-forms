# Base UI forms instructions

## For the agent
Use for the form slot in web applications. Only text, email, password and textarea fields are supported. Asynchronous validation and native forms are unsupported. No submission leaves the page unless the application handler sends it.

- Select package `pkg:clod/com.clodhub/base-forms` version `0.1.0`.
- No installer settings.
- Connect the provided `form` (com.clodhub/form 1.0.0) to the consumer that needs it.
- No accounts or keys are needed.

## For the developer
Bundle web/index.ts. Supply labels and messages for the application language, style its native controls, and call destroy before removing the container. Handle network requests and failures in onSubmit without automatic retries.

## How to check
From the component directory:

- `node --test tests/form.test.ts` (forms, required-local; tools: node 26.5)
- `python3 -m clod review <digest> --store STORE --policy POLICY --trusted --allow-network` runs the packaged checks.
