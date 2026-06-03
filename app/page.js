import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <div className="wrap hero-content">
            <p className="eyebrow">Aphrion Script Shop</p>
            <h1>
              Roblox systems delivered as <span>RBXM files</span>
            </h1>
            <p className="lead">
              Clean Roblox systems, clear pricing, and an experimental on-site verification flow for
              paid RBXM delivery.
            </p>
            <div className="actions">
              <Link className="btn btn-primary" href="/pricing">
                View Pricing
              </Link>
              <Link className="btn btn-secondary" href="/contact">
                Contact
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <p className="eyebrow">Products</p>
            <h2>What I offer</h2>
            <p className="section-desc">
              RBXM delivery keeps scripts, folders, and setup together in one place for Roblox Studio.
            </p>
            <div className="grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

