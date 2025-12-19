import { Zap, Target, Users, Lightbulb, Heart, Star, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Quality Content",
      description: "Delivering well-researched articles and honest reviews to help you make informed decisions."
    },
    {
      icon: Users,
      title: "Community First",
      description: "Built for tech enthusiasts and developers who want to discover the best tools and stay updated."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Showcasing the latest technologies and AI tools that are shaping the future."
    },
    {
      icon: Heart,
      title: "Transparency",
      description: "Honest reviews and ratings from real users to help you find the right tools."
    }
  ];



  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              <span>About TechPulse</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Source for
              <span className="gradient-primary bg-clip-text text-transparent"> Tech News & AI Tools</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              TechPulse brings you the latest technology news and a curated directory of AI tools 
              to help you stay informed and discover the best tools for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="hero" asChild>
                <Link to="/contact">
                  <Mail className="h-5 w-5 mr-2" />
                  Get in Touch
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/tools">
                  Explore Our Tools
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                Helping you stay informed about technology and discover the best AI tools for your needs.
              </p>
            </div>
            
            <div className="prose prose-lg mx-auto text-muted-foreground">
              <p>
                TechPulse is a platform dedicated to bringing you the latest technology news and a 
                comprehensive directory of AI tools. We help you discover, compare, and choose the 
                right tools for your projects.
              </p>
              <p>
                Our mission is simple: provide quality content, honest tool reviews, and a community-driven 
                rating system that helps everyone make better technology decisions.
              </p>
              <p>
                Whether you're looking for the latest tech news or searching for the perfect AI tool, 
                TechPulse is here to help you stay informed and productive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do, from the content we create to the community we build.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="glass card-shadow hover:glow transition-smooth text-center">
                  <CardContent className="p-6">
                    <div className="p-3 rounded-lg bg-primary/10 inline-flex mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What We Offer</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to stay updated and find the right tools
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="glass card-shadow hover:glow transition-smooth">
              <CardContent className="p-6 text-center">
                <div className="text-5xl mb-4">📰</div>
                <h3 className="font-semibold text-lg mb-2">Tech News</h3>
                <p className="text-muted-foreground text-sm">
                  Stay updated with the latest technology news, trends, and insights from the tech world.
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass card-shadow hover:glow transition-smooth">
              <CardContent className="p-6 text-center">
                <div className="text-5xl mb-4">🤖</div>
                <h3 className="font-semibold text-lg mb-2">AI Tools Directory</h3>
                <p className="text-muted-foreground text-sm">
                  Discover and compare AI tools with community ratings and honest reviews.
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass card-shadow hover:glow transition-smooth">
              <CardContent className="p-6 text-center">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="font-semibold text-lg mb-2">Community Ratings</h3>
                <p className="text-muted-foreground text-sm">
                  Real user ratings and Tool of the Week to help you find the best tools.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join Our Community
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our AI tools directory, read the latest tech news, and join our growing community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero" asChild>
              <Link to="/ai-tools">
                Explore AI Tools
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">
                <Mail className="h-5 w-5 mr-2" />
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;