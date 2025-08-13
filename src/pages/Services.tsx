import { Building, Zap, Wrench, Stethoscope, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const services = [
    {
      icon: Building,
      title: "Poultry Structure Construction",
      description: "Complete farm construction from planning to completion",
      features: [
        "Site survey and planning",
        "Modern poultry house design",
        "Climate control systems",
        "Ventilation installation",
        "Quality materials and finishing"
      ],
      startingPrice: "UGX 15,000,000",
      duration: "4-8 weeks",
      badge: "Popular"
    },
    {
      icon: Zap,
      title: "Electrical Installation",
      description: "Professional electrical work for poultry farms",
      features: [
        "Power distribution systems",
        "Lighting solutions",
        "Backup generator setup",
        "Automated controls",
        "Safety compliance"
      ],
      startingPrice: "UGX 2,500,000",
      duration: "1-2 weeks",
      badge: "Professional"
    },
    {
      icon: Wrench,
      title: "Plumbing Services",
      description: "Complete water and waste management systems",
      features: [
        "Water supply systems",
        "Drainage solutions",
        "Cleaning systems",
        "Water treatment setup",
        "Maintenance support"
      ],
      startingPrice: "UGX 1,800,000",
      duration: "1-2 weeks",
      badge: "Essential"
    },
    {
      icon: Stethoscope,
      title: "Veterinary Services",
      description: "Comprehensive health care for your poultry",
      features: [
        "Regular health checkups",
        "Vaccination programs",
        "Disease prevention",
        "Treatment services",
        "Emergency consultations"
      ],
      startingPrice: "UGX 150,000",
      duration: "Ongoing",
      badge: "Health"
    }
  ];

  const projects = [
    {
      title: "Modern Poultry Farm - Kampala",
      image: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=400&h=300&fit=crop",
      description: "Complete 10,000 bird capacity farm with modern amenities",
      features: ["Automated feeding", "Climate control", "Solar power"]
    },
    {
      title: "Free-Range Setup - Entebbe",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      description: "Organic free-range poultry farm with natural environment",
      features: ["Organic certified", "Pasture rotation", "Natural feeding"]
    },
    {
      title: "Commercial Hatchery - Jinja",
      image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=400&h=300&fit=crop",
      description: "State-of-the-art hatchery facility for day-old chicks",
      features: ["Incubation systems", "Quality control", "Automated processes"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-white/90">Complete poultry farm solutions from design to maintenance</p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Professional Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              End-to-end solutions for your poultry farming success
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="card-elegant h-full">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-semibold">{service.title}</h3>
                        <Badge variant="outline" className="text-primary border-primary">
                          {service.badge}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-4">{service.description}</p>
                      
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center">
                            <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="flex items-center justify-between border-t border-border pt-4">
                        <div>
                          <div className="text-sm text-muted-foreground">Starting from</div>
                          <div className="text-xl font-bold text-primary">{service.startingPrice}</div>
                          <div className="text-sm text-muted-foreground">Duration: {service.duration}</div>
                        </div>
                        <div className="space-y-2">
                          <Button className="w-full">
                            <Phone className="mr-2 h-4 w-4" />
                            Get Quote
                          </Button>
                          <Button variant="outline" className="w-full">
                            <Calendar className="mr-2 h-4 w-4" />
                            Book Consultation
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Projects</h2>
            <p className="text-lg text-muted-foreground">
              Successful poultry farms we've built across Uganda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="product-card">
                <CardContent className="p-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-t-xl"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <div className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center">
                          <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get a free consultation and quote for your poultry farm project
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-primary hover:bg-white/90 px-8 py-4">
              <Phone className="mr-2 h-5 w-5" />
              Call +256 701 234 567
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4">
              <Calendar className="mr-2 h-5 w-5" />
              Book Free Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;