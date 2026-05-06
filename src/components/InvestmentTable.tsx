import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, TrendingUp, MapPin, Users, DollarSign } from 'lucide-react';

// Updated interface to match backend API
interface CompanyResult {
  score: number;
  company_id?: string;
  company_name?: string;
  website?: string;
  linkedin?: string;
  theme?: string;
  main_category?: string;
  subcategory?: string;
  country?: string;
  region?: string;
  year_founded?: number;
  total_equity_raised?: number;
  latest_deal_type?: string;
  keywords?: string;
  preferred_investors?: string;
  investor_ranking?: string;
  description?: string;
}

const DEFAULT_SEARCH_QUERY = 'Sustainable infrastructure and climate technology companies';

const apiBaseUrl = (): string => {
  const v =
    typeof process !== 'undefined' && process.env.REACT_APP_API_BASE_URL
      ? String(process.env.REACT_APP_API_BASE_URL)
      : '';
  return v.replace(/\/$/, '');
};

const InvestmentTable: React.FC = () => {
  const [companies, setCompanies] = useState<CompanyResult[]>([]);
  const [filteredCompanies, setFilteredCompanies] = useState<CompanyResult[]>([]);
  const [searchQuery, setSearchQuery] = useState(DEFAULT_SEARCH_QUERY);
  const [selectedTheme, setSelectedTheme] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [selectedInvestorRanking, setSelectedInvestorRanking] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const runSearch = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    const q = query.trim();
    if (!q) {
      setError('Enter a search query');
      setLoading(false);
      return;
    }
    const base = apiBaseUrl();
    const url = `${base}/api/search`;
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q }),
      });
      const text = await r.text();
      if (!r.ok) {
        let detail = text;
        try {
          const j = JSON.parse(text) as { detail?: string };
          if (j.detail) detail = j.detail;
        } catch {
          /* use raw text */
        }
        throw new Error(detail || r.statusText);
      }
      const data = JSON.parse(text) as { companies?: CompanyResult[] };
      const list = data.companies ?? [];
      setCompanies(list);
      setFilteredCompanies(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Search request failed');
      setCompanies([]);
      setFilteredCompanies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void runSearch(DEFAULT_SEARCH_QUERY);
  }, [runSearch]);

  useEffect(() => {
    let filtered = companies;
    if (selectedTheme) {
      filtered = filtered.filter(company => company.theme === selectedTheme);
    }
    if (selectedSubcategory) {
      filtered = filtered.filter(company => company.subcategory === selectedSubcategory);
    }
    if (selectedInvestorRanking) {
      filtered = filtered.filter(company => company.investor_ranking === selectedInvestorRanking);
    }
    setFilteredCompanies(filtered);
  }, [selectedTheme, selectedSubcategory, selectedInvestorRanking, companies]);

  const formatInvestors = (investors: string) => {
    if (!investors) return 'N/A';
    const investorList = investors.split(',').map(inv => inv.trim());
    if (investorList.length <= 2) return investorList.join(', ');
    return `${investorList[0]}, ${investorList[1]} +${investorList.length - 2} more`;
  };

  const formatAmount = (amount?: number) => {
    if (!amount) return 'N/A';
    if (amount >= 1000000000) return `$${(amount / 1000000000).toFixed(1)}B`;
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(1)}K`;
    return `$${amount.toLocaleString()}`;
  };

  const formatLocation = (country?: string, region?: string) => {
    if (!country && !region) return 'N/A';
    if (country && region) return `${country}, ${region}`;
    return country || region || 'N/A';
  };

  const getThemes = () => {
    const themes = [...new Set(companies.map(comp => comp.theme).filter((theme): theme is string => Boolean(theme)))];
    return themes.sort();
  };

  const getSubcategories = () => {
    const subcategories = [...new Set(companies.map(comp => comp.subcategory).filter((subcategory): subcategory is string => Boolean(subcategory)))];
    return subcategories.sort();
  };

  const getInvestorRankings = () => {
    return ['High', 'Medium', 'Low', 'Undefined'];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Searching the Built World database…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Built World Tech Investments</h1>
              <p className="mt-2 text-sm text-gray-600">
                Search noa's Built World database
              </p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center space-x-3">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <TrendingUp className="h-4 w-4" />
                <span>{companies.length} companies</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {error && (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
              {error}
            </div>
          )}
          {/* Main Search Bar */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Describe your search in natural language"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && void runSearch(searchQuery)}
                className="w-full pl-12 pr-6 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-base text-gray-800"
              />
            </div>
            <button
              type="button"
              onClick={() => void runSearch(searchQuery)}
              className="shrink-0 rounded-lg bg-green-600 px-6 py-4 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Search
            </button>
          </div>

          {/* Three Filter Dropdowns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Theme Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="">Theme</option>
                {getThemes().map(theme => (
                  <option key={theme} value={theme}>{theme}</option>
                ))}
              </select>
            </div>

            {/* Subcategory Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={selectedSubcategory}
                onChange={(e) => setSelectedSubcategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="">Subcategory</option>
                {getSubcategories().map(subcategory => (
                  <option key={subcategory} value={subcategory}>{subcategory}</option>
                ))}
              </select>
            </div>

            {/* Investor Ranking Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={selectedInvestorRanking}
                onChange={(e) => setSelectedInvestorRanking(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="">Investor Ranking</option>
                {getInvestorRankings().map(ranking => (
                  <option key={ranking} value={ranking}>{ranking}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {filteredCompanies.length} Compan{filteredCompanies.length !== 1 ? 'ies' : 'y'} Found
            </h2>
          </div>

          <div className="w-full">
            <table className="w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/7">
                    Company
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/7">
                    Total Raised
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/7">
                    Location
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/7">
                    Preferred Investors
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/7">
                    Subcategory
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/7">
                    Description
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/7">
                    Funding Round
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCompanies.map((company, idx) => (
                  <tr
                    key={company.company_id ? String(company.company_id) : `row-${idx}`}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-4 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900 break-words">{company.company_name || 'N/A'}</div>
                        <div className="text-sm text-gray-500 break-words">{company.main_category || 'N/A'}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center">
                        <DollarSign className="h-4 w-4 text-green-500 mr-1 flex-shrink-0" />
                        <span className="text-sm font-medium text-gray-900 break-words">{formatAmount(company.total_equity_raised)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 text-gray-400 mr-1 flex-shrink-0" />
                        <span className="text-sm text-gray-900 break-words">{formatLocation(company.country, company.region)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-blue-500 mr-1 flex-shrink-0" />
                        <span className="text-sm text-gray-900 break-words">{formatInvestors(company.preferred_investors ?? '')}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900 break-words" title={company.subcategory ?? 'N/A'}>
                        {company.subcategory ?? 'N/A'}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900 break-words max-w-xs" title={company.description ?? 'N/A'}>
                        {company.description ?? 'N/A'}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 break-words">
                        {company.latest_deal_type || 'N/A'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredCompanies.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvestmentTable; 