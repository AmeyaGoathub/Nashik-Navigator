// 1. Import your local images
import cityCenter from './assets/citycenter.png';
import trimbakeshwar from './assets/trimbak.jpg';
import panchvati from './assets/ramkund.jpg';
import pandavleni from './assets/Pandav.jpg';
import muktidham from './assets/mukti.jpg';
import sula from './assets/sula.webp';
import someshwar from './assets/someshwar.jpg';
import coinMuseum from './assets/coin.jpg';
import anjneri from './assets/anjneri.jpg';
import kalaram from './assets/kalaram.webp';

// 2. Map them to the places object
export const places = [
    { id: 0, name: "Nashik City Center", img: cityCenter },
    { id: 1, name: "Trimbakeshwar Temple", img: trimbakeshwar },
    { id: 2, name: "Panchvati (Ramkund)", img: panchvati },
    { id: 3, name: "Pandav Leni Caves", img: pandavleni },
    { id: 4, name: "Muktidham Temple", img: muktidham },
    { id: 5, name: "Sula Vineyards", img: sula },
    { id: 6, name: "Someshwar Waterfall", img: someshwar },
    { id: 7, name: "Coin Museum", img: coinMuseum },
    { id: 8, name: "Anjneri Hill", img: anjneri },
    { id: 9, name: "Kalaram Temple", img: kalaram }
];

export const transportModes = [
    { name: "Bike", speed: 40, cost: 5, icon: "🚲", img: "https://img.icons8.com/color/96/motorcycle.png" },
    { name: "Car", speed: 50, cost: 10, icon: "🚗", img: "https://img.icons8.com/color/96/car--v1.png" },
    { name: "Taxi", speed: 45, cost: 15, icon: "🚕", img: "https://img.icons8.com/color/96/taxi.png" }
];

export const distanceMatrix = [
    [0, 28, 3, 8, 6, 12, 10, 5, 20, 4],
    [28, 0, 25, 22, 24, 35, 32, 27, 10, 26],
    [3, 25, 0, 6, 5, 10, 9, 4, 18, 2],
    [8, 22, 6, 0, 7, 14, 12, 6, 16, 7],
    [6, 24, 5, 7, 0, 11, 10, 5, 19, 4],
    [12, 35, 10, 14, 11, 0, 5, 13, 25, 11],
    [10, 32, 9, 12, 10, 5, 0, 11, 22, 9],
    [5, 27, 4, 6, 5, 13, 11, 0, 19, 4],
    [20, 10, 18, 16, 19, 25, 22, 19, 0, 18],
    [4, 26, 2, 7, 4, 11, 9, 4, 18, 0]
];