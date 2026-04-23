import type { Dispatch, SetStateAction } from "react";

export default function Controls({
  setSearchApplicants,
  setStatusFilter,
}: {
  setSearchApplicants: Dispatch<SetStateAction<string>>;
  setStatusFilter: Dispatch<SetStateAction<string>>;
}) {
  return (
    <div>
      <label htmlFor="search" className="search-label">
        Type for search
      </label>
      <div className="search-row">
        <input
          className="search-input"
          type="text"
          id="search"
          onChange={(e) => {
            setSearchApplicants(e.target.value);
          }}
          placeholder="Enter your text"
        />
        <select
          className={"status-select"}
          name="status"
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Applied">Applied</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
    </div>
  );
}
