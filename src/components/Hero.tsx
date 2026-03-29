import heroImage from "../assets/hero-image.png";
import { FiCheckCircle } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="bg-slate-50 py-16 w-full">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center gap-10 px-6 md:px-10">

        <div className="flex-1 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Build Skills, <br /> Get Experience. <br /> <span className="text-green-600">Land Your Job.</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-lg">
            Stop waiting for opportunities. Start building real skills with Pakistan's largest virtual internship platform. Your dream tech career begins here.
          </p>
          <div className="flex gap-4">
            <button className="bg-green-600 text-white px-8 py-3 rounded-4xl font-bold shadow-lg hover:bg-green-700">Our Job Portal </button>
            <button className="border-2 border-gray-300 text-gray-800 px-8 py-3 rounded-4xl font-bold hover:bg-green-50">Dashboard</button>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <p className="flex items-center gap-2 text-gray-500 font-semibold"><FiCheckCircle className="text-lg text-green-600" /> No Experience Required</p>
            <p className="flex items-center gap-2 text-gray-500 font-semibold"><FiCheckCircle className="text-lg text-green-600" /> Industry-Ready Projects</p>
          </div>
        </div>
        <div className="flex-1 shrink-0 relative">
          <img src={heroImage} alt="Student" className="rounded-2xl z-10 relative" />
        </div>
      </div>
    </section>
  );
};