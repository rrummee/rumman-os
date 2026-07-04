import { useState } from "react";

function EditField({

  label,

  value,

  onSave,

  type="text",

}){

  const[editing,setEditing]=useState(false);

  const[temp,setTemp]=useState(value);

  function save(){

    onSave(

      type==="number"

      ?Number(temp)

      :temp

    );

    setEditing(false);

  }

  if(editing){

    return(

      <div className="tile-row">

        <span>

          {label}

        </span>

        <div

          style={{

            display:"flex",

            gap:6,

          }}

        >

          <input

            value={temp}

            type={type}

            onChange={e=>

              setTemp(

                e.target.value

              )

            }

            style={{

              width:70,

              background:"#111827",

              color:"white",

              border:"1px solid #334155",

              borderRadius:8,

              padding:"4px 8px",

            }}

          />

          <button

            onClick={save}

          >

            ✓

          </button>

        </div>

      </div>

    );

  }

  return(

    <div

      className="tile-row"

      onClick={()=>setEditing(true)}

      style={{

        cursor:"pointer",

      }}

    >

      <span>

        {label}

      </span>

      <strong>

        {value}

      </strong>

    </div>

  );

}

export default EditField;