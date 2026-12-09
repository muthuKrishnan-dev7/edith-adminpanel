import { mediaApi } from "../../../api/axiosClient";

const UploadMedia = (payload) => {
  return mediaApi.post("/api/sellermedia/media", payload);
};

export default UploadMedia;
