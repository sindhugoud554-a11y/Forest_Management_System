# 🌲 Smart Forestry Management System

### TT Project Submission

---

## 👩‍💻 Student Information

* **Name:** P. Sindhuja
* **Roll Number:** 23EG105A44

---

## 📌 Project Title

**Smart Forestry Management System for Sustainable Forest Conservation and Resource Optimization**

---

## 📖 Abstract

Forests play a crucial role in maintaining ecological balance, conserving biodiversity, and regulating climate. However, traditional forest management systems rely on manual processes, which are inefficient and prone to delays and errors.

The **Smart Forestry Management System** is a full-stack web application designed to digitize forest monitoring and management. It enables forest officials to efficiently track forest resources, wildlife data, and incidents such as illegal logging and forest fires.

By centralizing data and providing real-time insights, the system improves decision-making, reduces environmental damage, and supports sustainable forest conservation.

---

## 🎯 Problem Statement

The project addresses the following real-world problems:

* 🌳 Illegal logging and forest encroachment
* 📄 Lack of centralized forest data
* ⚙️ Inefficient resource management
* 🔥 Delayed disaster detection (fires, diseases)
* 📊 Limited decision support for authorities

---

## 🎯 Objectives

* Digitize forest management operations
* Maintain centralized database of forests and wildlife
* Track incidents and environmental threats
* Provide real-time analytics and insights
* Improve transparency and efficiency

---

## 🧩 System Overview

The system is a **Full-Stack Web Application** consisting of:

* **Frontend:** User interface for interaction
* **Backend:** API and business logic
* **Database:** Stores all system data

---

## 🚀 Technologies Used

### 🎨 Frontend

* React.js
* React Router
* Axios
* Recharts

### ⚙️ Backend

* Spring Boot
* REST APIs
* Spring Data JPA (Hibernate)

### 🗄️ Database

* H2 Database (file-based persistent storage)

---

## 🧪 Key Features

### 📊 Dashboard

* Displays total forests, animals, and incidents
* Provides visual insights

### 🌳 Forest Management

* Add and view forest details
* Manage forest locations and area

### 🐾 Animal Tracking

* Record wildlife species
* Monitor animal population

### ⚠️ Incident Management

* Track illegal logging and fire incidents
* Maintain incident history

### 💾 Data Storage

* Persistent data storage using H2 database
* Real-time updates

---

## 🗂️ Project Structure

```
forest-management-system/
│
├── frontend/        # React Application
│   ├── src/
│   └── package.json
│
└── backend/         # Spring Boot Application
    ├── src/main/java/
    └── src/main/resources/
```

---

## ⚙️ Installation & Setup

### 🔹 Backend Setup

```bash
cd backend
mvn spring-boot:run
```

Runs on:
👉 http://localhost:8081

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm start
```

Runs on:
👉 http://localhost:3000

---

## 🗄️ Database Configuration

### H2 Console:

👉 http://localhost:8081/h2-console

### Use these credentials:

```
JDBC URL: jdbc:h2:file:./forestdb  
User: sa  
Password: (leave empty)
```

---

## 🧪 Testing the Application

1. Open frontend (`localhost:3000`)

2. Add data in:

   * Forests
   * Animals
   * Incidents

3. Verify in H2 Console:

```sql
SELECT * FROM FOREST;
SELECT * FROM ANIMAL;
SELECT * FROM INCIDENT;
```

---

## 📊 System Workflow

1. User interacts with frontend (React)
2. Frontend sends API request
3. Backend processes request
4. Data stored/retrieved from database
5. Response displayed in UI

---

## 🌟 Advantages

* Easy-to-use interface
* Real-time data processing
* Reduces manual errors
* Improves monitoring efficiency
* Scalable and maintainable

---

## 🔮 Future Enhancements

* 🔐 User authentication (JWT)
* 🗺️ Map integration (Google Maps)
* 📱 Mobile application
* 🤖 AI-based fire prediction system
* 📊 Advanced analytics dashboard

---

## 📌 Conclusion

The Smart Forestry Management System provides an efficient and scalable solution for forest conservation. By integrating modern technologies, it enhances monitoring, improves data accuracy, and supports sustainable forest management practices.

---

## 🙏 Acknowledgement

This project was developed as part of the **TT Project** to demonstrate the implementation of a full-stack web application using modern technologies.

---
