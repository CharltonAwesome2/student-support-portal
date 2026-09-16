import React, { useState, useEffect } from "react";
import Card from "@components/common/Card";
import { mockUsers } from "@data/mockData";
import styles from "./Users.module.css";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Load from localStorage or use mock data
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      // Add approved field to mock data
      const usersWithApproval = mockUsers.map(user => ({
        ...user,
        approved: user.appointed || false // Use appointed as approval status
      }));
      setUsers(usersWithApproval);
      localStorage.setItem("users", JSON.stringify(usersWithApproval));
    }
  }, []);

  const toggleApproval = (userId) => {
    const updatedUsers = users.map((user) => 
      user.id === userId 
        ? { ...user, approved: !user.approved } 
        : user
    );
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  // Filter functions
  const filterAll = () => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }
  };

  const filterApproved = () => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) {
      const filtered = JSON.parse(storedUsers).filter(user => user.approved === true);
      setUsers(filtered);
    }
  };

  const filterPending = () => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) {
      const filtered = JSON.parse(storedUsers).filter(user => user.approved === false);
      setUsers(filtered);
    }
  };

  return (
    <div className={styles.usersPage}>
      <Card title="Users Management">
        <div className={styles.userControls}>
          <button className={styles.filterBtn} onClick={filterAll}>All Users</button>
          <button className={styles.filterBtn} onClick={filterApproved}>Approved</button>
          <button className={styles.filterBtn} onClick={filterPending}>Pending</button>
        </div>
        <div className={styles.userTable}>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Role</th>
                <th>Training</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.department}</td>
                  <td>{user.role}</td>
                  <td>{user.trained ? "✅ Completed" : "❌ Not trained"}</td>
                  <td>
                    <span className={`${styles.statusBadge} ${user.approved ? styles.approved : styles.pending}`}>
                      {user.approved ? "✅ Appointed" : "⏳ Pending"}
                    </span>
                  </td>
                  <td>
                    <button
                      className={user.approved ? styles.revokeBtn : styles.approveBtn}
                      onClick={() => toggleApproval(user.id)}
                    >
                      {user.approved ? "Revoke" : "Approve"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Users;