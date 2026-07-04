import Layout from "../components/Layout";
import Card from "../components/Card";
import EditField from "../components/EditField";

import { useApp } from "../context/AppContext";

import {

  House,

  CreditCard,

  Car,

  Wallet,

  Shield,

  Flag,

  Building2,

  MapPinned,

} from "lucide-react";

function USALife(){

  const{

    usa,

    setUsa,

  }=useApp();

  return(

    <Layout

      title="USA Life"

      subtitle="Life in New Jersey"

    >

      <Card

        title="Living"

        value={usa.city}

        accent="#3B82F6"

      >

        <EditField

          label="City"

          value={usa.city}

          onSave={value=>

            setUsa({

              ...usa,

              city:value,

            })

          }

        />

        <EditField

          label="State"

          value={usa.state}

          onSave={value=>

            setUsa({

              ...usa,

              state:value,

            })

          }

        />

        <EditField

          label="Apartment"

          value="Searching"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Building2 size={14}/>

            Workplace

          </span>

          <strong>

            Manhattan

          </strong>

        </div>

      </Card>

      <Card

        title="Immigration"

        value={usa.visa}

        accent="#06B6D4"

      >

        <EditField

          label="Visa"

          value={usa.visa}

          onSave={value=>

            setUsa({

              ...usa,

              visa:value,

            })

          }

        />

        <EditField

          label="Next Step"

          value="F-1 COS"

          onSave={()=>{}}

        />

        <EditField

          label="Long Term"

          value="H-1B"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Flag size={14}/>

            Goal

          </span>

          <strong>

            Green Card

          </strong>

        </div>

      </Card>

      <Card

        title="Finance"

        value="Tracking"

        accent="#22C55E"

      >

        <EditField

          label="Checking"

          value="Active"

          onSave={()=>{}}

        />

        <EditField

          label="Credit Card"

          value="Amex Gold"

          onSave={()=>{}}

        />

        <EditField

          label="Budget"

          value="$2,500"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <CreditCard size={14}/>

            Credit Score

          </span>

          <strong>

            Growing

          </strong>

        </div>

      </Card>

      <Card

        title="Life Goals"

        value="USA"

        accent="#F59E0B"

      >

        <EditField

          label="Driver License"

          value="Planned"

          onSave={()=>{}}

        />

        <EditField

          label="Insurance"

          value="Active"

          onSave={()=>{}}

        />

        <EditField

          label="Own Home"

          value="Future"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <House size={14}/>

            Career

          </span>

          <strong>

            Licensed Architect

          </strong>

        </div>

      </Card>

    </Layout>

  );

}

export default USALife;