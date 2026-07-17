import React, { useEffect, useState } from "react";

export default function Table({ columns, data }) {
  const [visibleCount, setVisibleCount] = useState(20);

  useEffect(() => {
    setVisibleCount(20);
  }, [data]);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;

    if (
      scrollTop + clientHeight >= scrollHeight - 20 &&
      visibleCount < data.length
    ) {
      setVisibleCount((prev) => Math.min(prev + 20, data.length));
    }
  };

  return (
    <div
      className="overflow-y-auto overflow-x-auto rounded-xl border border-slate-700"
      style={{ maxHeight: "60vh" }}
      onScroll={handleScroll}
    >
      <table className="w-full">
        <thead className="sticky top-0 bg-[#1E293B] text-gray-400 uppercase text-xs z-10">
          <tr>
            {columns.map((column) => (
              <th
                key={column.accessor}
                className="px-6 py-4 text-left font-semibold"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="bg-[#111827] divide-y divide-slate-700">
          {data.slice(0, visibleCount).map((row, index) => (
            <tr
              key={index}
              className="hover:bg-[#1E293B] transition"
            >
              {columns.map((column) => (
                <td
                  key={column.accessor}
                  className="px-6 py-4 text-sm text-gray-300"
                >
                  {column.render
                    ? column.render(row)
                    : row[column.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {visibleCount < data.length && (
        <div className="p-4 text-center text-slate-400 text-sm">
          Scroll to load more...
        </div>
      )}
    </div>
  );
}