# AirBNB Listings Explorer - San Francisco

A web application that uses js displays AirBNB listings from San Francisco using AJAX to dynamically load and present property data.
Styled using bootstrap.
## Features

- **Dynamic Data Loading**: Uses JavaScript `fetch()` and `await` to load listing data from JSON
- **Responsive Design**: Built with Bootstrap 5 for mobile-friendly layouts
- **Rich Listing Display**: Shows comprehensive property information including:
  - Listing name and description
  - Property amenities, uses truncation
  - Host information with profile photos
  - Pricing and booking details
  - Property thumbnail images
  - Star ratings and review counts
  - Property statistics (bedrooms, beds, bathrooms, guests)

## Creative Features

- **Interactive hover effects** with smooth CSS transitions
- **Star rating system** with visual star display
- **Superhost badges** for verified premium hosts
- **Smart text truncation** for clean card layouts
- **Amenities tags** with overflow handling
- **Loading states** with Bootstrap spinners
- **Error handling** with user-friendly messages
- **Gradient hero section** for visual appeal

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # Custom CSS styles
├── main.js             # JavaScript application logic
├── README.md           # Project documentation
└── airbnb_sf_listings_500.json  # Data source (not included)
```

4. **Open in browser**: Navigate to `https://pages.github.khoury.northeastern.edu/vigneshhh/my_airbnb/`

## Technical Implementation

### JavaScript Architecture
- **Async/Await**: Modern asynchronous JavaScript for data loading
- **Error Handling**: Comprehensive error management
- **DOM Manipulation**: Efficient HTML generation and insertion

### CSS Features
- **CSS Grid & Flexbox**: Modern layout techniques
- **CSS Transitions**: Smooth hover animations
- **Custom Properties**: Consistent color scheme

### Bootstrap Integration
- **Grid System**: Responsive column layouts
- **Card Components**: Consistent content presentation
- **Utility Classes**: Spacing, typography, and color management
- **Navigation**: Responsive navbar with branding


## Development Notes

- Uses **ES6+ features** (async/await, template literals, arrow functions)
- **No jQuery dependency** - vanilla JavaScript implementation
- **Bootstrap 5** for consistent UI components
- **FontAwesome** for icons (CDN link needs to be configured)

## NOTE
The custom placeholder image is not loading in github for some reason.
---

**Author**: Vignesh Pakkam Saravanan 
**Last Updated**: September 2025