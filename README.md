# RetailFlow

An inventory management system designed to help businesses monitor their products, stock levels, categories, and inventory value through a centralized dashboard.

![Status](https://img.shields.io/badge/Status-In%20Development-orange)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![License](https://img.shields.io/badge/Dependencies-None-green)

## About the Project

RetailFlow is a personal portfolio project inspired by my previous experience as a Sales Agent and my interest in inventory management systems.

I decided to build this application to strengthen my software development skills while applying my professional experience to a real-world business scenario.

The application is currently built using HTML, CSS, and Vanilla JavaScript, with plans to integrate a REST API using FastAPI and PostgreSQL.

## Current Features

### Dashboard

- Dynamic product and category counters.
- Automatic low-stock detection.
- Total inventory value calculation.
- Recent products sorted by creation date.
- Dynamic product status indicators.
- Automatic currency formatting.
- Category lookup based on product relationships.

### Data Management

- Data persistence using LocalStorage.
- Automatic initialization with sample data.
- Centralized stock threshold configuration.
- Dynamic retrieval of products and categories.

### User Interface

- Fixed sidebar navigation.
- Dashboard statistics cards.
- Dynamically generated product table.
- Color-coded inventory status.
- Centralized CSS variables.

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| Vanilla JavaScript | Application logic and DOM manipulation |
| LocalStorage | Client-side data persistence |
| Git & GitHub | Version control |

### Planned Backend Technologies

- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- Docker
- Pytest

## Technical Concepts Applied

Throughout the development of RetailFlow, I have implemented several programming concepts and best practices:

- Modular JavaScript architecture using ES modules.
- Separation of concerns.
- DRY (Don't Repeat Yourself).
- Reusable utility functions.
- Array manipulation using `filter()`, `reduce()`, `sort()`, `slice()`, and `find()`.
- Safe DOM manipulation using `createElement()` and `textContent`.
- Defensive programming using optional chaining and nullish coalescing.
- Currency formatting using the JavaScript Internationalization API.
- CSS custom properties.

## Inventory Status

Product status is determined dynamically based on the available quantity.

| Status | Condition |
|---|---|
| In stock | Quantity is greater than or equal to the stock threshold |
| Low stock | Quantity is below the threshold but greater than zero |
| Out of stock | Quantity is zero |

The stock threshold is centralized, making it easier to maintain consistent inventory rules throughout the application.

## Getting Started

### Prerequisites

- A modern web browser.
- Git.
- A local development server, such as Live Server.

### Installation

Clone the repository:

```bash
git clone https://github.com/Ale3241/retailflow.git
```

Navigate to the project directory:

```bash
cd retailflow
```

Open the project using a local development server.

No external dependencies are currently required.

## Development Roadmap

### Phase 1 — Dashboard

- [x] Dashboard layout
- [x] LocalStorage integration
- [x] Dynamic statistics
- [x] Inventory value calculation
- [x] Low-stock detection
- [x] Recent products table
- [x] Dynamic stock status
- [x] Fixed sidebar navigation
- [ ] Empty inventory state
- [ ] Responsive design

### Phase 2 — Product Management

- [ ] Create products
- [ ] Edit products
- [ ] Delete products
- [ ] Product validation
- [ ] Search and filtering
- [ ] Pagination

### Phase 3 — Category Management

- [ ] Create categories
- [ ] Edit categories
- [ ] Delete categories
- [ ] Product-category relationships

### Phase 4 — Inventory Management

- [ ] Stock adjustments
- [ ] Inventory movement history
- [ ] Low-stock alerts
- [ ] Inventory reports

### Phase 5 — Backend Integration

- [ ] REST API with FastAPI
- [ ] PostgreSQL database
- [ ] SQLAlchemy ORM
- [ ] Authentication and authorization
- [ ] Automated testing
- [ ] Docker integration
- [ ] Deployment

## Learning Objectives

The main objective of this project is to develop a complete inventory management system while improving my skills in frontend development, backend development, database design, software architecture, and problem-solving.

RetailFlow will gradually evolve from a client-side application into a full-stack system.

## Project Status

RetailFlow is currently under active development. New features and improvements will be added progressively.

## Author

**Solin Alexander Mordan**

Software Development Student

GitHub: [Ale3241](https://github.com/Ale3241)
