import {
  FaFilePdf,
  FaFileWord,
  FaFileExcel,
  FaFileImage,
  FaFilePowerpoint,
  FaFileArchive,
  FaFileAlt,
} from "react-icons/fa";


export const getFilePath = (path) => {
  const baseUrl = import.meta.env.BASE_URL || "/";

  // If path already starts with / or http, return as is
  if (path.startsWith("/") || path.startsWith("http")) {
    return path;
  }

  // If path starts with ./ or ../, keep it relative
  if (path.startsWith("./") || path.startsWith("../")) {
    return path;
  }

  // Otherwise, prepend the base URL
  return `${baseUrl}${path}`;
};

export const getFileExtension = (filename) => {
    // console.log("filename", filename);
    // return "pdf";
  return filename ? filename.split(".").pop().toLowerCase() : "pdf";
};

export const getFileIcon = (filename) => {
  const ext = getFileExtension(filename);

  const icons = {
    pdf: FaFilePdf,
    doc: FaFileWord,
    docx: FaFileWord,
    xls: FaFileExcel,
    xlsx: FaFileExcel,
    jpg: FaFileImage,
    jpeg: FaFileImage,
    png: FaFileImage,
    gif: FaFileImage,
    ppt: FaFilePowerpoint,
    pptx: FaFilePowerpoint,
    zip: FaFileArchive,
    rar: FaFileArchive,
  };

  return icons[ext] || FaFileAlt;
};
