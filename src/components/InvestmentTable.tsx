import React, { useState, useEffect } from 'react';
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

const InvestmentTable: React.FC = () => {
  const [companies, setCompanies] = useState<CompanyResult[]>([]);
  const [filteredCompanies, setFilteredCompanies] = useState<CompanyResult[]>([]);
  const [searchTerm, setSearchTerm] = useState('LLM search "All funding rounds in Europe in the last month"');
  const [selectedTheme, setSelectedTheme] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [selectedInvestorRanking, setSelectedInvestorRanking] = useState('');
  const [loading, setLoading] = useState(true);

  // Sample data - replace with API call to your backend
  const sampleCompanies: CompanyResult[] = [
    {
      score: 0.95,
      company_id: '1',
      company_name: 'CarbonCapture Inc.',
      total_equity_raised: 50000000,
      country: 'Germany',
      region: 'Europe',
      preferred_investors: 'Breakthrough Energy, Kleiner Perkins, Y Combinator',
      theme: 'Carbon Removal',
      main_category: 'Carbon Removal',
      subcategory: 'Direct Air Capture',
      year_founded: 2020,
      latest_deal_type: 'Series B',
      keywords: 'carbon capture, climate tech, sustainability',
      investor_ranking: 'High',
      description: 'Direct air capture technology for carbon removal at scale, helping companies and countries achieve net-zero emissions through innovative atmospheric CO2 extraction methods.'
    },
    {
      score: 0.92,
      company_id: '2',
      company_name: 'SolarGrid Solutions',
      total_equity_raised: 25000000,
      country: 'Netherlands',
      region: 'Europe',
      preferred_investors: 'Andreessen Horowitz, Union Square Ventures',
      theme: 'Solar Energy',
      main_category: 'Solar Energy',
      subcategory: 'Solar Panels',
      year_founded: 2021,
      latest_deal_type: 'Series A',
      keywords: 'solar energy, renewable, efficiency',
      investor_ranking: 'Medium',
      description: 'Next-generation solar panel technology with 40% efficiency, revolutionizing renewable energy generation through advanced photovoltaic materials and innovative manufacturing processes.'
    },
    {
      score: 0.89,
      company_id: '3',
      company_name: 'GreenHydrogen Corp',
      total_equity_raised: 100000000,
      country: 'Sweden',
      region: 'Europe',
      preferred_investors: 'Temasek, BlackRock, Breakthrough Energy',
      theme: 'Hydrogen',
      main_category: 'Hydrogen',
      subcategory: 'Green Hydrogen',
      year_founded: 2019,
      latest_deal_type: 'Series C',
      keywords: 'hydrogen, renewable energy, clean fuel',
      investor_ranking: 'High',
      description: 'Green hydrogen production using renewable energy sources, enabling clean fuel alternatives for transportation and industrial applications while reducing carbon emissions.'
    },
    {
      score: 0.87,
      company_id: '4',
      company_name: 'EcoBattery Systems',
      total_equity_raised: 75000000,
      country: 'France',
      region: 'Europe',
      preferred_investors: 'Sequoia Capital, Battery Ventures',
      theme: 'Battery Technology',
      main_category: 'Battery Technology',
      subcategory: 'EV Batteries',
      year_founded: 2020,
      latest_deal_type: 'Series B',
      keywords: 'battery, electric vehicles, sustainability',
      investor_ranking: 'Medium',
      description: 'Sustainable battery technology for electric vehicles, developing next-generation energy storage solutions with improved performance, longer lifespan, and reduced environmental impact.'
    },
    {
      score: 0.85,
      company_id: '5',
      company_name: 'WindPower Dynamics',
      total_equity_raised: 150000000,
      country: 'Denmark',
      region: 'Europe',
      preferred_investors: 'Goldman Sachs, TPG Growth',
      theme: 'Wind Energy',
      main_category: 'Wind Energy',
      subcategory: 'Offshore Wind',
      year_founded: 2018,
      latest_deal_type: 'Series D',
      keywords: 'wind energy, offshore, renewable',
      investor_ranking: 'High',
      description: 'Advanced wind turbine technology for offshore wind farms, harnessing powerful ocean winds to generate clean, renewable energy at scale for coastal communities.'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCompanies(sampleCompanies);
      setFilteredCompanies(sampleCompanies);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    filterCompanies();
  }, [searchTerm, selectedTheme, selectedSubcategory, selectedInvestorRanking, companies]);

  const filterCompanies = () => {
    let filtered = companies;

    if (searchTerm && searchTerm !== 'LLM search "All funding rounds in Europe in the last month"') {
      filtered = filtered.filter(company =>
        company.company_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.theme?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.main_category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.keywords?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedTheme) {
      filtered = filtered.filter(company =>
        company.theme === selectedTheme
      );
    }

    if (selectedSubcategory) {
      filtered = filtered.filter(company =>
        company.subcategory === selectedSubcategory
      );
    }

    if (selectedInvestorRanking) {
      filtered = filtered.filter(company =>
        company.investor_ranking === selectedInvestorRanking
      );
    }

    setFilteredCompanies(filtered);
  };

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
          <p className="text-gray-600">Loading built world tech investments...</p>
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
          {/* Main Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="LLM search: All funding rounds in Europe in the last month"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-base italic text-gray-600"
              />
            </div>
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
                {filteredCompanies.map((company) => (
                  <tr key={company.company_id || `company-${Math.random()}`} className="hover:bg-gray-50">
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