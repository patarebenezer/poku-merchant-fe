/**
 * Support Request
 */
import React, { Component } from "react";
import { Badge } from "reactstrap";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import { Doughnut } from "react-chartjs-2";
import ChartConfig from "Constants/chart-config";

import { dashboardService as service } from "../../services/dashboard";

const options = {
  legend: {
    display: true,
    position: "bottom",
    labels: {
      fontColor: ChartConfig.legendFontColor,
    },
  },
  cutoutPercentage: 50,
};

export default class GenderDistributionStats extends Component {
  constructor(props) {
    super(props);
    this.state = {
      genders: [],
      data: [],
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
    this.getGenderDistribution(params);
  }

  getGenderDistribution(params) {
    service.getGenderDistribution(params).then((response) => {
      var labels = [];
      var values = [];
      var colorByGender = {
        Male: ChartConfig.color.primary,
        Female: ChartConfig.color.danger,
        "N/A": ChartConfig.color.warning,
      };
      response.data.data.map(function (gender, index) {
        labels[index] = gender.label;
        values[index] = gender.value;
      });
      const data = {
        labels: labels,
        datasets: [
          {
            data: values,
            backgroundColor: labels.map((l) => colorByGender[l]),
          },
        ],
      };
      this.setState({ data: data, genders: response.data.data });
    });
  }

  render() {
    return (
      <div className="p-40 display-n">
        <div className="row">
          <div className="text-center py-10">
            {/* <h2 className="text-muted mb-5">Gender Distribution</h2> */}
            <Doughnut data={this.state?.data} options={options} height={200} />
            {/* {this.state.genders != '' ?
                            <Doughnut data={this.state.data} options={options} height={200} />
                            : (
                                <h3><Badge color="danger">No Data</Badge></h3>
                            )} */}
          </div>
          <List className="list-unstyled p-0">
            {this.state.genders.map(function (gender, index) {
              if (gender.label == "Male") {
                return (
                  <>
                    <ListItem
                      key={index}
                      className="px-15 py-0 d-flex justify-content-between align-content-center"
                    >
                      <h1>
                        <Badge color="primary" className="py-8">
                          <i className="zmdi zmdi-male-alt"></i>
                        </Badge>{" "}
                        <span className="text-primary">{gender.value}</span>
                      </h1>
                    </ListItem>
                  </>
                );
              } else if (gender.label == "Female") {
                return (
                  <>
                    <ListItem
                      key={index}
                      className="px-15 py-0 d-flex justify-content-between align-content-center"
                    >
                      <h1>
                        <Badge color="danger" className="py-8">
                          <i className="zmdi zmdi-female"></i>
                        </Badge>{" "}
                        <span className="text-danger">{gender.value}</span>
                      </h1>
                    </ListItem>
                  </>
                );
              } else if (gender.label == "N/A") {
                return (
                  <>
                    <ListItem
                      key={index}
                      className="px-15 py-0 d-flex justify-content-between align-content-center"
                    >
                      <h1>
                        <Badge color="warning" className="py-8">
                          N/A
                        </Badge>{" "}
                        <span className="text-warning">{gender.value}</span>
                      </h1>
                    </ListItem>
                  </>
                );
              }
            })}
          </List>
        </div>
      </div>
    );
  }
}
