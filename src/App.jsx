import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { places, transportModes, distanceMatrix } from './data';

const App = () => {
    const [step, setStep] = useState(1);
    const [selectedPlaces, setSelectedPlaces] = useState([]);
    const [startPoint, setStartPoint] = useState(null);
    const [selectedTransport, setSelectedTransport] = useState(transportModes[1]);
    const [result, setResult] = useState(null);

    useEffect(() => {
        if (selectedPlaces.length > 0 && (startPoint === null || !selectedPlaces.includes(startPoint))) {
            setStartPoint(selectedPlaces[0]);
        }
    }, [selectedPlaces, startPoint]);

    const calculateTSP = () => {
        const nodes = selectedPlaces.filter(id => id !== startPoint);
        const getPerms = (arr) => {
            if (arr.length <= 1) return [arr];
            let res = [];
            for (let i = 0; i < arr.length; i++) {
                const rest = getPerms([...arr.slice(0, i), ...arr.slice(i + 1)]);
                res.push(...rest.map(p => [arr[i], ...p]));
            }
            return res;
        };

        const allPermutations = getPerms(nodes);
        let minDistance = Infinity;
        let bestPath = [];

        allPermutations.forEach(perm => {
            const currentRoute = [startPoint, ...perm, startPoint];
            let currentDist = 0;
            for (let i = 0; i < currentRoute.length - 1; i++) {
                currentDist += distanceMatrix[currentRoute[i]][currentRoute[i+1]];
            }
            if (currentDist < minDistance) {
                minDistance = currentDist;
                bestPath = currentRoute;
            }
        });

        if (nodes.length === 0) {
            minDistance = 0;
            bestPath = [startPoint, startPoint];
        }

        setResult({
            distance: minDistance,
            path: bestPath,
            time: minDistance / selectedTransport.speed,
            cost: minDistance * selectedTransport.cost,
            vehicle: selectedTransport.name
        });
        setStep(3);
    };

    return (
        <div style={{ fontFamily: 'Segoe UI, Tahoma, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '20px' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '15px', padding: '40px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
                
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h1 style={{ color: '#0056b3', margin: '0', fontSize: '2.4rem', fontWeight: '900' }}>
                        NASHIK CITY TRAVEL PLANNER
                    </h1>
                    <div style={{ height: '4px', width: '80px', backgroundColor: '#28a745', margin: '10px auto', borderRadius: '2px' }}></div>
                </div>

                <AnimatePresence mode="wait">
                    {/* STEP 1: DESTINATIONS */}
                    {step === 1 && (
                        <motion.div key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <h2 style={{ fontSize: '1.2rem', marginBottom: '25px', textAlign: 'center', color: '#555' }}>Step 1: Select Locations</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                                {places.map(p => (
                                    <div 
                                        key={p.id} 
                                        onClick={() => setSelectedPlaces(prev => prev.includes(p.id) ? prev.filter(x => x !== p.id) : [...prev, p.id])}
                                        style={{ 
                                            border: selectedPlaces.includes(p.id) ? '3px solid #0056b3' : '1px solid #ddd', 
                                            borderRadius: '12px', 
                                            padding: '10px', 
                                            cursor: 'pointer', 
                                            textAlign: 'center',
                                            backgroundColor: selectedPlaces.includes(p.id) ? '#f0faff' : '#fff'
                                        }}
                                    >
                                        <img src={p.img} alt={p.name} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
                                        <p style={{ fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>{p.name}</p>
                                    </div>
                                ))}
                            </div>
                            <button 
                                disabled={selectedPlaces.length < 2} 
                                onClick={() => setStep(2)} 
                                style={{ width: '100%', marginTop: '30px', padding: '18px', backgroundColor: '#0056b3', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', opacity: selectedPlaces.length < 2 ? 0.6 : 1 }}
                            >
                                Continue to Transport
                            </button>
                        </motion.div>
                    )}

                    {/* STEP 2: TRANSPORT */}
                    {step === 2 && (
                        <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <h2 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Step 2: Choose Start Point & Transport</h2>
                            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '10px' }}>Where will you start?</label>
                            <select value={startPoint || ''} onChange={(e) => setStartPoint(parseInt(e.target.value))} style={{ width: '100%', padding: '12px', marginBottom: '25px', borderRadius: '8px', border: '1px solid #ccc' }}>
                                {selectedPlaces.map(id => (
                                    <option key={id} value={id}>{places.find(p => p.id === id).name}</option>
                                ))}
                            </select>

                            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '10px' }}>Transport Mode:</label>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '30px' }}>
                                {transportModes.map(m => (
                                    <div 
                                        key={m.name} 
                                        onClick={() => setSelectedTransport(m)}
                                        style={{ border: selectedTransport.name === m.name ? '3px solid #0056b3' : '1px solid #ddd', padding: '15px', textAlign: 'center', cursor: 'pointer', borderRadius: '10px', backgroundColor: selectedTransport.name === m.name ? '#f0faff' : '#fff' }}
                                    >
                                        <img src={m.img} alt={m.name} style={{ width: '50px', height: '50px', marginBottom: '5px' }} />
                                        <p style={{ fontSize: '12px', fontWeight: 'bold', margin: 0 }}>{m.name}</p>
                                    </div>
                                ))}
                            </div>

                            <button onClick={calculateTSP} style={{ width: '100%', padding: '18px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>Generate Optimized Route</button>
                            <button onClick={() => setStep(1)} style={{ width: '100%', marginTop: '10px', background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontWeight: '600' }}>← Go Back</button>
                        </motion.div>
                    )}

                    {/* STEP 3: RESULTS */}
                    {step === 3 && result && (
                        <motion.div key="s3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div style={{ backgroundColor: '#2c3e50', color: '#fff', padding: '25px', borderRadius: '12px', marginBottom: '25px', textAlign: 'center' }}>
                                <h2 style={{ margin: 0 }}>OPTIMIZED ITINERARY</h2>
                                <p style={{ opacity: 0.7, fontSize: '14px' }}>Traveling via {result.vehicle}</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '30px' }}>
                                <div style={{ background: '#f8f9fa', padding: '20px', textAlign: 'center', borderRadius: '12px', border: '1px solid #eee' }}>
                                    <span style={{ fontSize: '11px', color: '#888', fontWeight: 'bold' }}>DISTANCE</span>
                                    <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '5px 0', color: '#0056b3' }}>{result.distance} km</p>
                                </div>
                                <div style={{ background: '#f8f9fa', padding: '20px', textAlign: 'center', borderRadius: '12px', border: '1px solid #eee' }}>
                                    <span style={{ fontSize: '11px', color: '#888', fontWeight: 'bold' }}>TIME</span>
                                    <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '5px 0', color: '#0056b3' }}>{result.time.toFixed(1)} h</p>
                                </div>
                                <div style={{ background: '#f8f9fa', padding: '20px', textAlign: 'center', borderRadius: '12px', border: '1px solid #eee' }}>
                                    <span style={{ fontSize: '11px', color: '#888', fontWeight: 'bold' }}>COST</span>
                                    <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '5px 0', color: '#28a745' }}>₹{result.cost}</p>
                                </div>
                            </div>

                            <div style={{ borderLeft: '4px solid #dee2e6', marginLeft: '25px', paddingLeft: '30px' }}>
                                {result.path.map((pid, idx) => (
                                    <div key={idx} style={{ marginBottom: '25px', position: 'relative' }}>
                                        <div style={{ position: 'absolute', left: '-43px', top: '0', background: '#0056b3', color: '#fff', width: '24px', height: '24px', borderRadius: '50%', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', border: '4px solid #fff' }}>{idx+1}</div>
                                        <p style={{ margin: 0, fontWeight: '700', fontSize: '1.2rem', color: '#333' }}>{places.find(p => p.id === pid).name}</p>
                                        {idx === 0 && <span style={{ fontSize: '11px', color: '#28a745', fontWeight: '800' }}>START POINT</span>}
                                    </div>
                                ))}
                            </div>

                            <button onClick={() => { setStep(1); setSelectedPlaces([]); setResult(null); }} style={{ width: '100%', marginTop: '30px', padding: '15px', backgroundColor: '#eee', color: '#555', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>Plan New Journey</button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default App;