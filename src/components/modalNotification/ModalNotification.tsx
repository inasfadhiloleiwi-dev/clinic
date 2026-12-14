import React, { useEffect } from "react";
import styles from "./ModalNotification.module.css";
import { Bi } from '../../i18n/bi'

interface ModalNotificationProps {
  isOpen: boolean;
  message: string;
  type?: "success" | "error" | "warning";
  onClose: () => void;
  duration?: number;
}

const ModalNotification: React.FC<ModalNotificationProps> = ({ 
  isOpen, 
  message, 
  type = "success", 
  onClose, 
  duration = 3000 
}) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose, duration]);

  if (!isOpen) return null;

  return (
    <div className={`${styles.modalNotification} ${styles[type]}`}>
      <span className={styles.message}><Bi>{message}</Bi></span>
      <button className={styles.closeButton} onClick={onClose}>
        ×
      </button>
    </div>
  );
};

export default ModalNotification;
