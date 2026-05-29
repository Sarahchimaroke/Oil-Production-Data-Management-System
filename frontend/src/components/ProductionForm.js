// src/components/ProductionForm.js - Form component for production data entry
import React, { useState, useEffect } from 'react';
import api from '../api/api';

const ProductionForm = ({ onSubmit, initialData = null, onCancel }) => {
  const [formData, setFormData] = useState({
    fieldId: '',
    date: '',
    barrelsProduced: '',
    revenue: '',
    remarks: '',
  });
  const [oilFields, setOilFields] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Load oil fields for dropdown
  useEffect(() => {
    const fetchOilFields = async () => {
      try {
        const response = await api.get('/oil-fields');
        setOilFields(response.data);
      } catch (error) {
        console.error('Error fetching oil fields:', error);
      }
    };
    fetchOilFields();
  }, []);

  // Populate form if editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        fieldId: initialData.field_id || '',
        date: initialData.date ? initialData.date.split('T')[0] : '',
        barrelsProduced: initialData.barrels_produced || '',
        revenue: initialData.revenue || '',
        remarks: initialData.remarks || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fieldId) newErrors.fieldId = 'Oil field is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.barrelsProduced || formData.barrelsProduced <= 0) {
      newErrors.barrelsProduced = 'Barrels produced must be a positive number';
    }
    if (!formData.revenue || formData.revenue <= 0) {
      newErrors.revenue = 'Revenue must be a positive number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const submitData = {
        fieldId: parseInt(formData.fieldId),
        date: formData.date,
        barrelsProduced: parseFloat(formData.barrelsProduced),
        revenue: parseFloat(formData.revenue),
        remarks: formData.remarks,
      };

      await onSubmit(submitData);
      // Reset form on success
      setFormData({
        fieldId: '',
        date: '',
        barrelsProduced: '',
        revenue: '',
        remarks: '',
      });
      setErrors({});
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fieldId" className="block text-sm font-medium text-gray-700">
            Oil Field
          </label>
          <select
            id="fieldId"
            name="fieldId"
            value={formData.fieldId}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
              errors.fieldId ? 'border-red-500' : ''
            }`}
          >
            <option value="">Select an oil field</option>
            {oilFields.map(field => (
              <option key={field.field_id} value={field.field_id}>
                {field.name} - {field.company_name}
              </option>
            ))}
          </select>
          {errors.fieldId && <p className="mt-1 text-sm text-red-600">{errors.fieldId}</p>}
        </div>

        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700">
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
              errors.date ? 'border-red-500' : ''
            }`}
          />
          {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
        </div>

        <div>
          <label htmlFor="barrelsProduced" className="block text-sm font-medium text-gray-700">
            Barrels Produced
          </label>
          <input
            type="number"
            id="barrelsProduced"
            name="barrelsProduced"
            value={formData.barrelsProduced}
            onChange={handleChange}
            step="0.01"
            min="0"
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
              errors.barrelsProduced ? 'border-red-500' : ''
            }`}
          />
          {errors.barrelsProduced && <p className="mt-1 text-sm text-red-600">{errors.barrelsProduced}</p>}
        </div>

        <div>
          <label htmlFor="revenue" className="block text-sm font-medium text-gray-700">
            Revenue ($)
          </label>
          <input
            type="number"
            id="revenue"
            name="revenue"
            value={formData.revenue}
            onChange={handleChange}
            step="0.01"
            min="0"
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
              errors.revenue ? 'border-red-500' : ''
            }`}
          />
          {errors.revenue && <p className="mt-1 text-sm text-red-600">{errors.revenue}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="remarks" className="block text-sm font-medium text-gray-700">
          Remarks
        </label>
        <textarea
          id="remarks"
          name="remarks"
          rows={3}
          value={formData.remarks}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="Optional remarks..."
        />
      </div>

      <div className="flex justify-end space-x-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Saving...' : initialData ? 'Update' : 'Save'}
        </button>
      </div>
    </form>
  );
};

export default ProductionForm;
