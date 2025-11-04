import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Minus } from "lucide-react";
import { toast } from "sonner";
import { productsAPI, masterAPI } from "@/services/api";
import { Product, Color, Size } from "@/types/api";

interface RestockDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRestockComplete: () => void;
}

interface SizeStockUpdate {
  sizeCode: string;
  sizeName: string;
  currentStock: number;
  adjustment: string;
  newStock: number;
}

export default function RestockDialog({
  product,
  open,
  onOpenChange,
  onRestockComplete,
}: RestockDialogProps) {
  const [selectedColorCode, setSelectedColorCode] = useState<string>("");
  const [sizeStockUpdates, setSizeStockUpdates] = useState<SizeStockUpdate[]>([]);
  const [colors, setColors] = useState<Color[]>([]);
  const [sizes, setSizes] = useState<Size[]>([]);

  useEffect(() => {
    loadMasterData();
  }, []);

  useEffect(() => {
    if (selectedColorCode && product) {
      // Get all size variants for the selected color
      const colorVariants = product.productSubItems.filter(
        (item) => item.productColorCode === selectedColorCode
      );

      const updates = colorVariants.map((variant) => ({
        sizeCode: variant.productSizeCode,
        sizeName: sizes.find(s => s.code === variant.productSizeCode)?.name || variant.productSizeCode,
        currentStock: variant.stock,
        adjustment: "0",
        newStock: variant.stock,
      }));

      setSizeStockUpdates(updates);
    } else {
      setSizeStockUpdates([]);
    }
  }, [selectedColorCode, product, sizes]);

  const loadMasterData = async () => {
    try {
      const response = await masterAPI.getMasterDataToAddProduct();
      if (response.status) {
        setColors(response.data.productColors);
        setSizes(response.data.productSizes);
      }
    } catch (error) {
      toast.error("Failed to load master data");
    }
  };

  const updateAdjustment = (index: number, value: string) => {
    const updated = [...sizeStockUpdates];
    const adjustment = parseInt(value) || 0;
    updated[index].adjustment = value;
    updated[index].newStock = Math.max(0, updated[index].currentStock + adjustment);
    setSizeStockUpdates(updated);
  };

  const quickAdjust = (index: number, amount: number) => {
    const updated = [...sizeStockUpdates];
    const currentAdjustment = parseInt(updated[index].adjustment) || 0;
    const newAdjustment = currentAdjustment + amount;
    updated[index].adjustment = newAdjustment.toString();
    updated[index].newStock = Math.max(0, updated[index].currentStock + newAdjustment);
    setSizeStockUpdates(updated);
  };

  const handleRestock = async () => {
    if (!selectedColorCode) {
      toast.error("Please select a color");
      return;
    }

    try {
      // Update product subItems with new stock values
      const updatedSubItems = product.productSubItems.map((subItem) => {
        if (subItem.productColorCode === selectedColorCode) {
          const update = sizeStockUpdates.find(u => u.sizeCode === subItem.productSizeCode);
          if (update) {
            return {
              ...subItem,
              stock: update.newStock,
            };
          }
        }
        return subItem;
      });

      const response = await productsAPI.update(product.id, {
        productSubItems: updatedSubItems,
      });

      if (response.status) {
        toast.success("Stock updated successfully");
        onOpenChange(false);
        onRestockComplete();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error("Failed to update stock");
    }
  };

  const availableColors = Array.from(
    new Set(product.productSubItems.map((item) => item.productColorCode))
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Restock Product - {product.productName}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Color Selection */}
          <div>
            <Label>Select Color *</Label>
            <Select value={selectedColorCode} onValueChange={setSelectedColorCode}>
              <SelectTrigger>
                <SelectValue placeholder="Select a color to restock" />
              </SelectTrigger>
              <SelectContent>
                {availableColors.map((colorCode) => {
                  const color = colors.find(c => c.code === colorCode);
                  return (
                    <SelectItem key={colorCode} value={colorCode}>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded border"
                          style={{ backgroundColor: color?.hex || "#ccc" }}
                        />
                        {color?.name || colorCode}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Size Stock Updates */}
          {selectedColorCode && sizeStockUpdates.length > 0 && (
            <div className="space-y-4">
              <Label className="text-lg font-semibold">Update Stock by Size</Label>

              {sizeStockUpdates.map((update, index) => (
                <div key={update.sizeCode} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-semibold">{update.sizeName}</Label>
                    <div className="text-sm text-muted-foreground">
                      Current Stock: <span className="font-semibold">{update.currentStock}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <Label className="text-sm">Adjustment</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Button
                          type="button"
                          size="icon"
                          variant="outline"
                          onClick={() => quickAdjust(index, -10)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          size="icon"
                          variant="outline"
                          onClick={() => quickAdjust(index, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Input
                          type="number"
                          value={update.adjustment}
                          onChange={(e) => updateAdjustment(index, e.target.value)}
                          placeholder="0"
                          className="text-center"
                        />
                        <Button
                          type="button"
                          size="icon"
                          variant="outline"
                          onClick={() => quickAdjust(index, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button
                          type="button"
                          size="icon"
                          variant="outline"
                          onClick={() => quickAdjust(index, 10)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="w-32">
                      <Label className="text-sm">New Stock</Label>
                      <div className="mt-1 p-2 border rounded bg-muted/50 text-center font-semibold">
                        {update.newStock}
                      </div>
                    </div>
                  </div>

                  {update.newStock !== update.currentStock && (
                    <div className="text-sm text-muted-foreground">
                      {update.newStock > update.currentStock ? (
                        <span className="text-green-600">
                          +{update.newStock - update.currentStock} units
                        </span>
                      ) : (
                        <span className="text-red-600">
                          {update.newStock - update.currentStock} units
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button onClick={() => onOpenChange(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleRestock} disabled={!selectedColorCode}>
              Update Stock
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
