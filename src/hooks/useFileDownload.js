import { useState, useCallback } from 'react';
import { FileService } from '@services/fileService';

export const useFileDownload = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  const downloadFile = useCallback(async (filePath, fileName) => {
    setIsDownloading(true);
    setError(null);
    setProgress(0);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 90));
      }, 100);

      const blob = await FileService.loadFile(filePath, fileName);
      const url = FileService.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      clearInterval(progressInterval);
      setProgress(100);
      
      setTimeout(() => {
        FileService.revokeObjectURL(url);
        setProgress(0);
        setIsDownloading(false);
      }, 1000);

      return true;
    } catch (err) {
      setError(err.message);
      setIsDownloading(false);
      setProgress(0);
      
      // Fallback: try to open in new tab
      try {
        window.open(filePath, '_blank');
      } catch {
        alert(`Unable to download ${fileName}. Please try again.`);
      }
      return false;
    }
  }, []);

  const downloadMultipleFiles = useCallback(async (files) => {
    setIsDownloading(true);
    setError(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setProgress(((i + 1) / files.length) * 100);
        await downloadFile(file.path, file.name);
        if (i < files.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }
      setProgress(100);
      setTimeout(() => {
        setProgress(0);
        setIsDownloading(false);
      }, 1000);
      return true;
    } catch (err) {
      setError(err.message);
      setIsDownloading(false);
      setProgress(0);
      return false;
    }
  }, [downloadFile]);

  return {
    downloadFile,
    downloadMultipleFiles,
    isDownloading,
    error,
    progress,
    clearError: () => setError(null)
  };
};