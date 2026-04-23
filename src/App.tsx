import { useEffect, useState } from "react";
import type { FormErrors } from "./types/formErrors";
import { userForm, type Form } from "./schemas/form";
import type { Applicant } from "./types/applicants";
import ApplicantForm from "./components/ApplicantForm";
import ApplicantList from "./components/ApplicantList";
import Controls from "./components/Controls";
import ".//App.css";

export default function App() {
  const initialFormData: Form = {
    username: "",
    email: "",
    phone: "",
  };

  const [formData, setFormData] = useState<Form>(initialFormData);

  const [applicants, setApplicants] = useState<Applicant[]>(() => {
    const savedApplicants = localStorage.getItem("applicants");
    if (savedApplicants) {
      return JSON.parse(savedApplicants);
    }
    return [];
  });

  const [searchApplicants, setSearchApplicants] = useState<string>("");

  const [statusFilter, setStatusFilter] = useState<string>("All");

  const clearSearchApplicants = searchApplicants.trim().toLowerCase();

  const filteredSearchApplicants =
    clearSearchApplicants.length > 0
      ? applicants.filter((item) =>
          item.username.toLowerCase().includes(clearSearchApplicants),
        )
      : applicants.filter((item) =>
          statusFilter === "All" ? true : item.status === statusFilter,
        );

  const [errors, setErrors] = useState<FormErrors>({
    username: "",
    email: "",
    phone: "",
  });

  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem("applicants", JSON.stringify(applicants));
  }, [applicants]);

  return (
    <div className="wrapper">
      <div className="app">
        <h1>Applicant Tracker</h1>
        <ApplicantForm
          formData={formData}
          setFormData={setFormData}
          editingId={editingId}
          onSubmit={() => {
            const result = userForm.safeParse(formData);

            if (!result.success) {
              const newErrors = {
                username: "",
                email: "",
                phone: "",
              };

              result.error.issues.forEach((issue) => {
                const field = issue.path[0];
                if (
                  field === "username" ||
                  field === "email" ||
                  field === "phone"
                )
                  newErrors[field] = issue.message;
              });
              setErrors(newErrors);
              return;
            }
            setErrors({
              username: "",
              email: "",
              phone: "",
            });

            if (editingId === null) {
              setApplicants([
                ...applicants,
                { ...result.data, id: Date.now(), status: "Applied" },
              ]);
            } else {
              applicants.map((applicant) => {
                return applicant.id === editingId
                  ? { ...applicant, ...result.data }
                  : applicant;
              });
            }
            setEditingId(null);
            setFormData(initialFormData);
          }}
          errors={errors}
        />
        <Controls
          setSearchApplicants={setSearchApplicants}
          setStatusFilter={setStatusFilter}
        />{" "}
        <ApplicantList
          applicants={applicants}
          setApplicants={setApplicants}
          filteredSearchApplicants={filteredSearchApplicants}
          onEdit={(aplicant) => {
            setFormData({
              username: aplicant.username,
              email: aplicant.email,
              phone: aplicant.phone,
            });
            setEditingId(aplicant.id);
          }}
        />
      </div>
    </div>
  );
}
