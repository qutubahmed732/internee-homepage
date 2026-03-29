import { LuBrain, LuChevronRight, LuMessageSquare, LuTarget, LuAward, LuChartNoAxesColumnIncreasing, LuFileText } from "react-icons/lu";

export default function AIMockInterviews() {

  return (
    <section>
      <div className="bg-[#121212] text-white font-urbanist">

        <div className="py-20 md:py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto space-y-16">

            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <div className="inline-flex items-center bg-white/10 text-[#43A724] px-4 py-2 rounded-full mb-6">
                  {/* w-5 h-5 mr-2 */}
                  <LuBrain className="w-5 h-5 mr-2" />
                  AI Mock Interviews
                </div>
                <h1 className="text-3xl md:text-5xl font-semibold text-white mb-5 leading-tight">
                  Ace Your Internship Interviews with AI Practice
                </h1>
                <p className="text-base md:text-lg text-gray-300 mb-8">
                  Get realistic, role‑specific mock interviews for tech, marketing, and
                  business. Receive instant feedback and build confidence before the real
                  interview.
                </p>
                <a
                  className="inline-flex items-center gap-2 bg-[#43A724] hover:bg-[#30781a] font-urbanist text-white text-base md:text-lg font-semibold px-7 py-3 rounded-full transition-all duration-300"
                  href="/sign-in"
                >
                  Apply Now
                  <LuChevronRight className="w-5 h-5" />
                </a>
              </div>
              <div className="md:w-1/2 space-y-6">
                <div className="bg-[#171717] p-6 rounded-2xl border border-[#2a2a2a] flex items-start gap-4">
                  <div className="h-12 w-12 bg-[#0f1a12] rounded-xl flex items-center justify-center shrink-0">
                    {/* text-[#43A724] w-6 h-6 */}
                    <LuMessageSquare className="text-[#43A724] w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white mb-2">
                      Realistic AI Interview Simulations
                    </h2>
                    <p className="text-gray-300">
                      Simulate real interview environments powered by AI. Perfect for
                      students seeking <strong>online internship interview practice</strong>{" "}
                      or job readiness.
                    </p>
                  </div>
                </div>
                <div className="bg-[#171717] p-6 rounded-2xl border border-[#2a2a2a] flex items-start gap-4">
                  <div className="h-12 w-12 bg-[#0f1a12] rounded-xl flex items-center justify-center shrink-0">
                    <LuBrain className="text-[#43A724] w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white mb-2">
                      Smart Feedback with AI
                    </h2>
                    <p className="text-gray-300">
                      Instantly analyze your answers, tone, and relevance. Improve every
                      time with feedback tailored for{" "}
                      <strong>virtual internship candidates</strong>.
                    </p>
                  </div>
                </div>
                <div className="bg-[#171717] p-6 rounded-2xl border border-[#2a2a2a] flex items-start gap-4">
                  <div className="h-12 w-12 bg-[#0f1a12] rounded-xl flex items-center justify-center shrink-0">
                    <LuTarget className="text-[#43A724] w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white mb-2">
                      Role-Based Mock Interviews
                    </h2>
                    <p className="text-gray-300">
                      Practice interviews for <strong>software engineering</strong>,{" "}
                      <strong>product management</strong>, <strong>business</strong>, and{" "}
                      <strong>digital marketing</strong> roles in our{" "}
                      <strong>internee.pk platform</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#171717] p-8 rounded-2xl border border-[#2a2a2a]">
                {/* text-[#43A724] w-8 h-8 mb-4 */}
                <LuAward className="text-[#43A724] w-8 h-8 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Build Real Interview Confidence
                </h3>
                <p className="text-gray-300">
                  Reduce anxiety and increase success rate through repeated AI-based mock
                  interview sessions.
                </p>
              </div>
              <div className="bg-[#171717] p-8 rounded-2xl border border-[#2a2a2a]">
                <LuChartNoAxesColumnIncreasing className="text-[#43A724] w-8 h-8 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Become Job-Ready Fast
                </h3>
                <p className="text-gray-300">
                  Structured interview training that prepares you for real-world scenarios.
                  Perfect for <strong>students applying for internships</strong>.
                </p>
              </div>
              <div className="bg-[#171717] p-8 rounded-2xl border border-[#2a2a2a]">
                <LuFileText className="text-[#43A724] w-8 h-8 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Track Progress with Reports
                </h3>
                <p className="text-gray-300">
                  Access detailed performance reports you can share with mentors and hiring
                  managers.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}