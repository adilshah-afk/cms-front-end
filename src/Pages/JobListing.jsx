import React, { useState, useEffect } from "react";

const JobListing = () => {
  const [jobsData, setJobsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/jobs")
      .then((response) => response.json())
      .then((data) => {
        setJobsData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching jobs:", error);
        setLoading(false);
      });
  }, []);

  // Extract the jobs array from the nested structure
  const jobs = jobsData?.jobs?.[0]?.jobs || [];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-green-900 text-white py-6">
        <h1 className="text-4xl font-bold text-center">Open Positions</h1>
      </header>
      <div className="container mx-auto px-20 py-8">
        {loading ? (
          <p className="text-center text-gray-600 py-8">Loading jobs...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-5">
            {jobs.length > 0 ? (
              jobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <h3 className="text-xl font-semibold text-green-600 mb-2">
                    {job.title}
                  </h3>
                  <p className="text-gray-700 mb-1">
                    <span className="font-medium">Company:</span> {job.company}
                  </p>
                  <p className="text-gray-700 mb-1">
                    <span className="font-medium">Location:</span>{" "}
                    {job.location}
                  </p>
                  <p className="text-gray-700 mb-1">
                    <span className="font-medium">Salary:</span> {job.salary}
                  </p>
                  <p className="text-gray-700 mb-4">
                    <span className="font-medium">Type:</span> {job.type}
                  </p>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200">
                    Apply Now
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-600 text-center col-span-full">
                No jobs available
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobListing;
