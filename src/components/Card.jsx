import "./DashboardTile.css";

function Card({
  title,
  value,
  accent = "#31D4FF",
  children,
}) {
  return (
    <section
      className="dashboard-tile"
      style={{
        borderTop: `4px solid ${accent}`,
      }}
    >
      <div className="card-header">
        <div
          className="tile-icon-wrapper"
          style={{
            background: `${accent}15`,
            border: `1px solid ${accent}35`,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: accent,
              boxShadow: `0 0 18px ${accent}`,
            }}
          />
        </div>

        <div className="card-title">

          <h3>{title}</h3>

        </div>

      </div>

      <div className="tile-value">

        {value}

      </div>

      <div className="tile-details">

        {children}

      </div>

    </section>
  );
}

export default Card;