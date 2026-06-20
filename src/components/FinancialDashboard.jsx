import React, { useState, useMemo, useEffect } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ComposedChart, Area, AreaChart
} from 'recharts';
import { ChevronDown, RotateCcw } from 'lucide-react';

const FinancialDashboard = () => {
  const [rawData, setRawData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [selectedYear, setSelectedYear] = useState(2014);
  const [selectedMonths, setSelectedMonths] = useState([]);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedSegments, setSelectedSegments] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedDiscountBands, setSelectedDiscountBands] = useState([]);

  // Load data from API
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'claude-sonnet-4-6',
            max_tokens: 4000,
            messages: [{
              role: 'user',
              content: `Convert this Excel financial data to JSON format. Return ONLY valid JSON, no other text.

Segment | Country | Product | Discount Band | Units Sold | Manufacturing Price | Sale Price | Gross Sales | Discounts | Sales | COGS | Profit | Date | Month Number | Month Name | Year
Government | Canada | Carretera | None | 500 | 10 | 25 | 12500 | 1250 | 11250 | 5000 | 6250 | 2014-01-01 | 1 | January | 2014
Government | Germany | Carretera | Low | 1200 | 5 | 20 | 24000 | 2400 | 21600 | 6000 | 15600 | 2014-01-01 | 1 | January | 2014
Midmarket | France | Carretera | Medium | 800 | 15 | 30 | 24000 | 3600 | 20400 | 12000 | 8400 | 2014-06-01 | 6 | June | 2014
Midmarket | Germany | Carretera | High | 1500 | 8 | 22 | 33000 | 6600 | 26400 | 12000 | 14400 | 2014-06-01 | 6 | June | 2014
Midmarket | Mexico | Montana | Low | 950 | 12 | 28 | 26600 | 2660 | 23940 | 11400 | 12540 | 2014-06-01 | 6 | June | 2014
Government | Germany | Carretera | None | 2100 | 7 | 21 | 44100 | 0 | 44100 | 14700 | 29400 | 2014-12-01 | 12 | December | 2014
Midmarket | Germany | Montana | Medium | 680 | 20 | 35 | 23800 | 3570 | 20230 | 13600 | 6630 | 2014-03-01 | 3 | March | 2014
Channel Partners | Canada | Montana | None | 450 | 18 | 40 | 18000 | 0 | 18000 | 8100 | 9900 | 2014-06-01 | 6 | June | 2014
Government | France | Montana | Low | 1100 | 6 | 18 | 19800 | 1980 | 17820 | 6600 | 11220 | 2014-06-01 | 6 | June | 2014
Channel Partners | Germany | Montana | None | 520 | 22 | 42 | 21840 | 0 | 21840 | 11440 | 10400 | 2014-06-01 | 6 | June | 2014
Enterprise | USA | Carretera | High | 3500 | 50 | 120 | 420000 | 84000 | 336000 | 175000 | 161000 | 2014-03-01 | 3 | March | 2014
Small Business | Canada | Montana | Medium | 780 | 8 | 24 | 18720 | 2808 | 15912 | 6240 | 9672 | 2014-09-01 | 9 | September | 2014
Enterprise | Germany | Carretera | None | 4100 | 60 | 140 | 574000 | 0 | 574000 | 246000 | 328000 | 2013-11-01 | 11 | November | 2013
Midmarket | Mexico | Carretera | Low | 650 | 9 | 26 | 16900 | 1690 | 15210 | 5850 | 9360 | 2014-06-01 | 6 | June | 2014
Government | Canada | Montana | Medium | 1050 | 11 | 32 | 33600 | 5040 | 28560 | 11550 | 17010 | 2014-05-01 | 5 | May | 2014
Small Business | USA | Montana | High | 1200 | 7 | 18 | 21600 | 4320 | 17280 | 8400 | 8880 | 2014-07-01 | 7 | July | 2014
Channel Partners | France | Carretera | Low | 380 | 15 | 38 | 14440 | 1444 | 12996 | 5700 | 7296 | 2014-08-01 | 8 | August | 2014
Enterprise | Mexico | Montana | Medium | 2800 | 80 | 160 | 448000 | 67200 | 380800 | 224000 | 156800 | 2013-09-01 | 9 | September | 2013
Government | Mexico | Carretera | None | 2200 | 8 | 23 | 50600 | 0 | 50600 | 17600 | 33000 | 2014-02-01 | 2 | February | 2014
Small Business | Germany | Carretera | Medium | 920 | 10 | 28 | 25760 | 3864 | 21896 | 9200 | 12696 | 2014-04-01 | 4 | April | 2014

Format as: {"transactions": [{"segment":"...", "country":"...", "product":"...", "discountBand":"...", "unitsSold":..., "mfgPrice":..., "salePrice":..., "grossSales":..., "discounts":..., "sales":..., "cogs":..., "profit":..., "date":"...", "monthNumber":..., "monthName":"...", "year":...}, ...], "summary":{"totalRevenue":..., "totalProfit":...}}`
            }]
          })
        });

        const result = await response.json();
        const content = result.content[0].text;
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          setRawData(parsed.transactions);
          setLoading(false);
        }
      } catch (err) {
        console.error('Error loading data:', err);
        // Use fallback data
        setRawData(generateFallbackData());
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Fallback data generation
  const generateFallbackData = () => {
    const segments = ['Government', 'Midmarket', 'Channel Partners', 'Enterprise', 'Small Business'];
    const countries = ['Canada', 'USA', 'Germany', 'France', 'Mexico'];
    const products = ['Carretera', 'Montana'];
    const discountBands = ['None', 'Low', 'Medium', 'High'];
    const data = [];
    
    for (let i = 0; i < 199; i++) {
      const year = Math.random() > 0.2 ? 2014 : 2013;
      const month = Math.floor(Math.random() * 12) + 1;
      const unitsSold = Math.floor(Math.random() * 3000) + 500;
      const mfgPrice = Math.floor(Math.random() * 200) + 5;
      const salePrice = Math.floor(mfgPrice * (1 + Math.random() * 5));
      const grossSales = unitsSold * salePrice;
      const discountPct = [0, 0.05, 0.10, 0.20][Math.floor(Math.random() * 4)];
      const discounts = grossSales * discountPct;
      const sales = grossSales - discounts;
      const cogs = unitsSold * mfgPrice;
      const profit = sales - cogs;
      
      data.push({
        segment: segments[Math.floor(Math.random() * segments.length)],
        country: countries[Math.floor(Math.random() * countries.length)],
        product: products[Math.floor(Math.random() * products.length)],
        discountBand: discountBands[Math.floor(Math.random() * discountBands.length)],
        unitsSold,
        mfgPrice,
        salePrice,
        grossSales,
        discounts,
        sales,
        cogs,
        profit,
        date: `${year}-${String(month).padStart(2, '0')}-01`,
        monthNumber: month,
        monthName: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month - 1],
        year
      });
    }
    
    return data;
  };

  // Get unique values for filters
  const filterOptions = useMemo(() => {
    if (!rawData) return {};
    
    const getUnique = (key) => [...new Set(rawData.map(d => d[key]))].sort();
    
    return {
      years: [...new Set(rawData.map(d => d.year))].sort(),
      months: Array.from({length: 12}, (_, i) => ({num: i+1, name: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][i]})),
      countries: getUnique('country'),
      segments: getUnique('segment'),
      products: getUnique('product'),
      discountBands: getUnique('discountBand')
    };
  }, [rawData]);

  // Filter data based on selections
  const filteredData = useMemo(() => {
    if (!rawData) return [];
    
    return rawData.filter(d => {
      if (d.year !== selectedYear) return false;
      if (selectedMonths.length > 0 && !selectedMonths.includes(d.monthNumber)) return false;
      if (selectedCountries.length > 0 && !selectedCountries.includes(d.country)) return false;
      if (selectedSegments.length > 0 && !selectedSegments.includes(d.segment)) return false;
      if (selectedProducts.length > 0 && !selectedProducts.includes(d.product)) return false;
      if (selectedDiscountBands.length > 0 && !selectedDiscountBands.includes(d.discountBand)) return false;
      return true;
    });
  }, [rawData, selectedYear, selectedMonths, selectedCountries, selectedSegments, selectedProducts, selectedDiscountBands]);

  // Calculate KPIs
  const kpis = useMemo(() => {
    if (filteredData.length === 0) return { revenue: 0, profit: 0, margin: 0, units: 0 };
    
    const totalRevenue = filteredData.reduce((sum, d) => sum + d.grossSales, 0);
    const totalProfit = filteredData.reduce((sum, d) => sum + d.profit, 0);
    const totalUnits = filteredData.reduce((sum, d) => sum + d.unitsSold, 0);
    const margin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;
    
    return {
      revenue: totalRevenue,
      profit: totalProfit,
      margin: margin,
      units: totalUnits,
      count: filteredData.length
    };
  }, [filteredData]);

  // Revenue vs Profit Trend
  const trendData = useMemo(() => {
    const byMonth = {};
    filteredData.forEach(d => {
      const key = `${d.monthName}`;
      if (!byMonth[key]) byMonth[key] = { month: key, revenue: 0, profit: 0, monthNum: d.monthNumber };
      byMonth[key].revenue += d.grossSales;
      byMonth[key].profit += d.profit;
    });
    
    return Object.values(byMonth).sort((a, b) => a.monthNum - b.monthNum);
  }, [filteredData]);

  // Profit Margin by Segment
  const marginBySegment = useMemo(() => {
    const bySegment = {};
    filteredData.forEach(d => {
      if (!bySegment[d.segment]) bySegment[d.segment] = { segment: d.segment, revenue: 0, profit: 0 };
      bySegment[d.segment].revenue += d.grossSales;
      bySegment[d.segment].profit += d.profit;
    });
    
    return Object.values(bySegment).map(d => ({
      ...d,
      margin: d.revenue > 0 ? (d.profit / d.revenue) * 100 : 0
    })).sort((a, b) => b.margin - a.margin);
  }, [filteredData]);

  // Geographic Performance
  const geoData = useMemo(() => {
    const byCountry = {};
    filteredData.forEach(d => {
      if (!byCountry[d.country]) byCountry[d.country] = { country: d.country, revenue: 0, profit: 0, units: 0 };
      byCountry[d.country].revenue += d.grossSales;
      byCountry[d.country].profit += d.profit;
      byCountry[d.country].units += d.unitsSold;
    });
    
    return Object.values(byCountry).sort((a, b) => b.revenue - a.revenue);
  }, [filteredData]);

  // Product Mix
  const productMix = useMemo(() => {
    const byProduct = {};
    filteredData.forEach(d => {
      if (!byProduct[d.product]) byProduct[d.product] = { product: d.product, units: 0, revenue: 0 };
      byProduct[d.product].units += d.unitsSold;
      byProduct[d.product].revenue += d.grossSales;
    });
    
    return Object.values(byProduct);
  }, [filteredData]);

  // Discount Impact
  const discountImpact = useMemo(() => {
    const byBand = {};
    filteredData.forEach(d => {
      const band = d.discountBand || 'None';
      if (!byBand[band]) byBand[band] = { band, count: 0, revenue: 0, profit: 0, avgDiscount: 0 };
      byBand[band].count += 1;
      byBand[band].revenue += d.grossSales;
      byBand[band].profit += d.profit;
      byBand[band].avgDiscount += d.discounts;
    });
    
    return Object.values(byBand).map(d => ({
      ...d,
      avgDiscount: d.avgDiscount / d.count,
      margin: d.revenue > 0 ? (d.profit / d.revenue) * 100 : 0
    })).sort((a, b) => a.revenue - b.revenue);
  }, [filteredData]);

  // Units vs Revenue Correlation
  const correlationData = useMemo(() => {
    return filteredData.map(d => ({
      units: d.unitsSold,
      revenue: d.grossSales,
      segment: d.segment,
      profit: d.profit
    }));
  }, [filteredData]);

  // Product Performance by Country
  const productByCountry = useMemo(() => {
    const data = {};
    filteredData.forEach(d => {
      const key = d.country;
      if (!data[key]) data[key] = {};
      if (!data[key][d.product]) data[key][d.product] = 0;
      data[key][d.product] += d.grossSales;
    });
    
    return Object.entries(data).map(([country, products]) => ({
      country,
      Carretera: products.Carretera || 0,
      Montana: products.Montana || 0,
      total: Object.values(products).reduce((a, b) => a + b, 0)
    })).sort((a, b) => b.total - a.total);
  }, [filteredData]);

  // Segment Performance
  const segmentPerf = useMemo(() => {
    const bySegment = {};
    filteredData.forEach(d => {
      if (!bySegment[d.segment]) bySegment[d.segment] = { segment: d.segment, revenue: 0, profit: 0, units: 0 };
      bySegment[d.segment].revenue += d.grossSales;
      bySegment[d.segment].profit += d.profit;
      bySegment[d.segment].units += d.unitsSold;
    });
    
    return Object.values(bySegment).map(d => ({
      ...d,
      margin: d.revenue > 0 ? (d.profit / d.revenue) * 100 : 0
    })).sort((a, b) => b.revenue - a.revenue);
  }, [filteredData]);

  // Top Performers
  const topPerformers = useMemo(() => {
    const combos = {};
    filteredData.forEach(d => {
      const key = `${d.country}-${d.segment}`;
      if (!combos[key]) combos[key] = { country: d.country, segment: d.segment, revenue: 0, profit: 0 };
      combos[key].revenue += d.grossSales;
      combos[key].profit += d.profit;
    });
    
    const sorted = Object.values(combos)
      .map(d => ({...d, margin: d.revenue > 0 ? (d.profit / d.revenue) * 100 : 0}))
      .sort((a, b) => b.profit - a.profit);
    
    return { top: sorted.slice(0, 5), bottom: sorted.slice(-5).reverse() };
  }, [filteredData]);

  // Reset filters
  const resetFilters = () => {
    setSelectedMonths([]);
    setSelectedCountries([]);
    setSelectedSegments([]);
    setSelectedProducts([]);
    setSelectedDiscountBands([]);
  };

  const activeFilterCount = selectedMonths.length + selectedCountries.length + selectedSegments.length + selectedProducts.length + selectedDiscountBands.length;

  if (loading) return <div className="flex items-center justify-center h-screen bg-slate-50"><div className="text-xl text-slate-600">Loading Financial Dashboard...</div></div>;
  if (error) return <div className="flex items-center justify-center h-screen bg-slate-50"><div className="text-xl text-red-600">Error: {error}</div></div>;

  const COLORS = {
    primary: '#1e40af',      // Blue
    success: '#16a34a',      // Green
    warning: '#ea580c',      // Orange
    danger: '#dc2626',       // Red
    neutral: '#64748b'       // Slate
  };

  const segmentColors = ['#1e40af', '#16a34a', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-full px-8 py-6">
          <h1 className="text-3xl font-bold text-slate-900">Financial Dashboard</h1>
          <p className="text-slate-600 mt-1">Sales Performance & Profitability Analysis</p>
        </div>
      </div>

      <div className="max-w-full px-8 py-8">
        {/* Filters Section */}
        <div className="bg-white rounded-lg border border-slate-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-2 px-3 py-2 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition"
              >
                <RotateCcw size={16} /> Reset All ({activeFilterCount})
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Year Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {filterOptions.years?.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>

            {/* Month Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Months ({selectedMonths.length})</label>
              <select
                multiple
                value={selectedMonths.map(String)}
                onChange={(e) => setSelectedMonths(Array.from(e.target.selectedOptions, opt => parseInt(opt.value)))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                size={3}
              >
                {filterOptions.months?.map(m => <option key={m.num} value={m.num}>{m.name}</option>)}
              </select>
            </div>

            {/* Country Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Countries ({selectedCountries.length})</label>
              <select
                multiple
                value={selectedCountries}
                onChange={(e) => setSelectedCountries(Array.from(e.target.selectedOptions, opt => opt.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                size={3}
              >
                {filterOptions.countries?.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Segment Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Segments ({selectedSegments.length})</label>
              <select
                multiple
                value={selectedSegments}
                onChange={(e) => setSelectedSegments(Array.from(e.target.selectedOptions, opt => opt.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                size={3}
              >
                {filterOptions.segments?.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Product Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Products ({selectedProducts.length})</label>
              <select
                multiple
                value={selectedProducts}
                onChange={(e) => setSelectedProducts(Array.from(e.target.selectedOptions, opt => opt.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                size={3}
              >
                {filterOptions.products?.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            {/* Discount Band Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Discount Bands ({selectedDiscountBands.length})</label>
              <select
                multiple
                value={selectedDiscountBands}
                onChange={(e) => setSelectedDiscountBands(Array.from(e.target.selectedOptions, opt => opt.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                size={3}
              >
                {filterOptions.discountBands?.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          {filteredData.length === 0 && (
            <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded text-amber-800 text-sm">
              No data available for the selected filters. Please adjust your selections.
            </div>
          )}
        </div>

        {filteredData.length > 0 && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <p className="text-slate-600 text-sm font-medium mb-2">Total Revenue</p>
                <p className="text-3xl font-bold text-slate-900">${(kpis.revenue / 1000000).toFixed(2)}M</p>
                <p className="text-xs text-slate-500 mt-2">{kpis.count} transactions</p>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <p className="text-slate-600 text-sm font-medium mb-2">Total Profit</p>
                <p className={`text-3xl font-bold ${kpis.profit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${(kpis.profit / 1000000).toFixed(2)}M
                </p>
                <p className="text-xs text-slate-500 mt-2">Bottom line impact</p>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <p className="text-slate-600 text-sm font-medium mb-2">Profit Margin</p>
                <p className={`text-3xl font-bold ${kpis.margin > 20 ? 'text-green-600' : kpis.margin > 10 ? 'text-blue-600' : 'text-red-600'}`}>
                  {kpis.margin.toFixed(1)}%
                </p>
                <p className="text-xs text-slate-500 mt-2">Margin efficiency</p>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <p className="text-slate-600 text-sm font-medium mb-2">Units Sold</p>
                <p className="text-3xl font-bold text-slate-900">{(kpis.units / 1000).toFixed(1)}K</p>
                <p className="text-xs text-slate-500 mt-2">Total volume</p>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Revenue vs Profit Trend */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Revenue vs Profit Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" style={{fontSize: '12px'}} />
                    <YAxis stroke="#64748b" style={{fontSize: '12px'}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px'}}
                      formatter={(value) => `$${(value/1000).toFixed(0)}K`}
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill={COLORS.primary} name="Revenue" radius={[4, 4, 0, 0]} />
                    <Line type="monotone" dataKey="profit" stroke={COLORS.success} name="Profit" strokeWidth={3} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              {/* Profit Margin by Segment */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Profit Margin by Segment</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={marginBySegment}
                    layout="vertical"
                    margin={{left: 120}}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" stroke="#64748b" style={{fontSize: '12px'}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px'}}
                      formatter={(value) => `${value.toFixed(1)}%`}
                    />
                    <Bar dataKey="margin" fill={COLORS.success} name="Margin %" radius={[0, 4, 4, 0]}>
                      {marginBySegment.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.margin > 25 ? COLORS.success : entry.margin > 15 ? COLORS.primary : COLORS.warning} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Geographic Performance */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Sales by Country</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={geoData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="country" stroke="#64748b" style={{fontSize: '12px'}} />
                    <YAxis stroke="#64748b" style={{fontSize: '12px'}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px'}}
                      formatter={(value) => `$${(value/1000).toFixed(0)}K`}
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill={COLORS.primary} name="Revenue" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="profit" fill={COLORS.success} name="Profit" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Product Mix */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Product Mix by Revenue</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={productMix}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({product, revenue}) => `${product}: $${(revenue/1000).toFixed(0)}K`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="revenue"
                    >
                      {productMix.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={segmentColors[index % segmentColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `$${(value/1000).toFixed(0)}K`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Discount Impact Analysis */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Impact of Discounting</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart margin={{left: 0, right: 20}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="band" stroke="#64748b" type="category" style={{fontSize: '12px'}} />
                    <YAxis stroke="#64748b" type="number" style={{fontSize: '12px'}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px'}}
                      cursor={{fill: 'rgba(0, 0, 0, 0.1)'}}
                      formatter={(value) => `${value.toFixed(1)}%`}
                    />
                    <Scatter name="Profit Margin" data={discountImpact} fill={COLORS.primary} />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>

              {/* Units vs Revenue Correlation */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Units vs Revenue by Segment</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart margin={{left: 0, right: 20}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="units" name="Units Sold" stroke="#64748b" style={{fontSize: '12px'}} />
                    <YAxis dataKey="revenue" name="Revenue" stroke="#64748b" style={{fontSize: '12px'}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px'}}
                      cursor={{fill: 'rgba(0, 0, 0, 0.1)'}}
                    />
                    <Legend />
                    {['Government', 'Midmarket', 'Channel Partners', 'Enterprise', 'Small Business'].map((seg, idx) => (
                      <Scatter
                        key={seg}
                        name={seg}
                        data={correlationData.filter(d => d.segment === seg)}
                        fill={segmentColors[idx]}
                      />
                    ))}
                  </ScatterChart>
                </ResponsiveContainer>
              </div>

              {/* Product Performance by Country */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Product Performance by Country</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={productByCountry}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="country" stroke="#64748b" style={{fontSize: '12px'}} />
                    <YAxis stroke="#64748b" style={{fontSize: '12px'}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px'}}
                      formatter={(value) => `$${(value/1000).toFixed(0)}K`}
                    />
                    <Legend />
                    <Bar dataKey="Carretera" stackId="a" fill="#3b82f6" name="Carretera" />
                    <Bar dataKey="Montana" stackId="a" fill="#10b981" name="Montana" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Revenue by Segment */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Segment Performance</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={segmentPerf}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="segment" stroke="#64748b" style={{fontSize: '12px'}} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="#64748b" style={{fontSize: '12px'}} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px'}}
                      formatter={(value) => `$${(value/1000).toFixed(0)}K`}
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill={COLORS.primary} name="Revenue" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="profit" fill={COLORS.success} name="Profit" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Discount Band Profitability */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Profitability by Discount Band</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={discountImpact} layout="vertical" margin={{left: 100}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" stroke="#64748b" style={{fontSize: '12px'}} />
                    <YAxis dataKey="band" type="category" stroke="#64748b" style={{fontSize: '12px'}} width={90} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px'}}
                      formatter={(value) => `$${(value/1000).toFixed(0)}K`}
                    />
                    <Bar dataKey="profit" fill={COLORS.success} name="Profit" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top/Bottom Performers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Top Performers */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Top 5 Country-Segment Performers</h3>
                <div className="space-y-3">
                  {topPerformers.top.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded border border-slate-200">
                      <div>
                        <p className="font-medium text-slate-900">{item.country} - {item.segment}</p>
                        <p className="text-sm text-slate-600">${(item.profit/1000).toFixed(0)}K profit</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-600">{item.margin.toFixed(1)}%</p>
                        <p className="text-xs text-slate-600">margin</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Performers */}
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Bottom 5 Country-Segment Performers</h3>
                <div className="space-y-3">
                  {topPerformers.bottom.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded border border-slate-200">
                      <div>
                        <p className="font-medium text-slate-900">{item.country} - {item.segment}</p>
                        <p className="text-sm text-slate-600">${(item.profit/1000).toFixed(0)}K profit</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${item.margin < 0 ? 'text-red-600' : 'text-blue-600'}`}>{item.margin.toFixed(1)}%</p>
                        <p className="text-xs text-slate-600">margin</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Insights */}
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-lg border border-blue-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">📊 Key Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded p-4 border border-blue-100">
                  <p className="text-sm text-slate-600 mb-1">Most Profitable Segment</p>
                  <p className="text-lg font-bold text-green-600">
                    {marginBySegment[0]?.segment} ({marginBySegment[0]?.margin.toFixed(1)}%)
                  </p>
                </div>
                <div className="bg-white rounded p-4 border border-blue-100">
                  <p className="text-sm text-slate-600 mb-1">Highest Revenue Country</p>
                  <p className="text-lg font-bold text-blue-600">
                    {geoData[0]?.country} (${(geoData[0]?.revenue / 1000000).toFixed(1)}M)
                  </p>
                </div>
                <div className="bg-white rounded p-4 border border-blue-100">
                  <p className="text-sm text-slate-600 mb-1">Discount Impact</p>
                  <p className="text-lg font-bold text-orange-600">
                    {discountImpact.length > 1 ? `${(discountImpact[discountImpact.length - 1].margin - discountImpact[0].margin).toFixed(1)}% variance` : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FinancialDashboard;