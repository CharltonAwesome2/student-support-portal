import { 
  FaFilePdf, 
  FaFileWord, 
  FaFileExcel, 
  FaFileImage, 
  FaFileAlt,
  FaChalkboardTeacher,
  FaUserTie,
  FaUsers,
  FaHands,
  FaFile
} from "react-icons/fa";

export const FILE_TYPES = {
  PDF: 'pdf',
  WORD: 'word',
  EXCEL: 'excel',
  IMAGE: 'image',
  TEXT: 'text',
  OTHER: 'other'
};

export const MIME_TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
  txt: 'text/plain',
  log: 'text/plain',
  zip: 'application/zip',
  rar: 'application/x-rar-compressed'
};

export const FILE_ICONS = {
  [FILE_TYPES.PDF]: FaFilePdf,
  [FILE_TYPES.WORD]: FaFileWord,
  [FILE_TYPES.EXCEL]: FaFileExcel,
  [FILE_TYPES.IMAGE]: FaFileImage,
  [FILE_TYPES.TEXT]: FaFileAlt,
  [FILE_TYPES.OTHER]: FaFile
};

export const ROLE_ICONS = {
  'Teaching Assistant': FaChalkboardTeacher,
  'Retention Officer': FaUserTie,
  'Tutor': FaUsers,
  'Mentor': FaHands
};

export const APPLICATION_STATUS = {
  PENDING: 'pending',
  TRAINING_COMPLETED: 'training_completed',
  APPOINTED: 'appointed',
  REJECTED: 'rejected'
};

export const PACK_TYPES = {
  TRAINING: 'training',
  APPOINTMENT: 'appointment'
};

export const PACK_TYPE_LABELS = {
  [PACK_TYPES.TRAINING]: 'Training',
  [PACK_TYPES.APPOINTMENT]: 'Appointment'
};