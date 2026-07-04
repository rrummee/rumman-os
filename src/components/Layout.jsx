import "./Layout.css";

import TopBar from "./TopBar";
import BottomNav from "./BottomNav";

function Layout({

  title,

  subtitle,

  children,

}) {

  return (

    <div className="layout">

      <TopBar

        title={title}

        subtitle={subtitle}

      />

      <main className="layout-content">

        {children}

      </main>

      <BottomNav />

    </div>

  );

}

export default Layout;