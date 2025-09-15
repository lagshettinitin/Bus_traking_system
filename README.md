# BusTrack - Real-Time Public Transport Tracking System

A mobile-optimized web application prototype for tracking public transport in small cities, featuring separate interfaces for drivers and commuters.

## 🚌 Features

### Driver App
- **Simple Login**: Bus Number as username, Driver ID as password
- **Three Main Actions**:
  - **Next Stop Button**: Updates current location and pushes real-time updates
  - **Stop Trip Button**: Ends the trip and sets bus status to "Completed"
  - **Emergency Button**: Reports issues (breakdown, driver change, accidents)
- **Trip Status Display**: Shows current stop, next stop, and trip status
- **Large, Touch-Friendly Interface**: Optimized for use while driving

### User App
- **Route Selection**: Choose starting point and destination
- **Interactive Map View**: Visual representation of bus routes and stops
- **Real-Time Updates**: Live bus location and ETA information
- **Route Details**: Comprehensive stop information with arrival times
- **Emergency Notifications**: Instant alerts for service disruptions

## 🎨 Design Features

- **Modern UI**: Clean, intuitive design with blue and green color scheme
- **Mobile-First**: Responsive design optimized for mobile devices
- **Accessibility**: Large fonts and buttons for easy use
- **Low-Bandwidth Optimized**: Efficient loading for areas with poor connectivity
- **Touch-Friendly**: Optimized for touch interactions

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software installation required

### Installation
1. Download or clone this repository
2. Open `index.html` in your web browser
3. The application will load with the User interface by default

### Demo Credentials

#### Driver Login
Use these credentials to test the driver interface:

| Bus Number | Driver ID | Driver Name | Route |
|------------|-----------|-------------|-------|
| 123 | driver123 | John Smith | Route A |
| 456 | driver456 | Sarah Johnson | Route B |
| 789 | driver789 | Mike Wilson | Route C |

#### User Interface
- Select any combination of starting point and destination
- Available locations: Central Station, University Gate, City Mall, General Hospital

## 📱 How to Use

### For Drivers
1. Click the "Driver" tab at the bottom
2. Enter Bus Number and Driver ID
3. Use the three main buttons:
   - **Next Stop**: Tap when arriving at a stop to update location
   - **Stop Trip**: Tap when completing the route
   - **Emergency**: Tap to report any issues

### For Commuters
1. Select your starting point and destination
2. Click "Search Route" to find available buses
3. View real-time bus location and ETA
4. Check route details for stop-by-stop information

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: No external dependencies
- **Font Awesome**: Icons for better UX
- **Responsive Design**: Mobile-first approach

### Key Features
- **Real-Time Simulation**: Mock data updates simulate live tracking
- **State Management**: Persistent state across page navigation
- **Notification System**: Toast notifications for user feedback
- **Emergency Alerts**: Pop-up notifications for service disruptions
- **Touch Optimization**: Enhanced mobile interactions

### File Structure
```
Bus_tracking_webapp/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎯 Prototype Screens

The application includes all requested prototype screens:

1. **Driver Login Page** - Clean login interface with bus number and driver ID
2. **Driver Homepage** - Three main action buttons with trip status
3. **User Homepage** - Route selection with interactive map placeholder
4. **User Route Details** - ETA display and stop-by-stop information
5. **Emergency Notifications** - Pop-up alerts for service disruptions

## 🔮 Future Enhancements

- **Real GPS Integration**: Connect to actual GPS tracking
- **WebSocket Communication**: Real-time updates between driver and user apps
- **Database Integration**: Persistent data storage
- **Push Notifications**: Mobile app notifications
- **Offline Support**: Service worker for offline functionality
- **Multi-language Support**: Localization for different regions
- **Advanced Analytics**: Route optimization and usage statistics

## 📱 Mobile Optimization

- **Touch-Friendly**: Large buttons and touch targets
- **Responsive Layout**: Adapts to different screen sizes
- **Fast Loading**: Optimized for low-bandwidth environments
- **Gesture Support**: Swipe and touch interactions
- **Viewport Optimization**: Proper mobile viewport settings

## 🎨 Color Scheme

- **Primary Blue**: #667eea (Transport theme)
- **Secondary Green**: #4CAF50 (Eco-friendly theme)
- **Accent Colors**: Orange for warnings, Red for emergencies
- **Neutral Colors**: Gray scale for text and backgrounds

## 📞 Support

This is a prototype application designed for demonstration purposes. For production use, additional security measures, database integration, and real-time communication systems would be required.

## 📄 License

This project is created for educational and demonstration purposes. Feel free to use and modify as needed for your specific requirements.

