import { useState } from "react";
import { DashboardLayout } from "../components/DashboardLayout";
import { GlassCard } from "../components/GlassCard";
import { GlassButton } from "../components/GlassButton";
import { GlassInput } from "../components/GlassInput";
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  price: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
}

const inventoryData: InventoryItem[] = [
  { id: "1", name: "MacBook Pro 14\"", sku: "MBP-14-M3", category: "Laptops", quantity: 45, price: 1999, status: "In Stock" },
  { id: "2", name: "iPhone 15 Pro Max", sku: "IP15-PM-256", category: "Phones", quantity: 128, price: 1199, status: "In Stock" },
  { id: "3", name: "iPad Air M2", sku: "IPA-M2-128", category: "Tablets", quantity: 8, price: 599, status: "Low Stock" },
  { id: "4", name: "AirPods Pro 2", sku: "APP2-USB-C", category: "Audio", quantity: 0, price: 249, status: "Out of Stock" },
  { id: "5", name: "Apple Watch Ultra 2", sku: "AWU2-49MM", category: "Wearables", quantity: 32, price: 799, status: "In Stock" },
  { id: "6", name: "Magic Keyboard", sku: "MK-TB-BLK", category: "Accessories", quantity: 5, price: 299, status: "Low Stock" },
  { id: "7", name: "Studio Display", sku: "SD-27-5K", category: "Monitors", quantity: 15, price: 1599, status: "In Stock" },
  { id: "8", name: "Mac Mini M2 Pro", sku: "MM-M2P-512", category: "Desktops", quantity: 22, price: 1299, status: "In Stock" },
];

const categories = ["All", "Laptops", "Phones", "Tablets", "Audio", "Wearables", "Accessories", "Monitors", "Desktops"];

const Inventory = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const filteredItems = inventoryData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-glow-success/20 text-glow-success";
      case "Low Stock":
        return "bg-glow-warning/20 text-glow-warning";
      case "Out of Stock":
        return "bg-destructive/20 text-destructive";
      default:
        return "";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 pt-12 lg:pt-0">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold glow-text">Inventory</h1>
            <p className="text-muted-foreground mt-1">
              Manage your product inventory
            </p>
          </div>
          <GlassButton variant="primary" className="gap-2">
            <Plus size={18} />
            Add Product
          </GlassButton>
        </div>

        {/* Filters */}
        <GlassCard className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-glass w-full h-11 pl-10 pr-4 rounded-xl text-sm"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`tab-glow px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === category
                      ? "active glass bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/30"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Table */}
        <GlassCard liquid className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Product</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground hidden md:table-cell">SKU</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">Category</th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground">Qty</th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground hidden sm:table-cell">Price</th>
                  <th className="text-center p-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-center p-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-border/30 hover:bg-secondary/20 transition-colors animate-fade-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4">
                      <span className="font-medium">{item.name}</span>
                    </td>
                    <td className="p-4 text-muted-foreground hidden md:table-cell">{item.sku}</td>
                    <td className="p-4 hidden lg:table-cell">
                      <span className="px-2 py-1 text-xs rounded-full glass">{item.category}</span>
                    </td>
                    <td className="p-4 text-right font-medium">{item.quantity}</td>
                    <td className="p-4 text-right hidden sm:table-cell">${item.price.toLocaleString()}</td>
                    <td className="p-4 text-center">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 text-center relative">
                      <button
                        onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)}
                        className="p-2 rounded-lg hover:bg-secondary/50 transition-colors"
                      >
                        <MoreVertical size={16} />
                      </button>
                      {activeMenu === item.id && (
                        <div className="absolute right-4 top-12 z-10 glass rounded-xl p-2 min-w-[120px] animate-scale-in">
                          <button className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg hover:bg-secondary/50 transition-colors">
                            <Eye size={14} />
                            View
                          </button>
                          <button className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg hover:bg-secondary/50 transition-colors">
                            <Edit size={14} />
                            Edit
                          </button>
                          <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-destructive rounded-lg hover:bg-destructive/10 transition-colors">
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-border/50">
            <span className="text-sm text-muted-foreground">
              Showing {filteredItems.length} of {inventoryData.length} products
            </span>
            <div className="flex gap-2">
              <GlassButton variant="ghost" size="sm" disabled>
                Previous
              </GlassButton>
              <GlassButton variant="ghost" size="sm">
                Next
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
};

export default Inventory;
