import { createContext, useState } from "react";
import api from "../../api/Oxios";

export const MyContext = createContext();

export default function MyProvider({ children }) {
  const [Data, setData] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [nextPage, setNextPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const mapProducts = (content) =>
    content.map(item => ({
      id: item.productId,
      product_name: item.name,
      category: item.categoryName,
      weight: item.variants.map(v => ({
        size: v.sizeAttribute,
        price: v.sellingPrice,
        mrp: v.mrp,
        variantId: v.variantId
      })),
      image: item.imageUrls?.[0] === "string" ? "" : item.imageUrls?.[0] || ""
    }));

  



  const fetchProducts = async (keyword = "", isReset = false) => {
  const isSearching = keyword && keyword.trim().length > 0;

  // 🔥 RESET LOGIC (IMPORTANT)
  if (isReset) {
    setData([]);
    setNextPage(0);
    setHasMore(true);
  }

  // ❌ Search mode me hasMore block nahi karega
  if (isLoading || (!hasMore && !isSearching)) return;

  setIsLoading(true);

  try {
    const pageNo = isSearching ? 0 : nextPage;

    let url = `/api/public/catalog/`;

    if (isSearching) {
      url += `search?keyword=${encodeURIComponent(keyword)}&page=0&size=15`;
    } else {
      url += `get-all-products?page=${pageNo}&size=15&sortBy=createTime&sortDir=desc`;
    }

    const res = await api.get(url);
    const body = res.data.responseBody;
    const newProducts = mapProducts(body.content);

    if (isSearching) {
      // 🔍 SEARCH MODE
      setData(newProducts);
      setHasMore(false); // ❌ scroll OFF
    } else {
      // 🏠 HOME MODE
      setData(prev => [...prev, ...newProducts]);
      setNextPage(pageNo + 1);
      setHasMore(pageNo + 1 < body.totalPages);
    }

    setTotalPages(body.totalPages);
  } catch (err) {
    console.error("Fetch error", err);
  } finally {
    setIsLoading(false);
  }
};



  return (
    <MyContext.Provider value={{
      Data,
      searchText,
      setSearchText,
      fetchProducts,
      totalPages,
      isLoading,
      setIsLoading,
      hasMore,
      selectedCategory,
      setSelectedCategory,
      setNextPage
    }}>
      {children}
    </MyContext.Provider>
  );
}