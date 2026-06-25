# 💪 FitTrack - Modern Fitness Training Platform

FitTrack is a modern fitness web application built with Next.js that helps users discover exercises, explore workout routines, and improve their training experience through an intuitive and responsive interface.

## 🚀 Features

* 📚 Comprehensive exercise library
* 🖼️ Interactive exercise image gallery
* 🎯 Muscle group targeting
* 🏋️ Exercise categorization by equipment and mechanics
* 📋 Step-by-step exercise instructions
* 📱 Fully responsive design
* ⚡ Fast performance with Next.js
* 🎨 Modern UI powered by Tailwind CSS
* 🔍 Easy exercise browsing and discovery

## 🛠️ Tech Stack

* **Framework:** Next.js 16.2.9
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **UI Components:** React
* **Icons:** Lucide React
* **Deployment:** Vercel

## 📂 Project Structure

```bash
src/
├── app/
├── components/
├── data/
├── hooks/
├── lib/
├── types/
└── utils/
```

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/your-username/fittrack.git
```

Navigate to the project folder:

```bash
cd fittrack
```

Install dependencies:

```bash
npm install
```

## ▶️ Running the Development Server

Start the local development server:

```bash
npm run dev
```

Open your browser and visit:

```bash
http://localhost:3000
```

The application will automatically reload whenever you modify the source code.

## 🏗️ Build for Production

Create an optimized production build:

```bash
npm run build
```

Run the production server:

```bash
npm start
```

## 🎯 Exercise Data

Each exercise includes:

* Exercise name
* Difficulty level
* Equipment type
* Primary muscles
* Secondary muscles
* Exercise mechanics
* Step-by-step instructions
* Exercise images

Example:

```typescript
{
  name: "Push Up",
  level: "beginner",
  mechanic: "compound",
  equipment: "body only",
  primaryMuscles: ["chest"],
  secondaryMuscles: ["triceps", "shoulders"],
  instructions: [
    "Place your hands slightly wider than shoulder-width apart.",
    "Lower your body until your chest nearly touches the floor.",
    "Push yourself back to the starting position."
  ]
}
```

## 📱 Responsive Design

FitTrack is optimized for:

* Desktop computers
* Tablets
* Mobile devices

## 🚀 Deployment

The easiest way to deploy this application is using Vercel:

1. Push your project to GitHub.
2. Import the repository into Vercel.
3. Deploy with a single click.

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a pull request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author & Maintainer

This project is developed and maintained by **Arel**.

If you have suggestions, feature requests, or bug reports, feel free to open an issue or submit a pull request.
