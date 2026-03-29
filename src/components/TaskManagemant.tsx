import { IoGitBranch, IoCheckmarkCircleOutline } from "react-icons/io5";
import { GiOpenBook } from "react-icons/gi";
import { LuBriefcase } from "react-icons/lu";
import { HiOutlineCheckBadge } from "react-icons/hi2";
import { HiOutlineChevronRight } from "react-icons/hi";

export default function TaskManagemantPlatform() {

  return (
    <section>
      <div className="bg-[#121212] text-white font-urbanist">
        <div className="py-20 md:py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">

            {/* w-6 h-6 text-[#43A724] */}

            <div className="text-center mb-16">

              <div className="inline-flex items-center bg-white/10 text-[#43A724] px-4 py-2 rounded-full mb-5">
                <IoGitBranch className="w-6 h-6 text-[#43A724]" />
                Task Management Platform
              </div>

              <h1 className="text-3xl md:text-5xl font-semibold text-white mb-5">
                Turn Learning into Proof with
                <br />
                the internee.pk Task Portal
              </h1>

              <p className="text-base md:text-lg text-gray-300 max-w-3xl mx-auto">
                Complete real tasks, get structured feedback, and build a portfolio employers
                trust. Every milestone moves you closer to job-ready.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12">
              <div className="bg-[#171717] rounded-xl p-6 flex items-start gap-4 border border-[#2a2a2a]">
                <div className="p-3 bg-[#0f1a12] rounded-xl">
                  <IoGitBranch className="w-6 h-6 text-[#43A724]" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
                    SDLC Implementation via <strong>internee.pk</strong>
                  </h3>
                  <p className="text-gray-300 text-sm md:text-base">
                    Experience the complete Software Development Life Cycle through
                    structured tasks and milestones, part of our{" "}
                    <strong>virtual internship</strong> offerings.
                  </p>
                </div>
              </div>
              <div className="bg-[#171717] rounded-xl p-6 flex items-start gap-4 border border-[#2a2a2a]">
                <div className="p-3 bg-[#0f1a12] rounded-xl">
                  <GiOpenBook className="w-6 h-6 text-[#43A724]" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
                    Guided Learning Path at <strong>internee.pk</strong>
                  </h3>
                  <p className="text-gray-300 text-sm md:text-base">
                    Follow a structured learning path designed for both beginners and
                    advanced learners as part of our <strong>virtual internship</strong>{" "}
                    curriculum.
                  </p>
                </div>
              </div>
            </div>
            {/* text-[#43A724] w-7 h-7 */}
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12">
              <div className="bg-[#171717] p-7 rounded-2xl border border-[#2a2a2a] hover:border-[#43A724]/40 transition-all duration-300">
                <div className="h-12 w-12 bg-[#0f1a12] rounded-xl flex items-center justify-center mb-5">
                  <LuBriefcase className="text-[#43A724] w-7 h-7" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">
                  Hands-on Industry Projects
                </h3>
                <p className="text-gray-300 mb-5">
                  Practice with real‑world projects that mirror industry workflows. Each
                  task sharpens your skills and strengthens your portfolio.
                </p>
                <ul className="space-y-3 text-sm md:text-base">
                  <li className="flex items-center text-gray-300">
                    <IoCheckmarkCircleOutline className="w-5 h-5 text-[#43A724] mr-3" />
                    Project-based learning
                  </li>
                  <li className="flex items-center text-gray-300">
                    <IoCheckmarkCircleOutline className="w-5 h-5 text-[#43A724] mr-3" />
                    Industry-standard practices
                  </li>
                  <li className="flex items-center text-gray-300">
                    <IoCheckmarkCircleOutline className="w-5 h-5 text-[#43A724] mr-3" />
                    Portfolio building
                  </li>
                </ul>
              </div>
              <div className="bg-[#171717] p-7 rounded-2xl border border-[#2a2a2a] hover:border-[#43A724]/40 transition-all duration-300">
                <div className="h-12 w-12 bg-[#0f1a12] rounded-xl flex items-center justify-center mb-5">
                  <HiOutlineCheckBadge className="text-[#43A724] w-7 h-7" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">
                  Skill Verification System
                </h3>
                <p className="text-gray-300 mb-5">
                  Every completed task adds verified proof to your profile. Track progress
                  and showcase outcomes with confidence.
                </p>
                <ul className="space-y-3 text-sm md:text-base">
                  <li className="flex items-center text-gray-300">
                    <IoCheckmarkCircleOutline className="w-5 h-5 text-[#43A724] mr-3" />
                    Skill verification
                  </li>
                  <li className="flex items-center text-gray-300">
                    <IoCheckmarkCircleOutline className="w-5 h-5 text-[#43A724] mr-3" />
                    Progress tracking
                  </li>
                  <li className="flex items-center text-gray-300">
                    <IoCheckmarkCircleOutline className="w-5 h-5 text-[#43A724] mr-3" />
                    Achievement badges
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center bg-[#171717] rounded-2xl p-10 md:p-12 border border-[#2a2a2a]">
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-5">
                Ready to Build Your Professional Portfolio with <strong>internee.pk</strong>
                ?
              </h2>
              <p className="text-base md:text-lg text-gray-300 mb-7 max-w-2xl mx-auto">
                Join our <strong>virtual internships</strong> and get access to
                industry-standard tasks that will help you build a remarkable portfolio,
                only at <strong>internee.pk</strong>.
              </p>
              <button
                className="bg-[#43A724] hover:bg-[#30781a] font-urbanist text-white text-base md:text-lg font-semibold px-8 py-3 rounded-full inline-flex transition-all duration-300 cursor-pointer"
              >
                Start Your Journey Now <HiOutlineChevronRight className="ml-2 mt-1 h-5 w-5" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}