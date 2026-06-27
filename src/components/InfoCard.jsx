function InfoCard({
  title,
  value,
  onChange,
  placeholder = "",
}) {
  return (
    <div className="info-card">

      <h3>{title}</h3>

      <input
        className="health-input"
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />

    </div>
  );
}

export default InfoCard;