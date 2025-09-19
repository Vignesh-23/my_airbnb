/**
 * AirBNB Listings Module
 * Loads and displays AirBNB listings from JSON data
 */
function AirBNBListingsModule(listingsSelector = "#listings") {
  const module = {};
  const listingsContainer = document.querySelector(listingsSelector);
  const listingsCountElement = document.querySelector("#listings-count");
  const loadingSpinner = document.querySelector("#loading-spinner");

  /**
   * Truncates text to specified length
   */
  function truncateText(text, maxLength = 100) {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  }

  /**
   * Formats price string
   */
  function formatPrice(priceStr) {
    return priceStr || '$0.00';
  }

  /**
   * Creates star rating display
   */
  function createStarRating(rating) {
    if (!rating) return '';
    
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHtml = '';
    
    for (let i = 0; i < fullStars; i++) {
      starsHtml += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
      starsHtml += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      starsHtml += '<i class="far fa-star"></i>';
    }
    
    return `<span class="rating-stars">${starsHtml}</span> <small>(${rating})</small>`;
  }

  /**
   * Parses and formats amenities
   */
  function formatAmenities(amenitiesStr, maxShow = 5) {
    if (!amenitiesStr) return '';
    
    try {
      const amenities = JSON.parse(amenitiesStr.replace(/'/g, '"'));
      const displayAmenities = amenities.slice(0, maxShow);
      const remaining = amenities.length - maxShow;
      
      let amenitiesHtml = displayAmenities.map(amenity => 
        `<span class="amenity-tag">${amenity}</span>`
      ).join(' ');
      
      if (remaining > 0) {
        amenitiesHtml += `<span class="amenity-tag">+${remaining} more</span>`;
      }
      
      return amenitiesHtml;
    } catch (e) {
      return '<span class="amenity-tag">Various amenities available</span>';
    }
  }

  /**
   * Creates HTML for a single listing
   */
  function createListingHTML(listing) {
    const superhostBadge = listing.host_is_superhost === 't' ? 
      '<span class="superhost-badge ms-2">Superhost</span>' : '';
    
    const propertyStats = [
      listing.bedrooms ? `${listing.bedrooms} bedroom${listing.bedrooms > 1 ? 's' : ''}` : null,
      listing.beds ? `${listing.beds} bed${listing.beds > 1 ? 's' : ''}` : null,
      listing.bathrooms_text || null,
      listing.accommodates ? `${listing.accommodates} guests` : null
    ].filter(Boolean).join(' • ');

    return `
      <div class="col-lg-4 col-md-6">
        <div class="card listing-card h-100">
          <div class="position-relative">
            <img 
              src="${listing.picture_url || 'https://via.placeholder.com/400x250?text=No+Image'}" 
              class="listing-image" 
              alt="${listing.name || 'AirBNB Listing image'}"
              onerror="this.src='./image_not_found.jpg'"
            />
            <div class="position-absolute top-0 end-0 m-3">
              <span class="price-badge">${formatPrice(listing.price)}</span>
            </div>
          </div>
          
          <div class="card-body d-flex flex-column">
            <div class="mb-2">
              ${createStarRating(listing.review_scores_rating)}
              <small class="text-muted ms-2">(${listing.number_of_reviews || 0} reviews)</small>
            </div>
            
            <h5 class="card-title mb-2">
              ${truncateText(listing.name, 60)}
            </h5>
            
            <div class="property-stats mb-2">
              <small>${propertyStats}</small>
            </div>
            
            <div class="host-info mb-2">
              <img 
                src="${listing.host_thumbnail_url || 'https://via.placeholder.com/40x40?text=Host'}" 
                alt="${listing.host_name || 'Host'}" 
                class="host-avatar"
                onerror="this.src='https://via.placeholder.com/40x40?text=Host'"
              />
              <div>
                <small class="text-muted d-block">Hosted by</small>
                <strong>${listing.host_name || 'Unknown Host'}</strong>
                ${superhostBadge}
              </div>
            </div>
            
            <p class="card-text description-text mb-3">
              ${truncateText(listing.description, 120)}
            </p>
            
            <div class="amenities-list mb-3">
              <small class="text-muted d-block mb-1">Popular amenities:</small>
              ${formatAmenities(listing.amenities)}
            </div>
            
            <div class="mt-auto">
              <div class="d-flex justify-content-between align-items-center">
                <small class="text-muted">Minimum stay: ${listing.minimum_nights || 1} night${listing.minimum_nights !== 1 ? 's' : ''}</small>
                <a href="${listing.listing_url}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="btn btn-primary btn-sm">
                  View Details
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Renders all listings to the DOM
   */
  function renderListings(listings) {
    if (!listingsContainer) {
      console.error('Listings container not found');
      return;
    }

    if (!listings || listings.length === 0) {
      listingsContainer.innerHTML = `
        <div class="col-12">
          <div class="alert alert-info text-center">
            <h4>No listings found</h4>
            <p>Please check back later for available listings.</p>
          </div>
        </div>
      `;
      return;
    }

    const listingsHTML = listings.map(createListingHTML).join('');
    listingsContainer.innerHTML = listingsHTML;

    // Update listings count
    if (listingsCountElement) {
      listingsCountElement.textContent = `${listings.length} listings found`;
    }

    // Smooth scroll to listings
    document.querySelector('#listings-section')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  }

  /**
   * Shows/hides loading spinner
   */
  function toggleLoading(isLoading) {
    if (loadingSpinner) {
      if (isLoading) {
        loadingSpinner.classList.remove('d-none');
      } else {
        loadingSpinner.classList.add('d-none');
      }
    }
  }

  /**
   * Loads data from JSON file
   */
  async function loadListingsData() {
    try {
      toggleLoading(true);
      
      if (listingsCountElement) {
        listingsCountElement.textContent = 'Loading listings...';
      }

      console.log('Fetching listings data...');
      const response = await fetch('./airbnb_sf_listings_500.json');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const listings = await response.json();
      console.log(`Loaded ${listings.length} total listings`);

      // Take only the first 50 listings as requested
      const displayListings = listings.slice(0, 50);
      console.log(`Displaying first ${displayListings.length} listings`);

      renderListings(displayListings);

    } catch (error) {
      console.error('Error loading listings:', error);
      
      if (listingsContainer) {
        listingsContainer.innerHTML = `
          <div class="col-12">
            <div class="alert alert-danger text-center">
              <h4>Error Loading Listings</h4>
              <p>Unable to load listings data. Please check the console for details.</p>
              <p class="mb-0"><small>Error: ${error.message}</small></p>
            </div>
          </div>
        `;
      }

      if (listingsCountElement) {
        listingsCountElement.textContent = 'Error loading listings';
      }
    } finally {
      toggleLoading(false);
    }
  }

  /**
   * Initialize the module
   */
  function init() {
    console.log('Initializing AirBNB Listings Module...');
    loadListingsData();
  }

  // Public API
  module.renderListings = renderListings;
  module.loadListingsData = loadListingsData;
  module.init = init;

  return module;
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing AirBNB listings...');
  const airbnbApp = AirBNBListingsModule('#listings');
  airbnbApp.init();
});