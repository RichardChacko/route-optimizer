// Simulated fleet data for 100 vehicles operating in the Greater Toronto Area
// Each trip includes actual route vs optimal route with GPS waypoints

// Real make/model fleet vehicles
const vehicleModels = [
  { make: 'Ford', model: 'Transit 250', type: 'Cargo Van' },
  { make: 'Ford', model: 'Transit 350', type: 'Cargo Van' },
  { make: 'Ford', model: 'E-Transit', type: 'Cargo Van' },
  { make: 'Ford', model: 'F-150', type: 'Pickup Truck' },
  { make: 'Ford', model: 'F-250 Super Duty', type: 'Pickup Truck' },
  { make: 'Ford', model: 'F-350', type: 'Pickup Truck' },
  { make: 'Ford', model: 'Maverick', type: 'Pickup Truck' },
  { make: 'Ford', model: 'Escape', type: 'SUV' },
  { make: 'Ford', model: 'Explorer', type: 'SUV' },
  { make: 'Chevrolet', model: 'Express 2500', type: 'Cargo Van' },
  { make: 'Chevrolet', model: 'Express 3500', type: 'Cargo Van' },
  { make: 'Chevrolet', model: 'Silverado 1500', type: 'Pickup Truck' },
  { make: 'Chevrolet', model: 'Silverado 2500HD', type: 'Pickup Truck' },
  { make: 'Chevrolet', model: 'Colorado', type: 'Pickup Truck' },
  { make: 'Chevrolet', model: 'Equinox', type: 'SUV' },
  { make: 'RAM', model: '1500', type: 'Pickup Truck' },
  { make: 'RAM', model: '2500', type: 'Pickup Truck' },
  { make: 'RAM', model: '3500', type: 'Pickup Truck' },
  { make: 'RAM', model: 'ProMaster 1500', type: 'Cargo Van' },
  { make: 'RAM', model: 'ProMaster 2500', type: 'Cargo Van' },
  { make: 'RAM', model: 'ProMaster City', type: 'Cargo Van' },
  { make: 'Toyota', model: 'Tacoma', type: 'Pickup Truck' },
  { make: 'Toyota', model: 'Tundra', type: 'Pickup Truck' },
  { make: 'Toyota', model: 'RAV4', type: 'SUV' },
  { make: 'Toyota', model: 'Highlander', type: 'SUV' },
  { make: 'Toyota', model: 'Camry', type: 'Sedan' },
  { make: 'Toyota', model: 'Corolla', type: 'Sedan' },
  { make: 'GMC', model: 'Sierra 1500', type: 'Pickup Truck' },
  { make: 'GMC', model: 'Sierra 2500HD', type: 'Pickup Truck' },
  { make: 'GMC', model: 'Savana 2500', type: 'Cargo Van' },
  { make: 'GMC', model: 'Canyon', type: 'Pickup Truck' },
  { make: 'GMC', model: 'Terrain', type: 'SUV' },
  { make: 'Mercedes-Benz', model: 'Sprinter 2500', type: 'Cargo Van' },
  { make: 'Mercedes-Benz', model: 'Sprinter 3500', type: 'Box Truck' },
  { make: 'Mercedes-Benz', model: 'Metris', type: 'Cargo Van' },
  { make: 'Nissan', model: 'NV200', type: 'Cargo Van' },
  { make: 'Nissan', model: 'Frontier', type: 'Pickup Truck' },
  { make: 'Nissan', model: 'Titan', type: 'Pickup Truck' },
  { make: 'Nissan', model: 'Rogue', type: 'SUV' },
  { make: 'Honda', model: 'Ridgeline', type: 'Pickup Truck' },
  { make: 'Honda', model: 'CR-V', type: 'SUV' },
  { make: 'Honda', model: 'Civic', type: 'Sedan' },
  { make: 'Honda', model: 'Accord', type: 'Sedan' },
  { make: 'Hyundai', model: 'Santa Cruz', type: 'Pickup Truck' },
  { make: 'Hyundai', model: 'Tucson', type: 'SUV' },
  { make: 'Hyundai', model: 'Elantra', type: 'Sedan' },
  { make: 'Isuzu', model: 'NPR HD', type: 'Box Truck' },
  { make: 'Isuzu', model: 'NRR', type: 'Box Truck' },
  { make: 'Isuzu', model: 'FTR', type: 'Box Truck' },
  { make: 'Freightliner', model: 'M2 106', type: 'Box Truck' },
  { make: 'Freightliner', model: 'Sprinter 3500XD', type: 'Box Truck' },
  { make: 'Hino', model: '195', type: 'Box Truck' },
  { make: 'Hino', model: '268', type: 'Box Truck' },
  { make: 'Kenworth', model: 'K270', type: 'Box Truck' },
  { make: 'Peterbilt', model: '220', type: 'Box Truck' },
  { make: 'Tesla', model: 'Model 3', type: 'Sedan' },
  { make: 'Tesla', model: 'Model Y', type: 'SUV' },
  { make: 'Volkswagen', model: 'ID.4', type: 'SUV' },
  { make: 'Kia', model: 'Sportage', type: 'SUV' },
  { make: 'Subaru', model: 'Outback', type: 'SUV' },
];

// Driver names pool
const driverNames = [
  'M. Thompson', 'S. Patel', 'J. Williams', 'A. Rodriguez', 'K. Chen',
  'R. Johnson', 'L. Kim', 'D. Brown', 'T. Singh', 'N. Garcia',
  'P. Lee', 'C. Martin', 'H. Wilson', 'B. Taylor', 'E. Anderson',
  'F. Thomas', 'G. Jackson', 'I. White', 'W. Harris', 'O. Clark',
  'V. Nguyen', 'Y. Santos', 'Z. Ali', 'Q. Murphy', 'X. Rivera',
  'U. Campbell', 'J. Mitchell', 'A. Phillips', 'R. Evans', 'S. Edwards',
  'D. Collins', 'M. Stewart', 'K. Sanchez', 'L. Morris', 'H. Rogers',
  'T. Reed', 'B. Cook', 'N. Morgan', 'P. Bell', 'C. Murphy',
  'E. Bailey', 'F. Rivera', 'G. Cooper', 'I. Richardson', 'W. Cox',
  'O. Howard', 'V. Ward', 'Y. Torres', 'Z. Peterson', 'Q. Gray',
  'X. Ramirez', 'U. James', 'J. Watson', 'A. Brooks', 'R. Kelly',
  'S. Sanders', 'D. Price', 'M. Bennett', 'K. Wood', 'L. Barnes',
  'H. Ross', 'T. Henderson', 'B. Coleman', 'N. Jenkins', 'P. Perry',
  'C. Powell', 'E. Long', 'F. Patterson', 'G. Hughes', 'I. Flores',
  'W. Washington', 'O. Butler', 'V. Simmons', 'Y. Foster', 'Z. Gonzales',
  'Q. Bryant', 'X. Alexander', 'U. Russell', 'J. Griffin', 'A. Diaz',
  'R. Hayes', 'S. Myers', 'D. Ford', 'M. Hamilton', 'K. Graham',
  'L. Sullivan', 'H. Wallace', 'T. Woods', 'B. Cole', 'N. West',
  'P. Jordan', 'C. Owens', 'E. Reynolds', 'F. Fisher', 'G. Ellis',
  'I. Harrison', 'W. Gibson', 'O. McDonald', 'V. Cruz', 'Y. Marshall',
];

// Build 100 vehicles with real make/models
const vehicles = [];
for (let i = 0; i < 100; i++) {
  const model = vehicleModels[i % vehicleModels.length];
  vehicles.push({
    id: `V-${String(i + 1).padStart(3, '0')}`,
    name: `${model.make} ${model.model}`,
    driver: driverNames[i],
    type: model.type,
    make: model.make,
    model: model.model,
  });
}

// GTA landmarks/areas for realistic route generation
const gtaLocations = {
  depot: { lat: 43.6532, lng: -79.3832, name: 'Downtown Toronto Depot' },
  scarborough: { lat: 43.7731, lng: -79.2577, name: 'Scarborough Hub' },
  mississauga: { lat: 43.5890, lng: -79.6441, name: 'Mississauga Warehouse' },
  brampton: { lat: 43.7315, lng: -79.7624, name: 'Brampton Distribution' },
  markham: { lat: 43.8561, lng: -79.3370, name: 'Markham Office' },
  northYork: { lat: 43.7615, lng: -79.4111, name: 'North York Centre' },
  etobicoke: { lat: 43.6205, lng: -79.5132, name: 'Etobicoke Terminal' },
  vaughan: { lat: 43.8361, lng: -79.4983, name: 'Vaughan Mills Area' },
  richmond: { lat: 43.8828, lng: -79.4403, name: 'Richmond Hill' },
  oakville: { lat: 43.4675, lng: -79.6877, name: 'Oakville Depot' },
  ajax: { lat: 43.8509, lng: -79.0204, name: 'Ajax Service Centre' },
  pickering: { lat: 43.8384, lng: -79.0868, name: 'Pickering Hub' },
  milton: { lat: 43.5183, lng: -79.8774, name: 'Milton Hub' },
  burlington: { lat: 43.3255, lng: -79.7990, name: 'Burlington Centre' },
  whitby: { lat: 43.8975, lng: -78.9429, name: 'Whitby Terminal' },
  newmarket: { lat: 44.0592, lng: -79.4613, name: 'Newmarket Depot' },
};

// Generate waypoints between two points with slight variations
function generateWaypoints(start, end, count, deviation = 0) {
  const points = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const lat = start.lat + (end.lat - start.lat) * t + (Math.random() - 0.5) * deviation;
    const lng = start.lng + (end.lng - start.lng) * t + (Math.random() - 0.5) * deviation;
    points.push([lat, lng]);
  }
  return points;
}

// Calculate distance between two GPS points (Haversine formula)
function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Calculate total route distance from waypoints
function routeDistance(waypoints) {
  let total = 0;
  for (let i = 1; i < waypoints.length; i++) {
    total += haversineDistance(
      waypoints[i - 1][0], waypoints[i - 1][1],
      waypoints[i][0], waypoints[i][1]
    );
  }
  return total;
}

// Route templates (origin → destination pairs)
const routeTemplates = [
  { from: 'depot', to: 'scarborough' },
  { from: 'depot', to: 'mississauga' },
  { from: 'depot', to: 'brampton' },
  { from: 'depot', to: 'markham' },
  { from: 'depot', to: 'northYork' },
  { from: 'depot', to: 'etobicoke' },
  { from: 'mississauga', to: 'brampton' },
  { from: 'scarborough', to: 'markham' },
  { from: 'northYork', to: 'vaughan' },
  { from: 'etobicoke', to: 'mississauga' },
  { from: 'depot', to: 'richmond' },
  { from: 'depot', to: 'oakville' },
  { from: 'mississauga', to: 'oakville' },
  { from: 'scarborough', to: 'ajax' },
  { from: 'scarborough', to: 'pickering' },
  { from: 'markham', to: 'richmond' },
  { from: 'vaughan', to: 'brampton' },
  { from: 'northYork', to: 'scarborough' },
  { from: 'etobicoke', to: 'oakville' },
  { from: 'depot', to: 'vaughan' },
  { from: 'mississauga', to: 'milton' },
  { from: 'oakville', to: 'burlington' },
  { from: 'ajax', to: 'whitby' },
  { from: 'richmond', to: 'newmarket' },
  { from: 'depot', to: 'milton' },
  { from: 'depot', to: 'burlington' },
  { from: 'depot', to: 'whitby' },
  { from: 'depot', to: 'newmarket' },
  { from: 'brampton', to: 'milton' },
  { from: 'vaughan', to: 'newmarket' },
];

// Fuel cost per km by vehicle type (CAD)
const fuelCostPerKm = {
  'Cargo Van': 0.18,
  'Pickup Truck': 0.22,
  'Box Truck': 0.30,
  'Sedan': 0.12,
  'SUV': 0.19,
};

// Generate 600 trips over a month (scaled for 100 vehicles)
const seededRandom = (seed) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const rand = seededRandom(42);

function generateTrips() {
  const trips = [];

  for (let i = 0; i < 600; i++) {
    const vehicle = vehicles[Math.floor(rand() * vehicles.length)];
    const template = routeTemplates[Math.floor(rand() * routeTemplates.length)];
    const origin = gtaLocations[template.from];
    const destination = gtaLocations[template.to];

    // Day of the month (1-28)
    const day = Math.floor(rand() * 28) + 1;
    const hour = Math.floor(rand() * 12) + 6; // 6 AM to 6 PM
    const minute = Math.floor(rand() * 60);

    // Optimal route: straight-ish path with minimal deviation
    const optimalWaypoints = generateWaypoints(origin, destination, 8, 0.002);
    const optimalDist = routeDistance(optimalWaypoints);

    // Actual route: more deviation (simulating detours, traffic reroutes)
    const deviationFactor = 0.01 + rand() * 0.03;
    const actualWaypoints = generateWaypoints(origin, destination, 12, deviationFactor);
    const actualDist = routeDistance(actualWaypoints);

    // Ensure actual is always >= optimal
    const adjustedActualDist = Math.max(actualDist, optimalDist * (1.05 + rand() * 0.35));

    const costPerKm = fuelCostPerKm[vehicle.type];
    const optimalFuelCost = optimalDist * costPerKm;
    const actualFuelCost = adjustedActualDist * costPerKm;

    // Time calculations (avg speed 35-55 km/h in GTA)
    const avgSpeed = 35 + rand() * 20;
    const optimalTime = (optimalDist / avgSpeed) * 60;
    const actualTime = (adjustedActualDist / (avgSpeed * (0.7 + rand() * 0.25))) * 60;

    const efficiency = Math.round((optimalDist / adjustedActualDist) * 100);

    trips.push({
      id: `TRIP-${String(i + 1).padStart(4, '0')}`,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      driver: vehicle.driver,
      vehicleType: vehicle.type,
      date: `2026-02-${String(day).padStart(2, '0')}`,
      time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      origin: origin.name,
      destination: destination.name,
      optimalRoute: optimalWaypoints,
      actualRoute: actualWaypoints,
      optimalDistance: Math.round(optimalDist * 10) / 10,
      actualDistance: Math.round(adjustedActualDist * 10) / 10,
      distanceWasted: Math.round((adjustedActualDist - optimalDist) * 10) / 10,
      optimalFuelCost: Math.round(optimalFuelCost * 100) / 100,
      actualFuelCost: Math.round(actualFuelCost * 100) / 100,
      fuelWasted: Math.round((actualFuelCost - optimalFuelCost) * 100) / 100,
      optimalTime: Math.round(optimalTime),
      actualTime: Math.round(actualTime),
      timeWasted: Math.round(actualTime - optimalTime),
      efficiency,
    });
  }

  return trips.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}

// Bottleneck / high-traffic zones in GTA
const bottleneckZones = [
  { lat: 43.6532, lng: -79.3832, radius: 800, intensity: 0.9, name: 'Downtown Core' },
  { lat: 43.6710, lng: -79.3868, radius: 600, intensity: 0.85, name: 'Yorkville / Bloor' },
  { lat: 43.6426, lng: -79.3871, radius: 500, intensity: 0.8, name: 'Gardiner / Lakeshore' },
  { lat: 43.7060, lng: -79.3985, radius: 700, intensity: 0.75, name: 'Eglinton & Yonge' },
  { lat: 43.7735, lng: -79.3435, radius: 600, intensity: 0.7, name: 'Highway 401 / DVP' },
  { lat: 43.6365, lng: -79.4286, radius: 500, intensity: 0.65, name: 'Gardiner / Jameson' },
  { lat: 43.5960, lng: -79.6030, radius: 700, intensity: 0.7, name: 'QEW / Mississauga' },
  { lat: 43.7283, lng: -79.6076, radius: 500, intensity: 0.6, name: 'Highway 410 / Brampton' },
  { lat: 43.7942, lng: -79.4163, radius: 500, intensity: 0.65, name: 'Highway 401 / Allen' },
  { lat: 43.7780, lng: -79.2880, radius: 600, intensity: 0.6, name: 'Highway 401 / Scarborough' },
  { lat: 43.8150, lng: -79.4330, radius: 400, intensity: 0.55, name: 'Highway 407 / Bathurst' },
  { lat: 43.8550, lng: -79.3370, radius: 400, intensity: 0.5, name: 'Highway 7 / Markham' },
];

export const trips = generateTrips();
export { vehicles, gtaLocations, bottleneckZones, fuelCostPerKm };

// Aggregate stats
export function getFleetStats() {
  const allTrips = trips;
  const totalTrips = allTrips.length;
  const totalDistanceWasted = allTrips.reduce((sum, t) => sum + t.distanceWasted, 0);
  const totalFuelWasted = allTrips.reduce((sum, t) => sum + t.fuelWasted, 0);
  const totalTimeWasted = allTrips.reduce((sum, t) => sum + t.timeWasted, 0);
  const avgEfficiency = Math.round(allTrips.reduce((sum, t) => sum + t.efficiency, 0) / totalTrips);

  return {
    totalTrips,
    totalDistanceWasted: Math.round(totalDistanceWasted),
    totalFuelWasted: Math.round(totalFuelWasted * 100) / 100,
    totalTimeWasted: Math.round(totalTimeWasted),
    avgEfficiency,
    activeVehicles: vehicles.length,
  };
}

// Get stats per vehicle
export function getVehicleStats() {
  const stats = {};
  vehicles.forEach((v) => {
    stats[v.id] = {
      ...v,
      trips: 0,
      totalDistanceWasted: 0,
      totalFuelWasted: 0,
      totalTimeWasted: 0,
      efficiencySum: 0,
    };
  });

  trips.forEach((t) => {
    const s = stats[t.vehicleId];
    if (s) {
      s.trips++;
      s.totalDistanceWasted += t.distanceWasted;
      s.totalFuelWasted += t.fuelWasted;
      s.totalTimeWasted += t.timeWasted;
      s.efficiencySum += t.efficiency;
    }
  });

  return Object.values(stats)
    .map((s) => ({
      ...s,
      totalDistanceWasted: Math.round(s.totalDistanceWasted * 10) / 10,
      totalFuelWasted: Math.round(s.totalFuelWasted * 100) / 100,
      avgEfficiency: s.trips > 0 ? Math.round(s.efficiencySum / s.trips) : 0,
    }))
    .sort((a, b) => b.totalFuelWasted - a.totalFuelWasted);
}

// Daily stats for trend chart
export function getDailyStats() {
  const daily = {};
  trips.forEach((t) => {
    if (!daily[t.date]) {
      daily[t.date] = { date: t.date, trips: 0, distanceWasted: 0, fuelWasted: 0, efficiencySum: 0 };
    }
    daily[t.date].trips++;
    daily[t.date].distanceWasted += t.distanceWasted;
    daily[t.date].fuelWasted += t.fuelWasted;
    daily[t.date].efficiencySum += t.efficiency;
  });

  return Object.values(daily)
    .map((d) => ({
      ...d,
      distanceWasted: Math.round(d.distanceWasted * 10) / 10,
      fuelWasted: Math.round(d.fuelWasted * 100) / 100,
      avgEfficiency: Math.round(d.efficiencySum / d.trips),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
