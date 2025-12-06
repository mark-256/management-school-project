import React from "react";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div>
      <div className="header">
        <div className="container">
          <Navbar />
        </div>
      </div>
      <div className="container">{children}</div>
    </div>
  );
}
