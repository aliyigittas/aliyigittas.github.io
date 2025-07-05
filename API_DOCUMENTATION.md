# Portfolio Website API Documentation

## Overview

This is a React TypeScript portfolio website built with modern web technologies. The project features a responsive design, internationalization support, theme switching, and smooth animations.

## Technology Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **i18next** - Internationalization
- **Lucide React** - Icons

## Project Structure

```
src/
├── components/         # React components
├── context/           # React context providers
├── data/              # Static data (localized)
├── types/             # TypeScript type definitions
├── i18n.ts           # Internationalization configuration
├── main.tsx          # Application entry point
└── Portfolio.tsx     # Main component
```

## Type Definitions

### Profile
```typescript
type Socials = {
    name: string;
    link: string;
    icon: string;
}

type Profile = {
    name: string;
    title: string;
    location: string;
    description: string;
    image: string;
    socials: Socials[];
    cv: string;
}
```

### Experience
```typescript
type Experience = {
    title: string;
    link: string;
    company: string;
    companyIcon: string;
    location: string;
    period: string;
    description: string[];
    technologies: Technology[];
}
```

### Project
```typescript
type Project = {
    name: string;
    description: string;
    technologies: Technology[];
    githubLink?: string;
    youtubeLink?: string;
    images: string[];
}
```

### Education
```typescript
type Education = {
    school: string;
    link: string;
    icon: string;
    location: string;
    degree: string;
    period: string;
    description: string[];
}
```

### Technology
```typescript
type Technology = {
    name: string;
    icon: string;
}
```

## Context Providers

### ThemeContext

Provides theme management functionality with support for light, dark, and system themes.

#### Type Definition
```typescript
type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}
```

#### Usage
```typescript
import { useTheme } from '../context/theme-context';

const MyComponent = () => {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Resolved theme: {resolvedTheme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={() => setTheme('dark')}>Set Dark Theme</button>
    </div>
  );
};
```

#### Methods
- `setTheme(theme: Theme)` - Sets the theme to 'light', 'dark', or 'system'
- `toggleTheme()` - Cycles through themes: light → dark → system → light
- `theme` - Current theme setting
- `resolvedTheme` - Actual theme being used (resolves 'system' to 'light' or 'dark')

## Core Components

### Portfolio
Main application component that orchestrates all sections.

#### Props
None (no props)

#### Usage
```typescript
import Portfolio from './Portfolio';

const App = () => {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  );
};
```

#### Features
- Smooth scroll navigation
- Section highlighting
- Responsive design
- Animation integration

### Topbar
Navigation component with theme controls and language switching.

#### Props
```typescript
interface TopbarProps {
  onSectionChange: (section: string) => void;
  currentSection: string;
}
```

#### Usage
```typescript
import Topbar from './components/Topbar';

const App = () => {
  const [currentSection, setCurrentSection] = useState("profile");
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setCurrentSection(sectionId);
    }
  };

  return (
    <Topbar 
      onSectionChange={scrollToSection} 
      currentSection={currentSection} 
    />
  );
};
```

#### Features
- Mobile-responsive hamburger menu
- Theme switching slider
- Language switching
- Smooth scroll navigation
- Desktop/mobile adaptive settings panel

### ProfileInfo
Displays personal information with animated elements.

#### Props
None (uses data from JSON files)

#### Usage
```typescript
import ProfileInfo from './components/ProfileInfo';

const App = () => {
  return <ProfileInfo />;
};
```

#### Features
- Animated profile image
- Waving hand animation
- Social media links
- CV download link
- Internationalization support

### Experiences
Displays work experience with company details and technologies.

#### Props
None (uses data from JSON files)

#### Usage
```typescript
import Experiences from './components/Experiences';

const App = () => {
  return <Experiences />;
};
```

#### Features
- Company logos
- Technology pills
- External links
- Staggered animations
- Responsive layout

### Projects
Showcases featured projects with images and details.

#### Props
None (uses data from JSON files)

#### Usage
```typescript
import Projects from './components/Projects';

const App = () => {
  return <Projects />;
};
```

#### Features
- Project images
- GitHub and YouTube links
- Technology pills
- Responsive grid layout
- Link to view all projects

### Skills
Displays technical skills organized by category.

#### Props
None (uses data from JSON files)

#### Usage
```typescript
import Skills from './components/Skills';

const App = () => {
  return <Skills />;
};
```

#### Features
- Categorized skill groups
- Technology pills
- Responsive grid layout
- Hover effects

### Education
Shows educational background with institution details.

#### Props
None (uses data from JSON files)

#### Usage
```typescript
import Education from './components/Education';

const App = () => {
  return <Education />;
};
```

#### Features
- Institution logos
- GPA display (when available)
- External links
- Animated cards

### TechnologyPill
Reusable component for displaying technology badges.

#### Props
```typescript
interface TechnologyPillProps {
  name: string;
  icon: string;
}
```

#### Usage
```typescript
import TechnologyPill from './components/TechnologyPill';

const App = () => {
  return (
    <TechnologyPill 
      name="React" 
      icon="/technologies/react.svg" 
    />
  );
};
```

#### Features
- Technology icon
- Hover effects
- Consistent styling
- Responsive design

### ThemeToggle
Simple theme toggle button component.

#### Props
None

#### Usage
```typescript
import { ThemeToggle } from './components/ThemeToggle';

const App = () => {
  return <ThemeToggle />;
};
```

#### Features
- Icon changes based on theme
- Cycles through light/dark/system themes
- Accessible with aria-label

## Internationalization

### Configuration
The i18n setup is configured in `src/i18n.ts`:

```typescript
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    backend: {
      loadPath: '/locales/{{lng}}/translation.json'
    }
  });
```

### Usage
```typescript
import { useTranslation } from 'react-i18next';

const MyComponent = () => {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('greeting')}</h1>
      <p>{t('description')}</p>
    </div>
  );
};
```

### Language Switching
```typescript
import i18n from '../i18n';

const changeLanguage = (lng: string) => {
  i18n.changeLanguage(lng);
};
```

## Data Structure

### JSON Data Files
Data is stored in language-specific JSON files:

- `src/data/en/` - English content
- `src/data/tr/` - Turkish content

Each directory contains:
- `profile.json` - Personal information
- `experiences.json` - Work experience
- `projects.json` - Project details
- `skills.json` - Technical skills
- `education.json` - Educational background

### Example Profile Data
```json
{
  "name": "Ali Taş",
  "title": "Software Engineer",
  "location": "Turkey",
  "description": "Passionate software engineer...",
  "image": "/profile.jpg",
  "socials": [
    {
      "name": "GitHub",
      "link": "https://github.com/aliyigittas",
      "icon": "/socials/github.svg"
    }
  ],
  "cv": "/AliTas_CV.pdf"
}
```

## Animation System

### Framer Motion Integration
The project uses Framer Motion for animations:

```typescript
import { motion } from "framer-motion";

const AnimatedComponent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      Content
    </motion.div>
  );
};
```

### Common Animation Patterns
- **Fade In**: `initial={{ opacity: 0 }}` → `animate={{ opacity: 1 }}`
- **Slide Up**: `initial={{ y: 20 }}` → `animate={{ y: 0 }}`
- **Stagger**: `transition={{ delay: i * 0.1 }}`
- **Hover Scale**: `hover:scale-103`

## Installation and Setup

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd portfolio-website

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

### Environment Setup
1. Place profile image in `public/profile.jpg`
2. Add company logos in `public/companies/`
3. Add technology icons in `public/technologies/`
4. Add social media icons in `public/socials/`
5. Update localization files in `public/locales/`

### Configuration
Update the data files in `src/data/` with your personal information:
- Profile details
- Work experience
- Projects
- Skills
- Education

## Deployment

### GitHub Pages
The project is configured for GitHub Pages deployment:

```bash
# Deploy to GitHub Pages
pnpm deploy
```

### Manual Build
```bash
# Build for production
pnpm build

# The built files will be in the 'dist' directory
```

## Best Practices

### Component Design
- Use TypeScript for type safety
- Follow React hooks best practices
- Implement proper accessibility features
- Use semantic HTML elements

### Performance
- Lazy load images when possible
- Use `viewport={{ once: true }}` for animations
- Minimize bundle size with tree shaking

### Internationalization
- Keep translation keys consistent
- Use proper fallback languages
- Test with different locales

### Theming
- Use CSS custom properties for consistent theming
- Test both light and dark modes
- Consider accessibility in color choices

## Contributing

### Code Style
- Use TypeScript for all new components
- Follow the existing component structure
- Add proper type definitions
- Include JSDoc comments for complex functions

### Testing
- Test components in different themes
- Verify internationalization works correctly
- Test responsive behavior on various screen sizes
- Ensure animations perform well

## API Reference Summary

### Components
- `Portfolio` - Main application component
- `Topbar({ onSectionChange, currentSection })` - Navigation component
- `ProfileInfo()` - Personal information display
- `Experiences()` - Work experience showcase
- `Projects()` - Project portfolio
- `Skills()` - Technical skills display
- `Education()` - Educational background
- `TechnologyPill({ name, icon })` - Technology badge
- `ThemeToggle()` - Theme switching button

### Context
- `ThemeProvider` - Theme management provider
- `useTheme()` - Theme management hook

### Types
- `Profile` - Personal information type
- `Experience` - Work experience type
- `Project` - Project information type
- `Education` - Educational background type
- `Technology` - Technology/skill type

### Utilities
- `i18n` - Internationalization instance
- `useTranslation()` - Translation hook

This documentation provides comprehensive coverage of all public APIs, components, and utilities in the portfolio website, along with practical usage examples and setup instructions.