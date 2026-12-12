import brake from "../assets/Brake.svg";
import diagnostics from "../assets/Diagnostics.svg";
import wrench from "../assets/Wrench.svg";
import oilChange from "../assets/change-car-oil.svg";
import transmission from "../assets/transmission.svg";
import andMore from "../assets/andmore.svg";

const services = [
  {
    id: 1,
    name: "Oil Change",
    description: "Keep your engine running smoothly with professional oil change service.",
    img: oilChange,
  },
  {
    id: 2,
    name: "Brake Repair",
    description: "Keep stopping confidently with comprehensive brake repair.",
    img: brake,
  },
  {
    id: 3,
    name: "Front & Rear End Repair",
    description: "Service for your vehicle's suspension, steering, and cosmetic damage.",
    img: wrench,
  },
  {
    id: 4,
    name: "Transmission Services",
    description: "Maintenance, repairs, and replacements to keep you moving.",
    img: transmission,
  },
  {
    id: 5,
    name: "Electrical Work",
    description: "Diagnostics and troubleshooting for automotive electrical issues.",
    img: diagnostics,
  },
  {
    id: 6,
    name: "And More",
    description: "Contact us to ask about additional services for your vehicle.",
    img: andMore,
  },
];

export default services;
