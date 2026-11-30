import {readFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {createPublicKey} from 'node:crypto';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const window={},context=vm.createContext({window,crypto,Uint8Array,DataView,TextEncoder,TextDecoder,btoa,atob});
vm.runInContext(await readFile(new URL('../prototype/key-credentials.js',import.meta.url),'utf8'),context);
const api=window.PlatformCredentials;
// Passphrases and private keys travel only through memory and anonymous pipes.
const openssl=(args,input,passphrase='')=>new Promise((resolve,reject)=>{
  const process=spawn('openssl',args,{stdio:['pipe','pipe','pipe','pipe']}),output=[],errors=[];
  process.stdout.on('data',value=>output.push(value));process.stderr.on('data',value=>errors.push(value));process.on('error',reject);
  process.on('close',code=>code===0?resolve(Buffer.concat(output)):reject(new Error('OpenSSL interoperability check failed (exit '+code+').')));
  process.stdin.end(input);process.stdio[3].end(passphrase+'\n');
});
function publicParts(value){const bytes=Buffer.from(value.split(' ')[1],'base64');let offset=0;const field=()=>{const n=bytes.readUInt32BE(offset);offset+=4;const part=bytes.subarray(offset,offset+n);offset+=n;return part;};assert.equal(field().toString(),'ssh-rsa');const exponent=field(),modulus=field();assert.equal(offset,bytes.length);return {e:exponent.toString('base64url'),n:modulus.subarray(modulus[0]===0?1:0).toString('base64url')};}
const passphrase=api.password(),generated=await api.generate({bits:2048,passphrase,comment:'interop fixture'});
assert.equal(passphrase.length,22);assert.match(generated.privatePEM,/^-----BEGIN ENCRYPTED PRIVATE KEY-----/);assert.ok(!generated.privatePEM.includes(passphrase));
const exportedPublic=await openssl(['pkey','-inform','PEM','-passin','fd:3','-pubout'],generated.privatePEM,passphrase),jwk=createPublicKey(exportedPublic).export({format:'jwk'});
assert.deepEqual(publicParts(generated.publicKey),{n:jwk.n,e:jwk.e});
const imported=await api.importPrivate(generated.privatePEM,passphrase,'imported',api.password());assert.deepEqual(publicParts(imported.publicKey),publicParts(generated.publicKey));
await assert.rejects(api.importPrivate(generated.privatePEM,'incorrect passphrase','',api.password()),/unlock|passphrase/);
// Test the reverse direction using an independently encoded OpenSSL encrypted PKCS8 file.
const independentPass='short',independent=await openssl(['pkcs8','-topk8','-inform','PEM','-passin','fd:3','-passout','fd:3','-v2','aes-256-cbc'],generated.privatePEM,passphrase+'\n'+independentPass);
const rewrapped=await api.importPrivate(independent.toString(),independentPass,'external source',api.password());assert.deepEqual(publicParts(rewrapped.publicKey),publicParts(generated.publicKey));
const pkcs1=await openssl(['pkey','-passin','fd:3','-traditional'],generated.privatePEM,passphrase);assert.match(pkcs1.toString(),/BEGIN RSA PRIVATE KEY/);
const importedPKCS1=await api.importPrivate(pkcs1.toString(),'','plain source',api.password());assert.deepEqual(publicParts(importedPKCS1.publicKey),publicParts(generated.publicKey));pkcs1.fill(0);
await assert.rejects(api.generate({bits:1024,passphrase}),/2048/);assert.throws(()=>api.validatePassword('short'),/12/);assert.throws(()=>api.validatePassword('valid-length\nsecret'),/line breaks/);
// An unencrypted OpenSSH RSA fixture assembled independently from the PKCS8 JWK.
const privatePEM=await openssl(['pkey','-passin','fd:3'],generated.privatePEM,passphrase),privateJWK=(await import('node:crypto')).createPrivateKey(privatePEM).export({format:'jwk'});privatePEM.fill(0);
const u32=n=>{const out=Buffer.alloc(4);out.writeUInt32BE(n);return out;},str=value=>{const bytes=Buffer.isBuffer(value)?value:Buffer.from(value);return Buffer.concat([u32(bytes.length),bytes]);},mp=value=>{const bytes=Buffer.from(value,'base64url');return str(bytes[0]&128?Buffer.concat([Buffer.from([0]),bytes]):bytes);};
let body=Buffer.concat([u32(0x11223344),u32(0x11223344),str('ssh-rsa'),...['n','e','d','qi','p','q'].map(key=>mp(privateJWK[key])),str('test')]);const padding=8-body.length%8;body=Buffer.concat([body,Buffer.from(Array.from({length:padding},(_,i)=>i+1))]);
const wire=Buffer.concat([Buffer.from('openssh-key-v1\0'),str('none'),str('none'),str(Buffer.alloc(0)),u32(1),str(Buffer.from(generated.publicKey.split(' ')[1],'base64')),str(body)]),openSSH=`-----BEGIN OPENSSH PRIVATE KEY-----\n${wire.toString('base64').match(/.{1,70}/g).join('\n')}\n-----END OPENSSH PRIVATE KEY-----`;
const importedSSH=await api.importPrivate(openSSH,'','openssh source',api.password());assert.deepEqual(publicParts(importedSSH.publicKey),publicParts(generated.publicKey));body.fill(0);wire.fill(0);
console.log('PASS: native RSA, OpenSSL encrypted PKCS8 in both directions, matching OpenSSH public keys, RSA PEM/OpenSSH import, passphrase validation and wrong-passphrase rejection. No private-key files or passphrases written to disk.');
