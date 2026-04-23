import type { Status } from "./status";

export type Applicant = {
  id: number;
  username: string;
  email: string;
  phone: string;
  status: Status;
};
