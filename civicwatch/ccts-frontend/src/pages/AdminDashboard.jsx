import React, { useEffect, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import ComplaintList from '../components/ComplaintList';
import StatCard from '../components/StatCard';
import { FileText } from 'lucide-react';

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    let mounted = true;
    async function fetchComplaints() {
      setLoading(true);
      try {
        // Demo mock data
        const res = { data: mockComplaints() };
        if (mounted) setComplaints(res.data);
      } catch {
        // ignore
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchComplaints();
    return () => (mounted = false);
  }, []);

  function mockComplaints() {
    return [
      { id: 'C-1001', title: 'Illegal collection at municipal office', status: 'OPEN', department: 'Local Admin' },
      { id: 'C-1002', title: 'Corruption in procurement', status: 'IN_PROGRESS', department: 'Procurement' },
    ];
  }


  return (
    <MainLayout>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="header-title">Admin Dashboard</h1>
          <p className="subtle mt-1">Overview of submissions and administrative actions.</p>
        </div>
        <div className="w-64">
          <StatCard label="Pending" value="42" hint="Needs attention" icon={<FileText />} />
        </div>
      </div>

      <div className="mt-6">
        <label className="text-sm mr-2">Filter:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border rounded px-2 py-1">
          <option value="ALL">All</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      <div className="mt-6">
        {loading ? (
          <div>Loading complaints...</div>
        ) : (
          <ComplaintList items={complaints.filter(c => filter === 'ALL' || c.status === filter)} />
        )}
      </div>
    </MainLayout>
  );
}
