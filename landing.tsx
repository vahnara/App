import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import vahnaraLogo from "@assets/IMG-20251204-WA0001_1764845774158.jpg";
import {
  Mail,
  Menu,
  X,
  MapPin,
  Users,
  Zap,
  Trophy,
  Footprints,
  PartyPopper,
  Target,
  Activity,
  Sparkles,
  ChevronRight,
  Circle,
  Compass,
  HeartHandshake,
  GraduationCap,
  Gamepad2,
} from "lucide-react";
import { useState, useEffect } from "react";

const EMAIL = "vahnaraempire@gmail.com";
const MAILTO_EARLY_ACCESS = `mailto:${EMAIL}?subject=Vahnara%20Early%20Access&body=Hi%20Vahnara%20Team%2C%0A%0AI%27m%20interested%20in%20early%20access!%0A%0AMy%20name%3A%20%0AMy%20city%3A%20%0AHow%20I%27d%20like%20to%20use%20Vahnara%20and%20VCI-Viki%3A%20`;

const navItems = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "VCI-Viki", href: "#vci-viki" },
  { label: "Early Access", href: "#early-access" },
];

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
      data-testid="navigation-header"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <a
            href="#"
            className="flex items-center gap-2"
            data-testid="link-logo"
          >
            <img 
              src={vahnaraLogo} 
              alt="Vahnara" 
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="text-xl font-bold tracking-tight gradient-text">Vahnara</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md"
                data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              asChild
              className="hidden sm:inline-flex"
              data-testid="button-nav-email-access"
            >
              <a href={MAILTO_EARLY_ACCESS}>
                <Mail className="w-4 h-4" />
                Get Early Access
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-background/95 backdrop-blur-md">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                  data-testid={`link-mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {item.label}
                </a>
              ))}
              <div className="px-4 pt-2">
                <Button asChild className="w-full" data-testid="button-mobile-email-access">
                  <a href={MAILTO_EARLY_ACCESS}>
                    <Mail className="w-4 h-4" />
                    Get Early Access
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center hero-gradient pt-16"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6"
              data-testid="text-hero-title"
            >
              <span className="gradient-text">Vahnara</span>
              <span className="block mt-2 text-foreground">
                Turn Real Life Into a Social Game
              </span>
            </h1>

            <p
              className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              data-testid="text-hero-subtitle"
            >
              Follow your heart and join the community. Discover jogs, parties, 
              events, and AR raids in your city.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="text-base"
                data-testid="button-hero-email-access"
              >
                <a href={MAILTO_EARLY_ACCESS}>
                  <Mail className="w-5 h-5" />
                  Email for Early Access
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="text-base"
                data-testid="button-hero-learn-more"
              >
                <a href="#what-is-vahnara">
                  Learn More
                  <ChevronRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-72 h-[520px] sm:w-80 sm:h-[580px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent to-secondary/20 rounded-[3rem] transform rotate-3" />
              <div className="absolute inset-2 bg-card border border-card-border rounded-[2.5rem] overflow-hidden">
                <div className="h-full flex flex-col">
                  <div className="bg-muted/50 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm font-medium">Vahnara</span>
                    </div>
                    <div className="flex gap-1">
                      <Circle className="w-3 h-3 text-muted-foreground" fill="currentColor" />
                      <Circle className="w-3 h-3 text-muted-foreground" fill="currentColor" />
                      <Circle className="w-3 h-3 text-muted-foreground" fill="currentColor" />
                    </div>
                  </div>

                  <div className="flex-1 p-4 space-y-3">
                    <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center">
                          <Footprints className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">Morning Jog</p>
                          <p className="text-xs text-muted-foreground">
                            Central Park - 5 runners
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline" className="text-xs">6:30 AM</Badge>
                        <Badge variant="outline" className="text-xs">5km</Badge>
                      </div>
                    </div>

                    <div className="bg-muted/50 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center">
                          <Target className="w-5 h-5 text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">AR Raid</p>
                          <p className="text-xs text-muted-foreground">
                            Downtown - 12 players
                          </p>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                          style={{ width: "65%" }}
                        />
                      </div>
                    </div>

                    <div className="bg-muted/50 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-chart-3/30 flex items-center justify-center">
                          <PartyPopper className="w-5 h-5 text-chart-3" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">Weekend Party</p>
                          <p className="text-xs text-muted-foreground">
                            Rooftop - 28 going
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between bg-gradient-to-r from-primary/10 to-transparent rounded-xl p-4">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-chart-4" />
                        <span className="text-sm font-medium">2,450 XP</span>
                      </div>
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className="w-8 h-8 rounded-full bg-muted border-2 border-card"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/30 px-4 py-3 flex items-center justify-around border-t border-border">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <Users className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatIsVahnaraSection() {
  const features = [
    {
      icon: Footprints,
      title: "Go for jogs and runs together",
      description: "Find running buddies in your area and never exercise alone again.",
    },
    {
      icon: PartyPopper,
      title: "Join events, parties, and small meetups",
      description: "Discover local social gatherings and make new friends in your city.",
    },
    {
      icon: Target,
      title: "Team up for AR raids and challenges",
      description: "Complete exciting augmented reality missions with other players.",
    },
    {
      icon: Trophy,
      title: "Collect virtual items and rewards",
      description: "Earn achievements and unlock exclusive items as you explore.",
    },
  ];

  return (
    <section
      id="what-is-vahnara"
      className="py-20 md:py-28 bg-muted/30"
      data-testid="section-what-is-vahnara"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            data-testid="text-what-is-title"
          >
            What is Vahnara?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Vahnara is a real-world social game that transforms your city into an
            adventure playground. Connect with others through activities, events,
            and AR exploration.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 border-card-border hover-elevate transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Create your profile",
      description:
        "Choose your interests - running, walking, parties, exploring, and more. Set your activity preferences and availability.",
      icon: Users,
    },
    {
      number: "2",
      title: "Join real-world activities",
      description:
        "See nearby jogs, events, and AR raids on a map. Filter by distance, time, or activity type to find your perfect match.",
      icon: MapPin,
    },
    {
      number: "3",
      title: "Play, connect, and collect",
      description:
        "Meet people, complete challenges, collect virtual items, and earn rewards as you explore your city together.",
      icon: Trophy,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28"
      data-testid="section-how-it-works"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            data-testid="text-how-it-works-title"
          >
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting started with Vahnara is simple. Three steps to transform your
            daily routine into an adventure.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative" data-testid={`card-step-${index}`}>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
              )}
              <Card className="p-8 text-center border-card-border relative overflow-visible">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>
                </div>
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 mt-4">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Target,
      title: "AR Raids & Collectibles",
      description:
        "Team up for exciting challenges at real-world locations. Collect rare virtual items and complete missions with friends.",
      gradient: "from-primary/20 to-purple-500/20",
    },
    {
      icon: Activity,
      title: "Activity Groups",
      description:
        "Join running, walking, cycling, and other activity groups. Find people who share your fitness goals and schedule.",
      gradient: "from-secondary/20 to-orange-400/20",
    },
    {
      icon: PartyPopper,
      title: "Events & Parties",
      description:
        "Discover social hangouts and themed meetups near you. From casual gatherings to epic celebrations.",
      gradient: "from-chart-3/20 to-teal-400/20",
    },
    {
      icon: Compass,
      title: "Real-World Progress Tracking",
      description:
        "Track your runs and movement in a social and playful way. See your impact on the community.",
      gradient: "from-chart-4/20 to-yellow-400/20",
    },
  ];

  return (
    <section
      id="features"
      className="py-20 md:py-28 bg-muted/30"
      data-testid="section-features"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            data-testid="text-features-title"
          >
            Key Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to turn your everyday activities into memorable
            social experiences.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 border-card-border hover-elevate transition-all duration-300 group"
              data-testid={`card-key-feature-${index}`}
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-105 transition-transform`}
              >
                <feature.icon className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function VCIVikiSection() {
  const features = [
    "Designed for real-world adventures",
    "Connects your physical movement to in-game rewards",
    "Planned future features like feedback, lights, or interactions with AR events",
    "Portable companion for runs, events, and raids",
  ];

  return (
    <section
      id="vci-viki"
      className="py-20 md:py-28"
      data-testid="section-vci-viki"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <Badge
              variant="secondary"
              className="mb-6 text-sm px-4 py-1.5"
              data-testid="badge-viki-development"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              In Development
            </Badge>

            <h2
              className="text-3xl sm:text-4xl font-bold mb-6"
              data-testid="text-viki-title"
            >
              Meet <span className="gradient-text">VCI-Viki</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              VCI-Viki is a companion device for Vahnara, inspired by the idea of a
              Pokeball. It's a small gadget that players will carry in real life
              during runs, events, and raids.
            </p>

            <p className="text-muted-foreground mb-8">
              Currently in development, early community members may get a chance to
              test it and help shape its features.
            </p>

            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3"
                  data-testid={`text-viki-feature-${index}`}
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button asChild data-testid="button-viki-early-access">
              <a href={MAILTO_EARLY_ACCESS}>
                <Mail className="w-4 h-4" />
                Request Early Access
              </a>
            </Button>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-chart-3/30 rounded-full blur-3xl scale-150 opacity-50" />

              <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-purple-500 to-secondary opacity-80 animate-pulse" style={{ animationDuration: "3s" }} />
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-card via-muted to-card border border-card-border" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                    <p className="font-bold text-lg">VCI-Viki</p>
                    <p className="text-sm text-muted-foreground">Prototype v1</p>
                  </div>
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full blur-sm" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-gradient-to-r from-transparent via-secondary/50 to-transparent rounded-full blur-sm" />
              </div>

              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
                <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                  Prototype in development
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoIsVahnaraForSection() {
  const audiences = [
    {
      icon: Footprints,
      title: "Runners and joggers who don't want to go alone",
      description: "Find motivation and company for your daily runs.",
    },
    {
      icon: Compass,
      title: "People new to a city",
      description: "Make friends and discover your new home through shared activities.",
    },
    {
      icon: GraduationCap,
      title: "Students and young professionals",
      description: "Balance work with fun social experiences and fitness.",
    },
    {
      icon: Gamepad2,
      title: "Gamers who like AR and real-world quests",
      description: "Take your gaming outdoors with immersive challenges.",
    },
  ];

  return (
    <section
      id="who-is-vahnara-for"
      className="py-20 md:py-28 bg-muted/30"
      data-testid="section-who-is-vahnara-for"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            data-testid="text-who-is-title"
          >
            Who Is Vahnara For?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you're seeking fitness motivation, social connections, or
            gaming adventures, Vahnara has something for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((audience, index) => (
            <Card
              key={index}
              className="p-6 text-center border-card-border hover-elevate transition-all duration-300"
              data-testid={`card-audience-${index}`}
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4">
                <audience.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-sm leading-snug">
                {audience.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {audience.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function EarlyAccessSection() {
  return (
    <section
      id="early-access"
      className="py-20 md:py-28 bg-gradient-to-br from-primary/10 via-background to-secondary/10"
      data-testid="section-early-access"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Badge
          variant="secondary"
          className="mb-6 text-sm px-4 py-1.5"
          data-testid="badge-early-access"
        >
          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
          Limited Spots Available
        </Badge>

        <h2
          className="text-3xl sm:text-4xl font-bold mb-6"
          data-testid="text-early-access-title"
        >
          Get Early Access
        </h2>

        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Vahnara and the VCI-Viki device are currently in development. We're
          looking for early users and testers to help shape the future of
          real-world social gaming.
        </p>

        <Card className="p-8 border-card-border max-w-xl mx-auto mb-8">
          <h3 className="font-semibold mb-4 text-lg">
            To request early access, email us with:
          </h3>
          <ul className="text-left space-y-3 mb-6">
            <li className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-primary">1</span>
              </div>
              <span className="text-muted-foreground">Your name</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-primary">2</span>
              </div>
              <span className="text-muted-foreground">Your city</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-primary">3</span>
              </div>
              <span className="text-muted-foreground">
                How you'd like to use Vahnara and VCI-Viki
              </span>
            </li>
          </ul>

          <Button asChild size="lg" className="w-full sm:w-auto text-base" data-testid="button-early-access-email">
            <a href={MAILTO_EARLY_ACCESS}>
              <Mail className="w-5 h-5" />
              Email Your Interest
            </a>
          </Button>
        </Card>

        <p className="text-sm text-muted-foreground">
          Direct email:{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="text-primary hover:underline"
            data-testid="link-founder-email"
          >
            {EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}

function VisionSection() {
  return (
    <section
      id="vision"
      className="py-20 md:py-28"
      data-testid="section-vision"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-3xl sm:text-4xl font-bold mb-8"
          data-testid="text-vision-title"
        >
          Our Vision
        </h2>

        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            We believe technology should bring people together offline, not keep
            them apart. Vahnara is built on the idea that real-world connections
            are more meaningful than digital ones.
          </p>
          <p>
            Our mission is to encourage movement, outdoor activity, and real-life
            social connections by turning the city into a playful map filled with
            challenges, raids, and rewards.
          </p>
          <p>
            Together, we can create a world where getting outside means adventure,
            where exercise means friendship, and where every corner of your city
            holds the promise of something exciting.
          </p>
        </div>

        <div className="flex justify-center mt-12">
          <HeartHandshake className="w-16 h-16 text-primary/60" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="py-12 border-t border-border bg-muted/20"
      data-testid="section-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold gradient-text">Vahnara</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-foreground transition-colors"
                data-testid={`link-footer-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="text-sm text-muted-foreground">
            Contact:{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="text-primary hover:underline"
              data-testid="link-footer-email"
            >
              {EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            &copy; {currentYear} Vahnara. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <WhatIsVahnaraSection />
        <HowItWorksSection />
        <FeaturesSection />
        <VCIVikiSection />
        <WhoIsVahnaraForSection />
        <EarlyAccessSection />
        <VisionSection />
      </main>
      <Footer />
    </div>
  );
}
