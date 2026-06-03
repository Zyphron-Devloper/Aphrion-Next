import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata = {
  title: "Workshop - Aphrion"
};

export default function WorkshopPage() {
  return (
    <>
      <Navbar />
      <main>
        <header className="section">
          <div className="wrap">
            <p className="eyebrow">Workshop</p>
            <h1>Workshop</h1>
            <p className="section-desc">A look at the systems and files I can provide.</p>
          </div>
        </header>

        <section className="section">
          <div className="wrap">
            <p className="eyebrow">Delivery</p>
            <h2>RBXM file delivery</h2>
            <p className="section-desc">
              We give RBXM files because it is helpful to put everything in one place. You can insert
              the file into Roblox Studio and keep the scripts, folders, and setup together.
            </p>

            <div className="grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="notice">One-time purchase. See ToS before buying.</div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

