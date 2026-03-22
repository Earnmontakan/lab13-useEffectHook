import { useState } from "react";
import UseEffectBasics from "./components/UseEffectBasics";
import UserList from "./components/UserList";
import PostsByUser from "./components/PostsByUser";
import Timer from "./components/Timer";
import WindowSize from "./components/WindowSize";
import SearchUsers from "./components/SearchUsers";
import DataDashboard from "./components/DataDashboard";
import WeatherApp from "./components/WeatherApp";
import InfiniteScroll from "./components/InfiniteScroll";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("part1");

  const renderContent = () => {
    switch (activeTab) {
      case "part1":
        return <UseEffectBasics />;
      case "part2-1":
        return <UserList />;
      case "part2-2":
        return <PostsByUser />;
      case "part3-1":
        return <Timer />;
      case "part3-2":
        return <WindowSize />;
      case "part4-1":
        return <SearchUsers />;
      case "part4-2":
        return <DataDashboard />;
      case "challenge1":
        return <WeatherApp />;
      case "challenge2":
        return <InfiniteScroll />;
      default:
        return <UseEffectBasics />;
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Lab 13: React #3 - useEffect Hook & API Integration
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "30px",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => setActiveTab("part1")}
          style={buttonStyle(activeTab === "part1")}
        >
          Part 1: Basics
        </button>
        <button
          onClick={() => setActiveTab("part2-1")}
          style={buttonStyle(activeTab === "part2-1")}
        >
          Part 2: UserList
        </button>
        <button
          onClick={() => setActiveTab("part2-2")}
          style={buttonStyle(activeTab === "part2-2")}
        >
          Part 2: PostsByUser
        </button>
        <button
          onClick={() => setActiveTab("part3-1")}
          style={buttonStyle(activeTab === "part3-1")}
        >
          Part 3: Timer
        </button>
        <button
          onClick={() => setActiveTab("part3-2")}
          style={buttonStyle(activeTab === "part3-2")}
        >
          Part 3: WindowSize
        </button>
        <button
          onClick={() => setActiveTab("part4-1")}
          style={buttonStyle(activeTab === "part4-1")}
        >
          Part 4: SearchUsers
        </button>
        <button
          onClick={() => setActiveTab("part4-2")}
          style={buttonStyle(activeTab === "part4-2")}
        >
          Part 4: Dashboard
        </button>
        <button
          onClick={() => setActiveTab("challenge1")}
          style={buttonStyle(activeTab === "challenge1")}
        >
          Challenge 1: Weather
        </button>
        <button
          onClick={() => setActiveTab("challenge2")}
          style={buttonStyle(activeTab === "challenge2")}
        >
          Challenge 2: Infinite Scroll
        </button>
      </div>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "20px",
          minHeight: "400px",
        }}
      >
        {renderContent()}
      </div>
    </div>
  );
}

const buttonStyle = (isActive) => ({
  padding: "10px 15px",
  backgroundColor: isActive ? "#007bff" : "#f1f1f1",
  color: isActive ? "#fff" : "#333",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: isActive ? "bold" : "normal",
});

export default App;
