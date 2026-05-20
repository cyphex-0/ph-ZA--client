import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { MapPin, BookOpen, Clock, DollarSign, User, Building, Calendar as CalendarIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const TutorDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const fetchTutor = async () => {
      try {
        const { data } = await api.get(`/tutors/${id}`);
        setTutor(data);
      } catch (error) {
        toast.error('Failed to fetch tutor details');
        navigate('/tutors');
      } finally {
        setLoading(false);
      }
    };
    fetchTutor();
  }, [id, navigate]);

  const handleBookSession = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      await api.post('/bookings', {
        tutorId: tutor._id,
        tutorName: tutor.tutorName,
        studentName: user.name,
        studentEmail: user.email,
        phone,
      });
      toast.success('Session booked successfully!');
      setIsBookingOpen(false);
      setTutor({ ...tutor, totalSlot: tutor.totalSlot - 1 });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book session');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <Spinner fullScreen />;
  if (!tutor) return null;

  const isSlotAvailable = tutor.totalSlot > 0;
  const isDateAvailable = new Date().getTime() >= new Date(tutor.sessionStartDate).getTime();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden shadow-lg border-border/50">
          <div className="h-64 sm:h-80 w-full relative">
            <img 
              src={tutor.photoUrl} 
              alt={tutor.tutorName} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">{tutor.tutorName}</h1>
              <div className="flex flex-wrap gap-4 text-sm font-medium">
                <span className="bg-primary px-3 py-1 rounded-full">{tutor.teachingMode}</span>
                <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {tutor.subject}</span>
              </div>
            </div>
          </div>
          
          <CardContent className="p-6 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold border-b pb-2 mb-4">Tutor Information</h3>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <Building className="w-5 h-5 text-primary shrink-0" />
                      <div>
                        <p className="font-medium">Institution</p>
                        <p className="text-muted-foreground">{tutor.institution}</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <User className="w-5 h-5 text-primary shrink-0" />
                      <div>
                        <p className="font-medium">Experience</p>
                        <p className="text-muted-foreground">{tutor.experience}</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <MapPin className="w-5 h-5 text-primary shrink-0" />
                      <div>
                        <p className="font-medium">Location</p>
                        <p className="text-muted-foreground">{tutor.location}</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold border-b pb-2 mb-4">Availability & Pricing</h3>
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-center">
                      <DollarSign className="w-5 h-5 text-primary shrink-0" />
                      <div className="flex-1 flex justify-between items-center">
                        <span className="font-medium">Hourly Fee</span>
                        <span className="text-xl font-bold text-primary">${tutor.hourlyFee}</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <Clock className="w-5 h-5 text-primary shrink-0" />
                      <div>
                        <p className="font-medium">Available Days</p>
                        <p className="text-muted-foreground">{tutor.availableDays} ({tutor.availableTimeSlot})</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <CalendarIcon className="w-5 h-5 text-primary shrink-0" />
                      <div>
                        <p className="font-medium">Session Start Date</p>
                        <p className="text-muted-foreground">{new Date(tutor.sessionStartDate).toLocaleDateString()}</p>
                      </div>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-muted/50 p-6 rounded-lg text-center border">
                  <p className="mb-2">Available Slots Left</p>
                  <p className={`text-4xl font-black ${isSlotAvailable ? 'text-primary' : 'text-destructive'}`}>
                    {tutor.totalSlot}
                  </p>
                  
                  <div className="mt-6">
                    <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
                      <DialogTrigger asChild>
                        <Button 
                          size="lg" 
                          className="w-full text-lg h-12"
                          disabled={!isSlotAvailable || !isDateAvailable}
                        >
                          {!isSlotAvailable ? 'Fully Booked' : !isDateAvailable ? 'Not Available Yet' : 'Book Session'}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Book Session</DialogTitle>
                          <DialogDescription>
                            Confirm your details to book a session with {tutor.tutorName}.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleBookSession} className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label>Tutor ID</Label>
                            <Input value={tutor._id} readOnly disabled className="bg-muted" />
                          </div>
                          <div className="space-y-2">
                            <Label>Tutor Name</Label>
                            <Input value={tutor.tutorName} readOnly disabled className="bg-muted" />
                          </div>
                          <div className="space-y-2">
                            <Label>Student Name</Label>
                            <Input value={user?.name || ''} readOnly disabled className="bg-muted" />
                          </div>
                          <div className="space-y-2">
                            <Label>Student Email</Label>
                            <Input value={user?.email || ''} readOnly disabled className="bg-muted" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Your Phone Number</Label>
                            <Input 
                              id="phone" 
                              value={phone} 
                              onChange={(e) => setPhone(e.target.value)} 
                              required 
                              placeholder="+1 234 567 8900"
                            />
                          </div>
                          <DialogFooter className="mt-6">
                            <Button type="button" variant="outline" onClick={() => setIsBookingOpen(false)}>Cancel</Button>
                            <Button type="submit" disabled={bookingLoading}>
                              {bookingLoading ? 'Booking...' : 'Confirm Booking'}
                            </Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                    
                    {!isSlotAvailable && (
                      <p className="text-destructive text-sm mt-2 font-medium">This session is fully booked. You can't join at the moment.</p>
                    )}
                    {isSlotAvailable && !isDateAvailable && (
                      <p className="text-destructive text-sm mt-2 font-medium">Booking is not available yet for this tutor.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TutorDetails;
