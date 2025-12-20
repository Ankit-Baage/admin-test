import React, { useEffect, useRef, useState } from "react";
import dummyImage from "../../../assets/dummyPreview.png";

import { testUploadImageRequest } from "../../../http-request/testUploadRequest";
import { uploadImageRequest } from "../../../http-request/uploadImageRequest";

import classes from "./imagePreviewAndUpload.module.css";

export const ImagePreviewAndUpload = ({
  id,
  url,
  label = "📂 Browse Image",
  uploadType,
  extraParams = {},
  disabled,
  handleConfirm,
  register,
  setValue,
  validation = {},
}) => {
  const [imageSrc, setImageSrc] = useState(dummyImage);
  const [fileName, setFileName] = useState("");
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isChanged, setIsChanged] = useState(false);
  const [isLoadError, setIsLoadError] = useState(false);

  const objectUrlRef = useRef(null);
  const MIN_SIZE = 500;

  const hasImage = Boolean(url); // Only uploaded URL counts
  const isTooSmall =
    dimensions.width > 0 &&
    (dimensions.width < MIN_SIZE || dimensions.height < MIN_SIZE);
  const isValidImage = hasImage && !isTooSmall && !isLoadError;

  const displaySrc = isLoadError ? dummyImage : imageSrc;

  /* ---------- Sync external URL (edit mode) ---------- */
  useEffect(() => {
    if (url && typeof url === "string") {
      setImageSrc(url);
      setFileName(url.split("/").pop());
      setSelectedFile(null);
      setIsChanged(false);
      setIsLoadError(false);
      setDimensions({ width: 0, height: 0 });
    } else {
      setImageSrc(dummyImage);
      setFileName("");
    }
  }, [url]);

  /* ---------- Cleanup object URL ---------- */
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  /* ---------- File Select ---------- */
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);

    const previewUrl = URL.createObjectURL(file);
    objectUrlRef.current = previewUrl;

    setImageSrc(previewUrl);
    setFileName(file.name);
    setSelectedFile(file);
    setIsChanged(true);
    setIsLoadError(false);
    setDimensions({ width: 0, height: 0 });

    // ❌ Do NOT set RHF value yet — only after upload

    const img = new Image();
    img.src = previewUrl;

    img.onload = () => setDimensions({ width: img.width, height: img.height });
    img.onerror = () => {
      setIsLoadError(true);
      setDimensions({ width: 0, height: 0 });
      setImageSrc(dummyImage);
    };
  };

  /* ---------- Upload ---------- */
  const handleUpload = async () => {
    if (!selectedFile || isTooSmall || isLoadError) return;

    try {
      setIsUploading(true);

      const response =
        uploadType === "test"
          ? await testUploadImageRequest(selectedFile, extraParams)
          : await uploadImageRequest(selectedFile);

      const uploadedUrl =
        response?.fileUrl ||
        response?.data?.fileUrl ||
        response?.data?.url ||
        response?.url;

      if (uploadedUrl && typeof uploadedUrl === "string") {
        setImageSrc(uploadedUrl);
        setFileName(uploadedUrl.split("/").pop());
        setIsChanged(false);
        setSelectedFile(null);
        setIsLoadError(false);

        // ✅ Only now set RHF value to uploaded URL
        setValue?.(id, uploadedUrl, { shouldValidate: true });
        handleConfirm?.(id, uploadedUrl);
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={classes.wrapper}>
      {/* Browse */}
      <label
        htmlFor={`upload-${id}`}
        className={`${classes.browseButton} ${
          isValidImage ? classes.browseValid : ""
        } ${isTooSmall || isLoadError ? classes.browseError : ""}`}
      >
        {fileName || label}
        <input
          id={`upload-${id}`}
          type="file"
          disabled={disabled}
          onChange={handleFileSelect}
          className={classes.fileInput}
        />
      </label>

      {/* RHF hidden input */}
      {register && (
        <input
          type="hidden"
          {...register(id, {
            ...validation,
            validate: () => {
              if (!url || typeof url !== "string") return "Image is required";
              if (isLoadError) return "Image is corrupt or not supported";
              if (isTooSmall)
                return `Minimum size: ${MIN_SIZE}px × ${MIN_SIZE}px`;
              return true;
            },
          })}
        />
      )}

      {/* Preview */}
      <div
        className={`${classes.preview} ${
          isTooSmall || isLoadError ? classes.warnBorder : ""
        }`}
      >
        <img
          src={displaySrc}
          alt="Preview"
          className={classes.previewImg}
          onError={() => {
            setIsLoadError(true);
            setImageSrc(dummyImage);
          }}
        />
      </div>

      {/* Dimensions */}
      {dimensions.width > 0 && (
        <div
          className={`${classes.dimensionText} ${
            isTooSmall ? classes.dimensionError : classes.dimensionValid
          }`}
        >
          Dimensions: {dimensions.width}px × {dimensions.height}px
        </div>
      )}

      {/* Messages */}
      {!hasImage && (
        <div className={classes.helperText}>No image selected</div>
      )}
      {isLoadError && (
        <div className={classes.errorMessage}>
          Image is corrupt or not supported
        </div>
      )}
      {hasImage && isTooSmall && (
        <div className={classes.errorMessage}>
          Minimum size: {MIN_SIZE}px × {MIN_SIZE}px
        </div>
      )}

      {/* Confirm */}
      {isChanged && !isLoadError && !isTooSmall && (
        <button
          type="button"
          className={classes.confirmBtn}
          onClick={handleUpload}
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Confirm & Upload"}
        </button>
      )}
    </div>
  );
};
