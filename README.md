# Titenium Engine - Premium No-Code Visual App Builder Landing Page

A modern, premium landing page for Titenium Engine - the ultimate no-code platform for building full-stack applications visually.

## 🚀 Features

### Visual Design
- **Premium Aesthetic**: Modern, advanced design with smooth animations and transitions
- **Professional Color Scheme**: Indigo and purple gradients with clean typography
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Performance Optimized**: Fast loading with Next.js and optimized assets

### Key Sections
1. **Hero Section**: Compelling headline with visual demo and clear CTAs
2. **Problem/Solution**: Clear value proposition addressing development pain points
3. **Features Showcase**: Visual highlights of core platform capabilities
4. **Templates Gallery**: Pre-built templates with filtering and categories
5. **Marketplace**: Creator economy features and earnings potential
6. **Builder Demo**: Interactive demonstration of the visual builder
7. **Testimonials**: Social proof from successful users
8. **Pricing**: Clear pricing tiers with feature comparison
9. **FAQ**: Comprehensive answers to common questions
10. **Footer**: Complete footer with newsletter signup and links

### Technical Implementation
- **Next.js 16**: Latest Next.js with App Router and Turbopack
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Framer Motion**: Smooth animations and micro-interactions
- **Heroicons**: Consistent icon system
- **SEO Optimized**: Proper metadata, Open Graph, and Twitter cards

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Package Manager**: npm

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd titenium-engine-landing

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎨 Design System

### Color Palette
- **Primary**: Indigo 600 (#4F46E5)
- **Secondary**: Purple 600 (#9333EA)
- **Accent**: Gradient combinations of indigo to purple
- **Text**: Gray 900 (#111827) for headings, Gray 600 (#4B5563) for body
- **Background**: White (#FFFFFF) with subtle gray accents

### Typography
- **Headings**: Bold font weights with proper hierarchy
- **Body**: Optimized line heights for readability
- **Font Family**: System fonts (Geist) for performance

### Animations
- **Scroll Animations**: Elements animate in as they come into view
- **Hover Effects**: Subtle scale and shadow transitions
- **Loading States**: Smooth entrance animations for components
- **Interactive Elements**: Button hover and tap feedback

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: 
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- **Touch Friendly**: Appropriate touch targets and spacing

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific settings:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

### Customization
- **Colors**: Modify the Tailwind configuration in `tailwind.config.js`
- **Content**: Update component files in `/src/components/`
- **Metadata**: Modify SEO settings in `/src/app/layout.tsx`

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Digital Ocean App Platform

## 📊 Performance

- **Lighthouse Score**: 95+ for all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting

## 🧪 Development

### Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### Project Structure
```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main landing page
│   └── globals.css     # Global styles
├── components/          # React components
│   ├── Navigation.tsx  # Header navigation
│   ├── Hero.tsx        # Hero section
│   ├── Features.tsx    # Features showcase
│   ├── Templates.tsx   # Template gallery
│   ├── Marketplace.tsx # Marketplace section
│   ├── BuilderDemo.tsx # Interactive demo
│   ├── Testimonials.tsx # Customer stories
│   ├── Pricing.tsx     # Pricing plans
│   ├── FAQ.tsx         # FAQ section
│   └── Footer.tsx      # Site footer
└── public/             # Static assets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

Built with ❤️ using Next.js, TypeScript, and modern web technologies.