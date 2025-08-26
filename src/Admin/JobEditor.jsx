import React, { useEffect, useState } from "react";
import axios from "axios";

const JobEditor = () => {
  const [formData, setFormData] = useState({ jobs: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  document.title = "Admin Panel - Job Editor";

  // Fetch job data on mount
  useEffect(() => {
    const fetchJobData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/jobs");

        const data = response.data;

        // ✅ FIXED: Access nested jobs
        const jobList =
          Array.isArray(data.jobs) &&
          data.jobs.length > 0 &&
          Array.isArray(data.jobs[0].jobs)
            ? data.jobs[0].jobs
            : [];

        if (jobList.length > 0) {
          const jobs = jobList.map((job) => ({
            id: job.id || "",
            title: job.title || "",
            company: job.company || "",
            location: job.location || "",
            salary: job.salary || "",
            type: job.type || "",
          }));
          setFormData({ jobs });
        } else {
          setError("No job data found.");
        }
      } catch (error) {
        console.error("Failed to fetch job data:", error);
        setError(`Failed to fetch data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchJobData();
  }, []);

  const handleJobChange = (index, key, value) => {
    const updatedJobs = [...formData.jobs];
    updatedJobs[index][key] = value;
    setFormData({ jobs: updatedJobs });
  };

  const addJob = () => {
    setFormData({
      jobs: [
        ...formData.jobs,
        {
          id: formData.jobs.length + 1,
          title: "",
          company: "",
          location: "",
          salary: "",
          type: "",
        },
      ],
    });
  };

  const removeJob = (index) => {
    const updatedJobs = [...formData.jobs];
    updatedJobs.splice(index, 1);
    setFormData({ jobs: updatedJobs });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        "http://localhost:3000/jobs-update",
        formData.jobs
      );
      console.log("Update response:", response);
      alert("Jobs updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update jobs.");
    }
  };

  if (loading)
    return <p className="text-center text-gray-600 py-8">Loading...</p>;
  if (error)
    return <p className="text-center text-red-600 py-8">Error: {error}</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">Job Editor</h2>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Job Listings:
          </label>
          {formData.jobs.map((job, index) => (
            <div
              key={job.id || index}
              className="flex flex-col mb-4 space-y-2 border-b pb-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={job.title}
                  onChange={(e) =>
                    handleJobChange(index, "title", e.target.value)
                  }
                  placeholder="Job Title"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={job.company}
                  onChange={(e) =>
                    handleJobChange(index, "company", e.target.value)
                  }
                  placeholder="Company"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={job.location}
                  onChange={(e) =>
                    handleJobChange(index, "location", e.target.value)
                  }
                  placeholder="Location"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={job.salary}
                  onChange={(e) =>
                    handleJobChange(index, "salary", e.target.value)
                  }
                  placeholder="Salary"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={job.type}
                  onChange={(e) =>
                    handleJobChange(index, "type", e.target.value)
                  }
                  placeholder="Job Type"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <button
                type="button"
                onClick={() => removeJob(index)}
                className="bg-red-600 text-white text-sm px-3 py-2 rounded-md cursor-pointer hover:bg-red-700 transition duration-200"
              >
                Remove Job
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addJob}
            className="cursor-pointer text-sm px-4 py-1 bg-gray-200/30 text-gray-800 border border-gray-300/30 rounded-md backdrop-blur-md hover:bg-gray-300/40 transition duration-200 shadow"
          >
            Add Job
          </button>
        </div>

        <button
          type="submit"
          className="cursor-pointer px-6 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition duration-200"
        >
          Update Jobs
        </button>
      </form>
    </div>
  );
};

export default JobEditor;
