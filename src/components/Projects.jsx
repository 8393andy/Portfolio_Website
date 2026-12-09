import React from "react";

const Projects = () => {
  return (
    <div
      id="projects"
      className="min-h-screen w-full flex flex-col items-center justify-center gap-20 p-10 md:p-16 xl:px-32"
    >
      <h1 className="text-center text-5xl font-light">Projects</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        <div className="text-left space-y-3 border-2 hover:scale-105 transition-all duration-200 cursor-pointer px-8 py-10 border-[#64748B] rounded-lg hover:bg-[#CBD5E1]">
          <h1 className="text-3xl font-semibold">
            Inventory Management Web Application
          </h1>

          <h3 className="text-lg text-gray-700">
            Skills Used: Next.js, Redux Toolkit, Node.js, Prisma, AWS, Tailwind
            CSS
          </h3>

          <ul className="text-sm text-gray-600 list-disc list-outside pl-5 space-y-2">
            <li>
              Developed a full-stack inventory management dashboard using
              Next.js, Node.js, and AWS.
            </li>
            <li>
              Built interactive inventory interfaces using Tailwind CSS and
              Material UI Data Grid to manage and display product data.
            </li>
            <li>
              Used Redux Toolkit and Redux Toolkit Query for application state
              management and API data fetching.
            </li>
            <li>
              Connected the backend to a database using Prisma and deployed
              application components using AWS RDS, EC2, Amplify, API Gateway,
              and S3.
            </li>
          </ul>
        </div>

        <div className="text-left space-y-3 border-2 hover:scale-105 transition-all duration-200 cursor-pointer px-8 py-10 border-[#64748B] rounded-lg hover:bg-[#CBD5E1]">
          <h1 className="text-3xl font-semibold">
            FIFA Player Performance Analysis & Match Outcome Prediction
          </h1>

          <h3 className="text-lg text-gray-700">
            Skills Used: Python (pandas, NumPy, scikit-learn), SQLite, Jupyter
            Notebook, Matplotlib, Seaborn
          </h3>

          <ul className="text-sm text-gray-600 list-disc list-outside pl-5 space-y-2">
            <li>
              Cleaned and preprocessed a Kaggle soccer database (25k+ matches,
              10k+ players) using Python (pandas, SQLite, NumPy).
            </li>
            <li>
              Conducted hypothesis testing (t-tests, Spearman correlation,
              one-way ANOVA with Tukey HSD post-hoc analysis) to identify
              statistically significant relationships between player attributes,
              informing feature selection for downstream models.
            </li>
            <li>
              Built a Random Forest Regressor to predict player overall rating
              and identified reactions, potential, and age as the dominant
              predictive features via impurity-based feature importance.
            </li>
            <li>
              Developed a logistic regression classifier to predict match
              outcomes from aggregated team ratings derived from individual
              player stats, achieving approximately 64% accuracy.
            </li>
          </ul>
        </div>

          <div className="text-left space-y-3 border-2 hover:scale-105 transition-all duration-200 cursor-pointer px-8 py-10 border-[#64748B] rounded-lg hover:bg-[#CBD5E1]">
          <h1 className="text-3xl font-semibold">BitTorrent Client</h1>
          <h3 className="text-lg text-gray-700">Skills Used: Python, TCP/IP, HTTP, BitTorrent Protocol, Bencoding/Bdecoding, Performance Testing, Transmission/qBittorrent</h3>
          <ul className="text-sm text-gray-600 list-disc list-outside pl-5 space-y-2">
            <li>Collaborated in a 4-member team to develop a BitTorrent client from scratch, implementing tracker communication and peer-to-peer file transfers.</li>
            <li>Implemented HTTP tracker communication with support for compact peer response formats to discover peers in the BitTorrent network.</li>
            <li>Developed peer-to-peer file downloading functionality to support downloads from both custom and official BitTorrent clients.</li>
            <li>Conducted interoperability and performance testing against established BitTorrent clients (Transmission/qBittorrent), evaluating download speed and stability against a reference implementation.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Projects;
