import { useState } from "react";
import { Mail, MapPin, Clock, Send, MessageSquare, Lightbulb, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Connect to backend/email service
      // For now, simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. We'll get back to you within 24-48 hours.",
      });
      
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "contact@techpulse.com",
      description: "Send us your questions"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Bengaluru, India",
      description: "Building from India"
    },
    {
      icon: Clock,
      title: "Response Time",
      content: "24-48 hours",
      description: "We'll get back to you soon"
    }
  ];

  const reasons = [
    {
      icon: MessageSquare,
      title: "General Inquiries",
      description: "Questions about our platform, content, or features"
    },
    {
      icon: Lightbulb,
      title: "Tool Suggestions",
      description: "Know an AI tool we should add to our directory? Let us know!"
    },
    {
      icon: Users,
      title: "Feedback",
      description: "Share your thoughts on how we can improve TechPulse"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Let's
              <span className="gradient-primary bg-clip-text text-transparent"> Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Have a question, suggestion, or feedback? 
              We'd love to hear from you. Reach out and we'll get back to you soon.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <Card key={index} className="glass card-shadow hover:glow transition-smooth text-center">
                  <CardContent className="p-6">
                    <div className="p-3 rounded-lg bg-primary/10 inline-flex mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                    <p className="text-primary font-medium mb-1">{info.content}</p>
                    <p className="text-muted-foreground text-sm">{info.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="glass card-shadow">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        className="glass border-border/50 focus:glow"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        className="glass border-border/50 focus:glow"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What's this about?"
                      className="glass border-border/50 focus:glow"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us more..."
                      rows={6}
                      className="glass border-border/50 focus:glow resize-none"
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    size="lg"
                    variant="hero"
                    disabled={isSubmitting}
                    className="w-full"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Why Contact Us */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Why Get in Touch?</h2>
                <div className="space-y-6">
                  {reasons.map((reason, index) => {
                    const IconComponent = reason.icon;
                    return (
                      <div key={index} className="flex space-x-4">
                        <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                          <IconComponent className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{reason.title}</h3>
                          <p className="text-muted-foreground text-sm">{reason.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FAQ */}
              <Card className="glass card-shadow">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Quick FAQ</h3>
                  <div className="space-y-4 text-sm">
                    <div>
                      <h4 className="font-medium mb-1">How quickly do you respond?</h4>
                      <p className="text-muted-foreground">We typically respond within 24-48 hours.</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Can I suggest AI tools?</h4>
                      <p className="text-muted-foreground">Yes! We welcome tool suggestions from our community.</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">How can I report an issue?</h4>
                      <p className="text-muted-foreground">Use the contact form to report any bugs or issues you encounter.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;