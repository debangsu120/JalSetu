import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, MapPin, Calendar } from "lucide-react";

export default function DataVisualization({ data = [] }) {
  const [selectedState, setSelectedState] = useState("");

  if (!data || data.length === 0) {
    return (
      <div className="p-4 bg-white/5 rounded-xl border border-white/10">
        <p className="text-gray-400 text-sm">No groundwater data available</p>
      </div>
    );
  }

  const states = [...new Set(data.map(item => item.state))];
  const filteredData = selectedState ? data.filter(item => item.state === selectedState) : data;

  const averageLevel = filteredData.reduce((sum, item) => sum + (item.level_m || 0), 0) / filteredData.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm"
    >
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={16} className="text-cyan-400" />
        <h3 className="text-white font-medium">Groundwater Data</h3>
      </div>

      {/* State Filter */}
      <div className="mb-4">
        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-400/40"
        >
          <option value="">All States</option>
          {states.map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>

      {/* Average Level */}
      <div className="mb-4 p-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-400/20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
          <span className="text-cyan-300 text-sm font-medium">
            Average Level: {averageLevel.toFixed(1)}m
          </span>
        </div>
      </div>

      {/* Data Points */}
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {filteredData.slice(0, 10).map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-2 bg-white/5 rounded-lg border border-white/5"
          >
            <div className="flex items-center gap-2">
              <MapPin size={12} className="text-gray-400" />
              <span className="text-white text-sm">{item.district}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-cyan-300 text-sm font-medium">{item.level_m}m</span>
              <Calendar size={10} className="text-gray-400" />
              <span className="text-gray-400 text-xs">{item.updated_at}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredData.length > 10 && (
        <p className="text-gray-400 text-xs mt-2 text-center">
          Showing 10 of {filteredData.length} records
        </p>
      )}
    </motion.div>
  );
}
