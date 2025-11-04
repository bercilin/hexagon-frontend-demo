import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { productsAPI, masterAPI } from "@/services/api";
import { Product, Brand, Category, Color, Size } from "@/types/api";

interface EditProductDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onProductUpdated: () => void;
}

interface SizeVariant {
  sizeCode: string;
  actualPrice: string;
  discountPrice: string;
  stock: string;
}

interface ColorCombo {
  colorCode: string;
  assets: string[];
  sizeVariants: SizeVariant[];
}

export default function EditProductDialog({
  product,
  open,
  onOpenChange,
  onProductUpdated,
}: EditProductDialogProps) {
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productCategoryCode, setProductCategoryCode] = useState("");
  const [productBrandCode, setProductBrandCode] = useState("");
  const [colorCombos, setColorCombos] = useState<ColorCombo[]>([]);

  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [colors, setColors] = useState<Color[]>([]);
  const [sizes, setSizes] = useState<Size[]>([]);

  useEffect(() => {
    loadMasterData();
  }, []);

  useEffect(() => {
    if (product) {
      setProductName(product.productName);
      setProductDescription(product.productDescription);
      setProductCategoryCode(product.productCategoryCode);
      setProductBrandCode(product.productBrandCode);

      // Group subItems by color
      const colorGroups = new Map<string, ColorCombo>();

      product.productSubItems.forEach((subItem) => {
        if (!colorGroups.has(subItem.productColorCode)) {
          colorGroups.set(subItem.productColorCode, {
            colorCode: subItem.productColorCode,
            assets: subItem.productAssets,
            sizeVariants: [],
          });
        }

        const colorGroup = colorGroups.get(subItem.productColorCode)!;
        colorGroup.sizeVariants.push({
          sizeCode: subItem.productSizeCode,
          actualPrice: subItem.actualPrice.toString(),
          discountPrice: subItem.discountPrice?.toString() || "",
          stock: subItem.stock.toString(),
        });
      });

      setColorCombos(Array.from(colorGroups.values()));
    }
  }, [product]);

  const loadMasterData = async () => {
    try {
      const response = await masterAPI.getMasterDataToAddProduct();
      if (response.status) {
        setCategories(response.data.productCategories);
        setBrands(response.data.brands);
        setColors(response.data.productColors);
        setSizes(response.data.productSizes);
      }
    } catch (error) {
      toast.error("Failed to load master data");
    }
  };

  const addColorCombo = () => {
    setColorCombos([
      ...colorCombos,
      {
        colorCode: "",
        assets: [""],
        sizeVariants: [],
      },
    ]);
  };

  const removeColorCombo = (index: number) => {
    setColorCombos(colorCombos.filter((_, i) => i !== index));
  };

  const updateColorCombo = (index: number, field: keyof ColorCombo, value: any) => {
    const updated = [...colorCombos];
    updated[index] = { ...updated[index], [field]: value };
    setColorCombos(updated);
  };

  const addAsset = (comboIndex: number) => {
    const updated = [...colorCombos];
    updated[comboIndex].assets.push("");
    setColorCombos(updated);
  };

  const updateAsset = (comboIndex: number, assetIndex: number, value: string) => {
    const updated = [...colorCombos];
    updated[comboIndex].assets[assetIndex] = value;
    setColorCombos(updated);
  };

  const removeAsset = (comboIndex: number, assetIndex: number) => {
    const updated = [...colorCombos];
    updated[comboIndex].assets = updated[comboIndex].assets.filter((_, i) => i !== assetIndex);
    setColorCombos(updated);
  };

  const addSizeVariant = (comboIndex: number) => {
    const updated = [...colorCombos];
    updated[comboIndex].sizeVariants.push({
      sizeCode: "",
      actualPrice: "",
      discountPrice: "",
      stock: "",
    });
    setColorCombos(updated);
  };

  const removeSizeVariant = (comboIndex: number, sizeIndex: number) => {
    const updated = [...colorCombos];
    updated[comboIndex].sizeVariants = updated[comboIndex].sizeVariants.filter((_, i) => i !== sizeIndex);
    setColorCombos(updated);
  };

  const updateSizeVariant = (comboIndex: number, sizeIndex: number, field: keyof SizeVariant, value: string) => {
    const updated = [...colorCombos];
    updated[comboIndex].sizeVariants[sizeIndex] = {
      ...updated[comboIndex].sizeVariants[sizeIndex],
      [field]: value,
    };
    setColorCombos(updated);
  };

  const handleSubmit = async () => {
    if (!productName || !productCategoryCode || !productBrandCode) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (colorCombos.length === 0) {
      toast.error("Please add at least one color variant");
      return;
    }

    // Validate and flatten data
    const productSubItems = [];
    for (const combo of colorCombos) {
      if (!combo.colorCode) {
        toast.error("Please select a color for all variants");
        return;
      }

      if (combo.sizeVariants.length === 0) {
        toast.error(`Please add at least one size for color ${colors.find(c => c.code === combo.colorCode)?.name}`);
        return;
      }

      for (const sizeVariant of combo.sizeVariants) {
        if (!sizeVariant.sizeCode || !sizeVariant.actualPrice || !sizeVariant.stock) {
          toast.error("Please fill in all size variant fields");
          return;
        }

        productSubItems.push({
          productSizeCode: sizeVariant.sizeCode,
          productColorCode: combo.colorCode,
          productAssets: combo.assets.filter(a => a.trim() !== ""),
          actualPrice: parseFloat(sizeVariant.actualPrice),
          discountPrice: sizeVariant.discountPrice ? parseFloat(sizeVariant.discountPrice) : undefined,
          stock: parseInt(sizeVariant.stock),
        });
      }
    }

    try {
      const response = await productsAPI.update(product.id, {
        productName,
        productDescription,
        productCategoryCode,
        productBrandCode,
        productSubItems,
        image: productSubItems[0]?.productAssets[0] || "",
      });

      if (response.status) {
        toast.success("Product updated successfully");
        onOpenChange(false);
        onProductUpdated();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error("Failed to update product");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <Label>Product Name *</Label>
              <Input
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Enter product name"
              />
            </div>

            <div>
              <Label>Product Description</Label>
              <Textarea
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                placeholder="Enter product description"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Category *</Label>
                <Select value={productCategoryCode} onValueChange={setProductCategoryCode}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.code} value={cat.code}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Brand *</Label>
                <Select value={productBrandCode} onValueChange={setProductBrandCode}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map((brand) => (
                      <SelectItem key={brand.code} value={brand.code}>
                        {brand.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Color Combos */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-lg font-semibold">Product Variants (Color → Size)</Label>
              <Button onClick={addColorCombo} size="sm" variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add Color
              </Button>
            </div>

            {colorCombos.map((combo, comboIndex) => (
              <div key={comboIndex} className="border rounded-lg p-4 space-y-4 bg-muted/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded border"
                      style={{
                        backgroundColor: colors.find(c => c.code === combo.colorCode)?.hex || "#ccc"
                      }}
                    />
                    <Label className="font-semibold">
                      Color {comboIndex + 1}
                    </Label>
                  </div>
                  <Button
                    onClick={() => removeColorCombo(comboIndex)}
                    size="sm"
                    variant="ghost"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                {/* Color Selection */}
                <div>
                  <Label>Select Color *</Label>
                  <Select
                    value={combo.colorCode}
                    onValueChange={(value) => updateColorCombo(comboIndex, "colorCode", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      {colors.map((color) => (
                        <SelectItem key={color.code} value={color.code}>
                          <div className="flex items-center gap-2">
                            <div
                              className="w-4 h-4 rounded border"
                              style={{ backgroundColor: color.hex }}
                            />
                            {color.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Product Assets */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Product Images/Videos</Label>
                    <Button onClick={() => addAsset(comboIndex)} size="sm" variant="outline">
                      <Upload className="mr-2 h-4 w-4" />
                      Add Asset
                    </Button>
                  </div>
                  {combo.assets.map((asset, assetIndex) => (
                    <div key={assetIndex} className="flex gap-2">
                      <Input
                        value={asset}
                        onChange={(e) => updateAsset(comboIndex, assetIndex, e.target.value)}
                        placeholder="Enter image/video URL"
                      />
                      {combo.assets.length > 1 && (
                        <Button
                          onClick={() => removeAsset(comboIndex, assetIndex)}
                          size="icon"
                          variant="ghost"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Size Variants */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="font-semibold">Sizes for this Color</Label>
                    <Button onClick={() => addSizeVariant(comboIndex)} size="sm" variant="outline">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Size
                    </Button>
                  </div>

                  {combo.sizeVariants.map((sizeVariant, sizeIndex) => (
                    <div key={sizeIndex} className="border rounded p-3 space-y-3 bg-background">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Size {sizeIndex + 1}</Label>
                        <Button
                          onClick={() => removeSizeVariant(comboIndex, sizeIndex)}
                          size="sm"
                          variant="ghost"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2">
                          <Label>Size *</Label>
                          <Select
                            value={sizeVariant.sizeCode}
                            onValueChange={(value) => updateSizeVariant(comboIndex, sizeIndex, "sizeCode", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select size" />
                            </SelectTrigger>
                            <SelectContent>
                              {sizes.map((size) => (
                                <SelectItem key={size.code} value={size.code}>
                                  {size.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Actual Price (₹) *</Label>
                          <Input
                            type="number"
                            value={sizeVariant.actualPrice}
                            onChange={(e) => updateSizeVariant(comboIndex, sizeIndex, "actualPrice", e.target.value)}
                            placeholder="0"
                          />
                        </div>

                        <div>
                          <Label>Discounted Price (₹)</Label>
                          <Input
                            type="number"
                            value={sizeVariant.discountPrice}
                            onChange={(e) => updateSizeVariant(comboIndex, sizeIndex, "discountPrice", e.target.value)}
                            placeholder="0"
                          />
                        </div>

                        <div>
                          <Label>Stock Quantity *</Label>
                          <Input
                            type="number"
                            value={sizeVariant.stock}
                            onChange={(e) => updateSizeVariant(comboIndex, sizeIndex, "stock", e.target.value)}
                            placeholder="0"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button onClick={() => onOpenChange(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Update Product</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
