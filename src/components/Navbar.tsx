import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png";
import user from "../assets/user.avif";
import "../App.css";

import { TiThMenu } from "react-icons/ti";
import { GoChevronDown } from "react-icons/go";
import { IoClose } from "react-icons/io5";
import { GiOpenBook } from "react-icons/gi";
import { LuRadio } from "react-icons/lu";

import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);

  const NavLinks: any = [
    "Home",
    "Internship",
    "Graduate Program",
    "Student Ambassador",
    "Startup Journey"
  ]

  return (
    <header className='bg-white shadow-sm sticky top-0 z-50 w-full px-5'>
      <nav className="flex justify items-center gap-5 mx-auto max-w-7xl">
        <div className="flex items-center gap-2 w-35 h-15 md:w-45 md:h-20 shrink-0">
          <img src={logo} alt="Internee.pk" className="w-full h-full object-contain" />
        </div>
        <div className="media items-center gap-8 font-medium text-gray-700">
          {NavLinks.map((item: any) => (
            <Link to="/" className="hover:text-green-600 text-[10px] md:text-[14px]">{item}</Link>
          ))}
          <Link to="/contact" className="hover:text-green-600 flex items-center gap-1">Resources <GoChevronDown className='text-lg' /></Link>
        </div>
        <div className='media items-center gap-3'>
          <Link to="/portal" className="bg-green-600 text-white px-3 md:px-5 py-1 md:py-2 whitespace-nowrap rounded-full font-semibold hover:bg-green-700 transition">
            Job Portal
          </Link>
          <Link to="/portal" className="inline-flex items-center justify-center px-3 md:px-5 py-1 md:py-2 font-semibold rounded-full text-gray-700 border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200">
            Dashboard
          </Link>
        </div>
        <Link to="/" className='media w-8 h-8 rounded-full overflow-hidden'>
          <img src={user} alt="user avatar" />
        </Link>
        <button onClick={() => setIsOpen(true)} className='max-[1100px]:block hidden text-black hover:text-green-600 overflow-hidden'>
          <TiThMenu className='w-5 h-5' />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop (Background blur karne ke liye) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 z-40"
            />

            {/* Sidebar Drawer */}
            <motion.div
              initial={{ x: '100%' }} // Right side se aane ke liye
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full bg-white z-50 shadow-xl flex flex-col"
            >
              {/* Header section */}
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">🎓</span>
                  </div>
                  <span className="font-bold text-xl tracking-tight">
                    Internee<span className="text-purple-600">.pk</span>
                  </span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-black">
                  <IoClose size={24} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 overflow-y-auto py-4 px-2">
                <ul className="space-y-1">
                  {['Home', 'Internship', 'Graduate Program', 'Student Ambassador'].map((item) => (
                    <li key={item} className="px-4 py-3 text-gray-600 font-medium cursor-pointer hover:bg-gray-50 rounded-md transition-colors">
                      {item}
                    </li>
                  ))}
                  {/* Highlighted Item */}
                  <li className="px-4 py-3 text-green-600 font-semibold bg-green-50/50 rounded-md cursor-pointer">
                    Startup Journey
                  </li>
                </ul>

                <hr className="my-6 border-gray-100" />

                {/* Resources Section */}
                <div className="px-4 mb-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Resources</h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 text-gray-600 cursor-pointer hover:text-green-600">
                      <GiOpenBook size={20} className="text-green-600" />
                      <span className="font-medium">Blog</span>
                    </div>
                    <div className="flex items-center gap-4 text-gray-600 cursor-pointer hover:text-green-600">
                      <LuRadio size={20} className="text-green-600" />
                      <span className="font-medium">Webinars</span>
                    </div>
                  </div>
                </div>

                <hr className="my-6 border-gray-100" />

                {/* Job Portal */}
                <div className="px-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Job Portal</h3>
                </div>
              </nav>

              {/* Footer Button */}
              <div className="p-4 mt-auto">
                <button className="w-full bg-[#4CAF50] hover:bg-green-700 text-white font-bold py-4 rounded-full transition-all shadow-lg active:scale-95">
                  Dashboard
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;