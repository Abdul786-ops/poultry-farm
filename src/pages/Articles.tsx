import { useState } from "react";
import { Clock, User, Tag, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const Articles = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  const articles = [
    {
      id: 1,
      title: "The Eight Core Secrets for a Successful Poultry Farm",
      excerpt: "Discover the fundamental principles that separate successful poultry farms from struggling ones. These proven strategies will transform your farming business.",
      image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&h=300&fit=crop",
      author: "Dr. James Mukasa",
      readTime: "8 min read",
      publishDate: "2024-01-15",
      tags: ["Management", "Success Tips"],
      featured: true
    },
    {
      id: 2,
      title: "Brooding Essentials: First 21 Days Critical Care",
      excerpt: "Master the art of brooding with our comprehensive guide. Learn temperature control, feeding schedules, and health monitoring techniques.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=300&fit=crop",
      author: "Sarah Nalongo",
      readTime: "12 min read",
      publishDate: "2024-01-10",
      tags: ["Brooding", "Chick Care"],
      featured: false
    },
    {
      id: 3,
      title: "Disease Prevention: Building Immunity Naturally",
      excerpt: "Reduce medication costs and improve bird health with natural immunity building techniques. Prevention is better than cure.",
      image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=600&h=300&fit=crop",
      author: "Dr. Peter Ssemanda",
      readTime: "10 min read",
      publishDate: "2024-01-08",
      tags: ["Disease Control", "Health"],
      featured: false
    },
    {
      id: 4,
      title: "Feed Formulation: Maximizing Growth & Profit",
      excerpt: "Learn to create cost-effective feed formulations that maximize growth rates while keeping costs under control.",
      image: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&h=300&fit=crop",
      author: "Mary Namugga",
      readTime: "15 min read",
      publishDate: "2024-01-05",
      tags: ["Feeding", "Nutrition"],
      featured: false
    },
    {
      id: 5,
      title: "Modern Poultry Housing: Design for Success",
      excerpt: "Explore cutting-edge poultry house designs that improve bird welfare, reduce labor costs, and increase productivity.",
      image: "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=600&h=300&fit=crop",
      author: "Engineer John Kiprotich",
      readTime: "11 min read",
      publishDate: "2024-01-03",
      tags: ["Housing", "Construction"],
      featured: false
    },
    {
      id: 6,
      title: "Record Keeping: Data-Driven Poultry Success",
      excerpt: "Discover how proper record keeping can revolutionize your farm's profitability and help you make informed decisions.",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=300&fit=crop",
      author: "Agnes Nakato",
      readTime: "7 min read",
      publishDate: "2024-01-01",
      tags: ["Management", "Records"],
      featured: false
    }
  ];

  const tags = ["All", "Management", "Brooding", "Disease Control", "Feeding", "Housing", "Success Tips"];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === "All" || article.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const featuredArticle = articles.find(article => article.featured);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Poultry Articles & Education</h1>
          <p className="text-xl text-white/90">Expert insights and practical guides for successful poultry farming</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Button
                key={tag}
                variant={selectedTag === tag ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Article */}
        {featuredArticle && selectedTag === "All" && !searchTerm && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Featured Article</h2>
            <Card className="card-elegant overflow-hidden">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                  <div className="p-8 flex flex-col justify-center">
                    <Badge className="w-fit mb-4 bg-accent text-accent-foreground">Featured</Badge>
                    <h3 className="text-2xl font-bold mb-4">{featuredArticle.title}</h3>
                    <p className="text-muted-foreground mb-6 text-lg">{featuredArticle.excerpt}</p>
                    <div className="flex items-center space-x-4 mb-6 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {featuredArticle.author}
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {featuredArticle.readTime}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredArticle.tags.map((tag) => (
                        <Badge key={tag} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                    <Button className="w-fit group">
                      Read Full Article
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Articles Grid */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {selectedTag === "All" ? "Latest Articles" : `${selectedTag} Articles`}
              <span className="text-muted-foreground text-base ml-2">
                ({filteredArticles.length} articles)
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.filter(article => !article.featured || selectedTag !== "All").map((article) => (
              <Card key={article.id} className="product-card h-full">
                <CardContent className="p-0">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover rounded-t-xl"
                  />
                  <div className="p-6 flex flex-col h-full">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {article.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                    <h3 className="font-semibold text-lg mb-3 line-clamp-2 flex-1">{article.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span className="flex items-center">
                        <User className="h-3 w-3 mr-1" />
                        {article.author}
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {article.readTime}
                      </span>
                    </div>
                    
                    <Button variant="outline" className="w-full group">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
            </div>
          )}
        </section>

        {/* Newsletter Signup */}
        <section className="mt-16 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Stay Updated with Latest Articles</h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Get the latest poultry farming insights, tips, and industry news delivered to your inbox weekly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Enter your email"
              className="bg-white text-foreground border-none"
            />
            <Button className="bg-white text-primary hover:bg-white/90">
              Subscribe
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Articles;