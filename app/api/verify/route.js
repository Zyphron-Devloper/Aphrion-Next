import { NextResponse } from "next/server";
import { findPaymentCode } from "@/lib/paymentCodes";
import { getProduct } from "@/lib/products";
import { createDownloadToken } from "@/lib/tokens";

export const runtime = "nodejs";

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const productId = String(body.productId || "").trim();
  const buyerName = String(body.buyerName || "").trim();
  const paymentMethod = String(body.paymentMethod || "").trim();
  const verificationCode = String(body.verificationCode || "").trim();

  if (!productId || !buyerName || !paymentMethod || !verificationCode) {
    return NextResponse.json({ message: "Please fill in every field." }, { status: 400 });
  }

  const product = getProduct(productId);
  if (!product || product.comingSoon) {
    return NextResponse.json({ message: "This product is not available yet." }, { status: 400 });
  }

  const payment = findPaymentCode(verificationCode);
  if (!payment || payment.productId !== productId) {
    return NextResponse.json({ message: "Payment code is invalid for this product." }, { status: 401 });
  }

  let token;
  try {
    token = createDownloadToken({
      productId,
      buyerName,
      paymentMethod,
      fileName: payment.fileName,
      code: payment.code
    });
  } catch {
    return NextResponse.json(
      { message: "Server verification is not configured yet." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    message: "Payment verified. Your RBXM file is ready.",
    downloadUrl: `/api/download/${encodeURIComponent(token)}`
  });
}

