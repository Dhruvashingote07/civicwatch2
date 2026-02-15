import React, { useState } from 'react';
import MainLayout from '../layouts/MainLayout';

export default function TrackComplaint(){
  const [ref, setRef] = useState('');
  const [status, setStatus] = useState(null);

  function checkStatus(e){
    e.preventDefault();
    if (!ref) return;
    setStatus({ id: ref, status: 'IN_PROGRESS', department: 'Procurement', history: [ {date: '2025-11-10', note: 'Received'}, {date:'2025-11-16', note: 'Assigned to department'} ] });
  }

  return (
    <MainLayout>
      <div className="max-w-md mx-auto">
        <h1 className="header-title">Track Complaint</h1>
        <p className="subtle mt-1">Enter your complaint reference number to view current status and history.</p>

        <form onSubmit={checkStatus} className="mt-6">
          <div className="card">
            <label className="text-sm">Complaint Reference</label>
            <input value={ref} onChange={(e)=>setRef(e.target.value)} placeholder="e.g., C-1234" className="mt-1 w-full border px-3 py-2 rounded" />
            <div className="mt-3 text-sm text-neutral-600">Tips: Reference provided at submission. Check spelling/capitalization.</div>
            <div className="mt-4 flex gap-3">
              <button className="px-4 py-2 bg-gov text-white rounded">Check Status</button>
              <button type="button" onClick={()=>{setRef(''); setStatus(null);}} className="px-4 py-2 border rounded">Reset</button>
            </div>
          </div>
        </form>

        {status && (
          <div className="card mt-6">
            <h3 className="font-semibold">Status: {status.status.replace('_',' ')}</h3>
            <div className="text-sm text-neutral-600 mt-2">Assigned to: {status.department}</div>
            <div className="mt-4">
              <h4 className="font-medium">History</h4>
              <ul className="mt-2 text-sm text-neutral-700 space-y-2">
                {status.history.map((h,i)=> <li key={i}>{h.date}: {h.note}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
