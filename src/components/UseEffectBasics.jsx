import { useState, useEffect } from "react";

export default function UseEffectBasics() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  // 1. ทำงานครั้งแรกเท่านั้น
  useEffect(() => {
    console.log("Component mounted!");
  }, []);

  // 2. ทำงานทุกครั้งที่ count เปลี่ยน
  useEffect(() => {
    console.log(`📊 Count เปลี่ยนเป็น: ${count}`);
  }, [count]);

  // 3. ทำงานเมื่อ message เปลี่ยน
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log(`💬 Message: ${message}`);
    }, 2000);

    // Cleanup function
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎯 useEffect Examples (Part 1)</h1>

      <div style={{ marginBottom: "20px" }}>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>

      <div>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="พิมพ์ข้อความ"
          style={{ padding: "5px", marginRight: "10px" }}
        />
        <p>Message: {message}</p>
      </div>

      <p style={{ color: "#999", fontSize: "12px", marginTop: "20px" }}>
        ดูที่ Console (F12) เพื่อเห็น logs
      </p>
    </div>
  );
}
