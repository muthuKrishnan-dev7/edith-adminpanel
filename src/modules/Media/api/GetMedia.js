import { api } from "../../../api/axiosClient";

const GetMedia = (placement) => {
  return api.get("/api/sellermedia/getmedia", { params: { placement } });
};

export default GetMedia;
