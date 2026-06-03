const devCodes = {
  "TEST-CURRENCY": { productId: "currency", fileName: "currency-system.rbxm" },
  "TEST-ADMIN": { productId: "admin", fileName: "admin-commands.rbxm" }
};

export function getPaymentCodes() {
  const raw = process.env.PAYMENT_CODES_JSON;

  if (!raw) {
    return process.env.NODE_ENV === "production" ? {} : devCodes;
  }

  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function findPaymentCode(code) {
  const normalized = String(code || "").trim();
  if (!normalized) return null;

  const codes = getPaymentCodes();
  const entry = codes[normalized];

  if (!entry || typeof entry !== "object") return null;
  if (!entry.productId || !entry.fileName) return null;

  return {
    code: normalized,
    productId: String(entry.productId),
    fileName: String(entry.fileName)
  };
}

