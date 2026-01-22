import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Sparkles, Users, ArrowRight, Target, Zap, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingHearts from "@/components/FloatingHearts";
import AuthModal from "@/components/AuthModal";
import OnboardingFlow, { OnboardingData } from "@/components/OnboardingFlow";
import Dashboard from "@/components/Dashboard";

type AppState = "landing" | "onboarding" | "dashboard";

const Index = () => {
  const [appState, setAppState] = useState<AppState>("landing");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | undefined>();

  const handleAuthSuccess = (userData: { name: string; email: string }) => {
    setUser(userData);
    setIsAuthOpen(false);
    setAppState("onboarding");
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    setOnboardingData(data);
    setAppState("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setOnboardingData(undefined);
    setAppState("landing");
  };

  // Dashboard view
  if (appState === "dashboard" && user) {
    return <Dashboard user={user} onboardingData={onboardingData} onLogout={handleLogout} />;
  }

  // Onboarding view
  if (appState === "onboarding" && user) {
    return (
      <OnboardingFlow userName={user.name} onComplete={handleOnboardingComplete} />
    );
  }

  // Landing page
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <FloatingHearts />

      {/* Animated mesh background */}
      <div className="fixed inset-0 gradient-mesh opacity-80 pointer-events-none" />
      
      {/* Animated blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 blob blur-3xl"
        />
        <motion.div
          animate={{ 
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -right-32 w-96 h-96 bg-accent/20 blob-2 blur-3xl"
        />
        <motion.div
          animate={{ 
            x: [0, 50, 0],
            y: [0, -80, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-1/3 w-80 h-80 bg-primary/15 blob blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col">
        {/* Header */}
        <header className="relative z-20 px-6 py-6">
          <nav className="max-w-6xl mx-auto flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl gradient-main flex items-center justify-center shadow-neon">
                  <TrendingUp className="w-6 h-6 text-primary-foreground" />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-2xl bg-primary/30 blur-xl -z-10"
                />
              </div>
              <span className="text-2xl font-bold text-foreground tracking-tight">
                Grow<span className="text-gradient">Together</span>
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Button 
                variant="romantic" 
                onClick={() => setIsAuthOpen(true)}
                className="shadow-glow magnetic-hover"
              >
                Get Started
              </Button>
            </motion.div>
          </nav>
        </header>

        {/* Hero Content */}
        <div className="flex-1 flex items-center justify-center px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block mb-8"
            >
              <motion.div 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card shadow-soft glow-border"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-4 h-4 text-primary" />
                </motion.div>
                <span className="text-sm font-semibold text-foreground">AI-Powered Growth Activities</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-bold">NEW</span>
              </motion.div>
            </motion.div>

            {/* Main heading with creative styling */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-8 leading-[1.1] tracking-tight"
            >
              Build a{" "}
              <span className="relative inline-block">
                <span className="text-gradient text-glow">Stronger</span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-3 gradient-main opacity-30 blur-sm rounded-full"
                  animate={{ scaleX: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </span>
              <br />
              <span className="relative">
                Partnership
                <motion.div 
                  className="absolute -right-8 -top-4"
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="w-8 h-8 text-accent fill-accent" />
                </motion.div>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Daily AI-generated activities tailored to your goals, curiosities, 
              and feedback. <span className="text-foreground font-semibold">Grow as individuals and as a team.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                variant="hero"
                size="xl"
                onClick={() => setIsAuthOpen(true)}
                className="group shadow-neon magnetic-hover relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Growing Together
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 shimmer"
                  style={{ mixBlendMode: 'overlay' }}
                />
              </Button>
              <Button 
                variant="outline" 
                size="xl"
                className="magnetic-hover backdrop-blur-sm"
              >
                Watch Demo
                <Zap className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-16 flex items-center justify-center gap-8 text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full gradient-main border-2 border-background" />
                  ))}
                </div>
                <span className="text-sm font-medium">2K+ couples growing</span>
              </div>
              <div className="hidden md:flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
                <span className="text-sm font-medium ml-2">4.9/5 rating</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-10 h-14 rounded-full border-2 border-primary/40 flex items-start justify-center p-2 backdrop-blur-sm"
          >
            <motion.div className="w-2 h-4 rounded-full gradient-main" />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold">How It Works</span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
              Three Steps to{" "}
              <span className="text-gradient">Growth</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A science-backed approach to relationship wellness
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Share Your Goals",
                description:
                  "Tell us about your communication style, shared interests, and what you want to grow in together.",
                gradient: "from-primary to-primary/70",
                delay: 0,
              },
              {
                icon: Sparkles,
                title: "Get AI Activities",
                description:
                  "Receive daily personalized activities designed by AI based on your unique goals and feedback.",
                gradient: "from-accent to-accent/70",
                delay: 0.1,
              },
              {
                icon: Target,
                title: "Track Progress",
                description:
                  "Complete activities, provide feedback, and watch as the AI learns what works best for you.",
                gradient: "from-primary to-accent",
                delay: 0.2,
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay }}
                className="group relative"
              >
                <div className="glass-card rounded-3xl p-8 h-full magnetic-hover relative overflow-hidden">
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5`} />
                  </div>
                  
                  {/* Number badge */}
                  <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">{index + 1}</span>
                  </div>

                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-glow`}>
                      <feature.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[2.5rem] overflow-hidden p-16 text-center"
          >
            {/* Background */}
            <div className="absolute inset-0 gradient-aurora" />
            <div className="absolute inset-0 noise-overlay" />
            
            {/* Animated orbs */}
            <motion.div
              animate={{ 
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary-foreground/10 blur-3xl"
            />
            <motion.div
              animate={{ 
                scale: [1.2, 1, 1.2],
                rotate: [360, 180, 0]
              }}
              transition={{ duration: 15, repeat: Infinity }}
              className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-primary-foreground/5 blur-3xl"
            />

            <div className="relative z-10">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-8"
              >
                <div className="w-20 h-20 rounded-3xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                  <Target className="w-10 h-10 text-primary-foreground" />
                </div>
              </motion.div>
              
              <h2 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 tracking-tight">
                Ready to Transform{" "}
                <br className="hidden md:block" />
                Your Relationship?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto">
                Join thousands of couples building stronger partnerships through 
                intentional daily practices.
              </p>
              <Button
                size="xl"
                onClick={() => setIsAuthOpen(true)}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-xl magnetic-hover"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border/50 relative z-10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-main flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">GrowTogether</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 GrowTogether. Building stronger partnerships, together.
          </p>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
};

export default Index;
