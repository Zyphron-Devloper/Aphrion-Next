import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PayForm from "./PayForm";
import { products } from "@/lib/products";

export const metadata = {
  title: "Pay - Aphrion"
};

export default function PayPage() {
  return (
    <>
      <Navbar />
      <main>
        <header className="section">
          <div className="wrap">
            <p className="eyebrow">Experiment</p>
            <h1>Payment Verification</h1>
            <p className="section-desc">
              This page verifies a seller-issued payment code and then unlocks the RBXM file on the
              site. The file is served through a protected Next.js API route.
            </p>
          </div>
        </header>

        <section className="section">
          <div className="wrap">
            <div className="grid">
              <div className="card">
                <h2>Verify payment</h2>
                <PayForm products={products} />
              </div>
              <div className="card">
                <h2>How it works</h2>
                <ul>
                  <li>Seller confirms payment manually</li>
                  <li>Seller gives the buyer a verification code</li>
                  <li>Buyer enters the code here</li>
                  <li>Site unlocks the RBXM download for that purchase</li>
                </ul>
                <p>
                  For production, set your real order codes in Vercel using the
                  PAYMENT_CODES_JSON environment variable.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

