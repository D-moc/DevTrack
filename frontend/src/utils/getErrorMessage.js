
export default function getErrorMessage(error) {
  const data = error?.response?.data;

  if (data?.errors?.length) {
    return data.errors
      .map((item) => item.message)
      .join(". ");
  }

  if (data?.message) {
    return data.message;
  }

  if (error?.code === "ECONNABORTED") {
    return "Request timed out. Please try again.";
  }

  if (error?.code === "ERR_NETWORK") {
    return "Unable to connect to the server.";
  }

  return error?.message || "Something went wrong.";
}
