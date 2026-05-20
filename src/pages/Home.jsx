import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import TutorCard from '../components/TutorCard';
import Spinner from '../components/Spinner';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const BannerSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Unlock Your Potential",
      description: "Find the perfect tutor to help you master new skills and achieve your academic goals.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200",
    },
    {
      title: "Learn Anywhere, Anytime",
      description: "Connect with expert educators for online or offline sessions tailored to your schedule.",
      image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&q=80&w=1200",
    },
    {
      title: "Expert Guidance",
      description: "Get personalized attention from experienced professionals in various subjects.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-[500px] w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${
            index === currentSlide ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
        >
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center p-4">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={index === currentSlide ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-4xl md:text-6xl font-extrabold mb-4"
            >
              {slide.title}
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={index === currentSlide ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-lg md:text-xl max-w-2xl mb-8"
            >
              {slide.description}
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={index === currentSlide ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <Button asChild size="lg" className="text-lg px-8">
                <Link to="/tutors">Find Tutors</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const Home = () => {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeTutors = async () => {
      try {
        const { data } = await api.get('/tutors/home');
        setTutors(data);
      } catch (error) {
        console.error('Failed to fetch home tutors', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeTutors();
  }, []);

  return (
    <div className="flex flex-col gap-16 pb-16">
      <BannerSlider />
      
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Available Tutors</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover some of our top-rated tutors ready to help you excel in your studies.
          </p>
        </div>
        
        {loading ? (
          <Spinner />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutors.map(tutor => (
                <TutorCard key={tutor._id} tutor={tutor} />
              ))}
            </div>
            {tutors.length === 0 && (
              <div className="text-center text-muted-foreground py-12">
                No tutors available at the moment.
              </div>
            )}
            <div className="text-center mt-10">
              <Button asChild variant="outline" size="lg">
                <Link to="/tutors">View All Tutors</Link>
              </Button>
            </div>
          </>
        )}
      </section>

      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your journey to better grades starts here. Just follow these simple steps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-background p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-full mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="text-xl font-semibold mb-2">Search</h3>
              <p className="text-muted-foreground">Find the perfect tutor by subject, availability, and teaching mode.</p>
            </div>
            <div className="bg-background p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-full mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="text-xl font-semibold mb-2">Book</h3>
              <p className="text-muted-foreground">Select an available time slot and easily book your session online.</p>
            </div>
            <div className="bg-background p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-full mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="text-xl font-semibold mb-2">Learn</h3>
              <p className="text-muted-foreground">Connect with your tutor and start achieving your learning goals.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
              alt="Students learning" 
              className="rounded-xl shadow-lg"
            />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold mb-6">Why Choose MediQueue?</h2>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <div className="bg-primary/10 text-primary p-2 rounded-full h-fit">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Verified Experts</h4>
                  <p className="text-muted-foreground">All our tutors are thoroughly vetted professionals.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-primary/10 text-primary p-2 rounded-full h-fit">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Flexible Scheduling</h4>
                  <p className="text-muted-foreground">Learn at your own pace with times that fit your busy life.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-primary/10 text-primary p-2 rounded-full h-fit">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Secure Booking</h4>
                  <p className="text-muted-foreground">Your bookings are managed safely without conflicts.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
