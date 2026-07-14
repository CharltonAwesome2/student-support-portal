// DocumentViewer.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { FaDownload, FaTimes, FaSpinner } from 'react-icons/fa';
import { FileService } from '@services/fileService';
import { FILE_ICONS, FILE_TYPES } from '@constants/fileTypes';
import styles from './DocumentViewer.module.css';

const DocumentViewer = ({ file, onClose }) => {
  const [state, setState] = useState({
    isLoading: true,
    error: null,
    fileUrl: null
  });

  const loadFile = useCallback(async () => {
    if (!file) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const role = encodeURIComponent(file.role || '');
      const packType = file.packType || 'training';
      const fileName = encodeURIComponent(file.name);
      
      const paths = [
        file.path,
        `/resources/${role}/${packType}/${fileName}`,
        `./resources/${role}/${packType}/${fileName}`
      ].filter(Boolean);

      let loaded = false;
      let lastError = null;

      for (const path of paths) {
        try {
          const blob = await FileService.loadFile(path, file.name);
          const url = FileService.createObjectURL(blob);
          setState(prev => ({ ...prev, fileUrl: url, isLoading: false }));
          loaded = true;
          break;
        } catch (err) {
          lastError = err.message;
          console.warn(`Failed to load from ${path}:`, err);
        }
      }

      if (!loaded) {
        throw new Error(`Could not load file: ${lastError}`);
      }
    } catch (err) {
      setState(prev => ({ 
        ...prev, 
        error: `Unable to load file: ${err.message}`,
        isLoading: false 
      }));
    }
  }, [file]);

  useEffect(() => {
    loadFile();
    return () => {
      if (state.fileUrl) {
        FileService.revokeObjectURL(state.fileUrl);
      }
    };
  }, [file, loadFile]);

  const handleDownload = useCallback(() => {
    if (state.fileUrl) {
      const link = document.createElement('a');
      link.href = state.fileUrl;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [state.fileUrl, file]);

  const handleClose = () => {
    if (fileUrl) {
      window.URL.revokeObjectURL(fileUrl);
    }
    onClose();
  };

  if (!file) return null;

  const fileType = getFileType(file.name);
  const isPreviewable = fileType === 'pdf' || fileType === 'image';

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.headerInfo}>
            <span className={styles.fileIcon}>{getFileIcon(file.name)}</span>
            <div>
              <h3>{file.name}</h3>
              <p className={styles.fileMeta}>
                {fileType.toUpperCase()} • {file.size ? `${(file.size / 1024).toFixed(1)} KB` : 'Unknown size'}
              </p>
            </div>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.downloadBtn} onClick={handleDownload}>
              <FaDownload /> Download
            </button>
            <button className={styles.closeBtn} onClick={handleClose}>
              <FaTimes />
            </button>
          </div>
        </div>

        <div className={styles.content}>
          {isLoading ? (
            <div className={styles.loading}>
              <FaSpinner className={styles.spinner} />
              <p>Loading document...</p>
            </div>
          ) : error ? (
            <div className={styles.error}>
              <p>❌ {error}</p>
              <button className={styles.retryBtn} onClick={loadFile}>
                Retry
              </button>
            </div>
          ) : isPreviewable && fileUrl ? (
            <div className={styles.preview}>
              {fileType === 'pdf' ? (
                <object
                  data={fileUrl}
                  type="application/pdf"
                  className={styles.pdfViewer}
                >
                  <div className={styles.pdfFallback}>
                    <p>Your browser doesn't support PDF viewing.</p>
                    <button className={styles.downloadBtn} onClick={handleDownload}>
                      <FaDownload /> Download PDF
                    </button>
                  </div>
                </object>
              ) : fileType === 'image' ? (
                <img 
                  src={fileUrl} 
                  alt={file.name} 
                  className={styles.imageViewer}
                  onError={() => setError('Failed to display image')}
                />
              ) : (
                <div className={styles.previewPlaceholder}>
                  <div className={styles.previewIcon}>{getFileIcon(file.name)}</div>
                  <p>Preview available for this file type</p>
                  <button className={styles.viewBtn} onClick={handleDownload}>
                    <FaDownload /> Download to View
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.noPreview}>
              <div className={styles.noPreviewIcon}>{getFileIcon(file.name)}</div>
              <p>Preview not available for this file type</p>
              <button className={styles.downloadBtn} onClick={handleDownload}>
                <FaDownload /> Download File
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentViewer;