import { useNavigate } from "react-router-dom";
import BottomNav from "./BottomNav";

function PageLayout({ title, children }) {

  const navigate = useNavigate();

  return (

    <div className="page">

      <div className="page-header">

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Home
        </button>

        <h1>{title}</h1>

      </div>

      <div className="page-content">

        {children}

      </div>

      <BottomNav />

    </div>

  );

}

export default PageLayout;