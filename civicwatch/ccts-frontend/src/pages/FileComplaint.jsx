import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import MainLayout from '../layouts/MainLayout';

const schema = z.object({
  title: z.string().min(5, 'Please enter a short title'),
  department: z.string().min(2, 'Choose a department'),
  description: z.string().min(20, 'Provide details (at least 20 characters)'),
});

export default function FileComplaint(){
  const { register, handleSubmit, formState: {errors}, reset } = useForm({ resolver: zodResolver(schema) });

  function onSubmit(){
    // frontend-only demo
    alert('Complaint submitted. Reference: C-1234');
    reset();
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="header-title">File a Complaint</h1>
        <p className="subtle mt-1">Use this form to submit allegations. Provide accurate details to help the investigation.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6">
          <div className="card">
            <h3 className="font-semibold">Complaint Details</h3>
            <div className="mt-3 grid grid-cols-1 gap-4">
              <div>
                <label className="text-sm">Title</label>
                <input {...register('title')} placeholder="Short summary (e.g., Bribe at local office)" className="mt-1 w-full border px-3 py-2 rounded" />
                {errors.title && <p className="text-sm text-red-600">{errors.title.message}</p>}
              </div>

              <div>
                <label className="text-sm">Department</label>
                <select {...register('department')} className="mt-1 w-full border px-3 py-2 rounded">
                  <option value="">Select department</option>
                  <option>Licensing</option>
                  <option>Procurement</option>
                  <option>Personnel</option>
                </select>
                {errors.department && <p className="text-sm text-red-600">{errors.department.message}</p>}
              </div>

              <div>
                <label className="text-sm">Description</label>
                <textarea {...register('description')} rows={6} placeholder="Describe what happened, when, who was involved" className="mt-1 w-full border px-3 py-2 rounded" />
                {errors.description && <p className="text-sm text-red-600">{errors.description.message}</p>}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button type="submit" className="px-5 py-2 bg-gov text-white rounded">Submit Complaint</button>
            <button type="button" onClick={() => reset()} className="px-5 py-2 border rounded">Reset</button>
          </div>
        </form>
      </div>
    </MainLayout>
  )
}
