import Layout from "../components/Layout";
import Card from "../components/Card";
import EditField from "../components/EditField";

import {

  Building2,

  BriefcaseBusiness,

  Calendar,

  Clock,

  Users,

  PencilRuler,

  Target,

  TrendingUp,

} from "lucide-react";

function Work(){

  return(

    <Layout

      title="Work"

      subtitle="Interior Cafe Studio"

    >

      <Card

        title="Projects"

        value="Active"

        accent="#F59E0B"

      >

        <EditField

          label="Project"

          value="Opal Hotel"

          onSave={()=>{}}

        />

        <EditField

          label="Status"

          value="Active"

          onSave={()=>{}}

        />

        <EditField

          label="Deadline"

          value="Next Week"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Building2 size={14}/>

            Client

          </span>

          <strong>

            Ongoing

          </strong>

        </div>

      </Card>

      <Card

        title="Today's Work"

        value="4 Tasks"

        accent="#22C55E"

      >

        <EditField

          label="Priority"

          value="High"

          onSave={()=>{}}

        />

        <EditField

          label="Meeting"

          value="2"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Users size={14}/>

            Clients

          </span>

          <strong>

            2

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Calendar size={14}/>

            Schedule

          </span>

          <strong>

            Busy

          </strong>

        </div>

      </Card>

      <Card

        title="Career"

        value="Architect"

        accent="#3B82F6"

      >

        <EditField

          label="Role"

          value="Principal Architect"

          onSave={()=>{}}

        />

        <EditField

          label="Experience"

          value="12 Years"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <TrendingUp size={14}/>

            Goal

          </span>

          <strong>

            USA Architect

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Target size={14}/>

            License

          </span>

          <strong>

            NCARB

          </strong>

        </div>

      </Card>

      <Card

        title="Learning"

        value="Revit"

        accent="#8B5CF6"

      >

        <EditField

          label="Current Topic"

          value="Families"

          onSave={()=>{}}

        />

        <EditField

          label="Progress"

          value="35%"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Clock size={14}/>

            Practice

          </span>

          <strong>

            Daily

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <PencilRuler size={14}/>

            Goal

          </span>

          <strong>

            BIM Expert

          </strong>

        </div>

      </Card>

    </Layout>

  );

}

export default Work;