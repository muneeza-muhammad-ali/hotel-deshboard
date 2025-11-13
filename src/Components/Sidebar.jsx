import { useState, useEffect } from "react";
import { FaTachometerAlt, FaBed } from "react-icons/fa";

const Sidebar = () => {
  const [visible, setVisible] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Hotels");

  useEffect(() => {
    // Animate sidebar on page load
    setVisible(true);
  }, []);

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, href: "#" },
    { name: "Hotels", icon: <FaBed />, href: "#" },
  ];

  return (
    <div
      className={`w-80 h-screen bg-gradient-to-b bg-sky-600 to-sky-500 text-white flex flex-col py-6 shadow-xl
        transform transition-transform duration-700 ease-out
        ${visible ? "translate-x-0 opacity-100" : "-translate-x-80 opacity-0"}`}
    >
      

      {/* Navigation */}
      <nav className="flex flex-col space-y-2 px-2 mt-16">
        {menuItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setActiveMenu(item.name)}
            className={`
              flex items-center px-6 py-2 text-lg font-medium transition-all duration-300
              ${
                activeMenu === item.name
                  ? "bg-white text-sky-700 shadow-lg rounded-l-full"
                  : "hover:bg-sky-600 hover:shadow-md rounded-l-full"
              }
            `}
          >
            <span className="mr-2 text-xl">{item.icon}</span>
            {item.name}
          </a>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
