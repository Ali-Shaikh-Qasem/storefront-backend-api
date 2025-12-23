# API Requirements
The company stakeholders want to create an online storefront to showcase their great product ideas. Users need to be able to browse an index of all products, see the specifics of a single product, and add products to an order that they can view in a cart page. You have been tasked with building the API that will support this application, and your coworker is building the frontend.

These are the notes from a meeting with the frontend developer that describe what endpoints the API needs to supply, as well as data shapes the frontend and backend have agreed meet the requirements of the application. 

## API Endpoints
#### Products
- Index: `/products` [GET]
- Show: `/products/:id` [GET]
- Create [token required]: `/products` [POST]
- [OPTIONAL] Top 5 most popular products: `/products/popular` [GET]
- [OPTIONAL] Products by category: `/products/category/:category` [GET]

#### Users
- Index [token required]: `/users` [GET]
- Show [token required]: `/users/:id` [GET]
- Create: `/users` [POST]
- Authenticate: `/users/authenticate` [POST]

#### Orders
- Current Order by user [token required]: `/orders/user/:userId/current` [GET]
- [OPTIONAL] Completed Orders by user [token required]: `/orders/user/:userId/completed` [GET]
- Create Order [token required]: `/orders` [POST]
- Add Product to Order [token required]: `/orders/:id/products` [POST]

## Data Shapes
#### Product
-  id
- name
- price
- [OPTIONAL] category

#### User
- id
- firstName
- lastName
- password

#### Orders
- id
- id of each product in the order
- quantity of each product in the order
- user_id
- status of order (active or complete)

## Database Schema

#### Table: users
- id: SERIAL PRIMARY KEY
- first_name: VARCHAR(100) NOT NULL
- last_name: VARCHAR(100) NOT NULL
- password: VARCHAR(255) NOT NULL (hashed with bcrypt)

#### Table: products
- id: SERIAL PRIMARY KEY
- name: VARCHAR(255) NOT NULL
- price: INTEGER NOT NULL
- category: VARCHAR(100) (OPTIONAL)

#### Table: orders
- id: SERIAL PRIMARY KEY
- user_id: INTEGER NOT NULL [foreign key to users table]
- status: VARCHAR(20) NOT NULL (active or complete)

#### Table: order_products (join table for many-to-many relationship)
- id: SERIAL PRIMARY KEY
- order_id: INTEGER NOT NULL [foreign key to orders table]
- product_id: INTEGER NOT NULL [foreign key to products table]
- quantity: INTEGER NOT NULL

