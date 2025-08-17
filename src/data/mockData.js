// Reefer Performance Data
const reeferData = {
  "monthlyData": [
    {
      "month": "2024-01",
      "container20": 483,
      "container40": 1162,
      "teu": 2807,
      "rpt": 651
    },
    {
      "month": "2024-02",
      "container20": 357,
      "container40": 1074,
      "teu": 2505,
      "rpt": 640
    },
    {
      "month": "2024-03",
      "container20": 531,
      "container40": 1426,
      "teu": 3383,
      "rpt": 653
    },
    {
      "month": "2024-04",
      "container20": 467,
      "container40": 1389,
      "teu": 3245,
      "rpt": 695
    },
    {
      "month": "2024-05",
      "container20": 632,
      "container40": 1492,
      "teu": 3616,
      "rpt": 734
    },
    {
      "month": "2024-06",
      "container20": 567,
      "container40": 1498,
      "teu": 3563,
      "rpt": 778
    },
    {
      "month": "2024-07",
      "container20": 542,
      "container40": 1436,
      "teu": 3414,
      "rpt": 847
    },
    {
      "month": "2024-08",
      "container20": 552,
      "container40": 1450,
      "teu": 3452,
      "rpt": 841
    },
    {
      "month": "2024-09",
      "container20": 575,
      "container40": 1352,
      "teu": null,
      "rpt": 815
    },
    {
      "month": "2024-10",
      "container20": 714,
      "container40": 1459,
      "teu": 3632,
      "rpt": 769
    },
    {
      "month": "2024-11",
      "container20": 683,
      "container40": 1642,
      "teu": 3967,
      "rpt": 794
    },
    {
      "month": "2024-12",
      "container20": 655,
      "container40": 1365,
      "teu": 3385,
      "rpt": 846
    },
    {
      "month": "2025-01",
      "container20": 507,
      "container40": 1275,
      "teu": 3057,
      "rpt": 787
    },
    {
      "month": "2025-02",
      "container20": 467,
      "container40": 1273,
      "teu": 3013,
      "rpt": 743
    },
    {
      "month": "2025-03",
      "container20": 589,
      "container40": 1495,
      "teu": 3579,
      "rpt": 763
    },
    {
      "month": "2025-04",
      "container20": 616,
      "container40": 1375,
      "teu": 3366,
      "rpt": 787
    },
    {
      "month": "2025-05",
      "container20": 640,
      "container40": 1546,
      "teu": 3732,
      "rpt": 798
    },
    {
      "month": "2025-06",
      "container20": 670,
      "container40": 1376,
      "teu": 3422,
      "rpt": 826
    },
    {
      "month": "2025-07",
      "container20": 666,
      "container40": 1612,
      "teu": 3890,
      "rpt": 777.16
    },
    {
      "month": "2025-08",
      "container20": 680,
      "container40": 1600,
      "teu": 3880,
      "rpt": 805
    }
  ]
};

export const monthlyData = reeferData.monthlyData;

// Area Chart Data - 20ft vs 40ft containers over time
export const areaChartData = monthlyData.map(item => ({
  name: item.month.substring(5),
  container20: item.container20,
  container40: item.container40
}));

// Bar Chart Data - TEU for last 6 months
export const barChartData = monthlyData.slice(-6).map(item => ({
  name: item.month.substring(5),
  teu: item.teu || 0
}));

// Pie Chart Data - Total container distribution
export const pieChartData = [
  { 
    name: '20ft Containers', 
    value: monthlyData.reduce((acc, item) => acc + (item.container20 || 0), 0) 
  },
  { 
    name: '40ft Containers', 
    value: monthlyData.reduce((acc, item) => acc + (item.container40 || 0), 0) 
  }
];

export const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

// Line Chart Data - TEU and RPT trends
export const lineChartData = monthlyData.map(item => ({
  name: item.month.substring(5),
  visits: item.teu || 0,
  conversions: item.rpt || 0
}));

// Radar Chart Data - Quarterly performance
export const radarChartData = [
  { 
    subject: 'Q1 2024', 
    A: Math.round(monthlyData.slice(0, 3).reduce((acc, item) => acc + item.container20, 0) / 3),
    B: Math.round(monthlyData.slice(0, 3).reduce((acc, item) => acc + item.container40, 0) / 3)
  },
  { 
    subject: 'Q2 2024', 
    A: Math.round(monthlyData.slice(3, 6).reduce((acc, item) => acc + item.container20, 0) / 3),
    B: Math.round(monthlyData.slice(3, 6).reduce((acc, item) => acc + item.container40, 0) / 3)
  },
  { 
    subject: 'Q3 2024', 
    A: Math.round(monthlyData.slice(6, 9).reduce((acc, item) => acc + item.container20, 0) / 3),
    B: Math.round(monthlyData.slice(6, 9).reduce((acc, item) => acc + item.container40, 0) / 3)
  },
  { 
    subject: 'Q4 2024', 
    A: Math.round(monthlyData.slice(9, 12).reduce((acc, item) => acc + item.container20, 0) / 3),
    B: Math.round(monthlyData.slice(9, 12).reduce((acc, item) => acc + item.container40, 0) / 3)
  }
];

// Stats Cards Data
export const mockStats = [
  {
    title: 'Average TEU/Month',
    value: Math.round(monthlyData.filter(item => item.teu).reduce((acc, item) => acc + item.teu, 0) / monthlyData.filter(item => item.teu).length).toLocaleString(),
    change: '+5.2%',
    trend: 'up',
    icon: {
      path: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
      bgColor: 'bg-indigo-500'
    }
  },
  {
    title: 'Total 20ft Containers',
    value: monthlyData.reduce((acc, item) => acc + (item.container20 || 0), 0).toLocaleString(),
    change: '+8.1%',
    trend: 'up',
    icon: {
      path: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
      bgColor: 'bg-green-500'
    }
  },
  {
    title: 'Total 40ft Containers',
    value: monthlyData.reduce((acc, item) => acc + (item.container40 || 0), 0).toLocaleString(),
    change: '+12.5%',
    trend: 'up',
    icon: {
      path: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
      bgColor: 'bg-blue-500'
    }
  },
  {
    title: 'Average RPT',
    value: Math.round(monthlyData.reduce((acc, item) => acc + (item.rpt || 0), 0) / monthlyData.length).toLocaleString(),
    change: '+3.8%',
    trend: 'up',
    icon: {
      path: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
      bgColor: 'bg-purple-500'
    }
  }
];