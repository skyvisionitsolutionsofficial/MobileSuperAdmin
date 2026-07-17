import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Calendar, Eye, X, Landmark, UserMinus } from "lucide-react";
import { getAllUsers, getCollectionDetails, getContactDetails, getDashboardData } from "../api/dailyCollection";
import Table from "../components/Table";

export default function DailyCollectionDetail() {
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
  const [collections, setCollections] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [activeTab, setActiveTab] = useState("collections");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getDashboardData(startDate, endDate);
      const userList = Array.isArray(data) ? data : (data.users || data.data || []);
      
      // Add visual color helper for avatars if they don't have one
      const colors = ["bg-purple-500", "bg-cyan-500", "bg-orange-500", "bg-emerald-500", "bg-pink-500", "bg-blue-500"];
      const mapped = userList.map((u, i) => ({
        ...u,
        color: u.color || colors[i % colors.length],
        avatar: u.avatar || (u.operator || u.name || "OP").split(" ").map(w => w[0]).join("").toUpperCase().substring(0, 2),
      }));
     const sortedUsers = mapped.sort((a, b) => {
  return new Date(b.created_at || b.createdAt || 0) -
         new Date(a.created_at || a.createdAt || 0);
});

setUsers(sortedUsers);
setFilteredUsers(sortedUsers);
    } catch (err) {
      console.error("Error fetching daily collection users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users whenever search query, status filter or users change
  useEffect(() => {
    let result = [...users];

    // Search query filter (matches Operator name, email, or phone)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(u => 
        (u.operator || u.name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.phone || u.phone_number || "").includes(q)
      );
    }

    // Status filter (Active if collection amount > 0 or contacts made > 0, else Inactive)
    if (statusFilter !== "all") {
      result = result.filter(u => {
        const hasActivity = (Number(u.collection || u.total_collection) > 0) || (Number(u.contacts || u.contacts_made) > 0);
        return statusFilter === "active" ? hasActivity : !hasActivity;
      });
    }

    setFilteredUsers(result);
  }, [searchQuery, statusFilter, users]);

  const openOperatorDetails = async (operator) => {
    setSelectedOperator(operator);
    setModalLoading(true);
    setActiveTab("collections");
    setCollections([]);
    setContacts([]);
    
    // operator_id or id
    const opId = operator.operator_id || operator.id;
    if (!opId) {
      setModalLoading(false);
      return;
    }

    try {
      const [collRes, contRes] = await Promise.allSettled([
        getCollectionDetails(opId),
        getContactDetails(opId)
      ]);

      if (collRes.status === "fulfilled" && collRes.value) {
        const collData = collRes.value;
        setCollections(Array.isArray(collData) ? collData : (collData.collections || collData.data || []));
      }

      if (contRes.status === "fulfilled" && contRes.value) {
        const contData = contRes.value;
        setContacts(Array.isArray(contData) ? contData : (contData.contacts || contData.data || []));
      }
    } catch (err) {
      console.error("Error fetching details for operator:", opId, err);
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
      header: "Contacts Made",
      accessor: "contacts",
      render: (row) => row.total_contacts || row.total_contacts || 0,
    },
    {
      header: "Collection (₹)",
      accessor: "collection",
      render: (row) => (
        <span className="text-emerald-400 font-semibold">
          ₹{(Number(row.total_collection_amount || row.total_collection_amount || 0)).toLocaleString("en-IN")}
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
          className=" flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium transition"
        >
          <Eye size={16} className="mt-1"/>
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
                Daily Collection Reports
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                View collection activity and customer contact logs by operators.
              </p>
            </div>
          </div>

        </div>

        {/* Filters and Search Bar */}
        <div className="bg-[#1E293B] rounded-2xl border border-slate-700 p-5 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Search box */}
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

          {/* Status selector */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <label className="text-slate-400 text-sm whitespace-nowrap">Filter Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full md:w-44 bg-[#0F172A] border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-blue-500 text-sm transition cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active (Has Activity)</option>
              <option value="inactive">Inactive</option>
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
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-slate-700">
              <div className="flex items-center gap-3">
              <div
  className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold uppercase ${selectedOperator.color}`}
>
  {(
    selectedOperator.operator ||
    selectedOperator.full_name ||
    selectedOperator.name ||
    "U"
  )
    .charAt(0)
    .toUpperCase()}
</div>
                <div>
               <h3 className="text-white font-bold text-lg">
  {selectedOperator.operator ||
    selectedOperator.full_name ||
    selectedOperator.name ||
    "Unknown"}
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

            {/* Modal Navigation Tabs */}
            <div className="flex border-b border-slate-850 px-6 bg-slate-800/30">
              <button
                onClick={() => setActiveTab("collections")}
                className={`py-4 px-4 font-semibold text-sm border-b-2 transition -mb-px ${
                  activeTab === "collections"
                    ? "border-blue-500 text-white"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                Collections Log ({collections.length})
              </button>
              <button
                onClick={() => setActiveTab("contacts")}
                className={`py-4 px-4 font-semibold text-sm border-b-2 transition -mb-px ${
                  activeTab === "contacts"
                    ? "border-blue-500 text-white"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                Contacts Log ({contacts.length})
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 min-h-[300px]">
              {modalLoading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-slate-400 text-sm">Fetching detailed activity...</p>
                </div>
              ) : activeTab === "collections" ? (
                collections.length > 0 ? (
                  <div className="overflow-x-auto rounded-xl border border-slate-700">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase">
                        <tr>
                          <th className="px-5 py-3">Receipt No</th>
                          <th className="px-5 py-3">Customer / Account</th>
                          <th className="px-5 py-3">Payment Mode</th>
                          <th className="px-5 py-3">Date</th>
                          <th className="px-5 py-3 text-right">Amount (₹)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {collections.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/20 text-slate-300">
                            <td className="px-5 py-3 font-mono text-xs">{item.receipt_no || item.id || idx + 101}</td>
                            <td className="px-5 py-3 font-medium text-white">{item.client_name || item.customer_name || item.name || "General Client"}</td>
                            <td className="px-5 py-3">
                              <span className="bg-slate-800 px-2.5 py-1 rounded text-xs text-slate-300 font-medium border border-slate-700">
                                {item.payment_mode || item.payment_type || "Cash"}
                              </span>
                            </td>
                            <td className="px-5 py-3">
                              {new Date(item.date || item.collection_date || item.created_at || Date.now()).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric"
                              })}
                            </td>
                            <td className="px-5 py-3 text-right font-bold text-emerald-400">
                              ₹{(Number(item.amount || item.collection_amount || item.collection || 0)).toLocaleString("en-IN")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Landmark className="mx-auto w-12 h-12 text-slate-600 mb-3" />
                    <p className="text-white font-medium">No Collections Registered</p>
                    <p className="text-slate-500 text-xs mt-1">This operator hasn't collected any payments yet.</p>
                  </div>
                )
              ) : (
                contacts.length > 0 ? (
                  <div className="overflow-x-auto rounded-xl border border-slate-700">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase">
                        <tr>
                          <th className="px-5 py-3">Customer Name</th>
                          <th className="px-5 py-3">Phone</th>
                          <th className="px-5 py-3">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {contacts.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/20 text-slate-300">
                            <td className="px-5 py-3 font-medium text-white">{item.client_name || item.customer_name || item.name || "Unknown client"}</td>
                            <td className="px-5 py-3">{item.phone_number || item.mobile_number || "-"}</td>
                            <td className="px-5 py-3">
                              {new Date(item.date || item.contact_date || item.created_at || Date.now()).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric"
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Landmark className="mx-auto w-12 h-12 text-slate-600 mb-3" />
                    <p className="text-white font-medium">No Contacts Logged</p>
                    <p className="text-slate-500 text-xs mt-1">No contact notes have been recorded by this operator.</p>
                  </div>
                )
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
