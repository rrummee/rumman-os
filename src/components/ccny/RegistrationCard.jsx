import Card from "../Card";
import { useApp } from "../../context/AppContext";

function RegistrationCard() {

  const { ccny } = useApp();

  const items = [

    {
      label: "Admission",
      done: ccny.registration.admission,
    },

    {
      label: "I-20",
      done: ccny.registration.i20,
    },

    {
      label: "Visa",
      done: ccny.registration.visa,
    },

    {
      label: "Immunization",
      done: ccny.registration.immunization,
    },

    {
      label: "Orientation",
      done: ccny.registration.orientation,
    },

    {
      label: "Advisement",
      done: ccny.registration.advisement,
    },

    {
      label: "Registered",
      done: ccny.registration.registered,
    },

    {
      label: "Tuition",
      done: ccny.registration.tuition,
    },

  ];

  const completed = items.filter(

    item => item.done

  ).length;

  return (

    <Card

      title="Registration"

      value={`${completed}/${items.length}`}

    >

      {items.map(item => (

        <div

          key={item.label}

          className="tile-row"

        >

          <span>

            {item.label}

          </span>

          <strong>

            {item.done ? "✓" : "⏳"}

          </strong>

        </div>

      ))}

    </Card>

  );

}

export default RegistrationCard;