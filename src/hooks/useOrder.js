// src/hooks/useOrder.js
import { useState } from "react";
import { usePersistedState } from "../utils";
import { getTodayDate } from "../utils";
import { generateNumericCode, reindexArray, calculateTotal } from "../utils";

export const useOrder = () => {
  const [orders, setOrders] = usePersistedState("orders", []);
  const [dtlOrders, setDtlOrders] = usePersistedState("dtlOrders", []);
  const [orderItems, setOrderItems] = useState([]);

  const addItem = (item) => {
    const newItem = {
      ...item,
      rowId: orderItems.length + 1,
      total: item.quantity * item.unitPrice,
    };
    setOrderItems(prev => [...prev, newItem]);
  };

  const removeItem = (rowId) => {
    setOrderItems(prev =>
      reindexArray(
        prev.filter(item => item.rowId !== rowId),
        "rowId"
      )
    );
  };

  const submitOrder = (customerName, orderDate, orderCode) => {
    if (!customerName?.trim() || orderItems.length === 0) return null;

    let finalOrderCode = orderCode
      ? parseInt(orderCode)
      : generateNumericCode(orders, "کد سفارش", 1001);

    const newOrder = {
      "کد سفارش": finalOrderCode,
      "کد مشتری": customerName,
      "تاریخ ثبت سفارش": orderDate,
      وضعیت: 0,
    };

    const baseDtlId = generateNumericCode(dtlOrders, "کد جزئیات", 1);
    const newDtlOrders = orderItems.map((item, idx) => ({
      "کد جزئیات": baseDtlId + idx,
      "کد سفارش": finalOrderCode,
      "کد کالا": item.productCode,
      مقدار: item.quantity,
      فی: item.unitPrice,
      وضعیت: 0,
    }));

    setOrders(prev => [...prev, newOrder]);
    setDtlOrders(prev => [...prev, ...newDtlOrders]);

    const total = calculateTotal(orderItems, "unitPrice", "quantity");

    return { orderCode: finalOrderCode, total };
  };

  const resetForm = () => {
    setOrderItems([]);
  };

  return {
    orders,
    orderItems,
    addItem,
    removeItem,
    submitOrder,
    resetForm,
    orderTotal: calculateTotal(orderItems, "unitPrice", "quantity"),
  };
};