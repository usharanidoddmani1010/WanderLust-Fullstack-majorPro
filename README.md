
# WanderLust 🏡

### Full-Stack Airbnb-Inspired Property Listing Platform

WanderLust is a full-stack web application inspired by Airbnb that allows users to explore rental properties, create and manage listings, upload property images, leave reviews, and visualize locations on an interactive map.

The project demonstrates end-to-end full-stack development, including RESTful routing, authentication, authorization, database management, image storage, validation, and deployment.

🔗 **Live Demo:** [WanderLust](https://wanderlust-fullstack-majorpro.onrender.com/listings/)

---


## 📸 Application Screenshots

### 1. Explore All Listings

Browse available properties through a responsive listing gallery featuring property images, descriptions, locations, and pricing.

![All Listings](https://raw.githubusercontent.com/usharanidoddmani1010/WanderLust-Fullstack-majorPro/main/home.png)

---

### 2. Individual Listing Details

View detailed information about a property, including images, description, price, location, reviews, and its map location.

![Individual Listing](https://raw.githubusercontent.com/usharanidoddmani1010/WanderLust-Fullstack-majorPro/main/show.png)

---

### 3. User Authentication

Users can register and log in securely to access personalized features and manage their listings.

#### Login

![Login](https://raw.githubusercontent.com/usharanidoddmani1010/WanderLust-Fullstack-majorPro/main/login.png)

#### Signup

![Signup](https://raw.githubusercontent.com/usharanidoddmani1010/WanderLust-Fullstack-majorPro/main/signup.png)

---

### 4. Create & Edit Listings

Authenticated users can create new property listings and update their existing listings, including property details, pricing, location, and images.

![Edit Listing](https://raw.githubusercontent.com/usharanidoddmani1010/WanderLust-Fullstack-majorPro/main/edit.png)

---

### 5. Reviews & Ratings

Users can share their experiences by submitting reviews and ratings for properties, helping other users make informed decisions.

![Reviews and Ratings](https://raw.githubusercontent.com/usharanidoddmani1010/WanderLust-Fullstack-majorPro/main/review.png)

---

### 6. Interactive Maps

Listings are geocoded and displayed on interactive maps, allowing users to visualize property locations.

![Map Location](https://raw.githubusercontent.com/usharanidoddmani1010/WanderLust-Fullstack-majorPro/main/map.png)


---

## ✨ Features

- **Property Listings:** Browse and explore property listings with images, descriptions, locations, and prices.
- **Listing Management:** Create, edit, and delete property listings.
- **Authentication:** Secure user registration and login using Passport.js.
- **Authorization:** Restrict listing modifications to authorized owners.
- **Image Uploads:** Upload and manage listing images using Cloudinary.
- **Interactive Maps:** Visualize property locations using Mapbox.
- **Reviews & Ratings:** Add reviews and ratings to listings.
- **Form Validation:** Server-side validation using Joi.
- **Flash Messages:** Feedback for successful operations and errors.
- **Responsive UI:** Responsive interface built using EJS and Bootstrap.
- **MVC Architecture:** Organized codebase using Models, Views, and Controllers.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | EJS, HTML, CSS, Bootstrap 5, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Passport.js, Passport Local, Express Session |
| Authorization | Custom middleware |
| Image Storage | Cloudinary, Multer |
| Maps & Geocoding | Mapbox |
| Validation | Joi |
| Templating | EJS, ejs-mate |
| Deployment | Render |
| Version Control | Git, GitHub |

---

## 🏗️ Architecture

The application follows the **MVC (Model-View-Controller)** architecture.

```text
WanderLust
│
├── controllers/       # Application logic
├── models/            # MongoDB schemas and models
├── routes/            # Express routes
├── views/             # EJS templates
│   ├── listings/
│   ├── users/
│   └── layouts/
├── public/            # CSS, JavaScript and static assets
├── utils/             # Utility functions
├── middleware.js       # Authentication and authorization
├── schema.js          # Joi validation schemas
├── cloudConfig.js      # Cloudinary configuration
├── ExpressError.js     # Custom error handling
├── app.js             # Application entry point
└── package.json
```

### Application Flow

1. Users interact with the EJS-rendered frontend.
2. Requests are routed through Express routes.
3. Middleware handles authentication, authorization, and validation.
4. Controllers process application logic.
5. Mongoose interacts with MongoDB.
6. Cloudinary handles image storage.
7. Mapbox provides location visualization and geocoding.
8. Responses are rendered dynamically through EJS templates.

---

## 🔐 Security & Validation

- Password-based authentication using Passport.js.
- Protected routes using authentication middleware.
- Listing ownership authorization.
- Server-side validation using Joi.
- Secure session management using Express sessions.
- MongoDB-backed session storage.
- Centralized error handling using custom error classes.
- Validation of user-submitted listing and review data.

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- MongoDB Atlas account or local MongoDB
- Cloudinary account
- Mapbox account

### Installation

Clone the repository:

```bash
git clone https://github.com/usharanidoddmani1010/WanderLust-Fullstack-majorPro.git
```

Navigate to the project directory:

```bash
cd WanderLust-Fullstack-majorPro
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_token
```

Add your actual credentials locally. **Never commit your `.env` file or expose API secrets publicly.**

### Run Locally

```bash
node app.js
```

Or, if Nodemon is installed:

```bash
nodemon app.js
```

Open your browser:

```text
http://localhost:8080/listings
```

---

## 🌐 Live Deployment

The application is deployed on Render.

🔗 **Visit WanderLust:** [https://wanderlust-fullstack-majorpro.onrender.com/listings/](https://wanderlust-fullstack-majorpro.onrender.com/listings/)

---

## 👨‍💻 Developer

**Usharani S. Doddamani**  
Third-Year Computer Science Engineering Student | BMSCE

- GitHub: [@usharanidoddmani1010](https://github.com/usharanidoddmani1010)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/usharani-s-39a397374/)

---

*Built as a full-stack web development project to explore backend architecture, authentication, database design, cloud integrations, and deployment.*
