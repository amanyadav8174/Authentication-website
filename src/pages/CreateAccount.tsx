import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import BackButton from '../components/BackButton';
import { useAuth } from '../contexts/AuthContext';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  companyName: string;
  isAgency: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  password?: string;
}

function CreateAccount() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const success = signup(formData);
      if (success) {
        navigate('/account-settings');
      } else {
        setErrors({ email: 'An account with this email already exists' });
      }
    }
  };

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field as keyof FormErrors]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <BackButton />
        <Card>
          <form onSubmit={handleSubmit} className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Create your PopX account
            </h1>

            <Input
              label="Full Name*"
              type="text"
              placeholder="Enter full name"
              value={formData.fullName}
              onChange={handleChange('fullName')}
              error={errors.fullName}
            />

            <Input
              label="Phone number*"
              type="tel"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange('phone')}
              error={errors.phone}
            />

            <Input
              label="Email address*"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange('email')}
              error={errors.email}
            />

            <Input
              label="Password *"
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange('password')}
              error={errors.password}
            />

            <Input
              label="Company name"
              type="text"
              placeholder="Enter company name"
              value={formData.companyName}
              onChange={handleChange('companyName')}
            />

            <div className="mb-6">
              <p className="text-gray-900 font-medium mb-3">Are you an Agency?*</p>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="isAgency"
                    checked={formData.isAgency === true}
                    onChange={() => setFormData({ ...formData, isAgency: true })}
                    className="w-5 h-5 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-gray-700">Yes</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="isAgency"
                    checked={formData.isAgency === false}
                    onChange={() => setFormData({ ...formData, isAgency: false })}
                    className="w-5 h-5 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-gray-700">No</span>
                </label>
              </div>
            </div>

            <Button type="submit" fullWidth>
              Create Account
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default CreateAccount;
