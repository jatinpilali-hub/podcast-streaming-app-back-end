import Navbar from "./Navbar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

function MainLayout({ children, showSidebar = false }) {
  return (
    <div className="app-container">
      <Navbar />

      <div className={`main-layout ${showSidebar ? "with-sidebar" : ""}`}>
        {showSidebar && <Sidebar />}

        <main className="main-content">
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default MainLayout;