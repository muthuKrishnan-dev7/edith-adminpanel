import { mediaApi } from "../../../api/axiosClient";

const UploadMedia = (payload) => {
  return mediaApi.post("/api/v1/admin/media/media", payload);
};

export default UploadMedia;
