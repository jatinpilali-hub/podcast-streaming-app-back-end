const formatDate = (date) => {
  if (!date) return "";

  const newDate = new Date(date);

  return newDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};

export default formatDate;