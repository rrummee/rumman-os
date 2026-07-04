import "./QuickActions.css";

import {

  X,

  CheckSquare,

  NotebookPen,

  Dumbbell,

  Scale,

  Wallet,

} from "lucide-react";

function QuickActions({

  open,

  onClose,

}){

  if(!open) return null;

  const actions=[

    {

      icon:CheckSquare,

      title:"New Task",

    },

    {

      icon:NotebookPen,

      title:"New Note",

    },

    {

      icon:Scale,

      title:"Log Weight",

    },

    {

      icon:Dumbbell,

      title:"Workout",

    },

    {

      icon:Wallet,

      title:"Expense",

    },

  ];

  return(

    <>

      <div

        className="sheet-backdrop"

        onClick={onClose}

      />

      <div className="quick-sheet">

        <div className="sheet-header">

          <h2>

            Quick Actions

          </h2>

          <button

            onClick={onClose}

          >

            <X size={20}/>

          </button>

        </div>

        <div className="quick-grid">

          {

            actions.map(item=>{

              const Icon=item.icon;

              return(

                <button

                  key={item.title}

                  className="quick-card"

                >

                  <Icon size={28}/>

                  <span>

                    {item.title}

                  </span>

                </button>

              );

            })

          }

        </div>

      </div>

    </>

  );

}

export default QuickActions;