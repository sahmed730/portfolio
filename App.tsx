import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Portfolio } from './components/Portfolio'
import { Experience } from './components/Experience'
import { Testimonial } from './components/Testimonial'
import { Contact } from './components/Contact'
import { ThemeToggle } from './components/ThemeToggle'

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-foreground font-medium text-lg">SA Portfolio</h1>
              <nav className="hidden md:flex items-center space-x-6">
                <a href="#about" className="text-muted-foreground hover:text-chart-1 transition-colors duration-200">About</a>
                <a href="#portfolio" className="text-muted-foreground hover:text-chart-2 transition-colors duration-200">Work</a>
                <a href="#contact" className="text-muted-foreground hover:text-chart-3 transition-colors duration-200">Contact</a>
              </nav>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-chart-1 rounded-full animate-pulse"></div>
                <span className="text-muted-foreground text-sm">Available for work</span>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-8 space-y-16">
            <Hero />
            <About />
            <Skills />
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <Portfolio />
            <Experience />
            <Testimonial />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  )
}