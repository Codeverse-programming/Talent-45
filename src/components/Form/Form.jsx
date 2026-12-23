import { useState } from "react";
import { Search, MapPin, ChevronDown, ArrowRight } from "lucide-react";

const Form = () => {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [showOptions, setShowOptions] = useState(false);

  const employmentTypes = [
    "All Employment Types",
    "Full-time",
    "Part-time",
    "Contract",
    "Remote",
    "Internship",
  ];

  const [employmentType, setEmploymentType] = useState(
    "Location or employment type"
  );

  const handleSearch = (e) => {
    e.preventDefault();

    console.log({
      keyword,
      location,
      employmentType,
    });
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg sm:flex-row"
    >
      {/* Search input */}
      <div className="flex min-w-0 flex-1 items-center gap-3 px-5 py-4">
        <Search className="h-6 w-6 shrink-0 text-slate-800" />

        <input
          type="text"
          placeholder="Search jobs, skills or job titles..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="w-full min-w-0 bg-transparent text-sm text-slate-800 font-semibold-font outline-none placeholder:text-slate-500"
        />
      </div>

      {/* Location / Employment type */}
      <div className="relative flex min-w-0 flex-1 items-center border-t border-gray-200 px-5 py-4 sm:border-l sm:border-t-0">
        <MapPin className="mr-3 h-6 w-6 shrink-0 text-slate-800" />

        <input
          type="text"
          placeholder="Location or employment type"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full min-w-0 bg-transparent text-sm text-slate-800 outline-none font-semibold-font placeholder:text-slate-600"
        />

        <button
          type="button"
          onClick={() => setShowOptions(!showOptions)}
          className="ml-2 shrink-0"
          aria-label="Select employment type"
        >
          <ChevronDown className="h-5 w-5 text-slate-700" />
        </button>

        {showOptions && (
          <div className="absolute left-0 top-full z-20 mt-2 w-full rounded-lg border border-gray-200 bg-white p-2 shadow-xl">
            {employmentTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setEmploymentType(type);
                  setShowOptions(false);
                }}
                className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-yellow-50"
              >
                {type}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Find Jobs button */}
      <button
        type="submit"
        className="flex shrink-0 items-center justify-center gap-3 bg-[#F5B82E] px-8 py-4 font-semibold font-semibold-font text-slate-900 transition-colors hover:bg-[#E5A817]"
      >
        <span>Find Jobs</span>
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
};

export default Form;
