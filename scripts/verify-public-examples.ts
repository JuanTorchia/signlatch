import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { completeAgreementFixture } from "../tests/fixtures/agreement";

async function main() {
  const agreement = JSON.parse(await readFile("examples/agreement-intent.json", "utf8"));
  assert.deepEqual(agreement, completeAgreementFixture());

  const approval = JSON.parse(await readFile("examples/approval-envelope.json", "utf8"));
  const golden = JSON.parse(await readFile("tests/fixtures/approval-v1.golden.json", "utf8"));
  assert.deepEqual(approval, JSON.parse(golden.canonical));

  console.log("Verified 2 public SignLatch examples against the canonical fixtures.");
}

void main();
