import { useEffect, useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch("http://server:5000/count")
      .then((r) => r.json())
      .then((data) => setCount(data.count))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const increment = async () => {
    const newCount = count + 1;
    setCount(newCount);

    await fetch("http://server:5000/count", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ count: newCount })
    });
  };

  return (
    <div className="body">
      <div className="body">
        <h1>Containers</h1>
        <button onClick={increment}>
          Count is {count}
        </button>
      </div>
    </div>
  );
}
