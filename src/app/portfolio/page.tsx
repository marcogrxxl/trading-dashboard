"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Position {
  id: string;
  symbol: string;
  shares: number;
  buy_price: number;
}

// Typ für Preise
interface Prices {
  [symbol: string]: number;
}

export default function Portfolio() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [prices, setPrices] = useState<Prices>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPositions();
  }, []);

  // 1️⃣ Supabase-Daten holen
  async function fetchPositions() {
    const { data, error } = await supabase.from("positions").select("*");

    if (error) {
      console.error(error);
    } else {
      setPositions(data || []);
      fetchPrices(data || []);
    }
  }

  // 2️⃣ Kurse für jedes Symbol holen
  async function fetchPrices(positions: Position[]) {
    const newPrices: Prices = {};

    await Promise.all(
      positions.map(async (pos) => {
        try {
          const res = await fetch(`/api/price?symbol=${pos.symbol}`);
          const data = await res.json();
          newPrices[pos.symbol] = data.price || 0;
        } catch (err) {
          console.error(err);
          newPrices[pos.symbol] = 0;
        }
      })
    );

    setPrices(newPrices);
    setLoading(false);
  }

  // 3️⃣ Berechnung: aktueller Wert & Gewinn/Verlust
  function getValue(pos: Position) {
    const price = prices[pos.symbol] || 0;
    return price * pos.shares;
  }

  function getProfit(pos: Position) {
    const price = prices[pos.symbol] || 0;
    return (price - pos.buy_price) * pos.shares;
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">Portfolio</h1>

      {loading && <p className="mt-4">Lade Portfolio und Kurse...</p>}

      {!loading && positions.length === 0 && (
        <p className="mt-4">Keine Positionen vorhanden</p>
      )}

      {!loading &&
        positions.map((pos) => (
          <div
            key={pos.id}
            className="mt-4 p-4 border rounded-md bg-gray-50"
          >
            <p className="font-bold">{pos.symbol}</p>
            <p>{pos.shares} Stück</p>
            <p>Kaufpreis: {pos.buy_price}€</p>
            <p>
              Aktueller Kurs: {prices[pos.symbol]?.toFixed(2) || 0}€
            </p>
            <p>
              Aktueller Wert: {getValue(pos).toFixed(2)}€
            </p>
            <p
              className={
                getProfit(pos) >= 0 ? "text-green-600" : "text-red-600"
              }
            >
              Gewinn/Verlust: {getProfit(pos).toFixed(2)}€
            </p>
          </div>
        ))}
    </main>
  );
}