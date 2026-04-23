import { type Form } from "../schemas/form";
import type { Dispatch, SetStateAction } from "react";
import type { FormErrors } from "../types/formErrors";
import "./ApplicantForm.css";

export default function ApplicantForm({
  formData,
  setFormData,
  errors,
  onSubmit,
  editingId,
}: {
  formData: Form;
  setFormData: Dispatch<SetStateAction<Form>>;
  errors: FormErrors;
  onSubmit: () => void;
  editingId: number | null;
}) {
  return (
    <div>
      <label htmlFor="user-name">Name Surname</label>
      <input
        className={`name-input ${errors.username ? "input-error" : ""}`}
        id="user-name"
        type="text"
        value={formData.username}
        onChange={(e) => {
          setFormData({ ...formData, username: e.target.value });
        }}
        placeholder="Enter your name"
      />

      {errors.username && <p className="error-text">{errors.username}</p>}

      <label htmlFor="user-email">Email Adress</label>
      <input
        className={`email-input ${errors.email ? "input-error" : ""}`}
        id="user-email"
        type="email"
        value={formData.email}
        onChange={(e) => {
          setFormData({ ...formData, email: e.target.value });
        }}
        placeholder="Enter your email"
      />

      {errors.email && <p className="error-text">{errors.email}</p>}

      <label htmlFor="user-phone">Phone Number</label>
      <input
        className={`phone-input ${errors.phone ? "input-error" : ""}`}
        id="user-phone"
        type="tel"
        pattern="[0-9]{11}"
        maxLength={11}
        value={formData.phone}
        onChange={(e) => {
          const onlyDigits = e.target.value.replace(/\D/g, "");
          setFormData({ ...formData, phone: onlyDigits });
        }}
        placeholder="Enter your phone number"
      />

      {errors.phone && <p className="error-text">{errors.phone}</p>}

      <button className="submit-button" type="submit" onClick={onSubmit}>
        {editingId !== null ? "Update" : "Submit"}
      </button>
    </div>
  );
}
