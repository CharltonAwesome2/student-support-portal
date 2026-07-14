import { FILE_ICONS, MIME_TYPES, FILE_TYPES } from "@constants/fileTypes";
export class FileService {
  static getFileType(fileName) {
    const extension = fileName.split(".").pop().toLowerCase();
    const typeMap = {
      pdf: FILE_TYPES.PDF,
      doc: FILE_TYPES.WORD,
      docx: FILE_TYPES.WORD,
      xls: FILE_TYPES.EXCEL,
      xlsx: FILE_TYPES.EXCEL,
      jpg: FILE_TYPES.IMAGE,
      jpeg: FILE_TYPES.IMAGE,
      png: FILE_TYPES.IMAGE,
      gif: FILE_TYPES.IMAGE,
      webp: FILE_TYPES.IMAGE,
      txt: FILE_TYPES.TEXT,
      log: FILE_TYPES.TEXT,
    };
    return typeMap[extension] || FILE_TYPES.OTHER;
  }

  static getMimeType(fileName) {
    const extension = fileName.split(".").pop().toLowerCase();
    return MIME_TYPES[extension] || "application/octet-stream";
  }

  static async fetchFile(path) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Failed to fetch file: ${response.statusText}`);
    }
    return response;
  }

  static async loadFile(path, fileName) {
    const response = await this.fetchFile(path);
    const blob = await response.blob();
    const mimeType = this.getMimeType(fileName);
    return new Blob([blob], { type: mimeType });
  }

  static createObjectURL(blob) {
    return window.URL.createObjectURL(blob);
  }

  static revokeObjectURL(url) {
    if (url) {
      window.URL.revokeObjectURL(url);
    }
  }

  static getFileExtension(filename) {
    return filename.split(".").pop().toLowerCase();
  }

  static formatFileSize(bytes) {
    if (!bytes) return "Unknown size";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    return (bytes / (1024 * 1024 * 1024)).toFixed(1) + " GB";
  }

  static getFileIcon(fileName) {
    const type = this.getFileType(fileName);
    const IconComponent = FILE_ICONS[type] || FILE_ICONS[FILE_TYPES.OTHER];
    return IconComponent;
  }
}
