import { useEffect, useState } from "react";
import "./Notes.css";

function Notes(){

  const[notes,setNotes]=useState([]);

  const[text,setText]=useState("");

  useEffect(()=>{

    const saved=localStorage.getItem("rumman-notes");

    if(saved){

      setNotes(JSON.parse(saved));

    }

  },[]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-notes",

      JSON.stringify(notes)

    );

  },[notes]);

  function addNote(){

    if(!text.trim()) return;

    setNotes([

      {

        id:Date.now(),

        text,

        date:new Date().toLocaleDateString(),

      },

      ...notes,

    ]);

    setText("");

  }

  function deleteNote(id){

    setNotes(

      notes.filter(

        note=>note.id!==id

      )

    );

  }

  return(

    <section className="notes">

      <h2>

        Notes

      </h2>

      <div className="note-input">

        <textarea

          rows={3}

          placeholder="Write something..."

          value={text}

          onChange={e=>setText(e.target.value)}

        />

        <button

          onClick={addNote}

        >

          Save

        </button>

      </div>

      <div className="notes-list">

        {

          notes.map(note=>(

            <article

              key={note.id}

              className="note-card"

            >

              <p>

                {note.text}

              </p>

              <small>

                {note.date}

              </small>

              <button

                onClick={()=>deleteNote(note.id)}

              >

                Delete

              </button>

            </article>

          ))

        }

      </div>

    </section>

  );

}

export default Notes;