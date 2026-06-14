import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import portfolioData from "@/data/portfolio.json";
import type { PortfolioData } from "@/types/portfolio";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPortfolioData(): PortfolioData {
  return portfolioData as PortfolioData;
}
