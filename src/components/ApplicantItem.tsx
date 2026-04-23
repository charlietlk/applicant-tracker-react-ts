import type { Applicant } from "../types/applicants";
import type { Dispatch, SetStateAction } from "react";
import "./ApplicantItem.css";

export default function ApplicantItem({
  applicants,
  setApplicants,
  applicant,
  onEdit,
}: {
  applicants: Applicant[];
  setApplicants: Dispatch<SetStateAction<Applicant[]>>;
  applicant: Applicant;
  onEdit: (aplicant: Applicant) => void;
}) {
  return (
    <li className="li">
      <div>
        Name: <b>{applicant.username}</b>
        Email: <b>{applicant.email}</b>
        Phone: <b>{applicant.phone}</b>
        Status: <b style={{ color: "#4fd1c5" }}>{applicant.status}</b>
      </div>
      <div className="li-actions">
        <button
          className="status-button"
          type="button"
          onClick={() => {
            setApplicants(
              applicants.map((item) => {
                return item.id !== applicant.id
                  ? item
                  : item.status === "Applied"
                    ? { ...item, status: "Interviewing" }
                    : item.status === "Interviewing"
                      ? { ...item, status: "Accepted" }
                      : item.status === "Accepted"
                        ? { ...item, status: "Rejected" }
                        : { ...item, status: "Applied" };
              }),
            );
          }}
        >
          Status
        </button>
        <button
          className="edit-button"
          type="button"
          onClick={() => onEdit(applicant)}
        >
          Edit
        </button>
        <button
          className="delete-button"
          type="button"
          onClick={() => {
            setApplicants(
              applicants.filter((item) => {
                return item.id !== applicant.id;
              }),
            );
          }}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
