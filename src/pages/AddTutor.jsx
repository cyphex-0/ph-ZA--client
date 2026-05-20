import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import api from '../utils/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import toast from 'react-hot-toast';

const AddTutor = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    tutorName: user?.name || '',
    photoUrl: '',
    subject: '',
    availableDays: '',
    availableTimeSlot: '',
    hourlyFee: '',
    totalSlot: '',
    sessionStartDate: '',
    institution: '',
    experience: '',
    location: '',
    teachingMode: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        hourlyFee: Number(formData.hourlyFee),
        totalSlot: Number(formData.totalSlot),
        createdByEmail: user.email,
      };
      await api.post('/tutors', payload);
      toast.success('Tutor added successfully');
      navigate('/my-tutors');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add tutor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-3xl mx-auto shadow-md border-border/50">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Add Tutor</CardTitle>
          <CardDescription>Create a new tutor profile to offer your teaching services.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="tutorName">Tutor Name</Label>
                <Input id="tutorName" value={formData.tutorName} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="photoUrl">Photo URL</Label>
                <Input id="photoUrl" type="url" value={formData.photoUrl} onChange={handleChange} required placeholder="https://example.com/photo.jpg" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="subject">Subject / Category</Label>
                <Select onValueChange={(value) => handleSelectChange('subject', value)} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Biology">Biology</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="History">History</SelectItem>
                    <SelectItem value="Art">Art</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="teachingMode">Teaching Mode</Label>
                <Select onValueChange={(value) => handleSelectChange('teachingMode', value)} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select teaching mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Online">Online</SelectItem>
                    <SelectItem value="Offline">Offline</SelectItem>
                    <SelectItem value="Both">Both</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="availableDays">Available Days</Label>
                <Input id="availableDays" value={formData.availableDays} onChange={handleChange} required placeholder="E.g., Mon - Fri" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="availableTimeSlot">Available Time Slot</Label>
                <Input id="availableTimeSlot" value={formData.availableTimeSlot} onChange={handleChange} required placeholder="E.g., 5:00 PM - 8:00 PM" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hourlyFee">Hourly Fee ($)</Label>
                <Input id="hourlyFee" type="number" min="0" value={formData.hourlyFee} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="totalSlot">Total Slots</Label>
                <Input id="totalSlot" type="number" min="1" value={formData.totalSlot} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sessionStartDate">Session Start Date</Label>
                <Input id="sessionStartDate" type="date" value={formData.sessionStartDate} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="institution">Institution</Label>
                <Input id="institution" value={formData.institution} onChange={handleChange} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Experience</Label>
                <Input id="experience" value={formData.experience} onChange={handleChange} required placeholder="E.g., 2 Years" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" value={formData.location} onChange={handleChange} required placeholder="Area/City" />
              </div>
            </div>

            <Button type="submit" className="w-full mt-6" disabled={loading}>
              {loading ? 'Submitting...' : 'Add Tutor'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddTutor;
