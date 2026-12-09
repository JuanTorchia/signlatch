# Contributing

Use Node.js 22–24 and pnpm 11.28.7. Install with `pnpm install --frozen-lockfile`, then run `pnpm examples:verify` and `pnpm check`. PostgreSQL integration tests must use a disposable database because the test migration truncates its configured target.

Open an issue before changing approval, dispatch, provider, evidence, reconciliation, or retention boundaries. Pull requests should include synthetic fixtures, the exact commands run, and a narrow claim supported by the result. Never commit contracts, credentials, provider payloads, signatures, or personal data.

See [SECURITY.md](SECURITY.md) for private vulnerability reports and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for participation expectations.
