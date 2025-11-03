const product = {
  name: "Godrej aer Spray | Room Freshener - Musk After Smoke",
  volume: "220 ml",
  category: "Aerosol room freshener",
  hsn8: "33074900",
  hsn10: "3307490000"
};

const notes = [
  "HSN 3307 covers perfumed room fresheners and deodorizing preparations.",
  "The 8-digit code 33074900 classifies other preparations under room fresheners.",
  "The 10-digit extension 3307490000 specifies un-denatured, consumer aerosol products."
];

export default function Page(): JSX.Element {
  return (
    <main className="page">
      <section className="card">
        <header className="heading">
          <p className="eyebrow">HSN Code Reference</p>
          <h1>{product.name}</h1>
          <p className="subtitle">{product.volume}</p>
        </header>

        <dl className="code-list">
          <div>
            <dt>Product Category</dt>
            <dd>{product.category}</dd>
          </div>
          <div>
            <dt>HSN Code (8-digit)</dt>
            <dd>{product.hsn8}</dd>
          </div>
          <div>
            <dt>HSN Code (10-digit)</dt>
            <dd>{product.hsn10}</dd>
          </div>
        </dl>
      </section>

      <section className="notes">
        <h2>Classification Notes</h2>
        <ul>
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
