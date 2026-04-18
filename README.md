# Personal Developer Portfolio

A modern, responsive personal developer portfolio showcasing projects, skills, and providing a seamless way to get in touch.

## Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Installation
Clone the repository, navigate into the project directory, and install the dependencies:
```bash
npm install
```

### 2. Environment Variables
This project uses EmailJS to handle the delivery of contact messages. 
Create a `.env` file in the root level of your project and include the following keys:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```
*(You can retrieve these values from your EmailJS dashboard)*

### 3. Running the Project
Once the dependencies are installed and your environment variables are configured, start the Vite development server:
```bash
npm run dev
```

Finally, open the provided local server URL (typically `http://localhost:5173`) in your browser to view the portfolio!
