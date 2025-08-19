import React, { useState } from 'react';
import './App.css';
import InputField from './components/InputField/InputField';
import DataTable, { Column } from './components/DataTable/DataTable';

interface User {
  id: number;
  name: string;
  email: string;
}

function App() {
  const [value, setValue] = useState('');

  const columns: Column<User>[] = [
    { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
    { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  ];

  const data: User[] = [
    { id: 1, name: 'Asif', email: 'asif@example.com' },
    { id: 2, name: 'Rahul', email: 'rahul@example.com' },
    { id: 3, name: 'Neha', email: 'neha@example.com' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-10">
        <header className="flex items-center justify-between">
          <h1 className="text-3xl md:text-5xl font-extrabold text-blue-600 drop-shadow-sm">
            <span className="mr-2">🚀</span>Demo Components
          </h1>
        </header>

        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-xl ring-1 ring-gray-100 hover:shadow-2xl transition transform hover:-translate-y-0.5">
          <h2 className="text-xl md:text-2xl font-semibold mb-6 text-gray-800">
            User Input
          </h2>
          <div className="max-w-lg">
            <InputField
              label="Full Name"
              placeholder="Enter your name"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              helperText="This is a helper text"
            />
          </div>
        </section>

        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-xl ring-1 ring-gray-100 hover:shadow-2xl transition transform hover:-translate-y-0.5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800">User List</h2>
            <span className="text-sm text-gray-500 hidden md:inline">Sortable • Selectable</span>
          </div>
          <div className="overflow-x-auto">
            <DataTable<User>
              data={data}
              columns={columns}
              selectable
              onRowSelect={(rows) => console.log('Selected:', rows)}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
