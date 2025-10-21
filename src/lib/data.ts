import { Bot, FileText, Wrench } from 'lucide-react';

export const vehicles = [
  {
    id: 'VW-VRT-001',
    name: 'Volkswagen Virtus Highline',
    telematicsData: JSON.stringify({
      mileage: 45021,
      engineTemp: 92,
      oilLife: '65%',
      tirePressure: { fl: 33, fr: 33, rl: 34, rr: 34 },
      fuelLevel: '78%',
    }),
    historicalServiceData: JSON.stringify([
      { date: '2023-01-15', service: '15,000km service', notes: 'Routine checkup, oil change.' },
      { date: '2023-07-20', service: '30,000km service', notes: 'Replaced brake pads, tire rotation.' },
      { date: '2023-09-01', service: 'Ad-hoc', notes: 'Minor scratch repair on front bumper.' },
    ]),
  },
  {
    id: 'VW-TGN-002',
    name: 'Volkswagen Taigun GT',
    telematicsData: JSON.stringify({
      mileage: 28910,
      engineTemp: 88,
      oilLife: '82%',
      tirePressure: { fl: 35, fr: 34, rl: 35, rr: 35 },
      fuelLevel: '55%',
    }),
    historicalServiceData: JSON.stringify([
      { date: '2023-05-10', service: '15,000km service', notes: 'Routine checkup.' },
      { date: '2024-01-12', service: 'Ad-hoc', notes: 'AC cooling coil cleaned.' },
    ]),
  },
  {
    id: 'VW-POL-003',
    name: 'Volkswagen Polo Highline Plus',
    telematicsData: JSON.stringify({
      mileage: 89123,
      engineTemp: 95,
      oilLife: '25%',
      tirePressure: { fl: 32, fr: 33, rl: 32, rr: 32 },
      fuelLevel: '40%',
    }),
    historicalServiceData: JSON.stringify([
      { date: '2022-11-25', service: '60,000km service', notes: 'Major service, timing belt replaced.' },
      { date: '2023-08-15', service: '75,000km service', notes: 'Oil change, air filter replacement.' },
      { date: '2024-02-20', service: 'Ad-hoc', notes: 'Battery replacement.' },
    ]),
  },
  {
    id: 'VW-TIG-004',
    name: 'Volkswagen Tiguan Elegance',
    telematicsData: JSON.stringify({
      mileage: 15345,
      engineTemp: 90,
      oilLife: '90%',
      tirePressure: { fl: 36, fr: 36, rl: 37, rr: 37 },
      fuelLevel: '95%',
    }),
    historicalServiceData: JSON.stringify([
      { date: '2024-03-01', service: '15,000km service', notes: 'First service, all checks passed.' },
    ]),
  },
    {
    id: 'VW-VRT-005',
    name: 'Volkswagen Virtus GT',
    telematicsData: JSON.stringify({
      mileage: 8540,
      engineTemp: 89,
      oilLife: '95%',
      tirePressure: { fl: 34, fr: 34, rl: 34, rr: 34 },
      fuelLevel: '68%',
    }),
    historicalServiceData: JSON.stringify([
       { date: '2024-05-20', service: 'Ad-hoc', notes: 'Ceramic coating applied.' },
    ]),
  },
  {
    id: 'VW-TGN-006',
    name: 'Volkswagen Taigun Topline',
    telematicsData: JSON.stringify({
      mileage: 52341,
      engineTemp: 93,
      oilLife: '45%',
      tirePressure: { fl: 33, fr: 32, rl: 33, rr: 33 },
      fuelLevel: '35%',
    }),
    historicalServiceData: JSON.stringify([
        { date: '2023-03-10', service: '30,000km service', notes: 'Routine checkup.' },
        { date: '2023-09-22', service: '45,000km service', notes: 'Brake fluid changed.' },
    ]),
  },
];

export const telematicsHistory = {
  mileage: [
    { month: 'Jan', value: 38000 },
    { month: 'Feb', value: 39500 },
    { month: 'Mar', value: 41000 },
    { month: 'Apr', value: 42500 },
    { month: 'May', value: 44000 },
    { month: 'Jun', value: 45021 },
  ],
  oilLife: [
    { month: 'Jan', value: 90 },
    { month: 'Feb', value: 85 },
    { month: 'Mar', value: 80 },
    { month: 'Apr', value: 75 },
    { month: 'May', value: 70 },
    { month: 'Jun', value: 65 },
  ],
};

export const recommendations = [
  {
    id: 1,
    title: 'Upgrade to Performance Tires',
    description: 'Enhance your driving experience with our new range of performance tires. Better grip, improved handling.',
    image: 'car-1',
    cta: 'Learn More',
  },
  {
    id: 2,
    title: 'Extended Warranty Package',
    description: 'Secure peace of mind with our comprehensive extended warranty. Covers major components for 2 more years.',
    image: 'car-2',
    cta: 'Get Quote',
  },
  {
    id: 3,
    title: 'Recall Notice: Infotainment Update',
    description: 'A critical software update is available for your infotainment system. Please book a service appointment.',
    image: 'car-3',
    cta: 'Book Now',
  },
  {
    id: 4,
    title: 'Monsoon Season Check-up',
    description: 'Ensure your vehicle is ready for the rains. Special package for wiper blades, tires, and brake checks.',
    image: 'car-4',
    cta: 'View Offer',
  },
  {
    id: 5,
    title: 'New: All-Weather Floor Mats',
    description: 'Protect your car\'s interior with our durable and stylish all-weather floor mats. Perfect for any season.',
    image: 'car-5',
    cta: 'Shop Now',
  },
  {
    id: 6,
    title: 'Professional Detailing Service',
    description: 'Restore your car\'s showroom shine. Our detailing package includes deep cleaning, polishing, and waxing.',
    image: 'car-detailing',
    cta: 'Book an Appointment',
  },
  {
    id: 7,
    title: 'Roadside Assistance Plan',
    description: 'Never get stranded. Our 24/7 roadside assistance provides support for flat tires, battery issues, and more.',
    image: 'roadside-assistance',
    cta: 'Subscribe Now',
  }
];

export const aiMetrics = [
  {
    title: 'Chatbot Invocations',
    value: '2,350',
    change: '+20.1% from last month',
    icon: Bot,
  },
  {
    title: 'Maintenance Predictions',
    value: '431',
    change: '+15.2% from last month',
    icon: Wrench,
  },
  {
    title: 'Document Scans',
    value: '892',
    change: '+33.0% from last month',
    icon: FileText,
  },
];

export const tokenUsageData = [
  { date: '2024-06-18', tokens: 45000 },
  { date: '2024-06-19', tokens: 48000 },
  { date: '2024-06-20', tokens: 52000 },
  { date: '2024-06-21', tokens: 49000 },
  { date: '2024-06-22', tokens: 55000 },
  { date: '2024-06-23', tokens: 58000 },
  { date: '2024-06-24', tokens: 61000 },
];

export const modelPerformanceData = [
  {
    modelName: 'chatbotVehicleInfo',
    accuracy: 98.2,
    latency: 150,
    status: 'Online',
  },
  {
    modelName: 'suggestMaintenanceSchedule',
    accuracy: 94.5,
    latency: 450,
    status: 'Online',
  },
  {
    modelName: 'summarizeDocument',
    accuracy: 96.8,
    latency: 800,
    status: 'Online',
  },
  {
    modelName: 'summarizeServiceHistory',
    accuracy: 92.1,
    latency: 320,
    status: 'Degraded',
  },
];

export const userFeedback = [
  {
    id: 1,
    user: 'Rohan Sharma',
    comment: 'The chatbot gave me the exact info I needed about my Taigun\'s service schedule. Very impressive!',
    feature: 'AI Chatbot',
    date: '2024-06-23',
    rating: 'positive',
  },
  {
    id: 2,
    user: 'Priya Patel',
    comment: 'Maintenance prediction for my Polo seems a bit off. It suggested a service I just had done.',
    feature: 'Predictive Maintenance',
    date: '2024-06-22',
    rating: 'negative',
  },
  {
    id: 3,
    user: 'Amit Singh',
    comment: 'Document scanner worked perfectly for my insurance renewal form. Saved me a lot of typing.',
    feature: 'Document Processing',
    date: '2024-06-21',
    rating: 'positive',
  },
];
