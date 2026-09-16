import React, { useState, useEffect } from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import Card from "@components/common/Card";
import Users from "./Users";
import Forms from "./Forms";
import Resources from "./Resources";
import DocumentManagement from "./DocumentManagement";
import { roles, departments } from "@data/mockData";
import { 
  FaChartBar, 
  FaUsers, 
  FaFileAlt, 
  FaBook, 
  FaFolderOpen,
  FaUserTie,
  FaChartPie,
  FaChartLine,
} from "react-icons/fa";
import styles from "./TeacherDashboard.module.css";
import {
  StatusPieChart,
  DepartmentBarChart,
  RoleBarChart,
  TrendLineChart,
  OverviewAreaChart,
} from "@components/dashboard/Charts";

const TeacherDashboard = () => {
  return (
    <div className={styles.dashboard}>
      <h1><FaUserTie /> Administrator Dashboard</h1>
      <p className={styles.dashboardSubtitle}>Manage applications, users, and reports</p>
      <div className={styles.dashboardLayout}>
        <nav className={styles.sidebar}>
          <NavLink to="/teacher" className={({isActive}) => 
            `${styles.sidebarLink} ${isActive ? styles.active : ""}`
          } end>
            <span className={styles.icon}><FaChartBar /></span>
            Overview
          </NavLink>
          <NavLink to="/teacher/users" className={({isActive}) => 
            `${styles.sidebarLink} ${isActive ? styles.active : ""}`
          }>
            <span className={styles.icon}><FaUsers /></span>
            Users
          </NavLink>
          <NavLink to="/teacher/forms" className={({isActive}) => 
            `${styles.sidebarLink} ${isActive ? styles.active : ""}`
          }>
            <span className={styles.icon}><FaFileAlt /></span>
            Applications
          </NavLink>
          <NavLink to="/teacher/resources" className={({isActive}) => 
            `${styles.sidebarLink} ${isActive ? styles.active : ""}`
          }>
            <span className={styles.icon}><FaBook /></span>
            Resources
          </NavLink>
          <NavLink to="/teacher/documents" className={({isActive}) => 
            `${styles.sidebarLink} ${isActive ? styles.active : ""}`
          }>
            <span className={styles.icon}><FaFolderOpen /></span>
            Documents
          </NavLink>
          <NavLink to="/teacher/reports" className={({isActive}) => 
            `${styles.sidebarLink} ${isActive ? styles.active : ""}`
          }>
            <span className={styles.icon}><FaChartBar /></span>
            Reports
          </NavLink>
        </nav>
        <div className={styles.content}>
          <Routes>
            <Route index element={<DashboardOverview />} />
            <Route path="users" element={<Users />} />
            <Route path="forms" element={<Forms />} />
            <Route path="resources" element={<Resources />} />
            <Route path="reports" element={<Reports />} />
            <Route path="documents" element={<DocumentManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

const DashboardOverview = () => {
  const [stats, setStats] = useState({
    totalApplications: 0,
    pending: 0,
    trainingCompleted: 0,
    appointed: 0,
    rejected: 0,
  });
  const [roleStats, setRoleStats] = useState({});
  const [departmentStats, setDepartmentStats] = useState([]);
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    const applications = JSON.parse(localStorage.getItem("applications") || "[]");

    setStats({
      totalApplications: applications.length,
      pending: applications.filter((a) => a.status === "pending").length,
      trainingCompleted: applications.filter((a) => a.status === "training_completed").length,
      appointed: applications.filter((a) => a.appointed).length,
      rejected: applications.filter((a) => a.status === "rejected").length,
    });

    // Role-based statistics
    const roleStatsData = {};
    roles.forEach((role) => {
      const roleApps = applications.filter((a) => a.role === role.name);
      roleStatsData[role.name] = {
        total: roleApps.length,
        appointed: roleApps.filter((a) => a.appointed).length,
        inTraining: roleApps.filter((a) => a.status === "pending" || a.status === "training_completed").length,
      };
    });
    setRoleStats(roleStatsData);

    // Department-based statistics
    const deptStats = departments.map((dept) => {
      const deptApps = applications.filter((a) => a.department === dept.name);
      return {
        name: dept.name,
        total: deptApps.length,
        appointed: deptApps.filter((a) => a.appointed).length,
        pending: deptApps.filter((a) => a.status === "pending").length,
      };
    });
    setDepartmentStats(deptStats);

    // Generate monthly trend data
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
    const trend = months.map((month, index) => {
      const monthApps = applications.filter(a => {
        const date = new Date(a.applicationDate);
        return date.getMonth() === index && date.getFullYear() === 2024;
      });
      return {
        month,
        applications: monthApps.length,
        appointments: monthApps.filter(a => a.appointed).length,
      };
    });
    setTrendData(trend);
  }, []);

  return (
    <div className={styles.overview}>
      <div className={styles.statsGrid}>
        <Card title="Total Applications">
          <div className={styles.statLabel}>All time</div>
          <div className={styles.statNumber}>{stats.totalApplications}</div>
        </Card>
        <Card title="Pending Review">
          <div className={styles.statLabel}>Awaiting review</div>
          <div className={styles.statNumber} style={{ color: "#ff9800" }}>
            {stats.pending}
          </div>
        </Card>
        <Card title="Training Completed">
          <div className={styles.statLabel}>Ready for appointment</div>
          <div className={styles.statNumber} style={{ color: "#2196f3" }}>
            {stats.trainingCompleted}
          </div>
        </Card>
        <Card title="Appointed">
          <div className={styles.statLabel}>Active positions</div>
          <div className={styles.statNumber} style={{ color: "#4caf50" }}>
            {stats.appointed}
          </div>
        </Card>
        <Card title="Rejected">
          <div className={styles.statLabel}>Not selected</div>
          <div className={styles.statNumber} style={{ color: "#f44336" }}>
            {stats.rejected}
          </div>
        </Card>
      </div>

      <div className={styles.chartGrid}>
        <Card title="Application Status Distribution">
          <StatusPieChart data={stats} />
        </Card>
        <Card title="Monthly Applications Trend">
          <TrendLineChart data={trendData} />
        </Card>
      </div>

      <div className={styles.chartGrid}>
        <Card title="Department Distribution">
          <DepartmentBarChart data={departmentStats} />
        </Card>
        <Card title="Role Distribution">
          <RoleBarChart data={roleStats} />
        </Card>
      </div>
    </div>
  );
};

const Reports = () => {
  const [applications, setApplications] = useState([]);
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("applications");
    if (stored) {
      const apps = JSON.parse(stored);
      setApplications(apps);

      // Generate monthly trend data
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
      const trend = months.map((month, index) => {
        const monthApps = apps.filter(a => {
          const date = new Date(a.applicationDate);
          return date.getMonth() === index && date.getFullYear() === 2024;
        });
        return {
          month,
          applications: monthApps.length,
          appointments: monthApps.filter(a => a.appointed).length,
        };
      });
      setTrendData(trend);
    }
  }, []);

  const getAppointmentRate = () => {
    if (applications.length === 0) return 0;
    const appointed = applications.filter((a) => a.appointed).length;
    return ((appointed / applications.length) * 100).toFixed(1);
  };

  const getPendingRate = () => {
    if (applications.length === 0) return 0;
    const pending = applications.filter((a) => a.status === "pending").length;
    return ((pending / applications.length) * 100).toFixed(1);
  };

  const getRoleBreakdown = () => {
    const breakdown = {};
    roles.forEach((role) => {
      const count = applications.filter((a) => a.role === role.name).length;
      if (count > 0) {
        breakdown[role.name] = count;
      }
    });
    return breakdown;
  };

  const getDepartmentBreakdown = () => {
    const breakdown = {};
    departments.forEach((dept) => {
      const count = applications.filter((a) => a.department === dept.name).length;
      if (count > 0) {
        breakdown[dept.name] = count;
      }
    });
    return breakdown;
  };

  return (
    <div className={styles.reports}>
      <div className={styles.reportStatsGrid}>
        <Card title="Reports & Analytics">
          <div className={styles.reportGrid}>
            <div className={styles.reportItem}>
              <h4>Appointment Rate</h4>
              <div className={styles.reportNumber}>{getAppointmentRate()}%</div>
            </div>
            <div className={styles.reportItem}>
              <h4>Pending Rate</h4>
              <div className={styles.reportNumber}>{getPendingRate()}%</div>
            </div>
            <div className={styles.reportItem}>
              <h4>Total Trained</h4>
              <div className={styles.reportNumber}>{applications.filter((a) => a.trainingCompleted).length}</div>
            </div>
            <div className={styles.reportItem}>
              <h4>Total Appointed</h4>
              <div className={styles.reportNumber}>{applications.filter((a) => a.appointed).length}</div>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Monthly Overview">
        <OverviewAreaChart data={trendData} />
      </Card>

      <div className={styles.chartGrid}>
        <Card title="Role Breakdown">
          <div className={styles.breakdownGrid}>
            {Object.entries(getRoleBreakdown()).map(([role, count]) => (
              <div key={role} className={styles.breakdownItem}>
                <span className={styles.breakdownLabel}>{role}</span>
                <span className={styles.breakdownCount}>{count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Department Breakdown">
          <div className={styles.breakdownGrid}>
            {Object.entries(getDepartmentBreakdown()).map(([dept, count]) => (
              <div key={dept} className={styles.breakdownItem}>
                <span className={styles.breakdownLabel}>{dept}</span>
                <span className={styles.breakdownCount}>{count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TeacherDashboard;