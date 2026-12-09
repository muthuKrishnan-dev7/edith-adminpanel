import PageHeader from "../../../components/PageHeader";
import { IconBell } from "@tabler/icons-react";

export default function Notification() {
  return (
    <div className="w-full">
      {/* Header */}
      <PageHeader
        head={"Notifications"}
        subhead={"Look for new notifications"}
        icon={<IconBell size={24} stroke={2} />}
      />

      <h1>I'm Dashboard Page</h1>
    </div>
  );
}
