/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  specs?: string[];
}

export interface Material {
  id: string;
  name: string;
  description: string;
  basePriceMultiplier: number;
}

export interface ProductType {
  id: string;
  name: string;
  basePrice: number;
  description: string;
}
