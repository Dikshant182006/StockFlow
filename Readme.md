# StockFlow – Inventory Management and Monitoring Application

StockFlow is a web-based inventory management and monitoring application designed to help users manage products, monitor stock levels, and track inventory movements through a simple and intuitive interface.

The goal of StockFlow is to provide a centralized platform for managing inventory efficiently while maintaining accurate stock records and identifying low-stock situations.

## 🚀 Project Goals

- Simplify inventory management.
- Monitor available stock levels.
- Identify low-stock and out-of-stock products.
- Track stock-in and stock-out activities.
- Provide a clear overview of inventory through a dashboard.

## 🛠️ Tech Stack

### Frontend
- Next.js
- React.js
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- Zod

### Database
- PostgreSQL

### Authentication
- Secure password hashing
- HTTP-only cookies
- Session-based authentication flow

## 📁 Project Structure

```text
StockFlow/
│
├── frontend/          # Next.js frontend application
│
├── backend/           # Express.js backend application
│   ├── prisma/        # Prisma schema and migrations
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/
│   │   └── utils/
│   ├── .env
│   └── package.json
│
├── README.md
└── .gitignore
```

## ✨ Planned Features

### 1. Authentication
- User registration
- User login and logout
- Secure password storage
- Protected API routes

### 2. Product Management
- Add new products
- View product details
- Update product information
- Delete products

### 3. Inventory Management
- Track available stock
- Record stock-in operations
- Record stock-out operations
- Maintain stock movement history

### 4. Stock Monitoring
- Configure minimum stock thresholds
- Identify low-stock products
- Identify out-of-stock products

### 5. Dashboard
- Total products
- Available inventory overview
- Low-stock products
- Out-of-stock products

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone git@github.com:Dikshant182006/Inventory-Management-and-Monitoring-Application.git
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure your database connection.

```env
PORT=5000
DATABASE_URL="your_postgresql_connection_string"
```

### 3. Start the Backend

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🔒 Security Considerations

- Passwords will be hashed before storing them.
- Authentication cookies will use HTTP-only settings.
- API inputs will be validated.
- Environment variables will be used for sensitive configuration.
- Protected routes will require authentication.

## 📌 Development Status

**Current Status:** Initial Development

StockFlow is currently under development. Authentication, database integration, inventory operations, and dashboard functionality are planned for the initial release.

## 🎯 Future Improvements

- Advanced inventory analytics
- Exportable inventory reports
- Improved monitoring and alerting
- Cloud deployment
- Performance optimization

## 👨‍💻 Author

**Dikshant Sharma**

GitHub: [Dikshant182006](https://github.com/Dikshant182006)

---

*StockFlow – Simplifying Inventory Management.*