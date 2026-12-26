import { IconPlugX } from "@tabler/icons-react";
import PageHeader from "../../components/PageHeader";
import ServiceNotAvailable from "../../pages/errors/ServiceNotAvailable";

export default function Plugins() {
  return (
    <div className="w-full">
      {/* Header */}
      {/* <PageHeader
        head={"Manage Plugins"}
        subhead={"Manage plugins for your stores"}
        icon={<IconPlugX size={24} stroke={2} />}
      />

      <h1>I'm Dashboard Page</h1> */}
      <ServiceNotAvailable />
    </div>
  );
}
