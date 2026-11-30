
export function initialize(consoleBindings,host={}){
const location=host.location;
const fail = message => {
    throw new Error(message);
  },
  utf8 = new TextEncoder(),
  decode = new TextDecoder();
const join = (...parts) => {
  const out = new Uint8Array(parts.reduce((n, a) => n + a.length, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
};
const hex = value => Uint8Array.from(value.match(/../g) || [], pair => parseInt(pair, 16));
const b64 = bytes => {
  let value = '';
  for (let at = 0; at < bytes.length; at += 8192) value += String.fromCharCode(...bytes.slice(at, at + 8192));
  return btoa(value);
};
const un64 = value => Uint8Array.from(atob(value), char => char.charCodeAt(0));
const url64 = bytes => b64(bytes).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
const fromURL = value => un64(value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - value.length % 4) % 4));
const u32 = n => {
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setUint32(0, n);
  return bytes;
};
const str = value => {
  const bytes = typeof value === 'string' ? utf8.encode(value) : value;
  return join(u32(bytes.length), bytes);
};
const length = n => n < 128 ? new Uint8Array([n]) : (() => {
  const data = [];
  while (n) {
    data.unshift(n & 255);
    n = Math.floor(n / 256);
  }
  return new Uint8Array([128 + data.length, ...data]);
})();
const der = (tag, value) => join(new Uint8Array([tag]), length(value.length), value),
  seq = (...values) => der(48, join(...values)),
  oct = value => der(4, value),
  nul = () => new Uint8Array([5, 0]);
const int = n => {
  const data = [];
  do {
    data.unshift(n & 255);
    n = Math.floor(n / 256);
  } while (n);
  if (data[0] & 128) data.unshift(0);
  return der(2, new Uint8Array(data));
};
const O = {
  rsa: '2a864886f70d010101',
  pbes2: '2a864886f70d01050d',
  pbkdf2: '2a864886f70d01050c',
  sha256: '2a864886f70d0209',
  sha1: '2a864886f70d0207',
  aes256: '60864801650304012a',
  aes192: '608648016503040116',
  aes128: '608648016503040102'
};
const oid = name => der(6, hex(O[name])),
  oidValue = node => Array.from(node.data).map(n => n.toString(16).padStart(2, '0')).join('');
function readDER(bytes) {
  let cursor = 0;
  function read(end = bytes.length) {
    if (cursor + 2 > end) fail('The key structure is incomplete.');
    const tag = bytes[cursor++];
    let n = bytes[cursor++];
    if (n & 128) {
      const count = n & 127;
      if (!count || count > 4 || cursor + count > end) fail('The key has an unsupported DER length.');
      n = 0;
      for (let i = 0; i < count; i++) n = n * 256 + bytes[cursor++];
    }
    if (cursor + n > end) fail('The key structure is truncated.');
    const start = cursor,
      stop = cursor + n,
      node = {
        tag,
        data: bytes.slice(start, stop),
        children: []
      };
    if (tag === 48) while (cursor < stop) node.children.push(read(stop));else cursor = stop;
    return node;
  }
  const value = read();
  if (cursor !== bytes.length) fail('Trailing key data is not supported.');
  return value;
}
const number = node => {
  if (node?.tag !== 2 || node.data.length > 5) fail('Invalid key encryption parameters.');
  return node.data.reduce((n, b) => n * 256 + b, 0);
};
const pem = (label, bytes) => `-----BEGIN ${label}-----\n${b64(bytes).match(/.{1,64}/g).join('\n')}\n-----END ${label}-----\n`;
function password(size = 22) {
  if (!Number.isInteger(size) || size < 12 || size > 128) fail('Choose a password length from 12 to 128.');
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%_-',
    limit = 256 - 256 % alphabet.length;
  let value = '';
  while (value.length < size) {
    for (const byte of crypto.getRandomValues(new Uint8Array(64))) if (byte < limit && value.length < size) value += alphabet[byte % alphabet.length];
  }
  return value;
}
function validatePassword(value) {
  if (typeof value !== 'string' || value.length < 12 || value.length > 128 || /[\u0000\r\n]/.test(value)) fail('Use a password/passphrase of 12–128 characters without line breaks.');
  return value;
}
async function wrappingKey(passphrase, salt, iterations, bits, hash) {
  const material = await crypto.subtle.importKey('raw', utf8.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({
    name: 'PBKDF2',
    salt,
    iterations,
    hash
  }, material, {
    name: 'AES-CBC',
    length: bits
  }, false, ['encrypt', 'decrypt']);
}
async function encryptPrivate(bytes, passphrase) {
  validatePassword(passphrase);
  const salt = crypto.getRandomValues(new Uint8Array(16)),
    iv = crypto.getRandomValues(new Uint8Array(16)),
    iterations = 600000,
    key = await wrappingKey(passphrase, salt, iterations, 256, 'SHA-256'),
    encrypted = new Uint8Array(await crypto.subtle.encrypt({
      name: 'AES-CBC',
      iv
    }, key, bytes));
  return pem('ENCRYPTED PRIVATE KEY', seq(seq(oid('pbes2'), seq(seq(oid('pbkdf2'), seq(oct(salt), int(iterations), seq(oid('sha256'), nul()))), seq(oid('aes256'), oct(iv)))), oct(encrypted)));
}
async function decryptPrivate(bytes, passphrase) {
  try {
    const root = readDER(bytes),
      algorithm = root.children[0],
      cipher = root.children[1];
    if (oidValue(algorithm.children[0]) !== O.pbes2) fail('Only PBES2-encrypted PKCS8 keys are supported in the browser.');
    const parameters = algorithm.children[1],
      kdf = parameters.children[0],
      scheme = parameters.children[1];
    if (oidValue(kdf.children[0]) !== O.pbkdf2) fail('This private key uses an unsupported password derivation method.');
    const args = kdf.children[1].children,
      salt = args[0]?.data,
      iterations = number(args[1]);
    if (!salt || salt.length < 8 || salt.length > 64 || iterations < 1 || iterations > 5000000) fail('Unsupported key-encryption limits.');
    const prf = args.find((item, index) => index > 1 && item.tag === 48),
      hashOID = prf ? oidValue(prf.children[0]) : O.sha1,
      hash = hashOID === O.sha256 ? 'SHA-256' : hashOID === O.sha1 ? 'SHA-1' : null,
      bits = {
        [O.aes256]: 256,
        [O.aes192]: 192,
        [O.aes128]: 128
      }[oidValue(scheme.children[0])],
      iv = scheme.children[1]?.data;
    if (!hash || !bits || iv?.length !== 16 || cipher?.tag !== 4) fail('This encrypted private-key format needs the server agent.');
    const key = await wrappingKey(passphrase, salt, iterations, bits, hash);
    return new Uint8Array(await crypto.subtle.decrypt({
      name: 'AES-CBC',
      iv
    }, key, cipher.data));
  } catch (error) {
    if (error.message?.includes('supported') || error.message?.includes('limits') || error.message?.includes('server agent')) throw error;
    fail('The private key could not be unlocked. Check its passphrase and file format.');
  }
}
function mpint(bytes) {
  let value = bytes;
  while (value.length > 1 && value[0] === 0) value = value.slice(1);
  return str(value[0] & 128 ? join(new Uint8Array([0]), value) : value);
}
function publicSSH(jwk, comment = '') {
  return 'ssh-rsa ' + b64(join(str('ssh-rsa'), mpint(fromURL(jwk.e)), mpint(fromURL(jwk.n)))) + (comment ? ' ' + comment : '');
}
function big(bytes) {
  return BigInt('0x' + (Array.from(bytes).map(n => n.toString(16).padStart(2, '0')).join('') || '0'));
}
function bigBytes(value) {
  let text = value.toString(16);
  if (text.length % 2) text = '0' + text;
  return hex(text);
}
function openSSHPrivate(bytes) {
  const magic = utf8.encode('openssh-key-v1\0');
  if (!magic.every((n, i) => bytes[i] === n)) fail('This OpenSSH private-key file is invalid.');
  let cursor = magic.length;
  const uint = () => {
    if (cursor + 4 > bytes.length) fail('The private key is truncated.');
    const n = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(cursor);
    cursor += 4;
    return n;
  };
  const read = () => {
    const n = uint();
    if (n > bytes.length - cursor) fail('The private key is truncated.');
    const data = bytes.slice(cursor, cursor + n);
    cursor += n;
    return data;
  };
  const cipher = decode.decode(read()),
    kdf = decode.decode(read());
  read();
  if (cipher !== 'none' || kdf !== 'none') fail('Encrypted OpenSSH-format imports need the server agent. Use an encrypted PKCS8 PEM file or paste the public key for now.');
  if (uint() !== 1) fail('Import one key pair at a time.');
  read();
  const privateData = read();
  bytes = privateData;
  cursor = 0;
  const a = uint(),
    b = uint();
  if (a !== b) fail('The private-key integrity check failed.');
  if (decode.decode(read()) !== 'ssh-rsa') fail('Browser private-key import supports RSA. Other public-key types can still be pasted or uploaded.');
  const n = read(),
    e = read(),
    d = read(),
    qi = read(),
    p = read(),
    q = read();
  read();
  let padding = 1;
  while (cursor < bytes.length) if (bytes[cursor++] !== padding++) fail('Invalid private-key padding.');
  const exponent = big(d),
    primeP = big(p),
    primeQ = big(q);
  if (primeP <= 1n || primeQ <= 1n) fail('Invalid RSA parameters.');
  const compact = value => {
    while (value.length > 1 && value[0] === 0) value = value.slice(1);
    return url64(value);
  };
  return {
    kty: 'RSA',
    n: compact(n),
    e: compact(e),
    d: compact(d),
    p: compact(p),
    q: compact(q),
    dp: url64(bigBytes(exponent % (primeP - 1n))),
    dq: url64(bigBytes(exponent % (primeQ - 1n))),
    qi: compact(qi),
    ext: true
  };
}
async function verifyPair(privateKey, jwk) {
  const publicKey = await crypto.subtle.importKey('jwk', {
      kty: 'RSA',
      n: jwk.n,
      e: jwk.e,
      ext: true
    }, {
      name: 'RSASSA-PKCS1-v1_5',
      hash: 'SHA-256'
    }, false, ['verify']),
    challenge = crypto.getRandomValues(new Uint8Array(32)),
    signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, challenge);
  if (!(await crypto.subtle.verify('RSASSA-PKCS1-v1_5', publicKey, signature, challenge))) fail('The RSA private and public values do not match.');
}
async function generate({
  bits = 3072,
  passphrase,
  comment = ''
}) {
  if (!crypto.subtle) fail('Key generation requires HTTPS or a secure local browser context.');
  validatePassword(passphrase);
  if (![2048, 3072, 4096].includes(Number(bits))) fail('Choose RSA 2048, 3072 or 4096.');
  const pair = await crypto.subtle.generateKey({
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: Number(bits),
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256'
    }, true, ['sign', 'verify']),
    jwk = await crypto.subtle.exportKey('jwk', pair.publicKey),
    derBytes = new Uint8Array(await crypto.subtle.exportKey('pkcs8', pair.privateKey));
  try {
    return {
      publicKey: publicSSH(jwk, comment),
      privatePEM: await encryptPrivate(derBytes, passphrase),
      bits: Number(bits),
      format: 'Encrypted PKCS8 PEM'
    };
  } finally {
    derBytes.fill(0);
  }
}
async function importPrivate(value, passphrase, comment = '', protectionPassphrase = passphrase) {
  if (!crypto.subtle) fail('Private-key import requires HTTPS or a secure local browser context.');
  validatePassword(protectionPassphrase);
  const match = String(value || '').trim().match(/^-----BEGIN (ENCRYPTED PRIVATE KEY|PRIVATE KEY|RSA PRIVATE KEY|OPENSSH PRIVATE KEY)-----\s+([A-Za-z0-9+/=\s]+)-----END \1-----$/);
  if (!match || value.length > 100000) fail('Choose a PEM/PKCS8 RSA key or an unencrypted OpenSSH RSA private key.');
  let data;
  try {
    data = un64(match[2].replace(/\s/g, ''));
  } catch {
    fail('The key encoding is invalid.');
  }
  try {
    let privateKey;
    if (match[1] === 'OPENSSH PRIVATE KEY') privateKey = await crypto.subtle.importKey('jwk', openSSHPrivate(data), {
      name: 'RSASSA-PKCS1-v1_5',
      hash: 'SHA-256'
    }, true, ['sign']);else {
      if (match[1] === 'ENCRYPTED PRIVATE KEY') {
        const decoded = await decryptPrivate(data, passphrase);
        data.fill(0);
        data = decoded;
      }
      if (match[1] === 'RSA PRIVATE KEY') data = seq(int(0), seq(oid('rsa'), nul()), oct(data));
      const info = readDER(data);
      if (oidValue(info.children[1]?.children?.[0] || {
        data: []
      }) !== O.rsa) fail('Browser private-key import supports RSA. Import the public key for other algorithms.');
      privateKey = await crypto.subtle.importKey('pkcs8', data, {
        name: 'RSASSA-PKCS1-v1_5',
        hash: 'SHA-256'
      }, true, ['sign']);
    }
    const jwk = await crypto.subtle.exportKey('jwk', privateKey);
    const size = fromURL(jwk.n).length * 8;
    if (size < 2048 || size > 16384) fail('Use an RSA private key from 2048 to 16384 bits.');
    await verifyPair(privateKey, jwk);
    const plain = new Uint8Array(await crypto.subtle.exportKey('pkcs8', privateKey));
    try {
      return {
        publicKey: publicSSH(jwk, comment),
        privatePEM: await encryptPrivate(plain, protectionPassphrase),
        bits: fromURL(jwk.n).length * 8,
        format: 'Encrypted PKCS8 PEM'
      };
    } finally {
      plain.fill(0);
    }
  } catch (error) {
    if (error.message?.includes('RSA') || error.message?.includes('OpenSSH') || error.message?.includes('passphrase') || error.message?.includes('agent')) throw error;
    fail('The private key could not be imported. Check the format and passphrase.');
  } finally {
    data?.fill(0);
  }
}
consoleBindings.PlatformCredentials = Object.freeze({
  password,
  validatePassword,
  generate,
  importPrivate
});
}
