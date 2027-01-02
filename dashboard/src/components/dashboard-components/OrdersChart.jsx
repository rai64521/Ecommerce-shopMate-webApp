// import { useSelector } from "react-redux";
// import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";

// const OrdersChart = () => {
//   const { orderStatusCounts } = useSelector((state) => state.admin);

//   const statusColors = {
//     Processing: "#facc15", // yellow
//     Shipped: "#3b82f6", // blue
//     Delivered: "#22c55e", // green
//     Cancelled: "#ef4444", // red
//   };
//   const orderStatusData = Object.keys(orderStatusCounts).map((status) => ({
//     status,
//     count: parseInt(orderStatusCounts[status]),
//   }));

//   return (
//     <>
//       <div className="bg-white p-4 rounded-xl shadow-md">
//         <h3 className="font-semibold mb-2">Order Status</h3>
//         <ResponsiveContainer width="100%" height={200}>
//           <PieChart>
//             <Pie
//               data={orderStatusData}
//               dataKey="count"
//               nameKey="status"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               label
//             >
//               {orderStatusData.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={statusColors[entry.status] || "#ccc"} // fallback color
//                 />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>
//     </>
//   );
// };

// export default OrdersChart;






import { useSelector } from "react-redux";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";

const OrdersChart = () => {
  const orderStatusCounts = useSelector(
    (state) => state.admin.orderStatusCounts || {}
  );

  const statusColors = {
    Processing: "#facc15",
    Shipped: "#3b82f6",
    Delivered: "#22c55e",
    Cancelled: "#ef4444",
  };

  const orderStatusData = Object.entries(orderStatusCounts)
    .map(([status, count]) => ({
      status,
      count: Number(count) || 0,
    }))
    .filter((item) => item.count > 0);

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <h3 className="font-semibold mb-2">Order Status</h3>

      {orderStatusData.length > 0 ? (
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={orderStatusData}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={70}
              label
            >
              {orderStatusData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={statusColors[entry.status] || "#ccc"}
                />
              ))}
            </Pie>

            <Tooltip />
            {/* <Legend /> */}
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-[200px] flex items-center justify-center text-gray-500">
          No order status data available
        </div>
      )}
    </div>
  );
};

export default OrdersChart;
