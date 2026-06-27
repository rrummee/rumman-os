import { useNavigate, useLocation } from "react-router-dom";

function BottomNav() {

  const navigate = useNavigate();
  const location = useLocation();

  function isActive(path) {
    return location.pathname === path;
  }

  return (

    <div className="bottom-nav">

      <button
        className={isActive("/") ? "active-nav" : ""}
        onClick={() => navigate("/")}
      >
        🏠
      </button>

      <button
        className={isActive("/health") ? "active-nav" : ""}
        onClick={() => navigate("/health")}
      >
        ❤️
      </button>

      <button
        className={isActive("/ccny") ? "active-nav" : ""}
        onClick={() => navigate("/ccny")}
      >
        🎓
      </button>

      <button
        className={isActive("/work") ? "active-nav" : ""}
        onClick={() => navigate("/work")}
      >
        💼
      </button>

      <button
        className={isActive("/settings") ? "active-nav" : ""}
        onClick={() => navigate("/settings")}
      >
        ⚙️
      </button>

    </div>

  );

}

export default BottomNav;