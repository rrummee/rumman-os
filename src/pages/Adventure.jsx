import Layout from "../components/Layout";
import Card from "../components/Card";
import EditField from "../components/EditField";

import {

  Mountain,

  Tent,

  Backpack,

  Map,

  Wallet,

  Calendar,

  Footprints,

  Target,

  Compass,

} from "lucide-react";

function Adventure(){

  return(

    <Layout

      title="Adventure"

      subtitle="Travel • Hiking • Camping"

    >

      <Card

        title="Next Trip"

        value="Planning"

        accent="#22C55E"

      >

        <EditField

          label="Destination"

          value="Delaware Water Gap"

          onSave={()=>{}}

        />

        <EditField

          label="Date"

          value="Next Weekend"

          onSave={()=>{}}

        />

        <EditField

          label="Budget"

          value="$150"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Target size={14}/>

            Status

          </span>

          <strong>

            Planning

          </strong>

        </div>

      </Card>

      <Card

        title="Camping"

        value="Ready"

        accent="#06B6D4"

      >

        <EditField

          label="Tent"

          value="Ready"

          onSave={()=>{}}

        />

        <EditField

          label="Sleeping Pad"

          value="Ready"

          onSave={()=>{}}

        />

        <EditField

          label="Power Bank"

          value="Ready"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Tent size={14}/>

            Checklist

          </span>

          <strong>

            85%

          </strong>

        </div>

      </Card>

      <Card

        title="Hiking"

        value="Lifetime"

        accent="#F59E0B"

      >

        <EditField

          label="Nepal Treks"

          value="4"

          onSave={()=>{}}

        />

        <EditField

          label="USA Hikes"

          value="Starting"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Footprints size={14}/>

            Goal

          </span>

          <strong>

            50 Treks

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Mountain size={14}/>

            Dream

          </span>

          <strong>

            Patagonia

          </strong>

        </div>

      </Card>

      <Card

        title="Gear"

        value="Inventory"

        accent="#8B5CF6"

      >

        <EditField

          label="Backpack"

          value="65L"

          onSave={()=>{}}

        />

        <EditField

          label="Shoes"

          value="Hiking"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Compass size={14}/>

            Navigation

          </span>

          <strong>

            Ready

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Map size={14}/>

            Maps

          </span>

          <strong>

            Offline

          </strong>

        </div>

      </Card>

    </Layout>

  );

}

export default Adventure;