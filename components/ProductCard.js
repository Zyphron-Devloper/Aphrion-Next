export default function ProductCard({ product }) {
  return (
    <div className="card">
      {product.comingSoon ? <p className="eyebrow">Coming Soon</p> : null}
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <ul>
        {product.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </div>
  );
}

