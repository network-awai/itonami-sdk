/**
 * AWAI-4182: what the SDK refuses to send, and that nothing leaves the process
 * when it refuses.
 *
 * The six git dependencies of this package can no longer be installed, so the
 * shims that point at them are mocked. The file runs on registry packages alone.
 */
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";

vi.mock("../src/pds.js", () => ({
  listRecords: vi.fn(),
  getRecord: vi.fn(),
  createRecord: vi.fn(),
  resolvePds: vi.fn(async () => "https://pds.example"),
}));
vi.mock("../src/ipfs.js", () => ({pinBlob: vi.fn(), fetchBlob: vi.fn()}));
vi.mock("../src/crypto.js", () => ({
  decrypt: vi.fn(() => ({text: "hello"})),
  encrypt: vi.fn(),
  generateKey: vi.fn(),
}));
vi.mock("../src/did-signal.js", () => ({verifySignalIdentityHybrid: vi.fn()}));
vi.mock("../src/signal.js", () => ({
  establishSession: vi.fn(),
  establishSessionInitiator: vi.fn(),
  establishSessionResponder: vi.fn(),
  unwrapKey: vi.fn(() => "AAAA"),
  wrapKey: vi.fn(),
}));
vi.mock("../src/pq.js", () => ({PQ_SUITE: "pqh-v1"}));
vi.mock("../src/paymaster.js", () => ({sponsoredWriteContract: vi.fn()}));
for (const shim of ["l2", "kdf", "atproto", "donate", "pay", "kotoba-datomic/index"]) {
  vi.doMock(`../src/${shim}.js`, () => ({}));
}

import * as ipfs from "../src/ipfs.js";
import {sponsoredWriteContract} from "../src/paymaster.js";
import * as pds from "../src/pds.js";
import {encryptedReadStandalone} from "../src/encrypted.js";
import {join, type BIConfig} from "../src/bi.js";

const fetchMock = vi.fn();
beforeEach(() => {
  vi.clearAllMocks();
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

// ─── officer relayer ────────────────────────────────────────────────

const HOLDER = `0x${"1".repeat(40)}` as const;
const HASH = `0x${"2".repeat(64)}` as const;
const JOIN = {holder: HOLDER, did: "did:web:alice.example", oathHash: HASH};

function relayConfig(officerRelayer: unknown) {
  vi.mocked(sponsoredWriteContract).mockResolvedValue(HASH);
  const createRecord = vi.fn(async () => ({data: {uri: "at://did:web:alice.example/oath/1", cid: "bafy1"}}));
  const cfg = {
    membershipAddress: HOLDER,
    registryAddress: HOLDER,
    sponsored: {smartAccount: {address: HOLDER}},
    pdsAgent: {session: {did: JOIN.did}, com: {atproto: {repo: {createRecord}}}},
    officerRelayer,
  } as unknown as BIConfig;
  return {cfg, createRecord};
}

describe("join() with an officer relayer", () => {
  const url = "https://relayer.example/join";
  const refused: Array<[string, unknown]> = [
    ["no token", {url}],
    ["an empty token", {url, bearerToken: ""}],
    ["a blank token", {url, bearerToken: "  "}],
    ["a token that would add a header", {url, bearerToken: "a\r\nX-Role: officer"}],
    ["plain http", {url: "http://relayer.example/join", bearerToken: "not-a-real-token"}],
    ["a URL that is not one", {url: "relayer.example", bearerToken: "not-a-real-token"}],
  ];
  for (const [name, relayer] of refused) {
    it(`sends nothing and joins nothing with ${name}`, async () => {
      const {cfg, createRecord} = relayConfig(relayer);
      const error = await join(JOIN, cfg).then(() => null, (e: Error) => e);
      expect(error?.message).toMatch(/officerRelayer/);
      expect(error?.message).not.toContain("not-a-real-token");
      expect(fetchMock).not.toHaveBeenCalled();
      expect(sponsoredWriteContract).not.toHaveBeenCalled();
      expect(createRecord).not.toHaveBeenCalled();
    });
  }

  it("posts with the token and does not follow a redirect", async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({tokenId: "7", txHash: HASH})));
    const {cfg} = relayConfig({url, bearerToken: "not-a-real-token"});
    const result = await join(JOIN, cfg);
    expect(result.fullyEnrolled).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [target, init] = fetchMock.mock.calls[0];
    expect(target).toBe(url);
    expect(init.headers.Authorization).toBe("Bearer not-a-real-token");
    expect(init.redirect).toBe("error");
  });
});

// ─── encryptedRead ──────────────────────────────────────────────────

const BOB = "did:test:bob";
const ALICE = "did:test:alice";
const CAROL = "did:test:carol";

function keyWrapIn(repo: string, over: Record<string, unknown> = {}) {
  return {
    uri: `at://${repo}/cloud.itonami.encrypted.keyWrap/1`,
    cid: "bafy2",
    value: {
      v: 1,
      sender: repo,
      recipient: BOB,
      ciphertext: new Uint8Array(1),
      signalSessionId: "s",
      recordUri: `at://${repo}/cloud.itonami.encrypted.record/1`,
      ...over,
    },
  };
}

describe("encryptedRead reads declared senders only", () => {
  const agent = {} as never;
  const envelope = {alg: "xchacha20poly1305", nonce: new Uint8Array(1), ciphertext: new Uint8Array(1), createdAt: "t"};
  const read = (records: unknown[], fromSenders?: string[]) => {
    vi.mocked(pds.listRecords).mockResolvedValue({records} as never);
    const fetchEnvelope = vi.fn(async () => envelope as never);
    return encryptedReadStandalone({agent, selfDid: BOB, fetchEnvelope}, {fromSenders}).then((out) => ({out, fetchEnvelope}));
  };
  const scanned = () => vi.mocked(pds.listRecords).mock.calls.map((call) => call[1]);

  it("scans only itself by default, and only the list when one is given", async () => {
    await read([]);
    expect(scanned()).toEqual([BOB]);
    vi.mocked(pds.listRecords).mockClear();
    await read([], [ALICE]);
    expect(scanned()).toEqual([ALICE]);
    vi.mocked(pds.listRecords).mockClear();
    await read([], []);
    expect(scanned()).toEqual([]);
  });

  it("reads a record from the sender it was found under", async () => {
    const {out, fetchEnvelope} = await read([keyWrapIn(ALICE)], [ALICE]);
    expect(out.records.map((r) => r.sender)).toEqual([ALICE]);
    expect(fetchEnvelope).toHaveBeenCalledTimes(1);
  });

  const forged: Array<[string, Record<string, unknown>]> = [
    ["another sender", {sender: CAROL}],
    ["an envelope in another repository", {recordUri: `at://${CAROL}/cloud.itonami.encrypted.record/1`}],
    ["another sender and repository", {sender: CAROL, recordUri: `at://${CAROL}/cloud.itonami.encrypted.record/1`}],
    ["a repository that only starts the same", {recordUri: `at://${ALICE}.evil/cloud.itonami.encrypted.record/1`}],
    ["no envelope", {recordUri: undefined}],
  ];
  for (const [name, over] of forged) {
    it(`does not fetch for a keyWrap that names ${name}`, async () => {
      const {out, fetchEnvelope} = await read([keyWrapIn(ALICE, over)], [ALICE]);
      expect(fetchEnvelope).not.toHaveBeenCalled();
      expect(out.records).toEqual([]);
      expect(out.failed).toHaveLength(1);
    });
  }
});

// ─── write without a gateway ────────────────────────────────────────

describe("write() with blobs", () => {
  it("contacts no PDS and pins nothing when no IPFS API is configured", async () => {
    const {Etzhayyim} = await import("../src/index.js");
    const sdk = new Etzhayyim({did: ALICE});
    expect(sdk.config.ipfsApiUrl).toBeUndefined();
    await expect(
      sdk.write({collection: "c", record: {}, blobs: new Map([["image", new Blob(["x"])]])})
    ).rejects.toThrow(/ipfsApiUrl not configured/);
    expect(pds.resolvePds).not.toHaveBeenCalled();
    expect(pds.createRecord).not.toHaveBeenCalled();
    expect(ipfs.pinBlob).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
