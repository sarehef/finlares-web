import { Service } from '@angular/core';

import {
  MarketTickerDto,
  MarketTickerItem,
  toMarketTickerItem,
} from '../models/market-ticker.model';

/**
 * Data adapter following the DTO -> Model boundary for simulated multi-market
 * quotes displayed in the home page live price section.
 */
@Service({ autoProvided: false })
export class MarketTickerApi {
  private readonly seedDtos: readonly MarketTickerDto[] = [
    {
      id: 'fmeli',
      symbol: 'فملی',
      name: 'فملی',
      monogram: 'م',
      is_latin: false,
      market: 'stock',
      price: 6490,
      decimals: 0,
      change_pct_24h: -0.62,
      sparkline: [6560, 6548, 6555, 6532, 6520, 6538, 6515, 6508, 6522, 6499, 6505, 6490],
      updated_at_iso: '2026-12-28T15:30:00+03:30',
    },
    {
      id: 'xauusd',
      symbol: 'XAUUSD',
      name: 'انس طلا',
      monogram: 'X',
      is_latin: true,
      market: 'gold',
      price: 2642.1,
      decimals: 2,
      change_pct_24h: 0.42,
      sparkline: [2629, 2631, 2628, 2633, 2635, 2632, 2637, 2636, 2640, 2638, 2641, 2642.1],
      updated_at_iso: '2026-12-28T15:30:00+03:30',
    },
    {
      id: 'eth',
      symbol: 'ETH',
      name: 'اتریوم',
      monogram: 'E',
      is_latin: true,
      market: 'crypto',
      price: 1539.73,
      decimals: 2,
      change_pct_24h: -2.1,
      sparkline: [1578, 1571, 1574, 1562, 1558, 1565, 1551, 1549, 1544, 1547, 1541, 1539.73],
      updated_at_iso: '2026-12-28T15:30:00+03:30',
    },
    {
      id: 'foolad',
      symbol: 'فولاد',
      name: 'فولاد',
      monogram: 'ف',
      is_latin: false,
      market: 'stock',
      price: 4120,
      decimals: 0,
      change_pct_24h: 1.8,
      sparkline: [4045, 4052, 4049, 4066, 4070, 4064, 4082, 4090, 4086, 4104, 4111, 4120],
      updated_at_iso: '2026-12-28T15:30:00+03:30',
    },
    {
      id: 'btc',
      symbol: 'BTC',
      name: 'بیت‌کوین',
      monogram: 'B',
      is_latin: true,
      market: 'crypto',
      price: 48511.14,
      decimals: 2,
      change_pct_24h: -2.55,
      sparkline: [
        49820, 49650, 49710, 49390, 49280, 49400, 49050, 48910, 48740, 48800, 48620, 48511.14,
      ],
      updated_at_iso: '2026-12-28T15:30:00+03:30',
    },
    {
      id: 'ayar',
      symbol: 'عیار',
      name: 'صندوق عیار',
      monogram: 'ع',
      is_latin: false,
      market: 'gold',
      price: 27340,
      decimals: 0,
      change_pct_24h: 0.85,
      sparkline: [27090, 27120, 27105, 27160, 27190, 27175, 27230, 27215, 27280, 27295, 27320, 27340],
      updated_at_iso: '2026-12-28T15:30:00+03:30',
    },
    {
      id: 'tedpix',
      symbol: 'TEDPIX',
      name: 'شاخص کل',
      monogram: 'ش',
      is_latin: false,
      market: 'stock',
      price: 2894120,
      decimals: 0,
      change_pct_24h: 0.54,
      sparkline: [
        2878500, 2880100, 2879400, 2883200, 2885000, 2884100, 2887600, 2889400, 2888900, 2891500,
        2892800, 2894120,
      ],
      updated_at_iso: '2026-12-28T15:30:00+03:30',
    },
    {
      id: 'sol',
      symbol: 'SOL',
      name: 'سولانا',
      monogram: 'S',
      is_latin: true,
      market: 'crypto',
      price: 142.8,
      decimals: 2,
      change_pct_24h: 1.94,
      sparkline: [139.9, 140.2, 139.8, 140.5, 141.1, 140.7, 141.4, 141.8, 141.5, 142.1, 142.4, 142.8],
      updated_at_iso: '2026-12-28T15:30:00+03:30',
    },
  ];

  private currentDtos: MarketTickerDto[] = [...this.seedDtos];
  private tick = 0;

  fetchInitial(): readonly MarketTickerItem[] {
    return this.currentDtos.map(toMarketTickerItem);
  }

  /**
   * Produces a deterministic, gentle price fluctuation snapshot to mimic live
   * updates without external network calls or layout-breaking jumps.
   */
  fetchNextSnapshot(): readonly MarketTickerItem[] {
    this.tick += 1;
    const nowIso = new Date().toISOString();

    this.currentDtos = this.currentDtos.map((dto, index) => {
      const wave = Math.sin(this.tick * 0.8 + index * 1.35) * 0.0022;
      const factor = 1 + wave;
      const scale = Math.pow(10, dto.decimals);
      const nextPrice = Math.round(dto.price * factor * scale) / scale;
      const nextChange = Math.round((dto.change_pct_24h + wave * 100) * 100) / 100;
      const nextSparkline = [...dto.sparkline.slice(1), nextPrice];

      return {
        ...dto,
        price: nextPrice,
        change_pct_24h: nextChange,
        sparkline: nextSparkline,
        updated_at_iso: nowIso,
      };
    });

    return this.currentDtos.map(toMarketTickerItem);
  }
}
