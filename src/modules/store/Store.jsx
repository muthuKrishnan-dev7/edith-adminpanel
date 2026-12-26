import PageHeader from "../../components/PageHeader";
import { IconBuildingStore } from "@tabler/icons-react";
import ServiceNotAvailable from "../../pages/errors/ServiceNotAvailable";

export default function Store() {
  return (
    <div className="w-full">
      {/* Header */}
      {/* <PageHeader
        head={"Store"}
        subhead={"Manage Your Store"}
        icon={<IconBuildingStore size={24} stroke={2} />}
      />
      <h1>Hello I'm the Store</h1> */}
      <ServiceNotAvailable />
    </div>
  );
}
