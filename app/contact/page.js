import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact - Aphrion"
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <header className="section">
          <div className="wrap">
            <p className="eyebrow">Contact</p>
            <h1>Contact</h1>
            <p className="section-desc">Message me with your game type, budget, and what you need.</p>
          </div>
        </header>

        <section className="section">
          <div className="wrap">
            <div className="card">
              <p className="eyebrow">Discord</p>
              <h2>r4w0434</h2>
              <p>Send a short message and I will respond when I am available.</p>
              <ul>
                <li>Game category</li>
                <li>What you need</li>
                <li>Budget</li>
                <li>Deadline</li>
              </ul>
              <div className="actions" style={{ justifyContent: "flex-start" }}>
                <Link className="btn btn-primary" href="/pay">
                  Pay Here Only! (Experiment)
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

