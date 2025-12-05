import React, { useEffect, useRef, useState } from "react";
import { useWatch } from "react-hook-form";
import dummyImage from "../../assets/dummyPreview.png";

import styles from "./smartImageUploader.module.css";
import { testUploadImageRequest } from "../../http-request/testUploadRequest";
import { uploadImageRequest } from "../../http-request/uploadImageRequest";

export default function SmartImageUploader({
  fieldName,
  control,
  setValue,
  minSize = 500,
  uploadType = "default",
  extraParams = {},
  maxConcurrent = 3,
  onChange,
  disabled = false,
}) {
  const rhfValues = useWatch({
    control: control,
    name: fieldName,
  });

  const [uploadedUrls, setUploadedUrls] = useState(
    Array.isArray(rhfValues) ? rhfValues : []
  );

  const [items, setItems] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (Array.isArray(rhfValues)) {
      setUploadedUrls(rhfValues);
    }
  }, [rhfValues]);

  const pushUploadedUrl = (url) => {
    const next = [...uploadedUrls, url];
    setUploadedUrls(next);

    if (fieldName && setValue) {
      setValue(fieldName, next, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
    if (onChange) onChange(next);
  };

  const removeUploadedUrlAt = (index) => {
    const next = uploadedUrls.filter((_, i) => i !== index);
    setUploadedUrls(next);

    if (fieldName && setValue) {
      setValue(fieldName, next, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
    if (onChange) onChange(next);
  };

  const handleFilesSelected = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const newItems = files.map((file) => {
      const preview = URL.createObjectURL(file);
      return {
        id: `${Date.now()}_${Math.random()}`,
        file,
        preview,
        name: file.name,
        width: 0,
        height: 0,
        uploadedUrl: null,
        uploading: false,
        error: null,
        isTooSmall: false,
      };
    });

    newItems.forEach((it) => {
      const img = new Image();
      img.src = it.preview;
      img.onload = () => {
        setItems((prev) =>
          prev.map((p) =>
            p.id === it.id
              ? {
                  ...p,
                  width: img.naturalWidth,
                  height: img.naturalHeight,
                  isTooSmall:
                    img.naturalWidth < minSize || img.naturalHeight < minSize,
                }
              : p
          )
        );
      };
      img.onerror = () => {
        setItems((prev) =>
          prev.map((p) =>
            p.id === it.id ? { ...p, error: "Preview failed" } : p
          )
        );
      };
    });

    setItems((prev) => [...prev, ...newItems]);

    if (inputRef.current) inputRef.current.value = "";
  };

  const uploadItem = async (itemId) => {
    const item = items.find((i) => i.id === itemId);
    if (!item || !item.file) return;
    if (item.isTooSmall) return;

    setItems((prev) =>
      prev.map((p) =>
        p.id === itemId ? { ...p, uploading: true, error: null } : p
      )
    );

    try {
      const response =
        uploadType === "test"
          ? await testUploadImageRequest(item.file, extraParams)
          : await uploadImageRequest(item.file, extraParams);

      const uploadedUrl =
        response?.fileUrl ||
        response?.data?.fileUrl ||
        response?.data?.url ||
        response?.url;

      if (!uploadedUrl) throw new Error("No URL returned");

      setItems((prev) =>
        prev.map((p) =>
          p.id === itemId ? { ...p, uploading: false, uploadedUrl } : p
        )
      );

      pushUploadedUrl(uploadedUrl);
    } catch (err) {
      setItems((prev) =>
        prev.map((p) =>
          p.id === itemId
            ? {
                ...p,
                uploading: false,
                error: err?.message || "Upload failed",
              }
            : p
        )
      );
    }
  };

  const removeItem = (itemId) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    if (item.preview && item.preview.startsWith("blob:")) {
      URL.revokeObjectURL(item.preview);
    }

    setItems((prev) => prev.filter((p) => p.id !== itemId));

    if (item.uploadedUrl) {
      const idx = uploadedUrls.indexOf(item.uploadedUrl);
      if (idx !== -1) removeUploadedUrlAt(idx);
    }
  };

  const uploadAll = async () => {
    const queue = items.filter(
      (i) => !i.uploadedUrl && !i.uploading && !i.isTooSmall
    );
    if (!queue.length) return;

    const concurrency = Math.max(1, Math.min(10, maxConcurrent));
    let index = 0;

    const workers = new Array(concurrency).fill(null).map(async () => {
      while (true) {
        const i = index++;
        if (i >= queue.length) break;
        await uploadItem(queue[i].id);
      }
    });

    await Promise.all(workers);
  };

  const handleRemoveUploadedUrl = (idx) => {
    removeUploadedUrlAt(idx);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.counter}>Images: {uploadedUrls.length}</div>

        <div className={styles.controls}>
          <label className={styles.browseButton}>
            📂 Browse
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              disabled={disabled}
              onChange={handleFilesSelected}
              className={styles.fileInput}
            />
          </label>

          <button
            onClick={uploadAll}
            className={styles.uploadAllBtn}
            disabled={disabled || items.length === 0}
          >
            Upload All
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {items.map((it) => (
          <div key={it.id} className={styles.card}>
            <div className={styles.previewBox}>
              <img
                src={it.preview || dummyImage}
                alt={it.name}
                className={styles.previewImg}
              />
            </div>

            <div className={styles.meta}>
              <div className={styles.filename}>{it.name}</div>

              {it.width > 0 && (
                <div className={styles.dimensions}>
                  <span className={it.width < minSize ? styles.warn : ""}>
                    W: {it.width}px
                  </span>
                  <span className={it.height < minSize ? styles.warn : ""}>
                    H: {it.height}px
                  </span>
                </div>
              )}

              {it.error && <div className={styles.error}>{it.error}</div>}

              <div className={styles.actions}>
                {!it.uploadedUrl && (
                  <button
                    onClick={() => uploadItem(it.id)}
                    disabled={it.uploading || it.isTooSmall || disabled}
                    className={styles.confirmBtn}
                  >
                    {it.uploading ? "Uploading..." : "Upload"}
                  </button>
                )}

                <button
                  onClick={() => removeItem(it.id)}
                  className={styles.removeBtn}
                >
                  Remove
                </button>

                {it.uploadedUrl && (
                  <div className={styles.successLabel}>Uploaded</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.uploadedList}>
        <div className={styles.uploadedHeader}>Uploaded URLs</div>

        <div className={styles.urlList}>
          {uploadedUrls.map((u, i) => (
            <div key={u + i} className={styles.urlItem}>
              <a
                href={u}
                target="_blank"
                rel="noreferrer"
                className={styles.urlText}
              >
                {u}
              </a>

              <button
                className={styles.removeUploaded}
                onClick={() => handleRemoveUploadedUrl(i)}
              >
                Remove
              </button>
            </div>
          ))}

          {uploadedUrls.length === 0 && (
            <div className={styles.empty}>No uploaded images yet</div>
          )}
        </div>
      </div>
    </div>
  );
}
