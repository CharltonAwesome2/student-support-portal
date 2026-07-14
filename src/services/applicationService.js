import { APPLICATION_STATUS } from '@constants/fileTypes';

const STORAGE_KEY = 'applications';

export class ApplicationService {
  static getAll() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load applications:', error);
      return [];
    }
  }

  static save(applications) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    } catch (error) {
      console.error('Failed to save applications:', error);
    }
  }

  static add(application) {
    const applications = this.getAll();
    const newApplication = {
      id: Date.now(),
      ...application,
      status: APPLICATION_STATUS.PENDING,
      trainingCompleted: false,
      appointed: false,
      applicationDate: new Date().toISOString().split('T')[0],
      trainingDate: null,
      appointmentDate: null
    };
    applications.push(newApplication);
    this.save(applications);
    return newApplication;
  }

  static update(id, updates) {
    const applications = this.getAll();
    const index = applications.findIndex(app => app.id === id);
    if (index === -1) return null;
    applications[index] = { ...applications[index], ...updates };
    this.save(applications);
    return applications[index];
  }

  static delete(id) {
    const applications = this.getAll();
    const filtered = applications.filter(app => app.id !== id);
    this.save(filtered);
    return filtered;
  }

  static getByStudent(studentNumber) {
    return this.getAll().filter(app => app.studentNumber === studentNumber);
  }

  static getByRole(role) {
    return this.getAll().filter(app => app.role === role);
  }

  static getByDepartment(department) {
    return this.getAll().filter(app => app.department === department);
  }

  static getStats() {
    const applications = this.getAll();
    return {
      total: applications.length,
      pendingTraining: applications.filter(a => a.status === APPLICATION_STATUS.PENDING).length,
      trainingCompleted: applications.filter(a => a.status === APPLICATION_STATUS.TRAINING_COMPLETED).length,
      appointed: applications.filter(a => a.appointed).length,
      rejected: applications.filter(a => a.status === APPLICATION_STATUS.REJECTED).length
    };
  }

  static getRoleStats() {
    const applications = this.getAll();
    return applications.reduce((acc, app) => {
      if (!acc[app.role]) {
        acc[app.role] = { total: 0, appointed: 0, inTraining: 0 };
      }
      acc[app.role].total++;
      if (app.appointed) acc[app.role].appointed++;
      if (app.status === APPLICATION_STATUS.PENDING || app.status === APPLICATION_STATUS.TRAINING_COMPLETED) {
        acc[app.role].inTraining++;
      }
      return acc;
    }, {});
  }

  static getAppointmentRate() {
    const applications = this.getAll();
    if (applications.length === 0) return 0;
    const appointed = applications.filter(a => a.appointed).length;
    return Number(((appointed / applications.length) * 100).toFixed(1));
  }
}