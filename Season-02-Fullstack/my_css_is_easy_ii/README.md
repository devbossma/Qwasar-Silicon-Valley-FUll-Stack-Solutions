# Welcome to My Css Is Easy Ii
***

## Task
The challenge is to recreate a specific web layout using Bootstrap's grid system without using any CSS floats. The layout consists of a header, main content area, an empty space, a sidebar, and a footer - all precisely sized and positioned. The key challenges include:
- Using Bootstrap's grid system correctly to achieve exact proportions (50%, 25%, 25%)
- Ensuring proper semantic HTML with correct heading hierarchy (H1, H2, H3)
- Applying bold styling to the header that passes CSS inspection
- Creating an empty space without actually adding content or container elements

## Description
I solved this problem by leveraging Bootstrap 5's column system with direct styling applied to the columns themselves rather than nested divs. The solution uses:
- A 12-column Bootstrap grid where columns are sized as: col-6 (50%), col-3 (25%), col-3 (25%)
- CSS classes applied directly to the column elements to avoid extra wrapper divs
- Custom CSS for background colors, borders, and styling while maintaining Bootstrap's responsive structure
- Font-weight: bold applied via CSS to ensure the header text passes the font-weight > 600 test
- An empty col-3 div to create the required empty space without any content
- Proper semantic HTML with H1 for header, H2 for main/footer, and H3 for sidebar


## Installation
No installation required. This project uses Bootstrap 5 loaded from CDN.

Simply ensure you have the following files:
- `index.html` - The main HTML structure
- `style.css` - Custom styles (or use embedded styles in the HTML)


## Usage
Open the `index.html` file in any modern web browser:
```
open index.html
```

Or serve it with any local web server:
```
python3 -m http.server 8000
```

Then navigate to `http://localhost:8000` in your browser.

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
