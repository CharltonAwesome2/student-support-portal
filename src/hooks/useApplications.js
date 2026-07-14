import { useState, useEffect, useCallback } from 'react';
import { ApplicationService } from '@services/applicationService';

export const useApplications = (filters = {}) => {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [roleStats, setRoleStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadApplications = useCallback(() => {
    setLoading(true);
    setError(null);
    
    try {
      let allApps = ApplicationService.getAll();
      
      // Apply filters
      if (filters.studentNumber) {
        allApps = allApps.filter(app => app.studentNumber === filters.studentNumber);
      }
      if (filters.role && filters.role !== 'All') {
        allApps = allApps.filter(app => app.role === filters.role);
      }
      if (filters.department && filters.department !== 'All') {
        allApps = allApps.filter(app => app.department === filters.department);
      }
      if (filters.status && filters.status !== 'All') {
        allApps = allApps.filter(app => app.status === filters.status);
      }
      
      setApplications(allApps);
      setStats(ApplicationService.getStats());
      setRoleStats(ApplicationService.getRoleStats());
    } catch (err) {
      setError(err.message);
      console.error('Failed to load applications:', err);
    } finally {
      setLoading(false);
    }
  }, [filters.studentNumber, filters.role, filters.department, filters.status]);

  const updateStatus = useCallback((appId, action) => {
    const updates = {
      complete_training: {
        trainingCompleted: true,
        status: 'training_completed',
        trainingDate: new Date().toISOString().split('T')[0]
      },
      appoint: {
        appointed: true,
        status: 'appointed',
        appointmentDate: new Date().toISOString().split('T')[0]
      },
      reject: { status: 'rejected' }
    };

    const updated = ApplicationService.update(appId, updates[action]);
    if (updated) {
      setApplications(prev => prev.map(app => app.id === appId ? updated : app));
      setStats(ApplicationService.getStats());
      setRoleStats(ApplicationService.getRoleStats());
    }
    return updated;
  }, []);

  const addApplication = useCallback((application) => {
    const newApp = ApplicationService.add(application);
    setApplications(prev => [...prev, newApp]);
    setStats(ApplicationService.getStats());
    setRoleStats(ApplicationService.getRoleStats());
    return newApp;
  }, []);

  const deleteApplication = useCallback((appId) => {
    const filtered = ApplicationService.delete(appId);
    setApplications(filtered);
    setStats(ApplicationService.getStats());
    setRoleStats(ApplicationService.getRoleStats());
  }, []);

  const reload = useCallback(() => {
    loadApplications();
  }, [loadApplications]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  return {
    applications,
    stats,
    roleStats,
    loading,
    error,
    updateStatus,
    addApplication,
    deleteApplication,
    reload
  };
};