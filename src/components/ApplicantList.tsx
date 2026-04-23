import type { Applicant } from "../types/applicants";
import type { Dispatch, SetStateAction } from "react";
import ApplicantItem from "../components/ApplicantItem";
import "./ApplicantList.css";

export default function ApplicantList({
  applicants,
  setApplicants,
  filteredSearchApplicants,
  onEdit,
}: {
  applicants: Applicant[];
  setApplicants: Dispatch<SetStateAction<Applicant[]>>;
  filteredSearchApplicants: Applicant[];
  onEdit: (aplicant: Applicant) => void;
}) {
  return (
    <ul>
      {filteredSearchApplicants.map((value) => {
        return (
          <ApplicantItem
            key={value.id}
            applicants={applicants}
            setApplicants={setApplicants}
            applicant={value}
            onEdit={onEdit}
          />
        );
      })}
    </ul>
  );
}
