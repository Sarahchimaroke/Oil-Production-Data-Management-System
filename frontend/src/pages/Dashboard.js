// src/pages/Dashboard.js - Dashboard page with overview and charts
import React, { useState, useEffect } from 'react';
import DashboardCard from '../components/DashboardCard';
import Charts from '../components/Charts';
import api from '../api/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCompanies: 0,
    totalOilFields: 0,
    totalProduction: 0,
    totalRevenue: 0,
  });
  const [productionData, setProductionData] = useState([]);
  const [summaryData, setSummaryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch companies count
        const companiesResponse = await api.get('/companies');
        const companies = companiesResponse.data;

        // Fetch oil fields count
        const oilFieldsResponse = await api.get('/oil-fields');
        const oilFields = oilFieldsResponse.data;

        // Fetch production summary
        const summaryResponse = await api.get('/production/summary');
        const summary = summaryResponse.data;

        // Fetch recent production data for chart
        const productionResponse = await api.get('/production');
        const production = productionResponse.data.slice(0, 10); // Last 10 records

        // Calculate totals
        const totalProduction = summary.reduce((sum, item) => sum + item.total_barrels, 0);
        const totalRevenue = summary.reduce((sum, item) => sum + item.total_revenue, 0);

        setStats({
          totalCompanies: companies.length,
          totalOilFields: oilFields.length,
          totalProduction: totalProduction.toFixed(2),
          totalRevenue: totalRevenue.toFixed(2),
        });

        // Prepare chart data
        const chartData = production.map(item => ({
          date: new Date(item.date).toLocaleDateString(),
          barrels: item.barrels_produced,
          revenue: item.revenue,
        })).reverse();

        setProductionData(chartData);
        setSummaryData(summary.map(item => ({
          name: item.field_name,
          value: item.total_barrels,
        })));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Companies"
          value={stats.totalCompanies}
          icon="🏢"
          color="blue"
        />
        <DashboardCard
          title="Total Oil Fields"
          value={stats.totalOilFields}
          icon="⛽"
          color="green"
        />
        <DashboardCard
          title="Total Production (Barrels)"
          value={stats.totalProduction}
          icon="📊"
          color="yellow"
        />
        <DashboardCard
          title="Total Revenue ($)"
          value={`$${stats.totalRevenue}`}
          icon="💰"
          color="purple"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Charts
          data={productionData}
          type="line"
          title="Recent Production Trends"
          xKey="date"
          dataKey="barrels"
        />
        <Charts
          data={summaryData}
          type="pie"
          title="Production by Field"
          dataKey="value"
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Recent Production Data
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Field
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Barrels
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {productionData.slice(0, 5).map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.field_name || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.barrels}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${item.revenue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
