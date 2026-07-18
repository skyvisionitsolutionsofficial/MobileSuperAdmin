import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, TrendingUp, TrendingDown, RefreshCw, UserMinus, UserCheck } from "lucide-react";
import { getDebtorsCreditorsData } from "../Api/debtorsCreditors";
import Table from "../components/Table";

export default function DebtorsCreditorsDetail() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Data states
  const [debtors, setDebtors] = useState([]);
  const [creditors, setCreditors] = useState([]);
  const [stats, setStats] = useState({
    totalDebtors: 0,
    totalCreditors: 0,
    debtorsAmount: 0,
    creditorsAmount: 0,
  });

  // Active view tab: "debtors" or "creditors"
  const [activeTab, setActiveTab] = useState("debtors");
  const [searchQuery, setSearchQuery] = useState("");

const fetchData = async () => {
  setLoading(true);
  setError("");

  try {
    const response = await getDebtorsCreditorsData();
    const rawData = response?.data || response || {};

const users = [...(rawData.usersSummary || [])].sort(
  (a, b) => new Date(b.created_at) - new Date(a.created_at)
);

    setDebtors(users);
    setCreditors(users);

  } catch (err) {
    console.error("Error fetching debtors/creditors details:", err);
    setError(
      err?.message ||
        "Failed to load Debtors and Creditors data. Please check connection."
    );
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchData();
  }, []);

const list = activeTab === "debtors" ? debtors : creditors;

const filteredItems = list
  .filter((item) => {
    const q = searchQuery.toLowerCase().trim();

    if (!q) return true;

    const status = item.is_active ? "active" : "inactive";

    if (q === "active") return status === "active";
    if (q === "inactive") return status === "inactive";

    return [
      item.name,
      item.email,
      item.phone,
      item.country,
      item.state,
      item.city,
      item.total_amount,
      item.total_transactions,
      item.subscription_name,
      item.subscription_status,
      item.created_at,
      status,
    ]
      .filter((value) => value !== null && value !== undefined)
      .some((value) =>
        String(value).toLowerCase().includes(q)
      );
  })
  .sort((a, b) => (b.id || 0) - (a.id || 0));

  const netBalance = stats.debtorsAmount - stats.creditorsAmount;
const columns = [
  // {
  //   header: "Name",
  //   accessor: "name" ,
  // },
  // {
  //   header: "Email",
  //   accessor: "email",
  // },
    {
    header: "User",
    accessor: "name",
    render: (row) => (
      <div>
        <div className="font-semibold text-white">
          {row.name}
        </div>
        <div className="text-xs text-slate-400">
          {row.email}
        </div>
      </div>
    ),
  },
  {
    header: "Phone",
    accessor: "phone",
  },
  {
    header: "Country",
    accessor: "country",
  },
  {
    header: "State",
    accessor: "state",
  },
  {
    header: "City",
    accessor: "city",
  },
  {
    header: "Transactions",
    accessor: "total_transactions",
  },
  {
    header: "Amount",
    accessor: "total_amount",
    render: (row) =>
      `₹${Number(row.total_amount || 0).toLocaleString("en-IN")}`,
  },
 {
  header: "Created Date",
  accessor: "created_at",
  render: (row) =>
    row.created_at
      ? new Date(row.created_at).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-",
},
  {
    header: "Status",
    accessor: "is_active",
    render: (row) => (
      <span
        className={`px-2 py-1 rounded-full text-xs ${
          row.is_active
            ? "bg-green-600 text-white"
            : "bg-red-600 text-white"
        }`}
      >
        {row.is_active ? "Active" : "Inactive"}
      </span>
    ),
  }
];
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-300 p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 hover:text-white transition"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Debtors &amp; Creditors
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                View outstanding balances, debtors (receivables), and creditors (payables).
              </p>
            </div>
          </div>
          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-700 font-medium transition"
          >
            <RefreshCw size={16} className={`${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="bg-red-950/30 border border-red-500/30 text-red-300 p-4 rounded-xl mb-8 text-sm">
            {error}
          </div>
        )}

        {/* Tab Selection & Search filters */}
        <div className="bg-[#1E293B] rounded-2xl border border-slate-700 p-5 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Tabs */}
          <div className="flex bg-[#0F172A] p-1 rounded-xl border border-slate-800 w-full md:w-fit">
            <button
              onClick={() => { setActiveTab("debtors"); setSearchQuery(""); }}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-6 py-2 rounded-lg font-semibold text-sm transition ${
                activeTab === "debtors"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-900/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Debtors List ({stats.totalDebtors})
            </button>
            <button
              onClick={() => { setActiveTab("creditors"); setSearchQuery(""); }}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-6 py-2 rounded-lg font-semibold text-sm transition ${
                activeTab === "creditors"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-900/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Creditors List ({stats.totalCreditors})
            </button>
          </div>

          {/* Search box */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              type="text"
              placeholder={`Search ${activeTab === "debtors" ? "debtor" : "creditor"} name or phone...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0F172A] border border-slate-700 rounded-xl pl-11 pr-4 py-2.5 text-white placeholder-slate-500 outline-none focus:border-blue-500 text-sm transition"
            />
          </div>

        </div>

        {/* Main List Table */}
        {loading ? (
          <div className="bg-[#1E293B] rounded-2xl border border-slate-700 p-12 text-center">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400 font-medium">Loading reports...</p>
          </div>
        ) : filteredItems.length > 0 ? (
          <div className="overflow-x-auto rounded-xl border border-slate-700">
<Table
  columns={columns}
  data={filteredItems}
/>
          </div>
        ) : (
          <div className="bg-[#1E293B] rounded-2xl border border-slate-700 p-12 text-center">
            <UserMinus className="mx-auto text-slate-500 w-12 h-12 mb-4" />
            <p className="text-white text-lg font-semibold">No Accounts Found</p>
            <p className="text-slate-500 text-sm mt-1">No outstanding balances found matching your search.</p>
          </div>
        )}

      </div>
    </div>
  );
}
