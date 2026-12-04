const flights = [
  { id: 1, airline: "Emirates", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "DXB", fromTime: "08:30", toTime: "13:20", duration: "2h 50m", stop: "Non-stop", price: 320 },
  { id: 2, airline: "FlyDubai", airlineIcon: "🛫", icon: "🛫", from: "CAI", to: "DXB", fromTime: "10:15", toTime: "15:00", duration: "2h 45m", stop: "Non-stop", price: 280 },
  { id: 3, airline: "Qatar Airways", airlineIcon: "🛩️", icon: "🛩️", from: "CAI", to: "DXB", fromTime: "07:00", toTime: "13:20", duration: "5h 20m", stop: "1 Stop", price: 310 },
  { id: 4, airline: "Etihad Airways", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "AUH", fromTime: "09:10", toTime: "13:05", duration: "2h 55m", stop: "Non-stop", price: 295 },
  { id: 5, airline: "Turkish Airlines", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "IST", fromTime: "04:40", toTime: "08:10", duration: "2h 30m", stop: "Non-stop", price: 245 },
  { id: 6, airline: "EgyptAir", airlineIcon: "🛫", icon: "🛫", from: "CAI", to: "JED", fromTime: "11:20", toTime: "13:25", duration: "2h 05m", stop: "Non-stop", price: 210 },
  { id: 7, airline: "Saudia", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "RUH", fromTime: "14:00", toTime: "17:10", duration: "2h 10m", stop: "Non-stop", price: 230 },
  { id: 8, airline: "Lufthansa", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "FRA", fromTime: "06:30", toTime: "10:45", duration: "4h 15m", stop: "Non-stop", price: 410 },
  { id: 9, airline: "Air France", airlineIcon: "🛫", icon: "🛫", from: "CAI", to: "CDG", fromTime: "03:20", toTime: "08:10", duration: "4h 50m", stop: "Non-stop", price: 395 },
  { id: 10, airline: "British Airways", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "LHR", fromTime: "08:00", toTime: "12:35", duration: "4h 35m", stop: "Non-stop", price: 430 },
  { id: 11, airline: "Aegean Airlines", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "ATH", fromTime: "12:15", toTime: "14:20", duration: "2h 05m", stop: "Non-stop", price: 260 },
  { id: 12, airline: "Royal Jordanian", airlineIcon: "🛫", icon: "🛫", from: "CAI", to: "AMM", fromTime: "16:30", toTime: "18:00", duration: "1h 30m", stop: "Non-stop", price: 190 },
  { id: 13, airline: "Air Arabia", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "SHJ", fromTime: "09:45", toTime: "14:15", duration: "2h 30m", stop: "Non-stop", price: 255 },
  { id: 14, airline: "Oman Air", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "MCT", fromTime: "01:50", toTime: "06:05", duration: "3h 15m", stop: "Non-stop", price: 340 },
  { id: 15, airline: "Kuwait Airways", airlineIcon: "🛫", icon: "🛫", from: "CAI", to: "KWI", fromTime: "13:40", toTime: "16:10", duration: "2h 30m", stop: "Non-stop", price: 220 },
  { id: 16, airline: "Air Cairo", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "HRG", fromTime: "07:15", toTime: "08:20", duration: "1h 05m", stop: "Non-stop", price: 85 },
  { id: 17, airline: "Nile Air", airlineIcon: "🛫", icon: "🛫", from: "CAI", to: "SSH", fromTime: "10:00", toTime: "11:05", duration: "1h 05m", stop: "Non-stop", price: 90 },
  { id: 18, airline: "Pegasus Airlines", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "SAW", fromTime: "05:25", toTime: "08:35", duration: "2h 10m", stop: "Non-stop", price: 205 },
  { id: 19, airline: "Royal Air Maroc", airlineIcon: "✈️", icon: "✈️", from: "CAI", to: "CMN", fromTime: "09:00", toTime: "13:35", duration: "5h 35m", stop: "1 Stop", price: 365 },
  { id: 20, airline: "Ethiopian Airlines", airlineIcon: "🛫", icon: "🛫", from: "CAI", to: "ADD", fromTime: "02:10", toTime: "06:30", duration: "3h 20m", stop: "Non-stop", price: 330 },
];

export default flights;