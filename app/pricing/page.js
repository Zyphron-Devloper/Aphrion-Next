import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";

export const metadata = {
  title: "Pricing - Aphrion"
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <header className="section">
          <div className="wrap">
            <p className="eyebrow">Pricing</p>
            <h1>Pricing</h1>
            <p className="section-desc">One-time purchase. Group Payout is exact price.</p>
          </div>
        </header>

        <section className="section">
          <div className="wrap">
            <div className="grid grid-4">
              {products.map((product) => (
                <div className="card" key={product.id}>
                  <p className="eyebrow">{product.comingSoon ? "Coming Soon" : "Product"}</p>
                  <h3>{product.name}</h3>
                  <div className="price">{product.price}</div>
                  <p>{product.description}</p>
                </div>
              ))}
            </div>

            <div className="notice">
              Gamepass/Shirt purchases require 30% more. Currency total: 650 Robux. Admin Commands
              total: 1300 Robux. DataStore and Anti-Cheat are coming soon.
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

