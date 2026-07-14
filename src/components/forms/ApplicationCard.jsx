import React from "react";
import FileItem from "@components/documents/FileItem";
import styles from "./ApplicationCard.module.css";

const ApplicationCard = ({
  application,
  statusLabel,
  statusClass,
  onUpdateStatus,
  onViewDocument,
  onDownloadDocument,
}) => {
  const renderActions = () => {
    if (application.status === "rejected") {
      return null;
    }

    if (!application.trainingCompleted) {
      return (
        <div className={styles.actions}>
          <button className={styles.trainingBtn} onClick={() => onUpdateStatus(application.id, "complete_training")}>
            Complete Training
          </button>

          <button className={styles.rejectBtn} onClick={() => onUpdateStatus(application.id, "reject")}>
            Reject
          </button>
        </div>
      );
    }

    if (!application.appointed) {
      return (
        <div className={styles.actions}>
          <button className={styles.approveBtn} onClick={() => onUpdateStatus(application.id, "appoint")}>
            Appoint
          </button>

          <button className={styles.rejectBtn} onClick={() => onUpdateStatus(application.id, "reject")}>
            Reject
          </button>
        </div>
      );
    }

    return (
      <div className={styles.actions}>
        <span className={styles.appointedBadge}>Appointed</span>
      </div>
    );
  };

  return (
    <div className={styles.applicationCard}>
      <div className={styles.appHeader}>
        <div>
          <h4>{application.studentName}</h4>

          <span className={styles.roleBadge}>{application.role}</span>
        </div>

        <span className={`${styles.status} ${statusClass}`}>{statusLabel}</span>
      </div>

      <div className={styles.details}>
        <p>
          <strong>Student #:</strong> {application.studentNumber}
        </p>
        <p>
          <strong>Department:</strong> {application.department}
        </p>
        <p>
          <strong>Role:</strong> {application.role}
        </p>
        <p>
          <strong>Courses:</strong> {application.courses}
        </p>
        <p>
          <strong>Applied:</strong> {application.applicationDate}
        </p>

        {application.trainingDate && (
          <p>
            <strong>Training Date:</strong> {application.trainingDate}
          </p>
        )}

        {application.appointmentDate && (
          <p>
            <strong>Appointment Date:</strong> {application.appointmentDate}
          </p>
        )}
      </div>

      <div className={styles.documents}>
        <h5>Documents</h5>

        {application.documents?.length ? (
          application.documents.map((doc, index) => (
            <FileItem key={index} document={doc} onView={onViewDocument} onDownload={onDownloadDocument} />
          ))
        ) : (
          <p>No documents uploaded.</p>
        )}
      </div>

      {renderActions()}
    </div>
  );
};

export default ApplicationCard;
