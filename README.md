# Task Tracker Application

## Overview
A full-stack task management application that allows users to register, log in, and manage daily tasks.

## Features
- User Authentication (JWT)
- Create Tasks
- Update Tasks
- Delete Tasks
- Mark Tasks Complete
- Responsive React Interface

## API Endpoints

### Health Check

- **GET** `/api/health`  
  Confirms that the backend API is running.

### Authentication

- **POST** `/api/auth/register`  
  Creates a new user account.

- **POST** `/api/auth/login`  
  Logs in an existing user and returns a JWT token.

### Tasks (Authentication Required)

- **GET** `/api/tasks`  
  Returns all tasks for the authenticated user.

- **POST** `/api/tasks`  
  Creates a new task for the authenticated user.

- **PUT** `/api/tasks/:id`  
  Updates an existing task.

- **DELETE** `/api/tasks/:id`  
  Deletes an existing task.

## Technologies Used
- React
- JavaScript
- CSS
- Node.js
- Express
- MongoDB
- Mongoose
- JWT Authentication

## Installation

## Backend
- bash
- npm install
- npm start

## Frontend
- Bash
- npm install
- npm run dev
