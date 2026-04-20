import { useEffect, useState } from "react";
import QuoteCard from "./components/QuoteCard";

export default function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [likedQuotes, setLikedQuotes] = useState([]);

  async function fetchQuote() {
    try {
      setLoading(true);

      const res = await fetch("https://dummyjson.com/quotes/random");

      if (!res.ok) throw new Error("Failed to fetch quote");

      const data = await res.json();

      setQuote(data.quote || "");
      setAuthor(data.author || "Unknown");
    } catch (err) {
      setQuote("Could not load quote. Please try again.");
      setAuthor("");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchQuote();
  }, []);

  const isLiked = likedQuotes.some(
    (q) => q.quote === quote && q.author === author
  );

  function handleLikeToggle() {
    if (!quote || quote.startsWith("Could not load")) return;

    if (isLiked) {
      setLikedQuotes((prev) =>
        prev.filter((q) => !(q.quote === quote && q.author === author))
      );
    } else {
      setLikedQuotes((prev) => [...prev, { quote, author }]);
    }
  }

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", padding: 16 }}>
      <h1 style={{ marginBottom: 8 }}>Daily Motivation Dashboard</h1>

      <p style={{ marginTop: 0 }}>
        Total liked: <b>{likedQuotes.length}</b>
      </p>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <QuoteCard quote={quote} author={author} />
      )}

      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <button onClick={fetchQuote} disabled={loading}>
          New Quote
        </button>

        <button onClick={handleLikeToggle} disabled={loading || !quote}>
          {isLiked ? "Unlike" : "Like"}
        </button>
      </div>
    </div>
  );
}