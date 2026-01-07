// 📦 Third-Party imports
import React from "react";

// 📦 Internal imports
import "~/styles/globals.css";

// 🧾 Local types
interface PropsT {
  children: React.ReactNode;
}

// ⚙️ Functional component
const Layout: React.FC<PropsT> = ({ children }) => {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
};
export default Layout;
