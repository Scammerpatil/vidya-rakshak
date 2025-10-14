"use client";
import SectionTitle from "@/components/SectionTitle";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";
import { IconCancel, IconCheck, IconUsers } from "@tabler/icons-react";
import { useAuth } from "@/context/AuthContext";

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 320,
    presentToday: 275,
    absent: 45,
    avgAttendance: 86,
  });

  const [chartData, setChartData] = useState([
    { day: "Mon", attendance: 90 },
    { day: "Tue", attendance: 85 },
    { day: "Wed", attendance: 88 },
    { day: "Thu", attendance: 80 },
    { day: "Fri", attendance: 92 },
    { day: "Sat", attendance: 87 },
    { day: "Sun", attendance: 0 },
  ]);
  const statsData = [
    {
      title: "Total Students",
      value: stats.totalStudents,
      desc: "Registered in system",
      color: "text-primary",
      icon: IconUsers,
    },
    {
      title: "Present Today",
      value: stats.presentToday,
      desc: "Detected by facial recognition",
      color: "text-success",
      icon: IconCheck,
    },
    {
      title: "Absent",
      value: stats.absent,
      desc: "Not detected today",
      color: "text-error",
      icon: IconCancel,
    },
  ];
  return (
    <>
      <SectionTitle title="Admin Dashboard" />
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="stats shadow w-full bg-base-300 mb-6">
          {statsData.map((stat) => (
            <div className="stat" key={stat.title}>
              <div className="stat-figure text-3xl">
                <stat.icon className={stat.color} />
              </div>
              <div className="stat-title">{stat.title}</div>
              <div className={`stat-value ${stat.color}`}>{stat.value}</div>
              <div className="stat-desc">{stat.desc}</div>
            </div>
          ))}

          <div className="stat">
            <div className="stat-figure text-secondary">
              <div className="avatar avatar-online">
                <div className="w-16 rounded-full">
                  <img src={user?.profileImage} />
                </div>
              </div>
            </div>
            <div className="stat-value">{stats.avgAttendance}%</div>
            <div className="stat-title">Avg. Attendance</div>
            <div className="stat-desc text-secondary">Monthly average</div>
          </div>
        </div>
      </div>
      <div className="bg-base-300 shadow rounded-lg p-4 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg font-semibold mb-4 text-center uppercase">
          Weekly Attendance Overview
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="attendance"
              stroke="var(--color-accent)"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
