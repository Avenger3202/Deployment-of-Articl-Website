import { Shield, Eye, Database, Lock, Mail, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Privacy = () => {
  const lastUpdated = "January 15, 2024";

  const sections = [
    {
      icon: Database,
      title: "Information We Collect",
      content: [
        "Personal information you provide when subscribing to our newsletter or contacting us",
        "Usage data including pages visited, time spent on site, and referring sources",
        "Technical information such as IP address, browser type, and device information",
        "Cookies and local storage data to improve your browsing experience"
      ]
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: [
        "To provide and improve our content and services",
        "To send you newsletters and updates (with your consent)",
        "To analyze website usage and optimize user experience",
        "To respond to your inquiries and provide customer support",
        "To comply with legal obligations and protect our rights"
      ]
    },
    {
      icon: Shield,
      title: "Information Sharing",
      content: [
        "We do not sell, trade, or rent your personal information to third parties",
        "We may share aggregated, non-personal data for analytics purposes",
        "Service providers who assist us may have access to your data under strict confidentiality",
        "We may disclose information if required by law or to protect our rights"
      ]
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        "We implement industry-standard security measures to protect your data",
        "All data transmission is encrypted using SSL/TLS protocols",
        "Regular security audits and updates to our systems",
        "Access to personal data is limited to authorized personnel only"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              <span>Privacy Policy</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Privacy
              <span className="gradient-primary bg-clip-text text-transparent"> Matters</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              We're committed to protecting your privacy and being transparent about how we collect, 
              use, and safeguard your information.
            </p>
            <p className="text-sm text-muted-foreground">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <Card className="glass card-shadow mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                <div className="prose text-muted-foreground">
                  <p className="mb-4">
                    TechPulse ("we," "our," or "us") is committed to protecting your privacy. 
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                    information when you visit our website and use our services.
                  </p>
                  <p className="mb-4">
                    By accessing or using our website, you agree to the terms of this Privacy Policy. 
                    If you do not agree with our policies and practices, please do not use our services.
                  </p>
                  <p>
                    We may update this Privacy Policy from time to time. We will notify you of any 
                    significant changes by posting the new Privacy Policy on this page and updating 
                    the "Last updated" date.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Main Sections */}
            <div className="space-y-8">
              {sections.map((section, index) => {
                const IconComponent = section.icon;
                return (
                  <Card key={index} className="glass card-shadow">
                    <CardContent className="p-8">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold">{section.title}</h2>
                      </div>
                      <ul className="space-y-3">
                        {section.content.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Additional Sections */}
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <Card className="glass card-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">Your Rights</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Access your personal data</li>
                    <li>• Correct inaccurate information</li>
                    <li>• Request data deletion</li>
                    <li>• Opt-out of communications</li>
                    <li>• Data portability</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="glass card-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">Contact Us</h3>
                  </div>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>
                      If you have questions about this Privacy Policy or our data practices, 
                      please contact us:
                    </p>
                    <div className="space-y-1">
                      <p>Email: privacy@techpulse.com</p>
                      <p>Address: San Francisco, CA</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cookies Section */}
            <Card className="glass card-shadow mt-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Cookies and Tracking</h2>
                <div className="prose text-muted-foreground">
                  <p className="mb-4">
                    We use cookies and similar tracking technologies to improve your browsing experience. 
                    Cookies are small files stored on your device that help us remember your preferences 
                    and analyze site usage.
                  </p>
                  <p className="mb-4">
                    <strong>Essential Cookies:</strong> Required for basic site functionality and cannot be disabled.
                  </p>
                  <p className="mb-4">
                    <strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website 
                    to improve user experience.
                  </p>
                  <p>
                    You can manage cookie preferences through your browser settings. Please note that 
                    disabling certain cookies may affect site functionality.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;