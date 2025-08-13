import { useState } from "react";
import { Plus, Search, Filter, MapPin, Star, Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const listings = [
    {
      id: 1,
      title: "100 Day-Old ISA Brown Chicks",
      price: "UGX 3,500 each",
      location: "Kampala",
      seller: "John Mukasa",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&h=250&fit=crop",
      category: "Chicks",
      description: "High quality day-old chicks, vaccinated and ready for farming",
      posted: "2 days ago",
      verified: true
    },
    {
      id: 2,
      title: "Fresh Farm Eggs - Bulk Order",
      price: "UGX 800 per dozen",
      location: "Entebbe",
      seller: "Sarah Nalongo",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=400&h=250&fit=crop",
      category: "Eggs",
      description: "Farm fresh eggs, minimum order 10 dozens",
      posted: "1 day ago",
      verified: true
    },
    {
      id: 3,
      title: "Used Poultry Equipment Set",
      price: "UGX 450,000",
      location: "Jinja",
      seller: "Peter Ssemanda",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=250&fit=crop",
      category: "Equipment",
      description: "Complete set of feeders, waterers, and cages. Good condition.",
      posted: "3 days ago",
      verified: false
    },
    {
      id: 4,
      title: "Broiler Chickens Ready for Sale",
      price: "UGX 15,000 each",
      location: "Mukono",
      seller: "Grace Nakato",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1562843676-e08d0b2cd399?w=400&h=250&fit=crop",
      category: "Birds",
      description: "6-week old broiler chickens, healthy and ready for market",
      posted: "4 hours ago",
      verified: true
    }
  ];

  const categories = ["all", "Chicks", "Eggs", "Birds", "Equipment", "Feed"];
  const locations = ["all", "Kampala", "Entebbe", "Jinja", "Mukono", "Other"];

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || listing.category === selectedCategory;
    const matchesLocation = selectedLocation === "all" || listing.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">Poultry Marketplace</h1>
              <p className="text-xl text-white/90">Buy and sell poultry products with trusted farmers</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white text-primary hover:bg-white/90">
                  <Plus className="h-5 w-5 mr-2" />
                  List Product
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>List Your Product</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Product Title</Label>
                    <Input id="title" placeholder="e.g., Day-old chicks for sale" />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.slice(1).map(category => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="price">Price</Label>
                    <Input id="price" placeholder="UGX 0" />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="Your location" />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Describe your product..." />
                  </div>
                  <Button className="w-full">Submit Listing</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>
                    {location === "all" ? "All Locations" : location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">
              {filteredListings.length} products found
            </p>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.map((listing) => (
            <Card key={listing.id} className="product-card cursor-pointer">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={listing.image}
                    alt={listing.title}
                    className="w-full h-48 object-cover rounded-t-xl"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
                    {listing.category}
                  </Badge>
                  {listing.verified && (
                    <Badge className="absolute bottom-2 left-2 bg-green-500 text-white">
                      Verified
                    </Badge>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{listing.title}</h3>
                  <p className="text-2xl font-bold text-primary mb-2">{listing.price}</p>
                  
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{listing.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-1">
                      <img
                        src={`https://images.unsplash.com/photo-150700321116${listing.id}-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face`}
                        alt={listing.seller}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm font-medium">{listing.seller}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{listing.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {listing.description}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">{listing.posted}</span>
                    <Button size="sm">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Contact
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredListings.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or browse all categories
            </p>
            <Button onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
              setSelectedLocation("all");
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;