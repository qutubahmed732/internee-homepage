import whiteInternee from "../assets/white-internee.webp";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {

  return (
    <footer className="bg-gray-100 text-gray-700 dark:bg-[#121212] dark:text-gray-300 font-urbanist">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="border-b border-gray-300 dark:border-gray-700 pb-8 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h2 className="text-lg md:text-xl font-semibold mb-2">
              Subscribe to Newsletter
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md">
              Subscribe to our newsletter and get exclusive insights, industry
              trends.
            </p>
          </div>
          <form className="w-full md:w-auto">
            <div className="flex w-full md:w-115 items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur-sm">
              <input
                type="email"
                className="flex w-full border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-11 flex-1 rounded-full border-white/10 bg-white text-gray-900 placeholder:text-gray-500 focus-visible:ring-2 focus-visible:ring-[#43A724]/40"
                placeholder="Enter your email"
              />
              <button
                className="inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 py-2 h-11 rounded-full bg-[#41a223] px-6 font-semibold text-white hover:bg-[#368a1d]"
                type="button"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
        <div className="mt-8 flex flex-col md:flex-row justify-between gap-6">
          <div className="flex flex-col items-start">
            <img
              alt="Logo"
              loading="lazy"
              width={180}
              height={80}
              decoding="async"
              data-nimg={1}
              className="block"
              src={whiteInternee}
              style={{ color: "transparent" }}
            />
            <p className="text-sm text-[#556276] dark:text-gray-400 mt-4 max-w-sm">
              The ultimate platform designed to turbocharge the IT sector in
              Pakistan.
            </p>
            <p className="mt-6 flex items-center space-x-2 text-sm">
              <span className="text-gray-500 dark:text-gray-400">📞</span>
              <span>+92 312 3023645</span>
            </p>
            <div className="mt-4 flex space-x-3">
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-105 transition"
                href="https://www.facebook.com/people/Interneepk/100093222249320/"
              >
                <div className="bg-[#41a223] flex items-center justify-center p-2 rounded-full text-white">
                  <FaFacebook className="w-5 h-5"/>
                </div>
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-105 transition"
                href="https://twitter.com/interneepk"
              >
                <div className="bg-[#41a223] flex items-center justify-center p-2 rounded-full text-white">
                  <FaTwitter className="w-5 h-5" />
                </div>
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-105 transition"
                href="https://www.linkedin.com/company/internee-pk/?originalSubdomain=pk"
              >
                <div className="bg-[#41a223] flex items-center justify-center p-2 rounded-full text-white">
                  <FaLinkedin className="w-5 h-5" />
                </div>
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-105 transition"
                href="https://www.instagram.com/internee.pk/"
              >
                <div className="bg-[#41a223] flex items-center justify-center p-2 rounded-full text-white">
                  <FaInstagram className="w-5 h-5" />
                </div>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-16 md:gap-32">
            <div>
              <h3 className="font-semibold text-base md:text-lg mb-3">Company</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/blog">Blog</a>
                </li>
                <li>
                  <a href="/studentambassadors">Student Ambassador</a>
                </li>
                <li>
                  <a href="/userprofile">Interns Profiles</a>
                </li>
                <li>
                  <a href="/about">About Us</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-base md:text-lg mb-3">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>
                  <a href="https://linktr.ee/internee.pk">Community</a>
                </li>
                <li>
                  <a href="/dashboard">Certification</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-col md:flex-row justify-between text-xs text-gray-500 dark:text-gray-400 border-t border-gray-300 dark:border-gray-700 pt-4">
          <p>Copyright © 2025 internee.pk</p>
          <div className="flex space-x-4">
            <a href="/terms">Terms of Use</a>
            <a href="/privacy">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>

  )
}