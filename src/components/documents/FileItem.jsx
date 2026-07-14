import React from "react";
import { FaEye, FaDownload } from "react-icons/fa";
import { getFileIcon } from "@utils/paths";
import styles from "./FileItem.module.css";

const FileItem = ({
  document,
  onView,
  onDownload,
  showView = true,
  showDownload = true,
}) => {
  const FileIcon = getFileIcon(document.name);
//   console.log(document.name);

  return (
    <div className={styles.documentItem}>
      <div className={styles.documentInfo}>
        <span className={styles.documentIcon}>
          <FileIcon />
        </span>

        <span className={styles.documentName}>
          {/* {document.name} */}
          {document}
        </span>
      </div>

      <div className={styles.documentActions}>
        {showView && (
          <button
            className={styles.viewBtn}
            onClick={() => onView(document)}
          >
            <FaEye />
            View
          </button>
        )}

        {showDownload && (
          <button
            className={styles.downloadBtn}
            onClick={() => onDownload(document)}
          >
            <FaDownload />
            Download
          </button>
        )}
      </div>
    </div>
  );
};

export default FileItem;