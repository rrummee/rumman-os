import Card from "../Card";

function HoldsCard() {

  const holds = [

    {

      title: "Immunization",

      status: "Pending",

      color: "#F59E0B",

    },

    {

      title: "International",

      status: "Completed",

      color: "#22C55E",

    },

    {

      title: "Advisement",

      status: "Completed",

      color: "#22C55E",

    },

  ];

  const pending = holds.filter(

    hold => hold.status === "Pending"

  ).length;

  return (

    <Card

      title="Current Holds"

      value={pending === 0 ? "None" : pending}

    >

      {holds.map(hold => (

        <div

          key={hold.title}

          className="tile-row"

        >

          <span>

            {hold.title}

          </span>

          <strong

            style={{

              color: hold.color,

            }}

          >

            {hold.status}

          </strong>

        </div>

      ))}

    </Card>

  );

}

export default HoldsCard;