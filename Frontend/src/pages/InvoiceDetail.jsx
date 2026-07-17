import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Calendar, Eye, X, Receipt, UserMinus } from "lucide-react";
import { invGetAllUsers, invGetBillDetails, invGetDashboardData } from "../api/invoice";
import Table from "../components/Table";

export default function InvoiceDetail() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Date states
  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-12-31");

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Modal details
  const [selectedOperator, setSelectedOperator] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [bills, setBills] = useState([]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await invGetDashboardData(startDate, endDate);
      const userList = Array.isArray(data) ? data : (data.users || data.data || []);
      
      const colors = ["bg-blue-500", "bg-emerald-500", "bg-purple-500", "bg-orange-500", "bg-pink-500", "bg-cyan-500"];
      const mapped = userList.map((u, i) => ({
        ...u,
        color: u.color || colors[i % colors.length],
        avatar: u.avatar || (u.operator || u.name || "OP").split(" ").map(w => w[0]).join("").toUpperCase().substring(0, 2),
      }));
   const sortedUsers = [...mapped].sort(
  (a, b) =>
    new Date(b.created_at || b.createdAt || 0) -
    new Date(a.created_at || a.createdAt || 0)
);

setUsers(sortedUsers);
setFilteredUsers(sortedUsers);
    } catch (err) {
      console.error("Error fetching invoice users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users
  useEffect(() => {
    let result = [...users];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(u => 
        (u.operator || u.name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.phone || u.phone_number || "").includes(q)
      );
    }

    if (statusFilter !== "all") {
      result = result.filter(u => {
        const billCount = Number(u.bill_count || u.bills || 0);
        return statusFilter === "active" ? billCount > 0 : billCount === 0;
      });
    }

    setFilteredUsers(result);
  }, [searchQuery, statusFilter, users]);

  const openOperatorDetails = async (operator) => {
    setSelectedOperator(operator);
    setModalLoading(true);
    setBills([]);
    
    const opId = operator.operator_id || operator.id;
    if (!opId) {
      setModalLoading(false);
      return;
    }

    try {
      const res = await invGetBillDetails(opId);
      const billList = Array.isArray(res) ? res : (res.bills || res.data || []);
      setBills(billList);
    } catch (err) {
      console.error("Error fetching bill details for operator:", opId, err);
    } finally {
      setModalLoading(false);
    }
  };

  const columns = [
    {
      header: "Operator",
      accessor: "operator",
      render: (row) => (
        <div className="flex items-center gap-3">
       
          <div>
            <h4 className="font-semibold text-white">
              {row.operator || row.full_name || "Unknown"}
            </h4>
            <p className="text-slate-400 text-xs">
              {row.email || "No email"}
            </p>
          </div>
        </div>
      ),
    },
    {
      header: "Phone",
      accessor: "phone",
      render: (row) => row.phone || row.phone_number || "-",
    },
    {
      header: "Country",
      accessor: "country",
      render: (row) => row.country || "-",
    },
    {
      header: "Bills Generated",
      accessor: "bill_count",
      render: (row) => row.total_bills || row.bills || 0,
    },
    {
      header: "Sales Amount",
      accessor: "sales",
      render: (row) => (
        <span className="text-emerald-400 font-semibold">
          ₹{(Number(row.sales || row.sales_amount || row.total_bill_amount || 0)).toLocaleString("en-IN")}
        </span>
      ),
    },
    {
      header: "Joined",
      accessor: "joined",
      render: (row) => {
        const joinedDate = row.joined || row.created_at || row.createdAt;
        if (!joinedDate) return "-";
        return new Date(joinedDate).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      },
    },
    {
      header: "Actions",
      accessor: "action",
      render: (row) => (
        <button
          onClick={() => openOperatorDetails(row)}
          className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium transition"
        >
          <Eye size={16} />
        </button>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-300 p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Back and Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 hover:text-white transition"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Invoice Reports
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                View billing activity and invoices generated by operators.
              </p>
            </div>
          </div>


        </div>

        {/* Filters and Search Bar */}
        <div className="bg-[#1E293B] rounded-2xl border border-slate-700 p-5 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0F172A] border border-slate-700 rounded-xl pl-11 pr-4 py-2.5 text-white placeholder-slate-500 outline-none focus:border-blue-500 text-sm transition"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <label className="text-slate-400 text-sm whitespace-nowrap">Filter Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full md:w-44 bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-blue-500 text-sm transition cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active (Has Invoices)</option>
              <option value="inactive">No Invoices</option>
            </select>
          </div>

        </div>

        {/* Main Table */}
        {loading ? (
          <div className="bg-[#1E293B] rounded-2xl border border-slate-700 p-12 text-center">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400 font-medium">Loading operators list...</p>
          </div>
        ) : filteredUsers.length > 0 ? (
          <Table columns={columns} data={filteredUsers} />
        ) : (
          <div className="bg-[#1E293B] rounded-2xl border border-slate-700 p-12 text-center">
            <UserMinus className="mx-auto text-slate-500 w-12 h-12 mb-4" />
            <p className="text-white text-lg font-semibold">No Operators Found</p>
            <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or date range.</p>
          </div>
        )}

      </div>

      {/* Details Popup Modal */}
      {selectedOperator && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1E293B] w-full max-w-4xl rounded-2xl border border-slate-700 shadow-2xl flex flex-col max-h-[90vh]">
            
            <div className="flex justify-between items-center p-6 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${selectedOperator.color}`}>
                  {selectedOperator.avatar}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">
                    {selectedOperator.operator || selectedOperator.name}
                  </h3>
                  <p className="text-slate-400 text-xs">
                    Operator ID: {selectedOperator.operator_id || selectedOperator.id}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedOperator(null)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
              >
                <X size={18} />
              </button>
            </div>

            <div className="bg-slate-800/20 px-6 py-4 border-b border-slate-800">
              <h4 className="text-white font-semibold text-sm">Bills Created by Operator ({bills.length})</h4>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 min-h-[300px]">
              {modalLoading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-slate-400 text-sm">Fetching bill reports...</p>
                </div>
              ) : bills.length > 0 ? (
                <div className="overflow-x-auto rounded-xl border border-slate-700">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase">
                      <tr>
                        <th className="px-5 py-3">Bill Number</th>
                        <th className="px-5 py-3">Customer Name</th>
                        <th className="px-5 py-3">Bill Date</th>
                        <th className="px-5 py-3 text-right">Bill Amount (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {bills.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/20 text-slate-300">
                          <td className="px-5 py-3 font-mono text-xs font-semibold text-white">{item.bill_number || item.bill_no || item.id || idx + 5001}</td>
                          <td className="px-5 py-3">{item.client_name || item.customer_name || item.name || "Walk-in Customer"}</td>
                          <td className="px-5 py-3">
                            {new Date(item.date || item.bill_date || item.created_at || Date.now()).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric"
                            })}
                          </td>
                          <td className="px-5 py-3 text-right font-bold text-emerald-400">
                            ₹{(Number(item.amount || item.bill_amount || item.total_amount || 0)).toLocaleString("en-IN")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Receipt className="mx-auto w-12 h-12 text-slate-600 mb-3" />
                  <p className="text-white font-medium">No Bills Generated</p>
                  <p className="text-slate-500 text-xs mt-1">This operator has not billed any clients yet.</p>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-700 flex justify-end">
              <button
                onClick={() => setSelectedOperator(null)}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
