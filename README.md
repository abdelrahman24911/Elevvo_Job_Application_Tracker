# Job Application Tracker

A responsive web application built with React that allows users to track their job applications efficiently.

## Features

- **Dashboard**: View all job applications with filtering and sorting options
- **Add Job**: Create new job applications with detailed information
- **Job Details**: View, edit, and delete individual job applications
- **Export/Import**: Export data to JSON files and import from JSON files
- **Responsive Design**: Optimized for both mobile and desktop views
- **Local Storage**: Data persistence using browser's localStorage

## Tech Stack

- React 18
- React Router DOM
- Tailwind CSS
- Context API for state management

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the project files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## Usage

### Dashboard
- View all your job applications in a grid layout
- Filter applications by status (Applied, Interviewing, Offer, Rejected)
- Sort applications by date, company name, or job title
- Use the export/import buttons to backup or restore your data

### Adding a Job Application
1. Click "Add New Job" button on the dashboard
2. Fill in the required fields:
   - Company Name
   - Job Title
   - Application Status
   - Application Date
   - Notes (optional)
3. Click "Add Job Application" to save

### Viewing/Editing Job Details
1. Click on any job card from the dashboard
2. View detailed information about the application
3. Click "Edit" to modify the details
4. Click "Delete" to remove the application (with confirmation)

### Export/Import Data
- **Export**: Click "Export JSON" to download your data as a JSON file
- **Import**: Click "Import JSON" to upload and restore previously exported data

## Data Structure

Job applications are stored with the following structure:

```json
{
  "id": "unique_id",
  "companyName": "Company Name",
  "jobTitle": "Job Title",
  "status": "Applied|Interviewing|Offer|Rejected",
  "applicationDate": "YYYY-MM-DD",
  "notes": "Optional notes",
  "createdAt": "ISO_timestamp"
}
```

## Responsive Design

The application is fully responsive and works well on:
- Desktop computers (1024px and above)
- Tablets (768px to 1023px)
- Mobile devices (below 768px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).
