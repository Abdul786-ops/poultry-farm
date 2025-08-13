import { useState } from "react";
import { Search, Filter, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();

  const categories = ["All", "Day-Old Chicks", "Eggs", "Broiler Birds", "Equipment", "Feeds"];

  const products = [
    {
      id: 1,
      name: "ISA Brown Day-Old Chicks",
      category: "Day-Old Chicks",
      price: "UGX 3,500",
      originalPrice: "UGX 4,000",
      image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&h=300&fit=crop",
      rating: 4.9,
      reviews: 156,
      description: "Premium quality ISA Brown chicks imported from Belgium",
      badge: "Imported",
      inStock: true
    },
    {
      id: 2,
      name: "Local Breed Chicks",
      category: "Day-Old Chicks",
      price: "UGX 2,500",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      rating: 4.7,
      reviews: 89,
      description: "Hardy local breed chicks perfect for free-range farming",
      badge: "Local",
      inStock: true
    },
    {
      id: 3,
      name: "Farm Fresh Eggs (Tray)",
      category: "Eggs",
      price: "UGX 12,000",
      image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=400&h=300&fit=crop",
      rating: 4.8,
      reviews: 234,
      description: "Fresh eggs from free-range hens - 30 pieces per tray",
      badge: "Fresh Daily",
      inStock: true
    },
    {
      id: 4,
      name: "Ready Broiler Birds (2kg)",
      category: "Broiler Birds",
      price: "UGX 18,000",
      image: "https://images.unsplash.com/photo-1562843676-e08d0b2cd399?w=400&h=300&fit=crop",
      rating: 4.6,
      reviews: 67,
      description: "Healthy broiler birds ready for processing",
      badge: "Ready",
      inStock: true
    },
    {
      id: 5,
      name: "Automatic Feeder System",
      category: "Equipment",
      price: "UGX 450,000",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      rating: 4.9,
      reviews: 23,
      description: "Automated feeding system for 500 birds capacity",
      badge: "Automated",
      inStock: true
    },
    {
      id: 6,
      name: "Starter Feed (50kg)",
      category: "Feeds",
      price: "UGX 85,000",
      image: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=400&h=300&fit=crop",
      rating: 4.7,
      reviews: 145,
      description: "High quality starter feed for chicks 0-6 weeks",
      badge: "Nutritious",
      inStock: true
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-white/90">Quality poultry products for successful farming</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <Card className="card-elegant sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Filter className="mr-2 h-5 w-5" />
                  Filters
                </h3>
                
                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Search Products</label>
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Categories</label>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex justify-between text-sm">
                    <span>Total Products:</span>
                    <span className="font-semibold">{filteredProducts.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>In Stock:</span>
                    <span className="font-semibold text-success">{filteredProducts.filter(p => p.inStock).length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">
                {selectedCategory === "All" ? "All Products" : selectedCategory}
                <span className="text-muted-foreground text-base ml-2">
                  ({filteredProducts.length} items)
                </span>
              </h2>
              
              <select className="px-4 py-2 border border-border rounded-lg bg-background">
                <option>Sort by: Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="product-card">
                  <CardContent className="p-0">
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-t-xl"
                      />
                      <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                        {product.badge}
                      </Badge>
                      {product.originalPrice && (
                        <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
                          Save UGX {parseInt(product.originalPrice.replace(/[^0-9]/g, '')) - parseInt(product.price.replace(/[^0-9]/g, ''))}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
                      <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{product.description}</p>
                      
                      <div className="flex items-center mb-3">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-accent text-accent" />
                          <span className="ml-1 text-sm font-medium">{product.rating}</span>
                        </div>
                        <span className="text-muted-foreground text-sm ml-2">({product.reviews} reviews)</span>
                      </div>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <span className="text-2xl font-bold text-primary">{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-muted-foreground line-through ml-2">{product.originalPrice}</span>
                          )}
                        </div>
                        {product.inStock ? (
                          <Badge variant="outline" className="text-success border-success">In Stock</Badge>
                        ) : (
                          <Badge variant="outline" className="text-destructive border-destructive">Out of Stock</Badge>
                        )}
                      </div>
                      
                      <Button 
                        className="w-full" 
                        disabled={!product.inStock}
                        onClick={() => product.inStock && addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          category: product.category
                        })}
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        {product.inStock ? "Add to Cart" : "Out of Stock"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;