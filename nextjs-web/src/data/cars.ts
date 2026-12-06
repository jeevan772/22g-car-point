export interface CarListing {
  id: string;
  budgetLabel: string;
  priceNum: number;
  category: "under1l" | "sedan" | "suv";
  name: string;
  model: string;
  year: string;
  fuel: string;
  phone: string;
  about: string;
  images: string[];
}

export const CARS: CarListing[] = [
  {
    id: "car-50k",
    budgetLabel: "₹50,000",
    priceNum: 50000,
    category: "under1l",
    name: "Honda City V",
    model: "2015",
    year: "2015",
    fuel: "Petrol",
    phone: "+91 98765 43210",
    about: "Well maintained, single owner, good condition with excellent mileage.",
    images: ["/images/white-sedan.png", "/images/red-hatchback.png", "/images/blue-sedan.png", "/images/black-suv.png"]
  },
  {
    id: "car-100k",
    budgetLabel: "₹1,00,000",
    priceNum: 100000,
    category: "under1l",
    name: "Maruti Swift VXi",
    model: "2016",
    year: "2016",
    fuel: "Petrol",
    phone: "+91 98765 43211",
    about: "Smooth engine, chilled AC, clean interior, and complete service records.",
    images: ["/images/red-hatchback.png", "/images/white-sedan.png", "/images/blue-sedan.png", "/images/black-suv.png"]
  },
  {
    id: "car-150k",
    budgetLabel: "₹1,50,000",
    priceNum: 150000,
    category: "sedan",
    name: "Hyundai Verna SX",
    model: "2017",
    year: "2017",
    fuel: "Diesel",
    phone: "+91 98765 43212",
    about: "Highway-ready diesel sedan with alloy wheels, reverse camera, and valid insurance.",
    images: ["/images/blue-sedan.png", "/images/white-sedan.png", "/images/red-hatchback.png", "/images/black-suv.png"]
  },
  {
    id: "car-200k",
    budgetLabel: "₹2,00,000",
    priceNum: 200000,
    category: "suv",
    name: "Maruti Vitara Brezza",
    model: "2018",
    year: "2018",
    fuel: "Diesel",
    phone: "+91 98765 43213",
    about: "Spacious compact SUV with new tyres, dual airbags, and non-accidental guarantee.",
    images: ["/images/white-sedan.png", "/images/black-suv.png", "/images/blue-sedan.png", "/images/red-hatchback.png"]
  },
  {
    id: "car-250k",
    budgetLabel: "₹2,50,000",
    priceNum: 250000,
    category: "suv",
    name: "Hyundai Creta SX",
    model: "2019",
    year: "2019",
    fuel: "Petrol",
    phone: "+91 98765 43214",
    about: "Top-condition black SUV with touchscreen infotainment, cruise control, and clean RC.",
    images: ["/images/black-suv.png", "/images/white-sedan.png", "/images/blue-sedan.png", "/images/red-hatchback.png"]
  },
  {
    id: "car-300k",
    budgetLabel: "₹3,00,000",
    priceNum: 300000,
    category: "sedan",
    name: "Honda Civic VX",
    model: "2020",
    year: "2020",
    fuel: "Petrol",
    phone: "+91 98765 43215",
    about: "Executive sedan with sunroof, automatic climate control, and showroom service history.",
    images: ["/images/blue-sedan.png", "/images/black-suv.png", "/images/white-sedan.png", "/images/red-hatchback.png"]
  }
];
