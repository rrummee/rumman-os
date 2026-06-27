import { useNavigate } from "react-router-dom";

function Card({
  emoji,
  title,
  text,
  link,
}) {

  const navigate = useNavigate();

  return (

    <div
      className="card"
      onClick={() => navigate(link)}
    >

      <div className="emoji">
        {emoji}
      </div>

      <h3>{title}</h3>

      {Array.isArray(text) ? (

        text.map((line, index) => (

          <p key={index}>
            {line}
          </p>

        ))

      ) : (

        <p>{text}</p>

      )}

    </div>

  );

}

export default Card;