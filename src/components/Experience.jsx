import React from "react";

const Experience = () => {
  return (
    <div
      id="experience"
      className="flex min-h-screen w-full flex-col items-center justify-center gap-20 p-14 md:p-20 lg: p-36"
    >
      <h1 className="text-center text-5xl font-light">Experience</h1>
      <div className="flex flex-wrap gap-0 md:flex-nowrap md:gap-10">
        <div className="flex-1">
          <div className="relative space-y-1 border-l-2 p-8 text-left">
            <h3 className="text-xl font-semibold md:text-2xl">Experience 1</h3>
            <p className="font-light text-lg text-gray-600">Urban Air Trampoline and Adventure Park | Frederick, MD | November 2026 - Present</p>
            <p className="text-md text-gray-600">
               <ul className="list-disc space-y-2 pl-5 text-md text-gray-600">
              <li>
                Developed automated email communication workflows using Activepieces and Microsoft Outlook to streamline customer outreach for approximately 50 weekly party bookings.
              </li>
              <li>
                Created automated processes to filter and extract customer booking information from spreadsheets and populate predefined email templates with relevant details.
              </li>
              <li>
                Integrated Activepieces with Outlook to automate personalized email delivery, reducing repetitive manual tasks and improving communication efficiency.
              </li>
               <li>
               Designed and implemented workflow automation solutions to improve operational efficiency and streamline reservation related communications.
              </li>
            </ul>
            </p>
            <span className="absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-[#1E293B]"></span>
          </div>
        </div>
        <div className="flex-1">
          <div className="relative space-y-1 border-l-2 p-8 text-left">
            <h3 className="text-xl font-semibold md:text-2xl">
              Teaching Assistant
            </h3>
            <p className="font-light text-lg text-gray-600">
              Kumon | Frederick, MD | July 2020 – October 2020
            </p>
            <ul className="list-disc space-y-2 pl-5 text-md text-gray-600">
              <li>
                Graded students' math and reading worksheets, checking accuracy
                and tracking academic progress.
              </li>
              <li>
                Sorted and organized student assignments and instructional
                materials to support daily classroom operations.
              </li>
              <li>
                Assisted instructors with student learning activities and
                maintained an organized, structured learning environment.
              </li>
            </ul>
            <span className="absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-[#1E293B]"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
