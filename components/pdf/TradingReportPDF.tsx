"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Svg,
  Path,
  Rect,
  Circle,
} from "@react-pdf/renderer";
import { PdfTradeEntry } from "@/types/trade";
import React from "react";

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b"];
const WIN_COLOR = "#22c55e";
const LOSS_COLOR = "#ef4444";

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 10,
    backgroundColor: "#ffffff",
    color: "#000",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 11,
    marginBottom: 8,
    color: "#555",
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 6,
  },
  absText: {
    position: "absolute",
    fontSize: 7,
    color: "#000",
  },
});

interface Props {
  balanceHistory: number[];
  topPairs: { pair: string; count: number }[];
  trades: PdfTradeEntry[];
}

export function TradingReportPDF({ balanceHistory, topPairs, trades }: Props) {
  const total = topPairs.reduce((s, p) => s + p.count, 0);

  const piePaths = (() => {
    let startAngle = 0;
    return topPairs.map((p, i) => {
      const angle = (p.count / total) * Math.PI * 2;
      const endAngle = startAngle + angle;
      const largeArc = angle > Math.PI ? 1 : 0;

      const x1 = 100 + 80 * Math.cos(startAngle);
      const y1 = 100 + 80 * Math.sin(startAngle);
      const x2 = 100 + 80 * Math.cos(endAngle);
      const y2 = 100 + 80 * Math.sin(endAngle);

      const d = `
        M 100 100
        L ${x1} ${y1}
        A 80 80 0 ${largeArc} 1 ${x2} ${y2}
        Z
      `;
      startAngle = endAngle;
      return { d, color: COLORS[i] };
    });
  })();

  const maxBalance = Math.max(...balanceHistory, 1);

  const pairStats = topPairs.map((p) => {
    const t = trades.filter((t) => t.pair === p.pair);
    return {
      pair: p.pair,
      wins: t.filter((x) => x.amount >= 0).length,
      losses: t.filter((x) => x.amount < 0).length,
    };
  });
  const maxCount = Math.max(...pairStats.map((b) => Math.max(b.wins, b.losses)), 1);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Trading Performance Report</Text>
        <Text style={styles.subtitle}>
          Automatically generated trading statistics
        </Text>

        {/* ========== PIE CHART ========== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top 3 Trading Pairs</Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Svg width={180} height={180}>
              {piePaths.map((p, i) => (
                <Path key={i} d={p.d} fill={p.color} />
              ))}
              <Circle cx={100} cy={100} r={35} fill="#fff" />
            </Svg>
            <View style={{ marginLeft: 24, justifyContent: "center" }}>
              {topPairs.map((p, i) => (
                <View
                  key={p.pair}
                  style={{ flexDirection: "row", marginBottom: 4 }}
                >
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      backgroundColor: COLORS[i],
                      marginRight: 6,
                    }}
                  />
                  <Text>{p.pair} — {p.count} trades</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* ========== BALANCE LINE + WIN/LOSS BARS ========== */}
        <View style={{ flexDirection: "row" }}>
          {/* BALANCE CHART - LEFT */}
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Balance Over Time</Text>
            <View style={{ position: "relative" }}>
              <Svg width={240} height={180}>
                {balanceHistory.map((b, i) => {
                  const height = (b / maxBalance) * 120;
                  return (
                    <Rect
                      key={i}
                      x={30 + i * 25}
                      y={160 - height}
                      width={16}
                      height={height}
                      fill="#3b82f6"
                    />
                  );
                })}
                {balanceHistory.map((b, i) => {
                  if (i === 0) return null;
                  const x1 = 38 + (i - 1) * 25;
                  const y1 = 160 - (balanceHistory[i - 1] / maxBalance) * 120;
                  const x2 = 38 + i * 25;
                  const y2 = 160 - (b / maxBalance) * 120;
                  return (
                    <Path
                      key={i}
                      d={`M ${x1} ${y1} L ${x2} ${y2}`}
                      stroke="#22c55e"
                      strokeWidth={1.7}
                    />
                  );
                })}
              </Svg>

              {balanceHistory.map((b, i) => {
                const x = 38 + i * 25;
                const y = 160 - (b / maxBalance) * 120;
                return (
                  <Text
                    key={i}
                    style={[
                      styles.absText,
                      { left: x - 8, top: y - 12 },
                    ]}
                  >
                    {b}
                  </Text>
                );
              })}
            </View>
          </View>

          {/* WIN/LOSS BARS - RIGHT */}
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Wins vs Losses by Pair</Text>
            <View style={{ position: "relative" }}>
              <Svg width={240} height={180}>
                {pairStats.map((b, i) => {
                  const winsH = (b.wins / maxCount) * 110;
                  const lossH = (b.losses / maxCount) * 110;
                  const baseX = 30 + i * 60;
                  return (
                    <React.Fragment key={i}>
                      {/* WIN BAR (GREEN) */}
                      <Rect
                        x={baseX}
                        y={150 - winsH}
                        width={20}
                        height={Math.max(winsH, 1)} 
                        fill={WIN_COLOR}
                      />

                      {/* LOSS BAR (RED) */}
                      <Rect
                        x={baseX + 22}
                        y={150 - lossH}
                        width={20}
                        height={Math.max(lossH, 1)} 
                        fill={LOSS_COLOR}
                      />
                    </React.Fragment>
                  );
                })}
              </Svg>

              {pairStats.map((b, i) => (
                <Text
                  key={i}
                  style={[
                    styles.absText,
                    { left: 30 + i * 60 + 6, top: 155 },
                  ]}
                >
                  {b.pair}
                </Text>
              ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
