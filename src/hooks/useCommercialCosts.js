// src/hooks/useCommercialCosts.js
import { useState } from "react";
import { usePersistedState } from "../utils";
import { loadData } from "../utils";
import initialHazine from "../data/hazine.json";

export const useCommercialCosts = () => {
  const [orders] = useState(() => loadData("orders", []));
  const [hazineList] = useState(initialHazine);
  const [addedCosts, setAddedCosts] = usePersistedState("orderCosts", []);

  const addCost = (orderCode, productName, costCode, amount) => {
    const selectedCost = hazineList.find(c => c["کد هزینه"] === costCode);
    if (!selectedCost) return false;

    const newCost = {
      id: Date.now(),
      orderCode,
      productName: productName || "---",
      costCode: selectedCost["کد هزینه"],
      costName: selectedCost["نام هزینه"],
      amount: parseInt(amount),
    };

    setAddedCosts(prev => [...prev, newCost]);
    return true;
  };

  return {
    orders,
    hazineList,
    addedCosts,
    addCost,
  };
};