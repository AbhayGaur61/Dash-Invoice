# Spark Invoice App

A React Native mobile application for invoice management with dashboard analytics.

## Features

- **Dashboard Screen**: 
  - Create new invoice functionality
  - Time period selection (1 Month, 3 Months, 1 Year)
  - Total earnings display
  - Payment awaited and overdue tracking
  - Interactive income trend chart
  - Navigation to invoice list

- **Invoice List Screen**:
  - List of all invoices with client names
  - Multiple status indicators (Paid, Unpaid, Disputed, Overdue, etc.)
  - Status-based color coding
  - Notification and edit icons
  - Branded footer

## Tech Stack

- **React Native** with **Expo** for cross-platform development
- **React Navigation** for screen navigation
- **React Native Chart Kit** for data visualization
- **Expo Vector Icons** for icons
- **React Native SVG** for scalable graphics

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Install Expo CLI** (if not already installed):
   ```bash
   npm install -g @expo/cli
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Run on device**:
   - Install Expo Go app on your mobile device
   - Scan the QR code displayed in terminal/browser
   - Or use simulators: `npm run ios` or `npm run android`

## Project Structure

```
src/
  screens/
    DashboardScreen.js    # Main dashboard with analytics
    InvoiceListScreen.js  # Invoice listing and management
App.js                    # Main navigation setup
package.json             # Dependencies and scripts
```

## Design Features

- **Purple theme** (#8641f4) matching the original design
- **Responsive layout** optimized for mobile devices
- **Interactive elements** with proper touch feedback
- **Status-based styling** for invoice management
- **Chart visualization** for income trends
- **Clean navigation** between screens

## Usage

1. **Dashboard**: View earnings summary, create invoices, analyze trends
2. **Invoice List**: Manage invoice statuses, view notifications, edit drafts
3. **Navigation**: Tap "Your Invoices" to switch between screens

The app replicates the exact design and functionality shown in the provided mockups.
