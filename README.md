# NOA Search Frontend

A React-based frontend for displaying climate tech investment data, designed to look similar to [noahgeeves.com](https://www.noahgeeves.com/).

## Current Status

This is a **simplified version** that removes the Microsoft Teams integration to focus on getting the basic frontend working. The Teams functionality can be added back once the core app is stable.

## Features

- **Investment Table**: Displays climate tech companies with deal amounts, locations, investors, and descriptions
- **Search & Filtering**: Search by company name, description, or sector
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface inspired by noahgeeves.com

## Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm start
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run dev` - Start development server and open browser

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── InvestmentTable.tsx    # Main investment table component
│   ├── App.tsx                     # Main app component
│   ├── index.tsx                   # App entry point
│   └── App.css                     # Custom styles
├── public/
│   └── index.html                  # HTML template
├── package.json                     # Dependencies and scripts
├── webpack.config.js               # Build configuration
└── tsconfig.json                   # TypeScript configuration
```

## Sample Data

The app currently uses sample investment data. To connect to your backend:

1. Replace the `sampleInvestments` array in `InvestmentTable.tsx`
2. Add API calls to fetch real data
3. Update the data structure as needed

## Styling

The app uses custom CSS with utility classes similar to Tailwind CSS. All styles are in `App.css`.

## Troubleshooting

### Common Issues

1. **Port 3000 already in use**:
   - Change the port in `webpack.config.js`
   - Or kill the process using port 3000

2. **TypeScript errors**:
   - Make sure all dependencies are installed: `npm install`
   - Check that TypeScript is properly configured

3. **Build errors**:
   - Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
   - Check webpack configuration

### Getting Help

If you encounter issues:

1. Check the browser console for JavaScript errors
2. Check the terminal for build errors
3. Ensure all dependencies are properly installed

## Next Steps

Once the basic frontend is working, you can:

1. **Add Teams Integration**: Re-integrate Microsoft Teams functionality
2. **Connect Backend**: Replace sample data with real API calls
3. **Add Authentication**: Implement user login and authorization
4. **Enhance Features**: Add more filtering, sorting, and data visualization

## Development Notes

- The app is built with React 18 and TypeScript
- Uses webpack for bundling and development server
- CSS is custom-written (no external CSS frameworks)
- Icons are from lucide-react library 