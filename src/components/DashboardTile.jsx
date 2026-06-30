import { useNavigate } from "react-router-dom";
import colors from "../styles/colors";

function DashboardTile({
  icon: Icon,
  title,
  value,
  subtitle,
  details = [],
  status,
  statusColor = colors.success,
  accent = colors.primary,
  link,
}) {
  const navigate = useNavigate();

  return (
    <div
      className="dashboard-tile"
      onClick={() => link && navigate(link)}
      style={{
        borderTop: `4px solid ${accent}`,
        cursor: link ? "pointer" : "default",
      }}
    >
      <div className="tile-header">

        <div
          className="tile-icon-wrapper"
          style={{
            background: `${accent}20`,
          }}
        >
          <Icon
            size={24}
            color={accent}
            strokeWidth={2.2}
          />
        </div>

        <div>
          <h3>{title}</h3>

          {subtitle && (
            <p className="tile-subtitle">
              {subtitle}
            </p>
          )}
        </div>

      </div>

      {value && (
        <div className="tile-value">
          {value}
        </div>
      )}

      {details.length > 0 && (
        <div className="tile-details">

          {details.map((item, index) => (
            <div
              key={index}
              className="tile-row"
            >
              <span>{item.label}</span>

              <strong>{item.value}</strong>
            </div>
          ))}

        </div>
      )}

      {status && (
        <div className="tile-status">

          <span
            className="status-dot"
            style={{
              background: statusColor,
            }}
          />

          <span>{status}</span>

        </div>
      )}

    </div>
  );
}

export default DashboardTile;