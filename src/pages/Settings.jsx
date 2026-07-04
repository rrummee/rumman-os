import Layout from "../components/Layout";
import Card from "../components/Card";
import EditField from "../components/EditField";

import {

  Moon,

  Database,

  Download,

  Bell,

  Shield,

  Smartphone,

  Cloud,

  Bot,

  Info,

  Settings as SettingsIcon,

} from "lucide-react";

function Settings(){

  return(

    <Layout

      title="Settings"

      subtitle="Rumman OS"

    >

      <Card

        title="Application"

        value="v1.0.0"

        accent="#8B5CF6"

      >

        <EditField

          label="App Name"

          value="Rumman OS"

          onSave={()=>{}}

        />

        <EditField

          label="Theme"

          value="Dark"

          onSave={()=>{}}

        />

        <EditField

          label="Version"

          value="1.0.0"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Info size={14}/>

            Build

          </span>

          <strong>

            Stable

          </strong>

        </div>

      </Card>

      <Card

        title="Storage"

        value="Local"

        accent="#06B6D4"

      >

        <EditField

          label="Auto Save"

          value="Enabled"

          onSave={()=>{}}

        />

        <EditField

          label="Backup"

          value="Manual"

          onSave={()=>{}}

        />

        <EditField

          label="Cloud Sync"

          value="Coming Soon"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Database size={14}/>

            Database

          </span>

          <strong>

            LocalStorage

          </strong>

        </div>

      </Card>

      <Card

        title="Notifications"

        value="Enabled"

        accent="#22C55E"

      >

        <EditField

          label="Reminder"

          value="On"

          onSave={()=>{}}

        />

        <EditField

          label="Push"

          value="On"

          onSave={()=>{}}

        />

        <EditField

          label="Sound"

          value="Default"

          onSave={()=>{}}

        />

        <div className="tile-row">

          <span>

            <Bell size={14}/>

            Status

          </span>

          <strong>

            Active

          </strong>

        </div>

      </Card>

      <Card

        title="Future"

        value="Version 2"

        accent="#F59E0B"

      >

        <div className="tile-row">

          <span>

            <Bot size={14}/>

            AI Assistant

          </span>

          <strong>

            Planned

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Cloud size={14}/>

            Cloud Sync

          </span>

          <strong>

            Planned

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <Download size={14}/>

            Export PDF

          </span>

          <strong>

            Planned

          </strong>

        </div>

        <div className="tile-row">

          <span>

            <SettingsIcon size={14}/>

            Version 2.0

          </span>

          <strong>

            Roadmap

          </strong>

        </div>

      </Card>

    </Layout>

  );

}

export default Settings;