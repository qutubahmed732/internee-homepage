import { FiUploadCloud, FiUserCheck } from "react-icons/fi";
import { HiOutlineChevronRight } from "react-icons/hi";
import { LuDollarSign, LuHandshake  } from "react-icons/lu";

export default function InstructorPortal() {

  return (
    <section>
      <div className="bg-white font-urbanist">

        <div className="py-20 md:py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium">
                Instructor Portal
              </div>
              <h1 className="text-3xl md:text-5xl font-semibold text-black mt-5 mb-4">
                Tech Instructor or Content Creator?
              </h1>
              <p className="text-gray-600 text-base md:text-lg mb-6">
                Create in your native language, reach more learners, and earn from your
                expertise with internee.pk.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a
                  href="https://learn.internee.pk/"
                  className="bg-[#43A724] hover:bg-[#30781a] text-white text-base md:text-lg font-semibold px-8 py-3 rounded-full transition-all duration-300"
                >
                  Start Teaching Today
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-gray-200 p-6 md:p-8 bg-white">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-gray-100 p-4 bg-gray-50">
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Upload Content
                    </p>
                    <p className="text-lg font-semibold text-gray-900">
                      Tutorials &amp; Projects
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-100 p-4 bg-gray-50">
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Earn Income
                    </p>
                    <p className="text-lg font-semibold text-gray-900">
                      Transparent Payouts
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-100 p-4 bg-gray-50">
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Grow Profile
                    </p>
                    <p className="text-lg font-semibold text-gray-900">
                      Verified Reviews
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-100 p-4 bg-gray-50">
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Reach Learners
                    </p>
                    <p className="text-lg font-semibold text-gray-900">
                      Global Community
                    </p>
                  </div>
                </div>
                <div className="mt-5 h-px bg-gray-200" />
                <div className="mt-5 text-sm text-gray-600">
                  Join a growing community of instructors sharing practical,
                  industry‑ready content.
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* text-[#43A724] w-8 h-8 */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-gray-200 flex flex-col h-full">
              <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center mb-5">
                <FiUploadCloud className="text-[#43A724] w-8 h-8" />
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-black mb-2">
                Upload Tutorials &amp; Exercises
              </h2>
              <p className="text-black mb-4">
                Use <strong>internee.pk</strong> to share tutorials, exercises, and
                projects. Help others learn while you grow with{" "}
                <strong>virtual internships</strong> that reward your skills.
              </p>
              <a
                href="https://learn.internee.pk/"
                className="inline-flex items-center text-[#43A724] font-medium hover:text-green-700"
              >
                Learn more{" "}
                <HiOutlineChevronRight className="h-4 w-4 ml-1" />
              </a>
            </div>
            <div className="bg-white rounded-2xl p-7 border border-gray-200 flex flex-col h-full">
              <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center mb-5">
                <LuDollarSign className="text-[#43A724] w-8 h-8" />
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-black mb-2">
                Earn from Your Expertise
              </h2>
              <p className="text-black mb-4">
                Internee.pk offers <strong>virtual internships in Pakistan</strong>{" "}
                where tech creators and instructors can earn passive income by sharing
                their knowledge.
              </p>
              <a
                href="https://learn.internee.pk/"
                className="inline-flex items-center text-[#43A724] font-medium hover:text-green-700"
              >
                Learn more{" "}
                <HiOutlineChevronRight className="h-4 w-4 ml-1" />
              </a>
            </div>
            <div className="bg-white rounded-2xl p-7 border border-gray-200 flex flex-col h-full">
              <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center mb-5">
                <FiUserCheck className="text-[#43A724] w-8 h-8" />
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-black mb-2">
                Build Your Instructor Profile
              </h2>
              <p className="text-black mb-4">
                Become a trusted voice on <strong>internee.pk</strong>. Our{" "}
                <strong>virtual internship</strong> ecosystem helps you build your
                personal brand in the online learning space.
              </p>
              <a
                href="https://learn.internee.pk/"
                className="inline-flex items-center text-[#43A724] font-medium hover:text-green-700"
              >
                Learn more{" "}
                <HiOutlineChevronRight className="h-4 w-4 ml-1" />
              </a>
            </div>
            <div className="bg-white rounded-2xl p-7 border border-gray-200 flex flex-col h-full">
              <div className="h-12 w-12 bg-[#f1f8f4] rounded-xl flex items-center justify-center mb-5">
                <LuHandshake className="text-[#43A724] w-8 h-8" />
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-black mb-2">
                Fair Revenue Sharing
              </h2>
              <p className="text-black mb-4">
                We keep it transparent. Join <strong>internee.pk</strong> and benefit
                from a fair model that pays you well — all while gaining experience in{" "}
                <strong>virtual internships</strong>.
              </p>
              <a
                href="https://learn.internee.pk/"
                className="inline-flex items-center text-[#43A724] font-medium hover:text-green-700"
              >
                Learn more{" "}
                <HiOutlineChevronRight className="h-4 w-4 ml-1" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}