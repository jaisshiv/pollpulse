import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarChart3, Sparkles, Zap, Users, ArrowRight, Mail, Lock, Eye, EyeOff } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Landing = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
            <BarChart3 className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl text-foreground">PollPulse</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link to="/trending" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Trending</Link>
          <Link to="/signup" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sign up</Link>
        </div>
      </nav>

      {/* Hero: Split layout */}
      <section className="min-h-screen grid lg:grid-cols-2">
        {/* Left — Content + Login */}
        <div className="flex flex-col justify-center px-6 md:px-10 lg:px-16 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase mb-6">
              <Zap className="w-3 h-3" />
              Live polling platform
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-extrabold text-foreground leading-[1.1] mb-4">
              Polls that move
              <br />
              <span className="gradient-primary bg-clip-text text-transparent">at the speed</span>
              <br />
              of your audience.
            </h1>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              Create, share, and analyze polls in real-time. AI-powered question generation included.
            </p>

            {/* Login form inline */}
            <form onSubmit={handleLogin} className="space-y-3 mb-6">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="pl-10 h-12 bg-card border-border"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-12 bg-card border-border"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full h-12 text-base font-semibold">
                Log in
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </form>

            <div className="flex items-center gap-4 text-sm">
              <span className="text-muted-foreground">New here?</span>
              <Link to="/signup" className="text-primary font-medium hover:underline">
                Create free account →
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right — Hero Image + Overlay */}
        <div className="relative hidden lg:block overflow-hidden">
          <img
            src={heroBg}
            alt="PollPulse data visualization"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background/80" />

          {/* Floating stat cards */}
          <motion.div
            className="absolute top-1/4 right-12 bg-card/90 backdrop-blur-md border border-border rounded-xl p-5 shadow-glow"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <p className="text-xs text-muted-foreground mb-1 font-medium">Live Votes</p>
            <p className="font-display text-3xl font-bold text-foreground">24,891</p>
            <div className="flex items-center gap-1 text-accent text-xs font-semibold mt-1">
              <Zap className="w-3 h-3" />
              +342 this hour
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-1/4 right-24 bg-card/90 backdrop-blur-md border border-border rounded-xl p-5 shadow-glow"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <p className="text-xs text-muted-foreground mb-1 font-medium">Active Polls</p>
            <p className="font-display text-3xl font-bold text-foreground">1,204</p>
            <div className="flex items-center gap-1 text-secondary text-xs font-semibold mt-1">
              <Sparkles className="w-3 h-3" />
              AI-generated: 38%
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-t border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            {[
              {
                icon: Zap,
                title: "Instant Results",
                desc: "Votes stream in live — no refresh needed.",
              },
              {
                icon: Sparkles,
                title: "AI Poll Generator",
                desc: "Enter a topic, get a ready-to-share poll in seconds.",
              },
              {
                icon: Users,
                title: "Built for Teams",
                desc: "Share polls, track analytics, engage your audience.",
              },
            ].map((f, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
