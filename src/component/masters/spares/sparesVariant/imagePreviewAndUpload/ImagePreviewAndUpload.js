import React, { useEffect, useState } from "react";
import dummyImage from "../../../../../assets/dummyPreview.png";


import classes from "./imagePreviewAndUpload.module.css";
import { testUploadImageRequest } from "../../../../../http-request/testUploadRequest";
import { uploadImageRequest } from "../../../../../http-request/uploadImageRequest";
export const ImagePreviewAndUpload = ({
  id,
  url,
  label,
  uploadType = "default",
  extraParams = {},
  disabled,
  handleConfirm, // callback to parent
}) => {
  const [imageSrc, setImageSrc] = useState(dummyImage);
  const [fileName, setFileName] = useState("");
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isChanged, setIsChanged] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDummy, setIsDummy] = useState(true);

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
        setImageSrc(uploadedUrl);
        setFileName(uploadedUrl.split("/").pop());
        setIsChanged(false);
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
      {/* {label && <label className={classes.label}>{label}</label>} */}

      <div className={classes.uploadArea}>
        {/* Browse / File Selection */}
        <label htmlFor={`upload-${id}`} className={classes.browseButton}>
          {fileName || "📂 Browse File"}
          <input
            type="file"
            id={`upload-${id}`}
            onChange={handleFileSelect}
            disabled={disabled}
            className={classes.fileInput}
          />
          
        </label>

        {/* Preview + File Info */}
        <div className={classes.preview}>
          <img src={imageSrc} alt="Preview" className={classes.previewImg} />
          {!isDummy && (
            <div className={classes.fileDetails}>
              <span className={classes.fileName}>{fileName}</span>
              <span className={classes.fileDimensions}>
                {dimensions.width}px × {dimensions.height}px
              </span>
            </div>
          )}

          {isChanged && (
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
