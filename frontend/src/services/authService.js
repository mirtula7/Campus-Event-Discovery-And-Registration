import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";

export async function registerStudent(formData) {
  const response = await axios.post(
    `${API_URL}/api/auth/register`,
    {
      name: formData.name.trim(),
      studentId: formData.studentId.trim(),
      email: formData.email.trim(),
      department: formData.department,
      password: formData.password,
    }
  );

  return response.data;
}

export function getRegistrationErrorMessage(error) {
  if (!error?.response) {
    return "Unable to reach the server. Make sure the backend is running.";
  }

  const status = error.response.status;
  const message = error.response.data?.message;

  if (status === 400) {
    return (
      message ||
      "Please check your information and try again."
    );
  }

  if (status === 409) {
    return (
      message ||
      "Student ID or email already exists."
    );
  }

  if (status >= 500) {
    return "Server error. Please try again later.";
  }

  return message || "Registration failed.";
}