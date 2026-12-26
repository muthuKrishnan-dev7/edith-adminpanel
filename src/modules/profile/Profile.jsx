import PageHeader from "../../components/PageHeader";
import { IconUserCircle } from "@tabler/icons-react";
import SellerProfile from "./components/SellerProfile";
import ServiceNotAvailable from "../../pages/errors/ServiceNotAvailable";

export default function Profile() {
  return (
    <div className="w-full">
      {/* Header */}
      {/* <PageHeader
        head={"Profile"}
        subhead={"Manage Your profile"}
        icon={<IconUserCircle size={24} stroke={2} />}
      />

      <SellerProfile /> */}

      <ServiceNotAvailable />
    </div>
  );
}
