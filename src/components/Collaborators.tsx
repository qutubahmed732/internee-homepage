
import cloud from "../assets/cloud.png";
import see from "../assets/see.png";
import microsoft from "../assets/microsoft.png";
import itg from "../assets/ITG.png";
import nics from "../assets/nics.png";
import pitb from "../assets/pitb.png";

export default function Collaborators() {

    return (
        <section className="w-full mx-auto text-center py-10 md:py-20">
            <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-wide">
                Collaborated with Trusted Worldwide Partners
            </p>
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-around items-center mt-8 flex-wrap gap-6 md:gap-8">
                <div className="transition-transform hover:scale-105 grayscale hover:grayscale-0">
                    <img src={cloud} className="w-30 h-12.5 md:w-35 md:h-15 object-contain opacity-70 hover:opacity-100 transition-opacity" alt="google cloud" />
                </div>
                <div className="transition-transform hover:scale-105 grayscale hover:grayscale-0">
                    <img src={see} className="w-30 h-12.5 md:w-35 md:h-15 object-contain opacity-70 hover:opacity-100 transition-opacity" alt="see" />
                </div>
                <div className="transition-transform hover:scale-105 grayscale hover:grayscale-0">
                    <img src={microsoft} className="w-30 h-12.5 md:w-35 md:h-15 object-contain opacity-70 hover:opacity-100 transition-opacity" alt="google cloud" />
                </div>
                <div className="transition-transform hover:scale-105 grayscale hover:grayscale-0">
                    <img src={itg} className="w-30 h-12.5 md:w-35 md:h-15 object-contain opacity-70 hover:opacity-100 transition-opacity" alt="google cloud" />
                </div>
                <div className="transition-transform hover:scale-105 grayscale hover:grayscale-0">
                    <img src={nics} className="w-30 h-12.5 md:w-35 md:h-15 object-contain opacity-70 hover:opacity-100 transition-opacity" alt="google cloud" />
                </div>
                <div className="transition-transform hover:scale-105 grayscale hover:grayscale-0">
                    <img src={pitb} className="w-30 h-12.5 md:w-35 md:h-15 object-contain opacity-70 hover:opacity-100 transition-opacity" alt="google cloud" />
                </div>
            </div>
        </section>
    )
}