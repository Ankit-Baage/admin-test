import React, { useEffect, useState } from "react";
import dummyImage from "../../../assets/dummyPreview.png";
import classes from "./imagePreview.module.css";
import { uploadImageRequest } from "../../../http-request/uploadImageRequest";
import { testUploadImageRequest } from "../../../http-request/testUploadRequest";

export const ImagePreview = ({
  id,
  url,
  label,
  uploadType = "default",
  extraParams = {},
  disabled,
  handleConfirm, // 🔥 we will use this instead of onChange
}) => {
  const [uploadImage, setUploadImage] = useState(dummyImage);
  const [ext, setExt] = useState("");
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isChanged, setIsChanged] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDummy, setIsDummy] = useState(true);
  console.log("spareImage", url)

  useEffect(() => {
    if (url) {
      setUploadImage(url);
      setIsDummy(false);
    } else {
      setUploadImage(dummyImage);
      setIsDummy(true);
    }
  }, [url]);

  const fileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const localPreviewURL = URL.createObjectURL(file);
    setUploadImage(localPreviewURL);
    setExt(file.name);
    setSelectedFile(file);
    setIsChanged(true);
    setIsDummy(false);

    // Get dimensions
    const img = new Image();
    img.src = localPreviewURL;
    img.onload = () => {
      setDimensions({ width: img.width, height: img.height });
    };
  };

 const confirmUpload = async () => {
  if (!selectedFile) return;
  try {
    setIsUploading(true);

    let response;
    if (uploadType === "test") {
      response = await testUploadImageRequest(selectedFile, extraParams);
    } else {
      response = await uploadImageRequest(selectedFile);
    }

    const uploadedUrl =
      response?.fileUrl ||
      response?.data?.fileUrl ||
      response?.data?.url ||
      response?.url;

    if (uploadedUrl) {
      console.log("✅ Uploaded URL:", uploadedUrl);

      // ✅ Update image preview to final uploaded image
      setUploadImage(uploadedUrl);

      // ✅ Update displayed filename to the uploaded one
      setExt(uploadedUrl.split("/").pop());

      setIsChanged(false);

      // 🔥 Send URL to parent
      if (handleConfirm) handleConfirm(id, uploadedUrl);
    } else {
      console.error("❌ Upload failed - no URL in response:", response);
    }
  } catch (err) {
    console.error("Upload error:", err);
  } finally {
    setIsUploading(false);
  }
};


  return (
    <div className={classes.box}>
      <div className={classes.form__group__upload}>
        {label && <h4 className={classes.form__group__label}>{label}</h4>}

        <div className={classes.form__content}>
          <label
            htmlFor={`upload-${id}`}
            className={classes.form__field__upload__label}
          >
            <h3 className={classes.upload__label}>
              {url ? "Change Image" : "📂 Browse File"}
            </h3>
            <input
              name={`upload-${id}`}
              type="file"
              id={`upload-${id}`}
              className={classes.form__field__upload}
              onChange={fileUpload}
              disabled={disabled}
            />
          </label>

          {/* Only show filename + dimensions if real image */}
          {!isDummy && (
            <>
              <span className={classes.uploadedUrl}>{ext}</span>
              {ext && (
                <>
                  <p className={classes.imageDetails}>
                    {`width: ${dimensions.width}px`}
                  </p>
                  <p className={classes.imageDetails}>
                    {` height: ${dimensions.height}px`}
                  </p>
                </>
              )}
            </>
          )}
        </div>
      </div>

      <div className={classes.box__preview}>
        <div className={classes.box__preview__content}>
          <img
            src={uploadImage}
            alt="Preview"
            className={classes.box__preview__content__img}
          />
        </div>

        {isChanged && (
          <button
            className={classes.confirm__button}
            onClick={confirmUpload}
            disabled={isUploading}
          >
            {isUploading ? "Uploading..." : "Confirm & Upload"}
          </button>
        )}
      </div>
    </div>
  );
};
