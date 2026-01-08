import React, { Component } from "react";
import { Bar } from "react-chartjs-2";
import ChartConfig from "Constants/chart-config";
import { dashboardService as service } from "../../services/dashboard";

const options = {
  legend: {
    labels: {
      fontColor: ChartConfig.legendFontColor,
    },
  },
  scales: {
    xAxes: [
      {
        gridLines: {
          color: ChartConfig.chartGridColor,
        },
        ticks: {
          fontColor: ChartConfig.axesColor,
        },
      },
    ],
    yAxes: [
      {
        gridLines: {
          color: ChartConfig.chartGridColor,
        },
        ticks: {
          fontColor: ChartConfig.axesColor,
          beginAtZero: true,
          precision: 0,
        },
      },
    ],
  },
};

export default class PreferenceDistributionStatus extends Component {
  constructor(props) {
    super(props);
    this.state = {
      preferences: [],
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
    this.getPreferenceDistribution(params);
  }

  getPreferenceDistribution(params) {
    service.getPreferenceDistribution(params).then((response) => {
      var labels = [];
      var values = [];
      response.data.data.map(function (gender, index) {
        labels[index] = gender.label;
        values[index] = gender.count ?? gender.value;
      });
      const data = {
        labels: labels,
        datasets: [
          {
            label: "Preference Distribution",
            backgroundColor: ChartConfig.color.danger,
            borderColor: ChartConfig.color.danger,
            borderWidth: 1,
            hoverBackgroundColor: ChartConfig.color.danger,
            hoverBorderColor: ChartConfig.color.danger,
            data: values,
          },
        ],
      };

      console.log("DATAAA getPreferenceDistribution", data);

      this.setState({ preferences: data });
    });
  }

  render() {
    return (
      <div className="text-center">
        {/* <h2 className="text-muted mb-5">Preference Distribution</h2> */}
        {/* <Bar data={this.state.preferences} options={options} /> */}
        <Bar data={this.state?.preferences} options={options} />
      </div>
    );
  }
}
