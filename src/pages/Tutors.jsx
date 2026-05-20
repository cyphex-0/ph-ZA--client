import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import TutorCard from '../components/TutorCard';
import Spinner from '../components/Spinner';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import toast from 'react-hot-toast';

const Tutors = () => {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fetchTutors = useCallback(async () => {
    setLoading(true);
    try {
      let url = '/tutors?';
      if (searchQuery) url += `search=${searchQuery}&`;
      if (startDate) url += `startDate=${startDate}&`;
      if (endDate) url += `endDate=${endDate}&`;
      
      const { data } = await api.get(url);
      setTutors(data);
    } catch (error) {
      toast.error('Failed to fetch tutors');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, startDate, endDate]);

  useEffect(() => {
    fetchTutors();
  }, [fetchTutors]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTutors();
  };

  const handleReset = () => {
    setSearchQuery('');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">Find Your Perfect Tutor</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Browse through our extensive list of qualified tutors and book a session that fits your schedule.
        </p>
      </div>

      <div className="bg-muted/30 p-6 rounded-lg mb-8 border border-border/50 shadow-sm">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="w-full md:w-1/3 space-y-2">
            <Label htmlFor="search">Search by Name</Label>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="E.g. John Doe"
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="w-full md:w-1/4 space-y-2">
            <Label htmlFor="startDate">Registered After</Label>
            <Input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="w-full md:w-1/4 space-y-2">
            <Label htmlFor="endDate">Registered Before</Label>
            <Input
              id="endDate"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div className="w-full md:w-auto flex gap-2">
            <Button type="submit" className="w-full md:w-auto">Filter</Button>
            <Button type="button" variant="outline" onClick={handleReset} className="w-full md:w-auto">Reset</Button>
          </div>
        </form>
      </div>

      {loading ? (
        <Spinner />
      ) : tutors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map(tutor => (
            <TutorCard key={tutor._id} tutor={tutor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-muted/20 rounded-lg border border-border/50">
          <h3 className="text-2xl font-bold mb-2">No tutors found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search or filter criteria.</p>
          <Button onClick={handleReset}>Clear Filters</Button>
        </div>
      )}
    </div>
  );
};

export default Tutors;
