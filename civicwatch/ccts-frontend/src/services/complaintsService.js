import api from './api';

export async function getAllComplaints() {
  const res = await api.get('/complaints');
  return res.data;
}

export async function updateComplaintStatus(id, data) {
  const res = await api.patch(`/complaints/${id}`, data);
  return res.data;
}

export async function assignDepartment(id, department) {
  return updateComplaintStatus(id, { department });
}

export async function closeComplaint(id) {
  return updateComplaintStatus(id, { status: 'CLOSED' });
}
