# 📺 YouTube Video Search Web App

A clean and responsive web application that allows users to search for YouTube videos, preview them instantly, and open them directly on YouTube.

Built using **Vanilla JavaScript** and powered by the **YouTube Data API v3**.

---

## 🚀 Features

- 🔍 Search YouTube videos in real-time
- 🎬 Click any video card to play instantly
- ⏸️ Auto-stop previously playing video
- 🔗 Open video directly on YouTube
- 📱 Fully responsive design
- 🎨 UI inspired by YouTube

---

## 🛠️ Tech Stack

- HTML5  
- CSS3 (Grid + Flexbox)  
- JavaScript (ES6)  
- YouTube Data API v3  

---

## 📂 Project Structure

```
youtube-video-search-web-app-fetchAPI/
│
├── index.html
├── index.js
├── index.css
├── indexAI.css
│
├── images/
│   └── (concept / assets)
│
├── screenshots/
│   ├── screenshot-1.png
│   ├── screenshot-2.png
│   └── screenshot-3.png
```

---

## 📸 Screenshots

### 🔎 Main UI
![Main UI](./screenshots/screenshot-1.png)

---

### 🎬 Video Results
![Video Results](./screenshots/screenshot-2.png)

---

### 📱 Responsive UI
![Responsive UI](./screenshots/screenshot-3.png)

---

## ⚙️ Setup Instructions

### 1. Clone the repository

git clone https://github.com/ThisisAlam/youtube-video-search-web-app-fetchAPI.git
cd youtube-video-search-web-app-fetchAPI

---

### 2. Get YouTube API Key

* Go to Google Cloud Console
* Enable **YouTube Data API v3**
* Create an API Key

---

### 3. Add your API Key

Open `index.js` and replace:

const newApiKey = 'YOUR_API_KEY_HERE'

---

### 4. Run the project

Open with Live Server or browser:

http://127.0.0.1:5500 OR YOUR LOCAL HOST

---

## ⚠️ API Quota Note

* YouTube API has **10,000 units/day**
* Each search ≈ **100 units**
* If exceeded → **403 error**

---

## 🔐 Security Tip

Restrict your API key:

* Application restrictions → **HTTP referrers**
* Add:

http://127.0.0.1:5500/*
http://localhost:5500/*

---

## 🧠 What I Learned

* Working with REST APIs using `fetch()`
* DOM manipulation and rendering
* Event bubbling & propagation control
* Embedding videos dynamically
* Responsive UI design

---

## 🚧 Future Improvements

* ⏳ Loading spinner
* ❌ Better error handling (quota, network)
* 🔎 Debounced search
* 🌙 Dark mode
* 💾 Save search history

---

## 👤 Author

**Fakhar Alam**
GitHub: [https://github.com/ThisisAlam](https://github.com/ThisisAlam)

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub.

---
