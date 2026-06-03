import crypto from "crypto";

const TOKEN_TTL_SECONDS = 10 * 60;

function getSecret() {
  const secret = process.env.DOWNLOAD_TOKEN_SECRET;
  if (secret) return secret;
  return process.env.NODE_ENV === "production" ? null : "development-download-secret";
}

function base64url(input) {
  return Buffer.from(input).toString("base64url");
}

function unbase64url(input) {
  return Buffer.from(input, "base64url").toString("utf8");
}

function sign(value, secret) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

export function createDownloadToken(payload) {
  const secret = getSecret();
  if (!secret) {
    throw new Error("DOWNLOAD_TOKEN_SECRET is missing.");
  }

  const body = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS
  };

  const encoded = base64url(JSON.stringify(body));
  const signature = sign(encoded, secret);
  return `${encoded}.${signature}`;
}

export function verifyDownloadToken(token) {
  const secret = getSecret();
  if (!secret || !token || !token.includes(".")) return null;

  const [encoded, signature] = token.split(".");
  const expected = sign(encoded, secret);

  if (signature.length !== expected.length) {
    return null;
  }

  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return null;
  }

  try {
    const payload = JSON.parse(unbase64url(encoded));
    if (!payload.exp || Math.floor(Date.now() / 1000) > payload.exp) return null;
    if (!payload.fileName || String(payload.fileName).includes("..")) return null;
    return payload;
  } catch {
    return null;
  }
}
