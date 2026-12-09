import PageHeader from "../../../components/PageHeader";
import { IconPhotoVideo } from "@tabler/icons-react";
import ManageBanner from "./ManageBanner";
import ManageReel from "./ManageReel";

export default function ManageMedia() {
  return (
    <div className="w-full">
      <PageHeader
        head={"Manage Media"}
        subhead={"Manage banners and reels for your store"}
        icon={<IconPhotoVideo size={24} stroke={2} />}
      />

      <ManageBanner />
      <ManageReel />
    </div>
  );
}