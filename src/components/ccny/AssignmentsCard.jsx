import Card from "../Card";

function AssignmentsCard() {

  const assignments = [

    {
      title: "Research Paper",
      due: "Week 3",
      status: "Pending",
    },

    {
      title: "Studio Model",
      due: "Week 5",
      status: "Pending",
    },

    {
      title: "Presentation",
      due: "Week 6",
      status: "Planned",
    },

    {
      title: "Rendering",
      due: "Week 7",
      status: "Planned",
    },

    {
      title: "Site Visit",
      due: "TBD",
      status: "Upcoming",
    },

  ];

  return (

    <Card

      title="Assignments"

      value={assignments.length}

    >

      {assignments.map(item => (

        <div

          key={item.title}

          className="tile-row"

        >

          <span>

            {item.title}

          </span>

          <strong>

            {item.status}

          </strong>

        </div>

      ))}

      <div className="tile-row">

        <span>Completed</span>

        <strong>0 / {assignments.length}</strong>

      </div>

    </Card>

  );

}

export default AssignmentsCard;