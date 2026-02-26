export const dateReadable = (value) => {
    if (!value) return "";

    return new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
};


export const formatDateForInput = (date) => {
  if (!date) return ""
  return new Date(date).toISOString().split("T")[0]
}

