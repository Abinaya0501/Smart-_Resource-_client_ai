import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import apiClient from '../api/apiClient';
import { useNotification } from '../context/NotificationContext';

const CreateListingPage = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title required').min(5, 'Title too short'),
    category: Yup.string().required('Category required'),
    type: Yup.string().required('Type required'),
    description: Yup.string().required('Description required').min(10),
    price: Yup.number().min(0, 'Price cannot be negative'),
    quantity: Yup.number().when('category', {
      is: (cat) => ['food', 'vegetables', 'clothes'].includes(cat),
      then: Yup.number().required('Quantity required'),
      otherwise: Yup.number()
    }),
    city: Yup.string().required('City required'),
    state: Yup.string().required('State required')
  });

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const payload = {
        title: values.title,
        category: values.category,
        type: values.type,
        description: values.description,
        price: parseFloat(values.price || 0),
        quantity: values.quantity || 1,
        location: {
          street: values.street || '',
          city: values.city,
          state: values.state,
          zipCode: values.zipCode || '',
          coordinates: {
            type: 'Point',
            coordinates: [0, 0] // Will be updated with GPS
          }
        }
      };

      const response = await apiClient.post('/listings/create', payload);

      showSuccess('Listing created successfully!');
      navigate('/listings');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">➕ Create New Listing</h1>

        <Formik
          initialValues={{
            title: '',
            category: '',
            type: '',
            description: '',
            price: '',
            quantity: '',
            street: '',
            city: '',
            state: '',
            zipCode: ''
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched }) => (
            <Form className="bg-white rounded-lg shadow-lg p-6 space-y-6">
              {/* Basic Info */}
              <div>
                <h2 className="text-xl font-bold mb-4">📝 Basic Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Title</label>
                    <Field
                      name="title"
                      type="text"
                      placeholder="e.g., Organic Vegetables from Farm"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    />
                    {errors.title && touched.title && (
                      <ErrorMessage name="title" component="div" className="text-red-500 text-sm mt-1" />
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Category</label>
                      <Field
                        as="select"
                        name="category"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      >
                        <option value="">Select Category</option>
                        <option value="food">🍱 Food</option>
                        <option value="vegetables">🥦 Vegetables</option>
                        <option value="clothes">👕 Clothes</option>
                        <option value="furniture">🪑 Furniture</option>
                        <option value="books">📚 Books</option>
                        <option value="learning">📖 Learning</option>
                        <option value="teaching">🎓 Teaching</option>
                        <option value="volunteering">🤝 Volunteering</option>
                      </Field>
                      {errors.category && touched.category && (
                        <ErrorMessage name="category" component="div" className="text-red-500 text-sm mt-1" />
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Type</label>
                      <Field
                        as="select"
                        name="type"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      >
                        <option value="">Select Type</option>
                        <option value="give">📤 Give (Share)</option>
                        <option value="receive">🎁 Receive (Need)</option>
                      </Field>
                      {errors.type && touched.type && (
                        <ErrorMessage name="type" component="div" className="text-red-500 text-sm mt-1" />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Description</label>
                    <Field
                      as="textarea"
                      name="description"
                      rows="4"
                      placeholder="Describe the item or service in detail..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    />
                    {errors.description && touched.description && (
                      <ErrorMessage name="description" component="div" className="text-red-500 text-sm mt-1" />
                    )}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div>
                <h2 className="text-xl font-bold mb-4">📊 Details</h2>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Quantity</label>
                    <Field
                      name="quantity"
                      type="number"
                      placeholder="e.g., 5"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Price (₹)</label>
                    <Field
                      name="price"
                      type="number"
                      placeholder="0 for Free"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <h2 className="text-xl font-bold mb-4">📍 Location</h2>

                <div className="space-y-4">
                  <Field
                    name="street"
                    type="text"
                    placeholder="Street Address"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Field
                        name="city"
                        type="text"
                        placeholder="City"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      />
                      {errors.city && touched.city && (
                        <ErrorMessage name="city" component="div" className="text-red-500 text-sm mt-1" />
                      )}
                    </div>

                    <div>
                      <Field
                        name="state"
                        type="text"
                        placeholder="State"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                      />
                      {errors.state && touched.state && (
                        <ErrorMessage name="state" component="div" className="text-red-500 text-sm mt-1" />
                      )}
                    </div>
                  </div>

                  <Field
                    name="zipCode"
                    type="text"
                    placeholder="ZIP Code"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
                >
                  {loading ? '⏳ Creating...' : '✅ Create Listing'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/listings')}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 rounded-lg transition"
                >
                  ❌ Cancel
                </button>
              </div>

              {/* Message */}
              <div className="text-center text-sm text-gray-600 pt-4 border-t border-gray-200">
                <p>💚 10% of transaction profit supports NGOs ❤️</p>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default CreateListingPage;
