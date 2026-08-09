export default function handler(req, res) {
  const powerData = {
    1950: { citizens: 68, states: 62, centre: 72, judiciary: 65, local: 15 },
    1976: { citizens: 53, states: 45, centre: 91, judiciary: 49, local: 17 },
    1978: { citizens: 63, states: 52, centre: 82, judiciary: 62, local: 18 },
    1993: { citizens: 67, states: 61, centre: 75, judiciary: 68, local: 45 },
    2002: { citizens: 73, states: 63, centre: 76, judiciary: 72, local: 53 },
    2016: { citizens: 76, states: 66, centre: 80, judiciary: 75, local: 58 },
    2026: { citizens: 80, states: 68, centre: 82, judiciary: 79, local: 62 }
  };
  
  res.status(200).json(powerData);
}