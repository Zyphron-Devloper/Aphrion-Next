import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ToS - Aphrion"
};

export default function TosPage() {
  return (
    <>
      <Navbar />
      <main>
        <header className="section">
          <div className="wrap">
            <p className="eyebrow">Terms</p>
            <h1>Terms of Service</h1>
            <p className="section-desc">Simple rules to keep orders clear and fair.</p>
          </div>
        </header>

        <section className="section">
          <div className="wrap">
            <div className="grid">
              <div className="card">
                <h3>One-time purchase</h3>
                <p>You pay once and you get the script/system.</p>
                <ul>
                  <li>Includes the delivered RBXM file</li>
                  <li>Small bug fixes if needed</li>
                  <li>Extra features cost extra</li>
                </ul>
              </div>
              <div className="card">
                <h3>No leaking</h3>
                <ul>
                  <li>By buying or using this script, you agree not to leak it</li>
                  <li>You may not resell, share, or upload the script publicly</li>
                  <li>If you leak it, you will be charged for the leaked script</li>
                </ul>
              </div>
              <div className="card">
                <h3>Seller note</h3>
                <p>
                  We just started this business, and our shop is small right now. Because of that,
                  some scripts can be a bit faulty. Some errors we know about have been fixed, but
                  there may be other issues we cannot fix immediately. Thank you for your
                  understanding.
                </p>
                <p>- Seller</p>
              </div>
              <div className="card">
                <h3>Payment</h3>
                <ul>
                  <li>Group Payout is exact price</li>
                  <li>Gamepass / Shirt is +30% fee</li>
                  <li>I start after payment</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

