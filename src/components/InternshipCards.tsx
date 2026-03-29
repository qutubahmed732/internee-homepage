
import graphic_design from "../assets/graphix_design.jpg";
import chatbot from "../assets/chatbot.jpg";
import frontend from "../assets/frontend.jpg";
import app from "../assets/app.jpg";
import backend from "../assets/backend.jpg";
import other from "../assets/other.jpg";

import { MdArrowOutward } from "react-icons/md";


function Card({ title, text, img }: any) {



    return (
        <div className="flex flex-col items-stretch justify-between bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
            <div className="h-48 bg-gray-200 relative overflow-hidden">
                <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-4">
                <h3 className="text-xl font-bold mt-2 mb-1">{title}</h3>
                <span className="text-sm text-gray-500 mb-5 grow">{text}</span>
                <button className="w-full mt-5 inline-flex items-center justify-center gap-1.5 bg-[#43A724] text-white py-2.5 rounded-full font-medium text-sm hover:bg-[#368a1d] transition-all duration-200">
                    Apply Now <MdArrowOutward />
                </button>
            </div>
        </div>
    );
}

export default function InternshipCards() {
    const data = [
        { title: "Graphic Designing", text: "Master UI/UX, branding, and visual communication", img: graphic_design },
        { title: "Chatbot Development", text: "Build AI-powered conversational experiences", img: chatbot },
        { title: "Frontend Internship", text: "Create stunning, responsive web interfaces", img: frontend },
        { title: "App Development", text: "Design and develop mobile applications", img: app },
        { title: "Backend Development", text: "Build scalable APIs and server infrastructure", img: backend },
        { title: "Other Internships", text: "Explore diverse tech career opportunities", img: other },
    ];

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 text-sm font-medium px-4 py-2 rounded-full mb-6">
                    <span className="bg-[#43A724] text-white px-3 py-1 rounded-full text-xs font-semibold">
                        Trending
                    </span>
                    Explore Internship Opportunities
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight">
                    Your Dream Internship
                    <br />
                    is Just One <span className="text-[#43A724]">Click Away!</span>
                </h2>
                <p className="text-gray-600 text-base md:text-lg mt-4 max-w-2xl mx-auto">
                    Choose from 10+ in-demand tech tracks and start building real-world skills
                    today.
                </p>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {data.map((item, idx) => <Card key={idx} {...item} />)}
            </div>
        </section>
    );
};