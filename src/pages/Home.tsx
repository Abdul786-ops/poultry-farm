import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const heroBackgrounds = [
    "https://images.unsplash.com/photo-1517022812141-2362092815c9?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1465379944081-7f47de8d74ac?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1920&h=1080&fit=crop"
  ];

  const promotions = [
    {
      title: "Premium ISA Brown Chicks",
      subtitle: "Imported from Belgium",
      description: "Get the highest quality day-old chicks with 95% survival rate",
      image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&h=400&fit=crop",
      cta: "Order Now",
      discount: "20% OFF"
    },
    {
      title: "Complete Farm Setup",
      subtitle: "From Planning to Execution",
      description: "Professional poultry house construction with modern equipment",
      image: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=800&h=400&fit=crop",
      cta: "Get Quote",
      discount: "Free Consultation"
    },
    {
      title: "Fresh Farm Eggs Daily",
      subtitle: "Organic & Nutritious",
      description: "Farm-fresh eggs delivered to your doorstep every morning",
      image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=800&h=400&fit=crop",
      cta: "Subscribe",
      discount: "Bulk Discounts"
    }
  ];

  const categories = [
    {
      name: "Products",
      icon: "📦",
      description: "All our poultry products",
      count: "Shop Now",
      image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=300&h=200&fit=crop",
      link: "/products"
    },
    {
      name: "Services",
      icon: "🛠️",
      description: "Professional farm services",
      count: "Get Quote",
      image: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=300&h=200&fit=crop",
      link: "/services"
    },
    {
      name: "Videos",
      icon: "🎥",
      description: "Educational content",
      count: "Watch Now",
      image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=300&h=200&fit=crop",
      link: "/videos"
    },
    {
      name: "Blogs",
      icon: "📰",
      description: "Latest farming insights",
      count: "Read More",
      image: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=300&h=200&fit=crop",
      link: "/articles"
    },
    {
      name: "Customer Feedback",
      icon: "⭐",
      description: "Reviews & testimonials",
      count: "See Reviews",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
      link: "#testimonials"
    }
  ];

  const testimonials = [
    {
      name: "John Mukasa",
      location: "Kampala",
      rating: 5,
      text: "Muku's Poultry Farm transformed my business! Their ISA Brown chicks have excellent survival rates and the support team is amazing.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
    },
    {
      name: "Sarah Nalongo",
      location: "Entebbe",
      rating: 5,
      text: "Best poultry farm in Uganda! From construction to ongoing support, they provided everything I needed to succeed.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b1fd?w=80&h=80&fit=crop&crop=face"
    },
    {
      name: "Peter Ssemanda",
      location: "Jinja",
      rating: 5,
      text: "Their fresh eggs and professional service keep my restaurant running smoothly. Highly recommended!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
    }
  ];

  useEffect(() => {
    const promotionTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % promotions.length);
    }, 3000); // Faster infinite scroll
    
    const heroTimer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroBackgrounds.length);
    }, 4000);
    
    return () => {
      clearInterval(promotionTimer);
      clearInterval(heroTimer);
    };
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % promotions.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + promotions.length) % promotions.length);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden">
        {/* Background Image Slider */}
        <div className="absolute inset-0">
          {heroBackgrounds.map((bg, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                index === currentHeroSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ backgroundImage: `url(${bg})` }}
            />
          ))}
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="animate-fade-in">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                HOME TO
                <span className="block text-accent animate-float bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent animate-pulse">
                  DAY OLD CHICKS
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
                Uganda's premier poultry farm delivering quality chicks, fresh eggs, and complete farming solutions to help your business thrive.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button className="btn-hero group">
                <Link to="/products" className="flex items-center">
                  Shop Products
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              {/* <Button  className="btn-hero group">
                <Play className="mr-2 h-5 w-5" />
                Watch Our Story
              </Button> */}

               <Button className="btn-hero group">
                <Link to="/videos" className="flex items-center">
                 
                   <Play className="mr-2 h-5 w-5" />
                   Watch Our Story
                </Link>
              </Button>
            </div>

            {/* Quick Categories with Icons */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-16 pt-8 border-t border-white/20">
              {categories.map((category, index) => (
                <Link key={index} to={category.link}>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300 group">
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </div>
                    <h3 className="text-white font-semibold text-sm">{category.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Explore Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access all our products, services, and resources in one place
            </p>
          </div>
            
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <Link key={index} to={category.link}>
                <Card className="product-card h-full">
                  <CardContent className="p-0">
                    <div 
                      className="h-48 bg-cover bg-center rounded-t-xl"
                      style={{ backgroundImage: `url(${category.image})` }}
                    >
                      <div className="h-full bg-black/20 rounded-t-xl flex items-center justify-center">
                        <span className="text-6xl drop-shadow-lg">{category.icon}</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                      <p className="text-muted-foreground mb-3">{category.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-primary font-semibold">{category.count}</span>
                        <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Slider */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {promotions.map((promo, index) => (
                <div key={index} className="w-full flex-shrink-0 relative">
                  <div 
                    className="h-96 bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${promo.image})` }}
                  >
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute inset-0 flex items-center">
                      <div className="container mx-auto px-8">
                        <div className="max-w-2xl text-white">
                          <div className="inline-block bg-secondary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                            {promo.discount}
                          </div>
                          <h2 className="text-4xl lg:text-5xl font-bold mb-4">{promo.title}</h2>
                          <p className="text-xl text-accent font-semibold mb-2">{promo.subtitle}</p>
                          <p className="text-lg mb-6 text-white/90">{promo.description}</p>
                          <Button className="btn-secondary">
                            {promo.cta}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="lg"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3"
              onClick={nextSlide}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {promotions.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-white' : 'bg-white/50'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Customer Reviews */}
      <section id="testimonials" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-lg text-muted-foreground">
              Trusted by thousands of successful poultry farmers across Uganda
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-elegant">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  
                  <p className="text-muted-foreground italic">
                    "{testimonial.text}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Preview Section */}
     

              <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-3xl lg:text-4xl font-bold mb-4">See Our Farm in Action</h2>
    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
      Watch our latest videos and learn from experienced farmers
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        {
          title: "Poultry Care Tips #1",
          thumbnail: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&h=250&fit=crop",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4"
        },
        {
          title: "Poultry Care Tips #2",
          thumbnail: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=400&h=250&fit=crop",
          videoUrl: "https://sample-videos.com/video321/mp4/720/sample-5s.mp4"
        },
        {
         title: "Poultry Care Tips #3",
thumbnail: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&h=250&fit=crop",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4"

        }
      ].map((video, index) => (
        <div
          key={index}
          className="relative group cursor-pointer"
          onClick={() => window.open(video.videoUrl, "_blank")}
        >
          <div className="aspect-video bg-black/20 rounded-xl overflow-hidden">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/20 rounded-full p-4 group-hover:bg-white/30 transition-colors">
                <Play className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
          <h3 className="text-lg font-semibold mt-3">{video.title}</h3>
        </div>
      ))}
    </div>

    <Button
      className="mt-8 bg-white text-primary hover:bg-white/90"
      asChild
    >
      <Link to="/videos">
        View All Videos
        <ArrowRight className="ml-2 h-5 w-5" />
      </Link>
    </Button>
  </div>
</section>

    </div>
  );
};

export default Home;