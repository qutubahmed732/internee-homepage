import { LuGraduationCap, LuTarget, LuFileText, LuMessageSquare, LuChartNoAxesColumnIncreasing, LuBookOpen } from "react-icons/lu";
import { TbCircleCheck } from "react-icons/tb";
import { FiAward } from "react-icons/fi";
import { FaUserGroup } from "react-icons/fa6";

export default function ProfessionalDevelopment() {

  return (
    <section>
      <div className="bg-white font-urbanist">
        <div className="py-20 md:py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">

            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 text-sm font-medium px-4 py-2 rounded-full mb-5">
                <LuGraduationCap className="w-5 h-5" />
                Professional Development
              </div>
              <h1 className="text-3xl md:text-5xl font-semibold text-black mb-4">
                Launch Your Career with <strong>Internee.pk</strong>
              </h1>
              <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
                Pakistan's innovative platform for career growth and professional
                development. Join our <strong>virtual internships</strong> to gain practical
                experience and kickstart your professional journey.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#43A724]">1000+</div>
                <div className="text-sm md:text-base text-[#121212]">
                  Active Internships
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#43A724]">500+</div>
                <div className="text-sm md:text-base text-[#121212]">Partner Companies</div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#43A724]">10,000+</div>
                <div className="text-sm md:text-base text-[#121212]">Success Stories</div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#43A724]">50+</div>
                <div className="text-sm md:text-base text-[#121212]">Industry Sectors</div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white rounded-2xl border border-gray-200 p-7">
                <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center mb-5">
                  <LuTarget className="text-[#43A724] w-6 h-6" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-black mb-3">
                  Targeted Learning
                </h2>
                <p className="text-gray-600 mb-4">
                  Industry-specific virtual internships designed to build practical skills
                  and experience.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    {/* w-5 h-5 text-[#43A724] mr-3 */}
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    Web Development
                  </li>
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    Digital Marketing
                  </li>
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    UI/UX Design
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-7">
                <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center mb-5">
                  <FaUserGroup className="text-[#43A724] w-6 h-6" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-black mb-3">
                  Mentorship Program
                </h2>
                <p className="text-gray-600 mb-4">
                  Learn directly from industry experts at Internee.pk with guided weekly
                  sessions.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    One-on-One Guidance
                  </li>
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    Project Reviews
                  </li>
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    Career Planning
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-7">
                <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center mb-5">
                  <FiAward className="text-[#43A724] w-6 h-6" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-black mb-3">
                  Certification Track
                </h2>
                <p className="text-gray-600 mb-4">
                  Earn recognized certifications and build a portfolio that employers trust.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    Skill Verification
                  </li>
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    Performance Badges
                  </li>
                  <li className="flex items-center text-gray-700 text-sm md:text-base">
                    <TbCircleCheck className="w-5 h-5 text-[#43A724] mr-3" />
                    Digital Certificates
                  </li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="rounded-2xl border border-gray-200 p-7">
                <h3 className="text-xl font-bold text-black mb-5">Your Learning Journey</h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 text-black p-4 rounded-lg border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">Phase 1: Foundation</h4>
                      <span className="text-sm text-gray-500">75%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-2 bg-[#43A724] rounded-full"
                        style={{ width: "75%" }}
                      />
                    </div>
                  </div>
                  <div className="bg-gray-50 text-black p-4 rounded-lg border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">Phase 2: Practical Skills</h4>
                      <span className="text-sm text-gray-500">60%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-2 bg-[#43A724] rounded-full"
                        style={{ width: "60%" }}
                      />
                    </div>
                  </div>
                  <div className="bg-gray-50 text-black p-4 rounded-lg border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">Phase 3: Industry Projects</h4>
                      <span className="text-sm text-gray-500">85%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-2 bg-[#43A724] rounded-full"
                        style={{ width: "85%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 p-7">
                <h3 className="text-xl font-bold text-black mb-5">Career Resources</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 text-black p-4 rounded-lg flex items-center gap-3 border border-gray-100">
                    <LuFileText className="text-[#43A724] w-5 h-5" />
                    <span className="text-sm font-medium">Resume Templates</span>
                  </div>
                  <div className="bg-gray-50 text-black p-4 rounded-lg flex items-center gap-3 border border-gray-100">
                    <LuMessageSquare className="text-[#43A724] w-5 h-5" />
                    <span className="text-sm font-medium">Mock Interviews</span>
                  </div>
                  <div className="bg-gray-50 text-black p-4 rounded-lg flex items-center gap-3 border border-gray-100">
                    <LuChartNoAxesColumnIncreasing className="text-[#43A724] w-5 h-5" />
                    <span className="text-sm font-medium">Skill Analysis</span>
                  </div>
                  <div className="bg-gray-50 text-black p-4 rounded-lg flex items-center gap-3 border border-gray-100">
                    <LuBookOpen className="text-[#43A724] w-5 h-5" />
                    <span className="text-sm font-medium">Learning Paths</span>
                  </div>
                  <div className="bg-gray-50 text-black p-4 rounded-lg flex items-center gap-3 border border-gray-100">
                    <LuTarget className="text-[#43A724] w-5 h-5" />
                    <span className="text-sm font-medium">Goal Tracking</span>
                  </div>
                  <div className="bg-gray-50 text-black p-4 rounded-lg flex items-center gap-3 border border-gray-100">
                    <FaUserGroup className="text-[#43A724] w-5 h-5" />
                    <span className="text-sm font-medium">Peer Feedback</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}