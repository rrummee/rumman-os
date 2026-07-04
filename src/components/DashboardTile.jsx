import { Link } from "react-router-dom";
import "./DashboardTile.css";

function DashboardTile({

  icon: Icon,

  title,

  subtitle,

  value,

  details = [],

  status,

  accent,

  link,

}) {

  return (

    <Link

      to={link}

      className="dashboard-tile"

      style={{

        textDecoration: "none",

        color: "inherit",

        borderTop: `4px solid ${accent}`,

      }}

    >

      <div className="card-header">

        <div

          className="tile-icon-wrapper"

          style={{

            background: `${accent}15`,

            border: `1px solid ${accent}40`,

          }}

        >

          <Icon

            size={24}

            color={accent}

            strokeWidth={2.2}

          />

        </div>

        <div className="card-title">

          <h3>{title}</h3>

          <div className="tile-subtitle">

            {subtitle}

          </div>

        </div>

      </div>

      <div className="tile-value">

        {value}

      </div>

      <div className="tile-details">

        {

          details.map(item => (

            <div

              key={item.label}

              className="tile-row"

            >

              <span>{item.label}</span>

              <strong>{item.value}</strong>

            </div>

          ))

        }

      </div>

      <div className="tile-status">

        <div

          className="status-dot"

          style={{

            background: accent,

          }}

        />

        <span>{status}</span>

      </div>

    </Link>

  );

}

export default DashboardTile;