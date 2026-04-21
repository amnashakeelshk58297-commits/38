"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>⏰ Digital Clock</h1>

      <h2 style={{ fontSize: "40px", marginTop: "20px" }}>
        {time}
      </h2>
    </div>
  );
}