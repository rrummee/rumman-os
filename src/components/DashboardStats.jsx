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

      className="dashboard-tile fade-in"

      style={{

        textDecoration:"none",

        color:accent,

      }}

    >

      <div className="card-header">

        <div

          className="tile-icon-wrapper"

          style={{

            background:`${accent}18`,

          }}

        >

          <Icon

            size={28}

            color={accent}

          />

        </div>

        <div>

          <h3>

            {title}

          </h3>

          <div className="tile-subtitle">

            {subtitle}

          </div>

        </div>

      </div>

      <div

        className="tile-value"

        style={{

          color:"white",

        }}

      >

        {value}

      </div>

      <div className="tile-details">

        {

          details.map(item=>(

            <div

              key={item.label}

              className="tile-row"

            >

              <span>

                {item.label}

              </span>

              <strong>

                {item.value}

              </strong>

            </div>

          ))

        }

      </div>

      <div className="tile-status">

        <div

          className="status-dot"

          style={{

            background:accent,

            color:accent,

          }}

        />

        <span

          style={{

            color:"white",

          }}

        >

          {status}

        </span>

      </div>

    </Link>

  );

}

export default DashboardTile;