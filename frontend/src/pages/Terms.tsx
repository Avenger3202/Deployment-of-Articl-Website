import { FileText, Scale, AlertTriangle, Shield, Users, Gavel } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Terms = () => {
  const lastUpdated = "January 15, 2024";

  const sections = [
    {
      icon: Users,
      title: "Acceptance of Terms",
      content: [
        "By accessing and using TechPulse, you accept and agree to be bound by these Terms of Service",
        "If you do not agree to these terms, please do not use our website or services",
        "We reserve the right to update these terms at any time without prior notice",
        "Your continued use of the site after changes constitutes acceptance of the new terms"
      ]
    },
    {
      icon: FileText,
      title: "Use of Content",
      content: [
        "All content on TechPulse is protected by copyright and other intellectual property laws",
        "You may view, download, and print content for personal, non-commercial use only",
        "Reproduction, distribution, or modification of content requires written permission",
        "Attribution is required when sharing or referencing our content"
      ]
    },
    {
      icon: AlertTriangle,
      title: "User Conduct",
      content: [
        "Users must not violate any applicable laws or regulations",
        "Harassment, abuse, or threatening behavior toward other users is prohibited",
        "Spam, commercial solicitation, and irrelevant content are not allowed",
        "Users must respect the intellectual property rights of others"
      ]
    },
    {
      icon: Shield,
      title: "Disclaimers",
      content: [
        "Content is provided 'as is' without warranties of any kind",
        "We do not guarantee the accuracy, completeness, or timeliness of information",
        "Tool reviews and recommendations are based on our experience and may not reflect your results",
        "External links are provided for convenience and we are not responsible for their content"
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
              <Scale className="h-4 w-4" />
              <span>Terms of Service</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Terms of
              <span className="gradient-primary bg-clip-text text-transparent"> Service</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Please read these terms and conditions carefully before using our website and services.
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
                    Welcome to TechPulse. These Terms of Service ("Terms") govern your access to and 
                    use of our website, content, and services. By using TechPulse, you agree to comply 
                    with and be bound by these Terms.
                  </p>
                  <p className="mb-4">
                    TechPulse is a platform dedicated to providing insights, reviews, and information 
                    about technology tools and trends. We strive to maintain a high-quality, respectful 
                    community for all users.
                  </p>
                  <p>
                    These Terms apply to all visitors, users, and others who access or use our services, 
                    whether as a guest or registered user.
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

            {/* Additional Important Sections */}
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <Card className="glass card-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Gavel className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">Limitation of Liability</h3>
                  </div>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>
                      TechPulse shall not be liable for any indirect, incidental, special, 
                      consequential, or punitive damages resulting from your use of the site.
                    </p>
                    <p>
                      Our total liability shall not exceed the amount you paid us in the 
                      twelve months preceding the claim.
                    </p>
                    <p>
                      Some jurisdictions do not allow the exclusion of certain warranties or 
                      the limitation of liability for damages.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass card-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Scale className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">Governing Law</h3>
                  </div>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>
                      These Terms shall be governed by and construed in accordance with the 
                      laws of California, United States.
                    </p>
                    <p>
                      Any disputes arising under these Terms shall be subject to the exclusive 
                      jurisdiction of the courts in San Francisco, California.
                    </p>
                    <p>
                      If any provision of these Terms is found to be unenforceable, the 
                      remaining provisions will continue in full force.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Termination Section */}
            <Card className="glass card-shadow mt-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Termination</h2>
                <div className="prose text-muted-foreground">
                  <p className="mb-4">
                    We may terminate or suspend your access to our services immediately, without prior 
                    notice, if you breach these Terms or engage in conduct that we determine to be 
                    inappropriate or harmful.
                  </p>
                  <p className="mb-4">
                    Upon termination, your right to use our services will cease immediately. All provisions 
                    of these Terms that should survive termination shall survive, including ownership 
                    provisions and liability limitations.
                  </p>
                  <p>
                    You may discontinue use of our services at any time. If you have any questions about 
                    termination, please contact us at legal@techpulse.com.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Section */}
            <Card className="glass card-shadow mt-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                <div className="prose text-muted-foreground">
                  <p className="mb-4">
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="space-y-2">
                    <p><strong>Email:</strong> legal@techpulse.com</p>
                    <p><strong>Website:</strong> https://techpulse.com/contact</p>
                    <p><strong>Address:</strong> San Francisco, CA, United States</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;