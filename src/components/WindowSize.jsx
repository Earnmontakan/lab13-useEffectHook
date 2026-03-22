import { useState, useEffect } from "react";

export default function WindowSize() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup: นำเอา event listener ออก
    return () => {
      console.log("🧹 นำเอา resize listener ออก");
      window.removeEventListener("resize", handleResize);
    };
  }, []); // ทำงาน 1 ครั้งเมื่อ mount แล้ว Cleanup ตอน unmount

  return (
    <div style={{ padding: "20px" }}>
      <h2>📏 Window Width: {width}px</h2>
      <p>ลองเปลี่ยนขนาดหน้าต่างบราว์เซอร์ดู</p>
    </div>
  );
}
