# GAA Jersey Finder

## Project Overview

GAA Jersey Finder is a web application developed using the MERN stack. The application allows users to browse, search and save GAA jerseys from different counties across Ireland.

The application also includes a Mystery Jersey feature, which allows users to order a randomly selected jersey based on their personal preferences.

This project was developed as part of my Data Representation module at ATU Galway.

## Main Features

- Login and Logout interface
- Browse Home and Away jerseys
- Search jerseys by county
- Filter jerseys by type
- Select jersey sizes
- Automatic price changes based on size
- Add jerseys to My Jerseys
- Remove saved jerseys
- Order Mystery Jerseys
- Store and retrieve data using MongoDB

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| Express.js | Backend server and API routes |
| React | Frontend user interface |
| Node.js | Backend environment |
| Mongoose | Database interaction |
| Axios | Client-server communication |
| Vite | Frontend development |
| React Router | Website navigation |
| CSS | Website styling |
| GitHub | Version control |

## Project Innovation

The main innovation in my application is the Mystery Jersey feature.

Users can select their preferred:

- Jersey size
- Province
- Home or Away jersey
- County to avoid
- Maximum budget

The server searches the MongoDB database for jerseys that match these preferences. A jersey is then randomly selected from the matching results.

The selected jersey is saved in the database, but its identity remains hidden from the user.

This feature demonstrates database querying, filtering, random selection and data storage.

## Database Collections

The application uses three main MongoDB collections.

### Jerseys

Stores the county, province, jersey type, image and price.

### My Jerseys

Stores jerseys added by the user, including their selected size and price.

### Mystery Orders

Stores the user's preferences and a reference to the randomly selected jersey.

## Running the Application

### Backend

Open a terminal in the Server folder.

Install the required packages:

`npm install`

Create a `.env` file containing a valid MongoDB connection string using the variable `MONGO_URI`.

Start the server:

`node server.js`

The backend runs on port 4000.

### Frontend

Open a separate terminal in the main project folder.

Install the required packages:

`npm install`

Start the application:

`npm run dev`

Open the application at:

http://localhost:5173

## API Routes

| Method | Route | Purpose |
|---|---|---|
| GET | /api/jerseys | Retrieve all jerseys |
| GET | /api/myjerseys | Retrieve saved jerseys |
| POST | /api/myjerseys | Add a jersey |
| DELETE | /api/myjerseys/:id | Remove a jersey |
| POST | /api/mystery | Create a Mystery Jersey order |
| GET | /api/mysteryorders | Retrieve mystery orders |
| DELETE | /api/mysteryorders/:id | Remove a mystery order |

## User Guide

A full User Guide is provided in the Wiki section of this GitHub repository.

## Project Limitations

The login page is a demonstration interface and does not provide password verification or authentication. Saved jerseys are stored in a shared database.

The application is a college project and does not process real payments or deliveries.

## Future Improvements

- Secure user authentication
- Individual customer accounts
- Online payments
- Additional jersey designs
- Order tracking
- Jersey stock management

## References

- https://react.dev/
- https://nodejs.org/
- https://expressjs.com/
- https://www.mongodb.com/
- https://mongoosejs.com/
- https://axios-http.com/
- https://vite.dev/

## Developer

Student Number: G00433295

ATU Galway

2026