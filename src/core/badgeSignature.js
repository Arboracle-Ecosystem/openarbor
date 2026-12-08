/**
 * Open Arbor Offline Ed25519 RAPPER Credential Signing & Verification
 * Implements W3C Data Integrity eddsa-jcs-2022 signing/verification and
 * did:web multikey (z6Mk...) encoding using Node's built-in node:crypto only.
 *
 * Node-only module: do NOT import into browser bundle entrypoints (web/app.js).
 * Private keys NEVER enter this module except transiently in memory or CLI file reads.
 *
 * License: AGPL-3.0-only
 */

import crypto from 'node:crypto';

const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const ED25519_SPKI_PREFIX = Buffer.from('302a300506032b6570032100', 'hex');
const ED25519_MULTICODEC_PREFIX = Buffer.from([0xed, 0x01]);

/**
 * Encode raw bytes to base58btc.
 * @param {Uint8Array|Buffer} bytes
 * @returns {string}
 */
export function base58btcEncode(bytes) {
  const buf = Buffer.from(bytes);
  let leadingZeros = 0;
  while (leadingZeros < buf.length && buf[leadingZeros] === 0) {
    leadingZeros += 1;
  }

  let num = 0n;
  for (const byte of buf) {
    num = (num << 8n) + BigInt(byte);
  }

  let encoded = '';
  while (num > 0n) {
    const rem = Number(num % 58n);
    encoded = BASE58_ALPHABET[rem] + encoded;
    num /= 58n;
  }

  return '1'.repeat(leadingZeros) + encoded;
}

/**
 * Decode base58btc string to Buffer.
 * @param {string} str
 * @returns {Buffer}
 */
export function base58btcDecode(str) {
  if (typeof str !== 'string' || str.length === 0) {
    throw new Error('INVALID_BASE58: input must be a non-empty string');
  }
  let leadingZeros = 0;
  while (leadingZeros < str.length && str[leadingZeros] === '1') {
    leadingZeros += 1;
  }

  let num = 0n;
  for (const ch of str) {
    const idx = BASE58_ALPHABET.indexOf(ch);
    if (idx === -1) {
      throw new Error(`INVALID_BASE58: illegal character "${ch}"`);
    }
    num = num * 58n + BigInt(idx);
  }

  const byteList = [];
  while (num > 0n) {
    byteList.push(Number(num & 0xffn));
    num >>= 8n;
  }
  byteList.reverse();

  return Buffer.concat([Buffer.alloc(leadingZeros, 0), Buffer.from(byteList)]);
}

/**
 * Deterministic recursive key-sorted JSON canonicalization (JCS-style object key sorting).
 * @param {any} value
 * @returns {string}
 */
export function canonicalizeJson(value) {
  const canonicalize = (val) => {
    if (Array.isArray(val)) return val.map(canonicalize);
    if (val && typeof val === 'object') {
      const sorted = Object.create(null);
      for (const k of Object.keys(val).sort()) {
        sorted[k] = canonicalize(val[k]);
      }
      return sorted;
    }
    return val;
  };
  return JSON.stringify(canonicalize(value));
}

/**
 * Export an Ed25519 public key (PEM string or KeyObject) as multibase z6Mk... (0xed01 prefix + 32-byte raw pubkey).
 * @param {string|crypto.KeyObject} publicKeyInput
 * @returns {string}
 */
export function exportPublicKeyMultibase(publicKeyInput) {
  const keyObj =
    typeof publicKeyInput === 'string'
      ? crypto.createPublicKey(publicKeyInput)
      : publicKeyInput;
  if (!keyObj || keyObj.asymmetricKeyType !== 'ed25519') {
    throw new Error('INVALID_PUBLIC_KEY: expected Ed25519 public key');
  }
  const spkiDer = keyObj.export({ format: 'der', type: 'spki' });
  if (
    spkiDer.length !== 44 ||
    !spkiDer.subarray(0, ED25519_SPKI_PREFIX.length).equals(ED25519_SPKI_PREFIX)
  ) {
    throw new Error('INVALID_SPKI_DER: unexpected Ed25519 SPKI header length');
  }
  const rawPub = spkiDer.subarray(ED25519_SPKI_PREFIX.length);
  const prefixed = Buffer.concat([ED25519_MULTICODEC_PREFIX, rawPub]);
  return `z${base58btcEncode(prefixed)}`;
}

/**
 * Import an Ed25519 public key from multibase z6Mk... into a Node KeyObject.
 * @param {string} multibase
 * @returns {crypto.KeyObject}
 */
export function importPublicKeyFromMultibase(multibase) {
  if (typeof multibase !== 'string' || !multibase.startsWith('z')) {
    throw new Error('INVALID_MULTIBASE: publicKeyMultibase must start with "z" (base58btc)');
  }
  const decoded = base58btcDecode(multibase.slice(1));
  if (
    decoded.length !== 34 ||
    decoded[0] !== ED25519_MULTICODEC_PREFIX[0] ||
    decoded[1] !== ED25519_MULTICODEC_PREFIX[1]
  ) {
    throw new Error('INVALID_MULTICODEC: expected 34-byte Ed25519 multicodec payload (0xed01)');
  }
  const spkiDer = Buffer.concat([ED25519_SPKI_PREFIX, decoded.subarray(2)]);
  return crypto.createPublicKey({ key: spkiDer, format: 'der', type: 'spki' });
}

function sha256Buffer(utf8Str) {
  return crypto.createHash('sha256').update(utf8Str, 'utf8').digest();
}

/**
 * Compute W3C Data Integrity eddsa-jcs-2022 signing input:
 * sha256(canonical(proofOptions)) || sha256(canonical(documentWithoutProof)).
 * @param {object} documentWithoutProof
 * @param {object} proofOptions
 * @returns {Buffer}
 */
export function buildSigningHashData(documentWithoutProof, proofOptions) {
  const optionsDigest = sha256Buffer(canonicalizeJson(proofOptions));
  const docDigest = sha256Buffer(canonicalizeJson(documentWithoutProof));
  return Buffer.concat([optionsDigest, docDigest]);
}

function cloneWithoutProof(credential) {
  const copy = JSON.parse(JSON.stringify(credential));
  delete copy.proof;
  return copy;
}

/**
 * Sign an OpenBadgeCredential with an Ed25519 private key using eddsa-jcs-2022.
 * @param {object} credential
 * @param {string|crypto.KeyObject} privateKeyInput
 * @param {object} options - { verificationMethod?, created?, issuerId? }
 * @returns {object} Signed credential with DataIntegrityProof
 */
export function signOpenBadgeAttestation(credential, privateKeyInput, options = {}) {
  if (!credential || typeof credential !== 'object' || Array.isArray(credential)) {
    throw new Error('INVALID_CREDENTIAL: credential must be a JSON object');
  }
  const privateKey =
    typeof privateKeyInput === 'string'
      ? crypto.createPrivateKey(privateKeyInput)
      : privateKeyInput;
  if (!privateKey || privateKey.asymmetricKeyType !== 'ed25519') {
    throw new Error('INVALID_PRIVATE_KEY: expected Ed25519 private key');
  }

  const unsignedDoc = cloneWithoutProof(credential);
  if (options.issuerId && unsignedDoc.issuer && typeof unsignedDoc.issuer === 'object') {
    unsignedDoc.issuer.id = String(options.issuerId);
  }

  const created =
    options.created || new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const verificationMethod =
    options.verificationMethod || 'did:web:openarbor.org#key-2026-01';

  const proofOptions = {
    type: 'DataIntegrityProof',
    cryptosuite: 'eddsa-jcs-2022',
    created,
    verificationMethod,
    proofPurpose: 'assertionMethod',
  };

  const hashData = buildSigningHashData(unsignedDoc, proofOptions);
  const sigBytes = crypto.sign(null, hashData, privateKey);

  return {
    ...unsignedDoc,
    proof: {
      ...proofOptions,
      proofValue: `z${base58btcEncode(sigBytes)}`,
    },
  };
}

/**
 * Verify a signed OpenBadgeCredential offline against a did:web DID document and optional revocation list.
 * @param {object} credential
 * @param {object} didDocument
 * @param {object|null} revocationList
 * @returns {{valid: boolean, errors: string[], checks: object, verificationMethod: string|null, credentialId: string|null}}
 */
export function verifyOpenBadgeAttestation(credential, didDocument, revocationList = null) {
  const errors = [];
  const checks = {
    proof_structure: false,
    not_revoked: false,
    key_resolved: false,
    signature_valid: false,
  };

  if (!credential || typeof credential !== 'object' || Array.isArray(credential)) {
    return {
      valid: false,
      errors: ['INVALID_CREDENTIAL: credential must be a JSON object'],
      checks,
      verificationMethod: null,
      credentialId: null,
    };
  }

  const credentialId = credential.id || null;
  const proof = credential.proof;
  const vmUri = proof?.verificationMethod || null;

  if (
    !proof ||
    typeof proof !== 'object' ||
    proof.type !== 'DataIntegrityProof' ||
    proof.cryptosuite !== 'eddsa-jcs-2022' ||
    proof.proofPurpose !== 'assertionMethod' ||
    typeof proof.created !== 'string' ||
    typeof proof.verificationMethod !== 'string' ||
    typeof proof.proofValue !== 'string' ||
    !proof.proofValue.startsWith('z')
  ) {
    errors.push(
      'INVALID_PROOF_STRUCTURE: expected DataIntegrityProof with cryptosuite eddsa-jcs-2022, proofPurpose assertionMethod, and multibase z-prefixed proofValue'
    );
  } else {
    checks.proof_structure = true;
  }

  if (
    revocationList &&
    Array.isArray(revocationList.revoked_ids) &&
    credentialId &&
    revocationList.revoked_ids.includes(credentialId)
  ) {
    errors.push(`CREDENTIAL_REVOKED: "${credentialId}" is listed in revocation-list.json`);
  } else {
    checks.not_revoked = true;
  }

  let resolvedPublicKey = null;
  if (checks.proof_structure) {
    const methods = Array.isArray(didDocument?.verificationMethod)
      ? didDocument.verificationMethod
      : [];
    const vm = methods.find((m) => m && m.id === vmUri);
    if (!vm) {
      errors.push(
        `VERIFICATION_METHOD_NOT_FOUND: "${vmUri}" is not published in DID document verificationMethod`
      );
    } else if (vm.status === 'pending_operator_keygen' || !vm.publicKeyMultibase) {
      errors.push(
        `ISSUER_KEY_PENDING: verificationMethod "${vmUri}" is marked pending operator key generation and has no publicKeyMultibase`
      );
    } else if (
      !Array.isArray(didDocument?.assertionMethod) ||
      !didDocument.assertionMethod.includes(vm.id)
    ) {
      errors.push(
        `KEY_NOT_AUTHORIZED_FOR_ASSERTION: "${vm.id}" is not listed in DID assertionMethod`
      );
    } else {
      try {
        resolvedPublicKey = importPublicKeyFromMultibase(vm.publicKeyMultibase);
        checks.key_resolved = true;
      } catch (err) {
        errors.push(`INVALID_DID_PUBLIC_KEY: ${err.message}`);
      }
    }
  }

  if (checks.proof_structure && resolvedPublicKey) {
    try {
      const sigBytes = base58btcDecode(proof.proofValue.slice(1));
      if (sigBytes.length !== 64) {
        errors.push(`SIGNATURE_INVALID: expected 64-byte Ed25519 signature, got ${sigBytes.length}`);
      } else {
        const unsignedDoc = cloneWithoutProof(credential);
        const { proofValue: _pv, ...proofOptions } = proof;
        const hashData = buildSigningHashData(unsignedDoc, proofOptions);
        const ok = crypto.verify(null, hashData, resolvedPublicKey, sigBytes);
        if (!ok) {
          errors.push('SIGNATURE_INVALID: Ed25519 signature verification failed');
        } else {
          checks.signature_valid = true;
        }
      }
    } catch (err) {
      errors.push(`SIGNATURE_INVALID: ${err.message}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    checks,
    verificationMethod: vmUri,
    credentialId,
  };
}
