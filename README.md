# Brewly – Coffee Machine E-commerce Website

## WEB 4 LINK : https://in-info-web4.luddy.indianapolis.iu.edu/~cadabany/n315final/dist/

## Project Description

Brewly is a coffee machine e-commerce website built for the **N315 Final Project**. It is inspired by the visual design of the Keurig "Coffee Makers 101" page. It has a promotional banner, navigation bar, hero section, a product grid of 12 coffee machines, a working shopping cart, Firebase login/sign-up, and a footer. It is responsive on desktop, tablet, and mobile.

> Brewly is a fictional store made for a class assignment. All product names, prices, and images are original placeholders.

## Why I Created This Website

I built this project to practice the main ideas from N315: MVC architecture, hash-based navigation with view injection, loading data from a local JSON file, SCSS styling, `localStorage`, and Firebase Authentication.

## Technologies Used

- HTML5
- JavaScript (ES6 modules, no frameworks)
- SCSS compiled to CSS (Sass)
- Firebase Authentication (modular SDK v10, loaded from the Firebase CDN)
- Browser `localStorage` for the shopping cart
- Local JSON file for product data

## Project Structure

```
coffee-shop/
├── index.html              Main entry point
├── package.json            Sass scripts
├── README.md
├── app/
│   ├── app.js              Router (hash navigation + view injection) and event listeners
│   └── firebaseConfig.js   <-- PUT YOUR FIREBASE CONFIG HERE
├── model/
│   ├── model.js            Products (from JSON) and cart logic (localStorage)
│   └── auth.js             Firebase sign up / login / logout
├── pages/
│   ├── shop.js             Hero + product listing
│   ├── cart.js             Shopping cart page
│   ├── login.js            Login page
│   └── signup.js           Create account page
├── components/
│   ├── banner.js           Promotional banner
│   ├── nav.js              Header: logo, search, account menu, cart icon, links
│   ├── deals.js            Promo deal tiles
│   └── footer.js           Footer
├── data/
│   └── products.json       12 coffee machines
├── images/                 Local product and hero images (SVG)
├── scss/                   Source styles (styles.scss imports the partials)
└── css/
    └── styles.css          Compiled CSS (already included)
```

## Installation

You only need Node.js if you want to change the SCSS. The compiled `css/styles.css` is already included.

```bash
npm install
```

To recompile the SCSS after editing it:

```bash
npm run build:css      # compile once
npm run sass           # watch for changes
```

## Running the Project Locally

The site uses ES modules and `fetch()`, so it must be served over HTTP (opening `index.html` by double-clicking will not work).

Pick one:

- **VS Code:** install the *Live Server* extension, right-click `index.html`, and choose **Open with Live Server**.
- **Terminal:** run `npm start` and open http://localhost:8080.

## Firebase Setup

1. Go to the [Firebase Console](https://console.firebase.google.com) and click **Add project** (Google Analytics is optional).
2. In your project, click the **Web** icon (`</>`) under *Get started by adding Firebase to your app*, give it a nickname, and register the app.
3. Copy the `firebaseConfig` values that Firebase shows you.
4. Open `app/firebaseConfig.js` and replace each `YOUR_...` placeholder with your own value.

Only Firebase Authentication is used. No Firestore or Realtime Database is needed.

### Enable Email/Password Authentication

1. In the Firebase Console, open **Build > Authentication** and click **Get started**.
2. Open the **Sign-in method** tab.
3. Click **Email/Password**, switch on **Enable**, and click **Save**.

### Authorized domains (for deployment)

When you deploy, go to **Authentication > Settings > Authorized domains** and add your Web 4 domain so logins work on the live site. `localhost` is already allowed.

Until the placeholders are replaced, the site still works. The login and sign-up pages will show a message saying Firebase is not configured yet.

## Deploying to Web 4

1. Make sure `app/firebaseConfig.js` contains your real Firebase config.
2. Copy the contents of the `coffee-shop` folder (keeping the folder structure) into your repository.
3. In Web 4, create or open your site and upload / connect the project files, with `index.html` at the root of the site.
4. Add the Web 4 domain to Firebase **Authorized domains** (see above).
5. Open the live URL and test: browse products, add to cart, create an account, log in, log out.

## Links

- GitHub repository: https://github.com/ADABz-C/N315Final
- Web 4 live site:https://in-info-web4.luddy.indianapolis.iu.edu/~cadabany/n315final/dist/

## Features Checklist

- Dismissable promo banner, header with search, deal tiles, hero banner, product grid, footer
- Working search box, Brew Type and Price filters, and Sort by (Popularity, price, name)
- 12 products loaded dynamically from `data/products.json`
- Buy Now buttons, cart icon with live item count
- Cart page with image, name, price, quantity, total, and Empty Cart button
- Cart saved in `localStorage` (survives refresh)
- Hash routes: `#/shop` (default), `#/cart`, `#/login`, `#/signup`
- Account icon menu: Login / Create Account when logged out, Logout when logged in
- Responsive layouts for desktop, tablet, and mobile (hamburger menu on small screens)

## Replacing the Product Images

The `images/` folder contains placeholder pictures named `machine-1.jpg` through `machine-12.jpg`. To use your own photos (for example from Unsplash), save them in `images/` with the same file names, replacing the placeholders. No code changes are needed. Product cards crop images to a 5:4 ratio, so landscape photos around 800x640 px or larger look best.
