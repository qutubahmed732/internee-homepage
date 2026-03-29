import { LuBrain, LuPenTool, LuBookOpen, LuUsers, LuLightbulb, LuSparkles } from "react-icons/lu";

export default function AICareer() {

  return (
    <section>
      <div className="bg-white font-urbanist">
        <div className="py-16 md:py-20 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">

            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center bg-gray-100 text-gray-600 px-4 py-2 rounded-full mb-5 text-sm font-medium">
                  {/* w-5 h-5 mr-2 */}
                  <LuBrain className="w-5 h-5 mr-2" />
                  Your AI Career Journey
                </div>
                <h1 className="text-3xl md:text-5xl font-semibold text-black mb-4 leading-tight">
                  Master the AI Career Path
                </h1>
                <p className="text-base md:text-lg text-gray-600 mb-7">
                  Looking to kickstart your career in the AI industry? Our AI Career Coach
                  platform offers expert guidance in resume building, cover letter creation,
                  interview preparation, quizzes, and industry insights—all designed to help
                  you land your dream job in Artificial Intelligence.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://learn.internee.pk/"
                    className="bg-[#43A724] hover:bg-[#30781a] text-white text-sm md:text-base font-semibold px-7 py-3 rounded-full transition-all duration-300"
                  >
                    Start Teaching Today
                  </a>
                  <button className="bg-white border border-gray-200 text-[#43A724] hover:bg-gray-50 text-sm md:text-base font-semibold px-7 py-3 rounded-full transition-all duration-300">
                    Explore Tools
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-gray-200 p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                      <div className="flex items-center gap-3">
                        {/* text-[#43A724] w-5 h-5 */}
                        <LuPenTool className="text-[#43A724] w-5 h-5" />
                        <span className="text-sm font-semibold text-gray-700">
                          AI Resume Building
                        </span>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                      <div className="flex items-center gap-3">
                        {/* text-[#43A724] w-5 h-5 */}
                        <LuBookOpen className="text-[#43A724] w-5 h-5" />
                        <span className="text-sm font-semibold text-gray-700">
                          Cover Letter Creation
                        </span>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                      <div className="flex items-center gap-3">
                        {/* text-[#43A724] w-5 h-5 */}
                        <LuUsers className="text-[#43A724] w-5 h-5" />
                        <span className="text-sm font-semibold text-gray-700">
                          Interview Preparation
                        </span>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                      <div className="flex items-center gap-3">
                        {/* text-[#43A724] w-5 h-5 */}
                        <LuLightbulb className="text-[#43A724] w-5 h-5" />
                        <span className="text-sm font-semibold text-gray-700">
                          Industry Insights
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 rounded-2xl bg-[#121212] p-5 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-300">Career Growth</p>
                        <p className="text-xl font-semibold">Personalized Path</p>
                      </div>
                      {/* text-[#43A724] w-6 h-6 */}
                      <LuSparkles className="text-[#43A724] w-6 h-6" />
                    </div>
                    <div className="mt-4 h-2 w-full rounded-full bg-white/10">
                      <div className="h-2 w-2/3 rounded-full bg-[#43A724]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 grid lg:grid-cols-2 gap-8">
              <div className="bg-white p-7 rounded-2xl border border-gray-200">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center">
                    {/* text-[#43A724] w-6 h-6 */}
                    <LuPenTool className="text-[#43A724] w-6 h-6" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-black ml-4">
                    AI Resume Building
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Stand out in the AI job market with our professional resume-building
                  guide. Learn how to highlight your AI skills, experience, and key
                  accomplishments to catch the attention of top employers.
                </p>
              </div>
              <div className="bg-white p-7 rounded-2xl border border-gray-200">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center">
                    <LuBookOpen className="text-[#43A724] w-6 h-6" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-black ml-4">
                    Cover Letter Creation
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Create compelling cover letters that showcase your passion for AI and
                  demonstrate your value to employers. Make a strong first impression that
                  speaks directly to your AI expertise.
                </p>
              </div>
              <div className="bg-white p-7 rounded-2xl border border-gray-200">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center">
                    <LuUsers className="text-[#43A724] w-6 h-6" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-black ml-4">
                    Interview Preparation
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Ace your AI job interviews with confidence through practice questions,
                  interview strategies, and tips for answering technical AI-related queries.
                </p>
              </div>
              <div className="bg-white p-7 rounded-2xl border border-gray-200">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center">
                    <LuLightbulb className="text-[#43A724] w-6 h-6" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-black ml-4">
                    Industry Insights
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Stay ahead of the curve with up-to-date insights on the latest AI trends,
                  market demands, and emerging technologies in the AI industry.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}