import { useEffect } from "react";
import PageHeader from "../../components/PageHeader";
import { IconDeviceAnalytics } from "@tabler/icons-react";

export default function Dashboard() {
  // useEffect(() => {
  //   localStorage.setItem("isLoggedIn", "false");
  // }, []);    --- > FOR MANUAL LOGOUT AND LOGIN < ---

  return (
    <div className="w-full">
      {/* Header */}
      <PageHeader
        head={"Dashboard"}
        subhead={"Manage your activities guys"}
        icon={<IconDeviceAnalytics size={24} stroke={2} />}
      />

      <h1>I'm Dashboard Page</h1>
    </div>
  );
}
