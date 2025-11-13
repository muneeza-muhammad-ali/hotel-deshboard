import './App.css';
import Sidebar from "./Components/Sidebar";
import Topbar from "./Components/Topbar";
import Hotels from "./Pages/Hotels";

function App() {
  return (
    <div className="flex h-screen bg-sky-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <Topbar />

        {/* Page content */}
        <div className="flex-1 overflow-auto">
          <Hotels />
        </div>
      </div>
    </div>
  );
}

export default App;
