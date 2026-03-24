const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("it-IT", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

//! WIP --> MAYBE
const getHeaderColor = (id) => {
  const colors = [
    "primary",
    "success",
    "danger",
    "warning",
    "info",
    "secondary",
    "dark",
  ];

  const index = id % colors.length;
  return `bg-${colors[index]}`;
};

export { formatDate, getHeaderColor };
