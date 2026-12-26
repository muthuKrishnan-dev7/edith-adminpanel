import { api } from "../../../api/axiosClient";

const GetMedia = (placement) => {
  return api.get("/api/v1/admin/media/getmedia", { params: { placement } });
};

export default GetMedia;
