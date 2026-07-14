import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { FaGraduationCap, FaUserGraduate, FaUserTie } from "react-icons/fa";
import styles from "./Layout.module.css";

const Layout = () => {
  const location = useLocation();

  const isTeacherRoute = location.pathname.startsWith("/teacher");

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo}>
            <img src="cput-emblem.jpg" alt="CPUT Logo" className={styles.logoImg} />
            <span>
              <FaGraduationCap /> Student Support Portal
            </span>
          </Link>

          <div className={styles.headerRight}>
            <nav className={styles.nav}>
              {isTeacherRoute ? (
                <Link to="/dashboard" className={styles.navLink}>
                  <FaUserGraduate /> Switch to Student Portal
                </Link>
              ) : (
                <>
                  <Link to="/apply" className={styles.navLink}>
                    Apply
                  </Link>

                  <Link to="/dashboard" className={styles.navLink}>
                    <FaUserGraduate /> Dashboard
                  </Link>

                  <Link to="/teacher" className={styles.navLink}>
                    <FaUserTie /> Switch to Admin Portal
                  </Link>
                </>
              )}
            </nav>
            <div className={styles.portalIndicator}>
              {/* <span className={styles.portalLabel}>Current Portal</span> */}

              <span className={`${styles.portalBadge} ${isTeacherRoute ? styles.adminPortal : styles.studentPortal}`}>
                {isTeacherRoute ? (
                  <>
                    <FaUserTie /> Admin Portal
                  </>
                ) : (
                  <>
                    <FaUserGraduate /> Student Portal
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.container}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
