const Alert = ({ message, type }) => {
  const bgColor = type === "error" ? "#f8d7da" : "#d4edda";
  const textColor = type === "error" ? "#721c24" : "#155724";

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: textColor,
        padding: "10px",
        borderRadius: "6px",
        marginBottom: "15px",
        textAlign: "center",
      }}
    >
      {message}
    </div>
  );
};

export default Alert;