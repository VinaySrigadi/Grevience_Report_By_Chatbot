# Department Grievance Portal

A React-based web application for department officials to manage citizen grievances efficiently. This portal provides a clean interface for viewing, tracking, and communicating about grievances.

## Features

### 🔐 Secure Login
- Pre-configured department accounts
- Session management with localStorage
- Role-based access control

### 📊 Grievance Dashboard
- Clean table view of all grievances
- Status-based filtering (New, In-Progress, Resolved)
- Statistics overview with counts
- Quick status indicators and message notifications

### 💬 Real-time Communication
- Dedicated chat interface for each grievance
- Two-way communication between officials and citizens
- Message history and timestamps
- Auto-scroll to latest messages

### 🎯 Status Management
- Easy status updates (New → In-Progress → Resolved)
- Automatic status change notifications
- Progress tracking

## Demo Accounts

| Department | Username | Password |
|------------|----------|----------|
| Electricity | `electricity_dept_user` | `elec123` |
| Water Supply | `water_dept_user` | `water123` |

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Access the Application**
   - Open your browser and navigate to `http://localhost:3000`
   - Use one of the demo accounts to login

## Project Structure

```
src/
├── components/
│   ├── Login.js          # Authentication component
│   ├── Header.js         # Navigation header
│   ├── Dashboard.js      # Main grievance listing
│   └── GrievanceDetail.js # Individual grievance view with chat
├── data/
│   └── mockData.js       # Sample grievances and user data
├── App.js                # Main application component
├── index.js              # Application entry point
└── index.css             # Global styles
```

## Key Components

### Dashboard
- Displays all grievances for the logged-in department
- Provides filtering by status
- Shows statistics overview
- Clickable rows for detailed view

### Grievance Detail
- **Left Panel**: Complete grievance information and status controls
- **Right Panel**: Interactive chat interface for citizen communication
- Status update buttons with automatic message logging

### Authentication
- Simple login form with demo account information
- Persistent sessions using localStorage
- Department-specific access control

## Sample Data

The application includes realistic sample data:
- Multiple grievances for both Electricity and Water departments
- Telugu language support for complaints
- Realistic locations (Hyderabad areas)
- Chat message history
- Various status states

## Technologies Used

- **React 18** - Frontend framework
- **React Router** - Navigation and routing
- **Date-fns** - Date formatting and manipulation
- **Lucide React** - Modern icon library
- **CSS3** - Custom styling with responsive design

## Usage Guide

1. **Login**: Use demo credentials to access the portal
2. **Dashboard**: View all grievances, filter by status, click on any row
3. **Detail View**: 
   - Review complaint details on the left
   - Update status using action buttons
   - Communicate with citizens using the chat interface
4. **Status Updates**: Progress grievances through New → In-Progress → Resolved

## Development

To extend this application:

1. **Add New Departments**: Update `mockUsers` in `mockData.js`
2. **Add More Grievances**: Extend `mockGrievances` array
3. **Customize Styling**: Modify `index.css` or component-specific styles
4. **Add Features**: Create new components and update routing in `App.js`

## Future Enhancements

- Real-time WebSocket integration for live chat
- File attachment support
- Email notifications
- Advanced filtering and search
- Reporting and analytics
- Mobile responsive improvements
- Multi-language support

---

**Note**: This is a demo application with mock data. In production, integrate with real APIs and databases for full functionality.
