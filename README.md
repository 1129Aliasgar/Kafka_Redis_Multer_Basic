# Kafka&Redis_Basic & Multer

<div align="center"> <img src="https://img.shields.io/badge/Kafka-1.0.0-blue" height="40" /> &nbsp; <img src="https://img.shields.io/badge/Redis-1.0.0-blue" height="40" /> &nbsp; <img src="https://img.shields.io/badge/Node.js-16.17.0-green" height="40" /> &nbsp; <img src="https://img.shields.io/badge/Express-4.17.3-green" height="40" /> &nbsp; <img src="https://img.shields.io/badge/MongoDB-4.9.0-green" height="40" /> &nbsp; <img src="https://img.shields.io/badge/Cloudinary-1.0.0-green" height="40" /> &nbsp; <img src="https://img.shields.io/badge/Multer-1.4.5-green" height="40" /> </div>

## Overview

### This project demonstrates how to build a simple media upload service using Kafka, Redis, and Multer in a Node.js / Express application.

### It shows how to:

- upload images with Multer
- store media in Cloudinary
- manage post data in MongoDB
- use Redis for fast temporary caching
- use Kafka for asynchronous event-driven processing

### The project is intentionally small and focused, making it useful as a starter reference for backend architecture patterns.

## Description

This project is a demonstration of using Kafka and Redis together with Multer.

## Features

- Kafka and Redis integration
- Multer file upload

## Installation

1. Clone the repository
2. Install dependencies by running `npm install`
3. Set up environment variables by creating a `.env` file with the following content:

```plaintext
PORT=3000
MONGO_URI=mongodb://localhost:27017/test
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
4. Start the server by running `npm start`

## Usage

1. Create a post by sending a POST request to `/post` with the following payload:

```json
{
  "images": "<base64 encoded image>",
  "caption": "Your post caption"
}
```

2. View all posts by sending a GET request to `/post`

## Technologies Used

- Node.js
- Express
- MongoDB
- Kafka
- Redis
- Multer
- Cloudinary

## License

This project is licensed under the [MIT License](LICENSE).
