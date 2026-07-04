import "./FloatingActionButton.css";

import { Plus } from "lucide-react";

function FloatingActionButton({

  onClick=()=>{},

}){

  return(

    <button

      className="fab"

      onClick={onClick}

    >

      <Plus

        size={28}

        strokeWidth={2.5}

      />

    </button>

  );

}

export default FloatingActionButton;