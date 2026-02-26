# Firebase Crud App

A React application built with Redux Toolkit and Firebase that allows users to manage contacts efficiently. 
The app supports adding, editing, deleting, and searching contacts in real-time.

---

## Features

- Add new contacts  
- Edit existing contacts  
- Delete contacts  
- Search contacts by name  
- Firebase Firestore integration  
- Toast notifications for user actions  
- Modal-based interface  

---

## Tech Stack

- React (Vite)
- Redux Toolkit
- Firebase Firestore
- Tailwind CSS
- React Toastify

---

## Project Structure

```
src/
 ┣ components/
 ┣ features/
 ┃ ┣ contacts/
 ┃ ┣ modal/
 ┃ ┣ singleItem/
 ┃ ┗ headerInput/
 ┣ config/
 ┣ store/
 ┣ App.jsx
 ┗ main.jsx
```

---

## Firebase Setup

Create a Firebase project and enable Firestore Database. Then add your Firebase configuration in:

src/config/config.js

---

## Installation and Setup

1. Clone the repository

git clone https://github.com/taimuraftab/firebase-crud-app.git  
cd firebase-crud-app

2. Install dependencies

npm install

3. Run the development server

npm run dev