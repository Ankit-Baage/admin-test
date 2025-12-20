import React, { useEffect, useState } from "react";
import dummyImage from "../../../assets/dummyPreview.png";

import { testUploadImageRequest } from "../../../http-request/testUploadRequest";
import { uploadImageRequest } from "../../../http-request/uploadImageRequest";

import classes from "./imagePreviewAndUpload.module.css";

export const ImagePreviewAndUpload = ({
  id,
  url,
  label,
  uploadType,
  extraParams = {},
  disabled,
  handleConfirm,
  register,
  setValue,
  validation = {}, // validation rules from RHF
}) => {
  const [imageSrc, setImageSrc] = useState(dummyImage);
  const [fileName, setFileName] = useState("");
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isChanged, setIsChanged] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDummy, setIsDummy] = useState(true);

  const MIN_SIZE = 500; // requirement
  const isTooSmall =
    !isDummy && (dimensions.width < MIN_SIZE || dimensions.height < MIN_SIZE);

  useEffect(() => {
    if (url) {
      setImageSrc(url);
      setIsDummy(false);
    } else {
      setImageSrc(dummyImage);
      setIsDummy(true);
    }
  }, [url]);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setImageSrc(previewUrl);
    setFileName(file.name);
    setSelectedFile(file);
    setIsChanged(true);
    setIsDummy(false);

    const img = new Image();
    img.src = previewUrl;
    img.onload = () => setDimensions({ width: img.width, height: img.height });
  };

  const handleUpload = async () => {
    if (!selectedFile || isTooSmall) return;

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
        setImageSrc(uploadedUrl);
        setFileName(uploadedUrl.split("/").pop());
        setIsChanged(false);

        // Update RHF value
        if (setValue) setValue(id, uploadedUrl, { shouldValidate: true });
        if (handleConfirm) handleConfirm(id, uploadedUrl);
      } else {
        console.error("Upload failed:", response);
      }
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={classes.wrapper}>
  <div className={classes.uploadArea}>
    <label htmlFor={`upload-${id}`} className={classes.browseButton}>
      {fileName || label || "📂 Browse File"}
      <input
        type="file"
        id={`upload-${id}`}
        onChange={handleFileSelect}
        disabled={disabled}
        className={classes.fileInput}
      />
    </label>

    {/* Hidden input for RHF validation */}
    {register && (
      <input
        type="hidden"
        {...register(id, {
          ...validation,
          validate: (val) => {
            if (!val || val === dummyImage) return "Image is required";
            if (isTooSmall) return "Image dimensions are too small";
            return true;
          },
        })}
      />
    )}

    <div
      className={`${classes.preview} ${
        (isTooSmall || (!selectedFile && imageSrc === dummyImage)) ? classes.warnBorder : ""
      }`}
    >
      <div className={classes.preview__box}>
        <img
          src={imageSrc}
          alt="Preview"
          className={classes.previewImg}
          onLoad={(e) => {
            setDimensions({
              width: e.target.naturalWidth,
              height: e.target.naturalHeight,
            });
          }}
          onError={() => {
            // Image corrupted → show dummy and mark as invalid
            setImageSrc(dummyImage);
            setIsDummy(true);
            setDimensions({ width: 0, height: 0 });
          }}
        />
      </div>

      {/* Validation / error messages */}
      {imageSrc === dummyImage && selectedFile && (
        <div className={classes.errorMessage}>Image is not valid</div>
      )}

      {isTooSmall && (
        <div className={classes.errorMessage}>
          {dimensions.width < MIN_SIZE &&
            `Width should be at least ${MIN_SIZE}px. `}
          {dimensions.height < MIN_SIZE &&
            `Height should be at least ${MIN_SIZE}px.`}
        </div>
      )}

      {/* Show confirm button only if image is selected and valid */}
      {isChanged && !isTooSmall && imageSrc !== dummyImage && (
        <button
          className={classes.confirmBtn}
          onClick={handleUpload}
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Confirm & Upload"}
        </button>
      )}
    </div>
  </div>
</div>

  );
};
