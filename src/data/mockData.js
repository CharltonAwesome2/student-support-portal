import { departments, roles, trainingModules } from "@constants/departments";

export { departments, roles, trainingModules };

export const mockUsers = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@cput.ac.za",
    department: "Computer Science",
    role: "Teaching Assistant",
    trained: true,
    appointed: true,
    trainingDate: "2024-01-10",
    appointmentDate: "2024-02-01",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@cput.ac.za",
    department: "Mathematics",
    role: "Tutor",
    trained: true,
    appointed: false,
    trainingDate: "2024-01-15",
    appointmentDate: null,
  },
  {
    id: 3,
    name: "Carol White",
    email: "carol@cput.ac.za",
    department: "Physics",
    role: "Mentor",
    trained: false,
    appointed: false,
    trainingDate: null,
    appointmentDate: null,
  },
];

export const placeholderPDF =
  "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PAovVGl0bGUgKEV4YW1wbGUpCi9Qcm9kdWNlciAoU2FtcGxlKQo+PgplbmRvYmoKMiAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMyAwIFIKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9Db3VudCAxCi9LaWRzIFs0IDAgUl0KPj4KZW5kb2JqCjQgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL01lZGlhQm94IFswIDAgNjEyIDc5Ml0KL1BhcmVudCAzIDAgUgovUmVzb3VyY2VzIDw8Ci9Gb250IDw8Ci9GMSA1IDAgUgo+Pgo+PgovQ29udGVudHMgNiAwIFIKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL1R5cGUgL0ZvbnQKL1N1YnR5cGUgL1R5cGUxCi9CYXNlRm9udCAvSGVsdmV0aWNhCj4+CmVuZG9iago2IDAgb2JqCjw8IC9MZW5ndGggNyAwIFIgPj4Kc3RyZWFtCkJUIC9GMSAyNCBUZiAoRXhhbXBsZSkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iago3IDAgb2JqCjUwCmVuZG9iagp4cmVmCjAgOCAwMDAwMDAwMCA2NTUzNSBmCjAwMDAwMDAxNSAwMDAwMCBuCjAwMDAwMDA3MCAwMDAwMCBuCjAwMDAwMDExNSAwMDAwMCBuCjAwMDAwMDE2MyAwMDAwMCBuCjAwMDAwMDMwNCAwMDAwMCBuCjAwMDAwMDM3NiAwMDAwMCBuCjAwMDAwMDQyOCAwMDAwMCBuCnRyYWlsZXIKPDwKL1NpemUgOAovUm9vdCAyIDAgUgo+PgpzdGFydHhyZWYKNDU3CiUlRU9GCg==";
