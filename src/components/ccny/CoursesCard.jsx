import Card from "../Card";

function CoursesCard() {

  const courses = [

    {

      name: "Advanced Studio",

      credits: 6,

      instructor: "TBD",

    },

    {

      name: "Research Workshop",

      credits: 3,

      instructor: "TBD",

    },

    {

      name: "Building Information Modeling",

      credits: 3,

      instructor: "TBD",

    },

    {

      name: "Architectural Lighting",

      credits: 3,

      instructor: "TBD",

    },

  ];

  return (

    <Card

      title="Current Courses"

      value={`${courses.length}`}

    >

      {courses.map(course => (

        <div

          key={course.name}

          className="tile-row"

        >

          <span>

            {course.name}

          </span>

          <strong>

            {course.credits} Cr

          </strong>

        </div>

      ))}

      <div className="tile-row">

        <span>Total Credits</span>

        <strong>

          {courses.reduce(

            (sum, course) => sum + course.credits,

            0

          )} Cr

        </strong>

      </div>

    </Card>

  );

}

export default CoursesCard;