"use client";
import React from 'react';
import { ChartConfig } from '@/lib/types';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  ScatterChart, Scatter, ZAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#84cc16'];

const tooltipStyle = {
  backgroundColor: '#0d1f38',
  border: '1px solid rgba(59,130,246,0.2)',
  borderRadius: '10px',
  color: '#e2e8f0',
  fontSize: '12px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
};

const axisStyle = { fontSize: 11, fill: '#475569' };

export default function ChartRenderer({ chart }: { chart: ChartConfig }) {
  const data = chart.data || [];

  if (data.length === 0) {
    return <div className="text-slate-600 p-8 text-center text-sm italic">No data to display</div>;
  }

  const formatXAxis = (v: any) => {
    if (typeof v === 'string' && v.match(/^\d{4}-\d{2}-\d{2}/)) {
      const d = new Date(v);
      return `${d.toLocaleString('default', { month: 'short' })} ${d.getDate()}`;
    }
    if (typeof v === 'string' && v.match(/^\d{4}-\d{2}$/)) {
      const d = new Date(v + '-01');
      return `${d.toLocaleString('default', { month: 'short' })} ${d.getFullYear()}`;
    }
    return v;
  };

  const xKey = chart.x_axis || Object.keys(data[0])[0];
  const numericKeys = Object.keys(data[0]).filter(k => k !== xKey && typeof data[0][k] === 'number');

  const renderBody = () => {
    switch (chart.type.toLowerCase()) {
      case 'line':
      case 'trend':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.07)" vertical={false} />
              <XAxis dataKey={xKey} tick={axisStyle} tickFormatter={formatXAxis} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} labelFormatter={formatXAxis} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#64748b' }} iconType="circle" />
              {chart.y_axis
                ? <Line type="monotone" dataKey={chart.y_axis} stroke={COLORS[0]} strokeWidth={2.5} dot={{ r: 3, fill: COLORS[0] }} activeDot={{ r: 5 }} />
                : numericKeys.map((k, i) => <Line key={k} type="monotone" dataKey={k} stroke={COLORS[i % COLORS.length]} strokeWidth={2.5} dot={false} />)
              }
            </LineChart>
          </ResponsiveContainer>
        );

      case 'bar':
      case 'column':
      case 'comparison':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.07)" vertical={false} />
              <XAxis dataKey={xKey} tick={axisStyle} tickFormatter={formatXAxis} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'rgba(59,130,246,0.05)' }} contentStyle={tooltipStyle} labelFormatter={formatXAxis} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#64748b' }} iconType="circle" />
              {chart.y_axis
                ? <Bar dataKey={chart.y_axis} fill={COLORS[0]} radius={[4, 4, 0, 0]}
                    background={{ fill: 'rgba(59,130,246,0.03)', radius: 4 }} />
                : numericKeys.map((k, i) => <Bar key={k} dataKey={k} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]} />)
              }
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
      case 'composition':
      case 'distribution':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#64748b' }} iconType="circle" />
              <Pie
                data={data}
                cx="50%" cy="50%"
                labelLine={false}
                label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                innerRadius={40}
                dataKey={chart.y_axis || Object.keys(data[0])[1] || Object.keys(data[0])[0]}
                nameKey={xKey}
                paddingAngle={2}
              >
                {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="transparent" />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        );

      case 'histogram':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }} barCategoryGap={1}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.07)" vertical={false} />
              <XAxis dataKey={xKey} tick={axisStyle} tickFormatter={formatXAxis} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'rgba(59,130,246,0.05)' }} contentStyle={tooltipStyle} />
              <Bar dataKey={chart.y_axis || Object.keys(data[0])[1]} fill={COLORS[4]} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'heatmap':
      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height={280}>
            <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.07)" />
              <XAxis type="category" dataKey={xKey} tick={axisStyle} tickFormatter={formatXAxis} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey={Object.keys(data[0])[1]} tick={axisStyle} axisLine={false} tickLine={false} />
              <ZAxis type="number" dataKey={chart.y_axis || Object.keys(data[0])[2] || Object.keys(data[0])[1]} range={[50, 400]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Scatter data={data} fill={COLORS[0]} />
            </ScatterChart>
          </ResponsiveContainer>
        );

      case 'table':
      default:
        const headers = Object.keys(data[0]);
        return (
          <div className="overflow-x-auto w-full max-h-[380px]">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0" style={{ background: 'rgba(10,22,40,0.95)' }}>
                <tr>
                  {headers.map((h, i) => (
                    <th key={i} className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-blue-400/70 border-b border-blue-500/10">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={i} className="border-b border-blue-500/5 hover:bg-blue-500/5 transition-colors">
                    {headers.map((h, j) => (
                      <td key={j} className="px-4 py-2.5 text-xs text-slate-400 truncate max-w-[150px]">{row[h]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
    }
  };

  return (
    <div className="w-full flex flex-col h-full">
      <div className="px-5 pt-4 pb-2 flex justify-between items-start border-b border-blue-500/8">
        <div>
          <h3 className="text-sm font-semibold text-slate-200">{chart.title}</h3>
          {chart.description && <p className="text-xs text-slate-600 mt-0.5">{chart.description}</p>}
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full border border-blue-500/15 text-blue-400/60 uppercase tracking-wider font-mono">
          {chart.type}
        </span>
      </div>
      <div className="p-4 flex-1 chart-dark">
        {renderBody()}
      </div>
    </div>
  );
}
