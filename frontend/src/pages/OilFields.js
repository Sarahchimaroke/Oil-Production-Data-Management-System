// src/pages/OilFields.js - Oil Fields management page
import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

const OilFields = () => {
  const { user } = useAuth();
  const [oilFields, setOilFields] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    companyId: '',
  });
  const [formLoading, setFormLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [fieldsResponse, companiesResponse] = await Promise.all([
        api.get('/oil-fields'),
        api.get('/companies')
      ]);
      setOilFields(fieldsResponse.data);
      setCompanies(companiesResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Field name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.companyId) newErrors.companyId = 'Company is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormLoading(true);
    try {
      const submitData = {
        name: formData.name,
        location: formData.location,
        companyId: parseInt(formData.companyId),
      };

      if (editingField) {
        await api.put(`/oil-fields/${editingField.field_id}`, submitData);
      } else {
        await api.post('/oil-fields', submitData);
      }
      await fetchData();
      resetForm();
    } catch (error) {
      console.error('Error saving oil field:', error);
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (field) => {
    setEditingField(field);
    setFormData({
      name: field.name,
      location: field.location,
      companyId: field.company_id.toString(),
    });
    setShowForm(true);
  };

  const handleDelete = async (fieldId) => {
    if (!window.confirm('Are you sure you want to delete this oil field?')) return;

    try {
      await api.delete(`/oil-fields/${fieldId}`);
      await fetchData();
    } catch (error) {
      console.error('Error deleting oil field:', error);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', location: '', companyId: '' });
    setEditingField(null);
    setShowForm(false);
    setErrors({});
  };

  // Filter oil fields based on user role
  const filteredFields = user?.role === 'Company'
    ? oilFields.filter(field => field.company_id === user.company_id)
    : oilFields;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Oil Fields</h1>
        {(user?.role === 'Admin' || user?.role === 'Company') && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Add Oil Field
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            {editingField ? 'Edit Oil Field' : 'Add New Oil Field'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Field Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
                  errors.name ? 'border-red-500' : ''
                }`}
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
                  errors.location ? 'border-red-500' : ''
                }`}
              />
              {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
            </div>
            <div>
              <label htmlFor="companyId" className="block text-sm font-medium text-gray-700">
                Company
              </label>
              <select
                id="companyId"
                name="companyId"
                value={formData.companyId}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
                  errors.companyId ? 'border-red-500' : ''
                }`}
              >
                <option value="">Select a company</option>
                {companies.map(company => (
                  <option key={company.company_id} value={company.company_id}>
                    {company.name}
                  </option>
                ))}
              </select>
              {errors.companyId && <p className="mt-1 text-sm text-red-600">{errors.companyId}</p>}
            </div>
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={resetForm}
                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={formLoading}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
              >
                {formLoading ? 'Saving...' : editingField ? 'Update' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredFields.length === 0 ? (
            <li className="px-6 py-4 text-center text-gray-500">
              No oil fields found. Add your first oil field above.
            </li>
          ) : (
            filteredFields.map((field) => (
              <li key={field.field_id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">{field.name}</h3>
                    <p className="text-sm text-gray-500">Location: {field.location}</p>
                    <p className="text-sm text-gray-500">Company: {field.company_name}</p>
                  </div>
                  {(user?.role === 'Admin' || user?.role === 'Company') && (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(field)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(field.field_id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default OilFields;
