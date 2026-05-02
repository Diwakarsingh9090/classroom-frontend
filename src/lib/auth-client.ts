import { createAuthClient } from "better-auth/react";
import { BACKEND_BASE_URL, USER_ROLES } from "../constants";

// Remove trailing slash to prevent double slashes
const sanitizedBaseURL = BACKEND_BASE_URL.replace(/\/$/, "");

export const authClient = createAuthClient({
  baseURL: `${sanitizedBaseURL}/auth`,
  user: {
    additionalFields: {
      role: {
        type: USER_ROLES,
        required: true,
        defaultValue: "student",
        input: true,
      },
      department: {
        type: "string",
        required: false,
        input: true,
      },
      imageCldPubId: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },
});