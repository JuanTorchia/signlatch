# SignLatch examples

These synthetic files expose the two values a human must be able to inspect before an irreversible e-sign dispatch. CI compares them with the production test fixtures; they contain no provider credentials or real personal data.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm examples:verify
pnpm test:harness
```

Expected first line:

```text
Verified 2 public SignLatch examples against the canonical fixtures.
```

- [`agreement-intent.json`](agreement-intent.json) is the bounded, still-reversible procurement intent.
- [`approval-envelope.json`](approval-envelope.json) binds the artifact digest, recipients, signature field, delivery text, policy digest, provider account and expiry.

The addresses use reserved `.invalid` domains. Passing these fixtures proves deterministic binding and attack rejection, not legal validity or a live Foxit operation.
