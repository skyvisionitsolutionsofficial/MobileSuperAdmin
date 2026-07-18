import { useState, useEffect } from "react";
import {
  Users,
  TrendingUp,
  LogOut,
  DollarSign,
  FileText,
  Scale,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getRegistrationCount,
  getContactCount, getCollectionSum
} from "../api/dailyCollection";
import {
  invGetRegistrationCount,
  invGetBillCount, invGetBillAmount
} from "../api/invoice";
import { getDebtorsCreditorsData } from "../api/debtorsCreditors";


export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    dcRegistrationCount: 0,
    dcContactCount: 0,
    invRegistrationCount: 0,
    invBillCount: 0,
    dibcreCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [
          dcRegRes,
          dcContactRes,
          invRegRes,
          invBillRes,
          dibcreRes,
        ] = await Promise.allSettled([
          getRegistrationCount(),
          getContactCount(),
          invGetRegistrationCount(),
          invGetBillCount(),
          getDebtorsCreditorsData(),
        ]);

        const extractValue = (settledResult, keys, defaultValue = 0) => {
          if (settledResult.status !== "fulfilled") return defaultValue;

          const val = settledResult.value;

          if (!val) return defaultValue;

          // primitive
          if (typeof val === "number") return val;
          if (typeof val === "string") return Number(val) || defaultValue;

          // object
          for (const key of keys) {
            if (val[key] !== undefined) {
              return Number(val[key]) || defaultValue;
            }
          }

          // data object
          if (val.data && !Array.isArray(val.data)) {
            for (const key of keys) {
              if (val.data[key] !== undefined) {
                return Number(val.data[key]) || defaultValue;
              }
            }
          }

          // ⭐ data array
          if (Array.isArray(val.data) && val.data.length > 0) {
            for (const key of keys) {
              if (val.data[0][key] !== undefined) {
                return Number(val.data[0][key]) || defaultValue;
              }
            }
          }

          if (dibcreRes.status === "fulfilled" && dibcreRes.value) {
            const val = dibcreRes.value;
            const dataObj = val.data || val;
          }

          return defaultValue;
        };

        const dcRegistrationCount =
          dcRegRes.status === "fulfilled"
            ? dcRegRes.value?.data?.[0]?.total_registrations || 0
            : 0;

        const dcContactCount =
          dcContactRes.status === "fulfilled"
            ? dcContactRes.value?.data?.[0]?.contact_count || 0
            : 0;

        const invRegistrationCount =
          invRegRes.status === "fulfilled"
            ? invRegRes.value?.data?.[0]?.total_registrations || 0
            : 0;

        const invBillCount =
          invBillRes.status === "fulfilled"
            ? invBillRes.value?.data?.[0]?.bill_count || 0
            : 0;



        const dibcreCount =
          dibcreRes.status === "fulfilled"
            ? dibcreRes.value?.data?.totalRegistrations?.total_registrations || 0
            : 0;

        setStats({
          dcRegistrationCount,
          dcContactCount,
          invRegistrationCount,
          invBillCount,
          dibcreCount
        });
      } catch (err) {
        console.error("Error fetching stats:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const logout = () => {
    localStorage.removeItem("appsight_token");
    navigate("/");
  };

  const apps = [
    {
      color: "bg-blue-600/20 text-blue-400 border-blue-500/30",
      icon: <DollarSign className="w-8 h-8" />,
      name: "Daily Collection",
      url: "online.skyvisionitsolutions.dailycollection",
      path: "/dashboard/daily-collection",
      statLabel: "Total Registration",
      statValue: stats.dcRegistrationCount.toLocaleString("en-IN"),
      subtitle: `Contacts: ${stats.dcContactCount}`,
    },
    {
      color: "bg-green-600/20 text-green-400 border-green-500/30",
      icon: <FileText className="w-8 h-8" />,
      name: "Invoice",
      url: "online.skyvisionitsolutions.invoice",
      path: "/dashboard/invoice",
      statLabel: "Total Registration",
      statValue: stats.invRegistrationCount.toLocaleString("en-IN"),
      subtitle: `Bills Count: ${stats.invBillCount}`,
    },
    {
      color: "bg-purple-600/20 text-purple-400 border-purple-500/30",
      icon: <Scale className="w-8 h-8" />,
      name: "Debtors-Creditors",
      url: "online.skyvisionitsolutions.mobiledashboard",
      path: "/dashboard/debtors-creditors",
      statLabel: "Total Registration",
      statValue: `${stats.dibcreCount} `,
      subtitle: "Active Accounts",
    },
  ];
  const cards = [
        { title: "Attendance Dashboard", link: "https://attendance.skyvisionitsolutions.in" },
        { title: "Transload Dashboard", link: "https://transload.skyvisionitsolutions.in/" },
        { title: "Sky Vision Website", link: "https://skyvisionitsolutions.com" },
        { title: "Attendance Super Admin", link: "https://superattend.skyvisionitsolutions.in" },
        { title: "Daily Diary Super Admin", link: "https://superdd.skyvisionitsolutions.com" },
        { title: "Milk Distribution Super Admin", link: "https://supermd.skyvisionitsolutions.com/" },
        { title: "Exam Admin", link: "https://examadmin.skyvisionitsolutions.in/" },
    ];
  return (
    <div className="min-h-screen bg-[#0F172A] p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-white text-3xl font-bold tracking-tight">
              Management Dashboard
            </h1>
            <p className="text-slate-400 mt-2">
              Select a service below to view detailed reports and analytics.
            </p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 active:scale-95 transition-all px-5 py-2.5 rounded-xl text-white font-medium shadow-lg shadow-red-900/20"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {apps.map((app) => (
            <div
              key={app.name}
              onClick={() => navigate(app.path)}
              className="group relative bg-[#1E293B] hover:bg-[#253249] rounded-2xl p-7 border border-slate-700 hover:border-slate-500 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 flex flex-col justify-between"
            >


              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${app.color}`}>
                  {app.icon}
                </div>
                <h2 className="ml-3 text-white text-2xl font-bold group-hover:text-blue-400 transition-colors">
                  {app.name}
                </h2>

              </div>
              <div className="w-auto absolute right-3 top-3">
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                  Active {loading ? "..." : app.statValue}
                </span>
              </div>

              {/* <div>
                <div className="flex justify-between items-end">
                  <div className="flex">
                    <p className="text-slate-400 text-xs font-semibold">
                      {app.statLabel} :
                    </p>
                    <p className="text-white text-sm font-bold ml-2 -mt-0.5">
                      {loading ? "..." : app.statValue}
                    </p>
                  </div>
                </div>
              </div> */}
            </div>
          ))}
        </div>


        <div className="text-white rounded-lg shadow-sm items-center justify-center mt-10">
                <h2 className="text-2xl font-bold text-center mb-4">Application Links</h2>
               <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                    {cards.map((card, index) => (
                        <a   key={index} href={card.link} target="_blank" rel="noopener noreferrer">
                          <div className="group relative bg-[#1E293B] hover:bg-[#253249] rounded-2xl p-7 border border-slate-700 hover:border-slate-500 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 flex flex-col justify-between">
 
  <h2 className="text-lg font-semibold">{card.title}</h2>
</div>
                        </a>
                    ))}
                </div>
            </div>

      </div>
    </div>
  );
}