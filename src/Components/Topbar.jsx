import { FiLogOut } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Topbar = () => {
  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}      // start above and invisible
      animate={{ y: 0, opacity: 1 }}       // slide down and fade in
      transition={{ duration: 0.6, ease: "easeOut" }} // smooth transition
      className="fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 bg-sky-600 shadow-sm z-20"
    >
      <h2 className="text-xl font-semibold text-white">Proyecto Demo Supplier</h2>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }} // small animation on hover
        whileTap={{ scale: 0.9 }}              // shrink when clicked
        className="text-white hover:text-gray-300 focus:outline-none"
        aria-label="Log out"
        onClick={() => alert('Button clicked!')}
      >
        <FiLogOut size={24} />
      </motion.button>
    </motion.div>
  );
};

export default Topbar;
