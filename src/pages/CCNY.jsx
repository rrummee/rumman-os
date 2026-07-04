import Layout from "../components/Layout";
import Card from "../components/Card";
import EditField from "../components/EditField";

import { useApp } from "../context/AppContext";

import {

  GraduationCap,

  Calendar,

  BookOpen,

  Wallet,

  Plane,

  FileText,

} from "lucide-react";

function CCNY(){

  const{

    ccny,

    setCcny,

  }=useApp();

  return(

    <Layout

      title="CCNY"

      subtitle="MS Architecture"

    >

      <Card

        title="Admission"

        value={ccny.status}

        accent="#3B82F6"

      >

        <EditField

          label="Status"

          value={ccny.status}

          onSave={value=>

            setCcny({

              ...ccny,

              status:value,

            })

          }

        />

        <EditField

          label="Semester"

          value={ccny.semester}

          onSave={value=>

            setCcny({

              ...ccny,

              semester:value,

            })

          }

        />

        <EditField

          label="Credits"

          value={ccny.credits}

          type="number"

          onSave={value=>

            setCcny({

              ...ccny,

              credits:value,

            })

          }

        />

        <EditField

          label="GPA"

          value={ccny.gpa}

          onSave={value=>

            setCcny({

              ...ccny,

              gpa:value,

            })

          }

        />

      </Card>

      <Card

        title="Immigration"

        value="F-1 COS"

        accent="#06B6D4"

      >

        <div className="tile-row">

          <span>

            <FileText size={14}/>

            I-20

          </span>

          <strong>

            Received

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Plane size={14}/>

            I-539

          </span>

          <strong>

            Preparing

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Calendar size={14}/>

            Start

          </span>

          <strong>

            Aug 2026

          </strong>

        </div>

      </Card>

      <Card

        title="Academic"

        value="Roadmap"

        accent="#22C55E"

      >

        <div className="tile-row">

          <span>

            <GraduationCap size={14}/>

            Degree

          </span>

          <strong>

            MS Arch

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <BookOpen size={14}/>

            Goal GPA

          </span>

          <strong>

            3.80+

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Wallet size={14}/>

            Tuition

          </span>

          <strong>

            $11,460

          </strong>

        </div>

      </Card>

    </Layout>

  );

}

export default CCNY;