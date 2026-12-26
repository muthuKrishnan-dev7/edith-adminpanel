import { useEffect } from "react";
import PageHeader from "../../components/PageHeader";
import { IconDeviceAnalytics } from "@tabler/icons-react";
import ServiceNotAvailable from "../../pages/errors/ServiceNotAvailable";

export default function Dashboard() {
  return (
    <div className="w-full">
      {/* Header */}
      {/* <PageHeader
        head={"Dashboard"}
        subhead={"Manage your activities guys"}
        icon={<IconDeviceAnalytics size={24} stroke={2} />}
      /> */}

      <ServiceNotAvailable />
    </div>
  );
}
