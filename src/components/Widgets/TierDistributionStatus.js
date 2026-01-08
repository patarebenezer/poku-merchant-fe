import React, { Component } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import ChartConfig, {
  tooltipStyle,
  tooltipTextStyle,
} from "Constants/chart-config";
import { dashboardService as service } from "../../services/dashboard";

const dataDummy = [
  { name: "Tier Distribution", Platinum: 10, Silver: 20, Gold: 30 },
];

class TierDistributionStats extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tiers: [],
      dataTiers: [],
      options: [],
    };
  }

  componentDidMount() {
    let params;
    if (
      window.location.href.substring(
        window.location.href.lastIndexOf("/") + 1
      ) == "overview"
    ) {
      params = "";
    } else if (
      window.location.href.substring(
        window.location.href.lastIndexOf("/") + 1
      ) == "rewards"
    ) {
      params = "burning";
    } else if (
      window.location.href.substring(
        window.location.href.lastIndexOf("/") + 1
      ) == "earning"
    ) {
      params = "earning";
    } else if (
      window.location.href.substring(
        window.location.href.lastIndexOf("/") + 1
      ) == "coalitions"
    ) {
      params = "coalition"
    }
    this.getTierDistribution(params);
  }

  getTierDistribution(params) {
    service.getTierDistribution(params).then((response) => {
      var silver = 0;
      var platinum = 0;
      var gold = 0;
      response?.data?.data?.map(function (tier) {
        if (tier.label == "SILVER") {
          silver = tier.count ?? tier.value;
        } else if (tier.label == "GOLD") {
          gold = tier.count ?? tier.value;
        } else if (tier.label == "PLATINUM") {
          platinum = tier.count ?? tier.value;
        }
      });
      const data = [
        {
          name: "Tier Distribution",
          Platinum: platinum,
          Silver: silver,
          Gold: gold,
        },
      ];
      this.setState({ dataTiers: data, tiers: response.data.data });
    });
  }
  render() {
    return (
      <div className="text-center">
        {/* <h2 className="text-muted mb-5">Tier Distribution</h2> */}
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={this.state?.dataTiers}>
            <XAxis dataKey="name" stroke={ChartConfig.axesColor} />
            <YAxis stroke={ChartConfig.axesColor} />
            <CartesianGrid
              vertical={false}
              stroke={ChartConfig.chartGridColor}
            />
            <Tooltip
              itemStyle={tooltipTextStyle}
              labelStyle={{ color: "#000" }}
              cursor={false}
              formatter={function (value, name) {
                return `${value} %`;
              }}
            />
            <Legend />
            <Bar
              dataKey="Silver"
              stackId="a"
              fill={ChartConfig.color.default}
              label={"Silver"}
            />
            <Bar
              dataKey="Gold"
              stackId="a"
              fill={ChartConfig.color.warning}
              label={"Gold"}
            />
            <Bar
              dataKey="Platinum"
              stackId="a"
              fill={ChartConfig.color.black}
              label={"Platinum"}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}

export default TierDistributionStats;
