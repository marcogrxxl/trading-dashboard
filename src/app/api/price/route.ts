import { NextRequest, NextResponse } from "next/server";
import yahooStockPrices from "yahoo-stock-prices";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol");

  if (!symbol) return NextResponse.json({ error: "Kein Symbol angegeben" });

  try {
    const price = await yahooStockPrices.getCurrentPrice(symbol.toUpperCase());
    return NextResponse.json({ price });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Fehler beim Abrufen" });
  }
}