
# RetailFlow

**A responsive inventory management system built with HTML, CSS, and Vanilla JavaScript.**

![Status](<https://img.shields.io/badge/Status-In%20Development-orange>)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![Phase](<https://img.shields.io/badge/Phase%201-Dashboard%20Implemented-green>)

## About the Project

RetailFlow is an inventory management system designed to help businesses monitor their products, categories, stock levels, and inventory value through a centralized dashboard.

I decided to build this project to improve my software development skills while applying knowledge from my previous experience as a sales agent.

The application currently uses LocalStorage for data persistence. Future development will include a REST API built with FastAPI and PostgreSQL.

## Preview

### Desktop

![Desktop Dashboard](assets/screenshots/dashboard-desktop.png)

### Tablet

![Tablet Dashboard](assets/screenshots/dashboard-tablet.png)

### Mobile

![Mobile Dashboard](assets/screenshots/dashboard-mobile.png)

## Current Features

### Dashboard

- Dynamic inventory statistics.
- Total products and categories.
- Automatic low-stock detection.
- Total inventory value calculation.
- Recent products sorted by creation date.
- Product status indicators.
- Dynamic empty-state handling.

### Responsive Design

- Adaptive dashboard grid using CSS Grid.
- Responsive typography using CSS clamp().
- Full desktop sidebar.
- Compact tablet navigation.
- Mobile hamburger menu.
- Horizontally scrollable product tables.
- Accessible navigation controls.

### Data Management

- LocalStorage persistence.
- Initial sample data.
- Reusable data access functions.
- Product and category relationships.
- Centralized stock status logic.

## Technologies

| Technology      | Purpose                        |
| --------------- | ------------------------------ |
| HTML5           | Application structure          |
| CSS3            | Styling and responsive layouts |
| JavaScript ES6+ | Application logic              |
| LocalStorage    | Client-side data persistence   |
| Lucide Icons    | User interface icons           |
| Git and GitHub  | Version control                |

## Technical Concepts Applied

- Separation of concerns.
- Modular JavaScript architecture.
- Reusable UI components.
- DOM manipulation.
- Event-driven programming.
- CSS Grid and Flexbox.
- CSS custom properties.
- Responsive web design.
- Accessibility attributes.
- Array methods such as map(), filter(), reduce(), find(), and sort().

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Ale3241/retailflow.git
```

Navigate to the project directory:

```bash
cd retailflow
```

Open the project using a local development server, such as the Live Server extension in Visual Studio Code.

No package installation is currently required. An internet connection is needed to load Lucide Icons from its CDN.

## Development Roadmap

### Phase 1 — Dashboard

- [X] Dashboard statistics
- [X] Recent products table
- [X] LocalStorage integration
- [X] Reusable JavaScript utilities
- [X] Empty-state handling
- [X] Responsive dashboard
- [X] Responsive navigation
- [X] Responsive product table

### Phase 2 — Products Management

- [ ] Create products
- [ ] View products
- [ ] Update products
- [ ] Delete products
- [ ] Form validation
- [ ] Search and filtering
- [ ] Pagination

### Phase 3 — Categories Management

- [ ] Category CRUD operations
- [ ] Product-category relationships
- [ ] Category management interface

### Phase 4 — Inventory Management

- [ ] Stock movements
- [ ] Inventory history
- [ ] Low-stock alerts
- [ ] Inventory reports

### Phase 5 — Backend Integration

- [ ] REST API with FastAPI
- [ ] PostgreSQL database
- [ ] SQLAlchemy ORM
- [ ] Authentication and authorization
- [ ] Automated testing with Pytest
- [ ] Docker containerization
- [ ] Application deployment

## Project Status

RetailFlow is currently under active development as a personal portfolio project.

The initial dashboard implementation is complete, and the next development phase will focus on product management and CRUD operations.

## Author

**Solin Alexander Mordan**

Software Development Student | Aspiring Backend Developer

[GitHub](https://github.com/Ale3241)
