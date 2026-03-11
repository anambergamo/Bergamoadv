@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Lato:wght@300;400;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 30 15% 96%;
    --foreground: 25 20% 20%;

    --card: 30 20% 94%;
    --card-foreground: 25 20% 20%;

    --popover: 30 15% 96%;
    --popover-foreground: 25 20% 20%;

    --primary: 28 22% 58%;
    --primary-foreground: 30 30% 97%;

    --secondary: 30 18% 88%;
    --secondary-foreground: 25 20% 25%;

    --muted: 30 12% 90%;
    --muted-foreground: 25 10% 45%;

    --accent: 35 30% 48%;
    --accent-foreground: 30 30% 97%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 30 15% 85%;
    --input: 30 15% 85%;
    --ring: 28 22% 58%;

    --radius: 0.25rem;

    --hero-overlay: linear-gradient(135deg, hsla(28, 22%, 30%, 0.85), hsla(25, 20%, 20%, 0.7));
    --gold: 31 17% 59%;
    --warm-cream: 35 40% 95%;

    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-body antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-heading;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
