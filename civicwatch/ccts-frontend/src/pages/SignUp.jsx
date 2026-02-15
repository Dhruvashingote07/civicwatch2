import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import MainLayout from '../layouts/MainLayout';
import { useNavigate, useLocation } from 'react-router-dom';
import { register as registerUser, login as loginUser } from '../services/authService';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export default function SignUp(){
  const { register, handleSubmit, formState:{errors}, reset } = useForm({ resolver: zodResolver(schema) });
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/file-complaint';

  async function onSubmit(data){
    try {
      await registerUser(data.email, data.password, data.name);
      await loginUser(data.email, data.password);
      navigate(from, { replace: true });
    } catch (e) {
      // minimal inline error; keep UX simple
      alert(e.message || 'Registration failed');
    }
  }

  return (
    <MainLayout>
      <div className="max-w-sm mx-auto">
        <div className="card">
          <h2 className="text-xl font-semibold">Create an account</h2>
          <p className="text-sm text-neutral-600 mt-1">Register to file and track complaints.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
            <div>
              <label className="text-sm">Name</label>
              <input {...register('name')} className="mt-1 w-full border px-3 py-2 rounded" />
              {errors.name && <div className="text-sm text-red-600">{errors.name.message}</div>}
            </div>
            <div>
              <label className="text-sm">Email</label>
              <input {...register('email')} className="mt-1 w-full border px-3 py-2 rounded" />
              {errors.email && <div className="text-sm text-red-600">{errors.email.message}</div>}
            </div>
            <div>
              <label className="text-sm">Password</label>
              <input type="password" {...register('password')} className="mt-1 w-full border px-3 py-2 rounded" />
              {errors.password && <div className="text-sm text-red-600">{errors.password.message}</div>}
            </div>

            <div className="flex gap-3">
              <button className="px-5 py-2 bg-gov text-white rounded">Create account</button>
              <button type="button" onClick={() => reset()} className="px-4 py-2 border rounded">Reset</button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  )
}
