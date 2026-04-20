export default function QuoteCard({ quote, author }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 10,
        padding: 16,
        marginTop: 16,
      }}
    >
      <p style={{ fontSize: 18, marginBottom: 10 }}>
        <b>"</b>
        {quote}
        <b>"</b>
      </p>

      {author ? <p style={{ margin: 0 }}>— {author}</p> : null}
    </div>
  );
}