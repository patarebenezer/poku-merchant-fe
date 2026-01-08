import React, { Component } from "react";
import { Bar, Line } from "react-chartjs-2";
import { dashboardService as service } from "../../services/dashboard";
import ChartConfig from "Constants/chart-config";
import RctCollapsibleCard from "Components/RctCollapsibleCard/RctCollapsibleCard";
import moment from "moment";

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
        },
      },
    ],
  },
};

export default class PokuDailyPerformanceStats extends Component {
  constructor(props) {
    super(props);
    this.state = {
      weeks: [],
      users: [],
      points: [],
      active_users: [],
      startDate: "",
      endDate: "",
      startEnd: "",
    };
    this.handleUpdate = this.handleUpdate.bind(this);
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
      params = "coalition";
    }
    this.getFilterWeek();
    this.getDailyUserTraffic(params, "");
    this.getDailyPointTraffic(params, "");
    this.getDailyActiveUsers("");
    this.getDefaultFilterWeek();
  }

  handleUpdate = (e) => {
    // console.log("handleUpdate", e.target.value);
    e.preventDefault();
    const idx = e.target.selectedIndex;
    const option = e.target.querySelectorAll("option")[idx];
    const startEnd = option.getAttribute("data-date");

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
      params = "coalition";
    }
    // console.log("option date", startEnd);
    this.setState({ startEnd: startEnd });
    this.getDailyUserTraffic(params, e.target.value);
    this.getDailyPointTraffic(params, e.target.value);
    this.getDailyActiveUsers(e.target.value);
  };

  getFilterWeek() {
    service.getFilterWeek().then((response) => {
      // console.log("getFilterWeek", response.data.data);
      this.setState({ weeks: response.data.data });
    });
  }

  getDefaultFilterWeek() {
    service.getDefaultFilterWeek().then((response) => {
      // console.log("getDefaultFilterWeek", response.data.data);
      this.setState({
        startDate: response.data.data.minDate,
        endDate: response.data.data.maxDate,
      });
    });
  }

  getDailyActiveUsers(filter) {
    service.getDailyActiveUsers(filter).then((response) => {
      var labels = [];
      var dataChart = [];
      var dataArray = [];
      response.data.data.map(function (item) {
        labels.push(moment(item.date).format("LL"));
        item.detail.map(function (detail) {
          dataArray.push({
            date: item.date,
            label: detail.label,
            value: detail.value2,
          });
        });
      });
      let groupByData = dataArray
        .map((item) => item.label)
        .filter((item, i, ar) => ar.indexOf(item) === i)
        .sort((a, b) => a - b)
        .map((item) => {
          let new_list = dataArray
            .filter((itm) => itm.label == item)
            .map((itm) => itm.value);
          return { label: item, value: new_list };
        });
      // console.log("groupByData DataDailyActiveUsers", groupByData);
      groupByData.map(function (item) {
        let color;
        if (item.label == "Existing User") {
          color = ChartConfig.color.primary;
        } else if (item.label == "New User") {
          color = ChartConfig.color.danger;
        } else if (item.label == "Active User") {
          color = ChartConfig.color.success;
        }
        dataChart.push({
          label: item.label,
          backgroundColor: "rgba(255,255,255,0.4)",
          borderWidth: 2,
          borderColor: color,
          hoverBackgroundColor: "rgba(144,97,255,0.4)",
          hoverBorderColor: "rgba(144,97,255,0.4)",
          data: item.value,
        });
      });
      const DataDailyActiveUsers = { labels: labels, datasets: dataChart };
      this.setState({ active_users: DataDailyActiveUsers });
    });
  }

  getDailyUserTraffic(distribution, filter) {
    service.getDailyUserTraffic(distribution, filter).then((response) => {
      var labels = [];
      var dataChart = [];
      var dataArray = [];
      response.data.data.map(function (item) {
        const dateFormat = moment(item.date).format("LL");
        labels.push(dateFormat);
        item.detail.map(function (detail) {
          dataArray.push({
            date: item.date,
            label: detail.label,
            value: detail.value2,
          });
        });
      });
      let groupByData = dataArray
        .map((item) => item.label)
        .filter((item, i, ar) => ar.indexOf(item) === i)
        .sort((a, b) => a - b)
        .map((item) => {
          let new_list = dataArray
            .filter((itm) => itm.label == item)
            .map((itm) => itm.value);
          return { label: item, value: new_list };
        });
      // console.log("groupByData DataDailyUser", groupByData);
      groupByData.map(function (item, i) {
        let color;
        if (i == 0) {
          color = ChartConfig.color.danger;
        } else if (i == 1) {
          color = ChartConfig.color.warning;
        } else if (i == 2) {
          color = ChartConfig.color.primary;
        }
        dataChart.push({
          label: item.label,
          backgroundColor: "rgba(255,255,255,0.4)",
          borderWidth: 2,
          borderColor: color,
          hoverBackgroundColor: "rgba(144,97,255,0.4)",
          hoverBorderColor: "rgba(144,97,255,0.4)",
          data: item.value,
        });
      });
      const DataDailyUser = { labels: labels, datasets: dataChart };
      this.setState({ users: DataDailyUser });
    });
  }

  getDailyPointTraffic(distribution, filter) {
    service.getDailyPointTraffic(distribution, filter).then((response) => {
      var labels = [];
      var dataChart = [];
      var dataArray = [];
      response.data.data.map(function (item) {
        const dateFormat = moment(item.date).format("LL");
        labels.push(dateFormat);
        item.detail.map(function (detail) {
          dataArray.push({
            date: item.date,
            label: detail.label,
            value: detail.value2,
          });
        });
      });
      let groupByData = dataArray
        .map((item) => item.label)
        .filter((item, i, ar) => ar.indexOf(item) === i)
        .sort((a, b) => a - b)
        .map((item) => {
          let new_list = dataArray
            .filter((itm) => itm.label == item)
            .map((itm) => itm.value);
          return { label: item, value: new_list };
        });
      // console.log("groupByData DataDailyPoint", groupByData);
      groupByData.map(function (item) {
        let color;
        if (item.label == "LinkAja" || item.label === 'Burning') {
          color = ChartConfig.color.danger;
        } else if (item.label == "Telkomsel POIN" || item.label === "Coalition") {
          color = ChartConfig.color.warning;
        } else if (item.label == "Earning") {
          color = ChartConfig.color.primary;
        }
        dataChart.push({
          label: item.label,
          backgroundColor: "rgba(255,255,255,0.4)",
          borderWidth: 2,
          borderColor: color,
          hoverBackgroundColor: "rgba(144,97,255,0.4)",
          hoverBorderColor: "rgba(144,97,255,0.4)",
          data: item.value,
        });
      });
      const DataDailyPoint = { labels: labels, datasets: dataChart };
      this.setState({ points: DataDailyPoint });
    });
  }

  render() {
    return (
      <>
        <div className="row">
          <div className="col-sm-12 col-md-12 w-xs-half-block">
            <div className="dash-cards">
              <div className="lazy-up">
                <div className="row">
                  <div className="col-sm-12 col-md-12 col-xl-8">
                    <h3>POKU Daily Performance</h3>
                    <p>
                      Date :{" "}
                      {this.state.startEnd
                        ? this.state.startEnd
                        : `${this.state.startDate} - ${this.state.endDate}`}{" "}
                    </p>
                  </div>
                  <div
                    className="col-sm-12 col-md-12 col-xl-4"
                    style={{ height: "20px", paddingTop: "10px" }}
                  >
                    <select
                      onChange={(e) => this.handleUpdate(e)}
                      value={this.state.value}
                    >
                      <option value="">Filter</option>
                      {this.state.weeks.map((row, index) => {
                        return (
                          <option
                            key={index}
                            data-date={row.filter}
                            value={row.item2}
                          >
                            {row.filter} | {row.item2}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {window.location.href.substring(
          window.location.href.lastIndexOf("/") + 1
        ) == "overview" && (
          <div className="row">
            <div className="col-sm-12 col-md-12 w-xs-half-block">
              <RctCollapsibleCard
                heading="Daily Active User"
                headingCustomClasses={"padding-bottom-25"}
                fullBlock
              >
                <div className="dash-cards">
                  <div className="lazy-up">
                    <div className="card pt-30 mb-20">
                      <div className="row">
                        <div className="col-sm-12 col-md-12 col-xl-12">
                          <Line height={100} data={this.state.active_users} options={options} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </RctCollapsibleCard>
            </div>
          </div>
        )}

        <div className="row">
          <div className="col-sm-12 col-md-12 w-xs-half-block">
            <RctCollapsibleCard
              heading="Daily  User Traffic"
              headingCustomClasses={"padding-bottom-25"}
              fullBlock
            >
              <div className="dash-cards">
                <div className="lazy-up">
                  <div className="card pt-30 mb-20">
                    <div className="row">
                      <div className="col-sm-12 col-md-12 col-xl-12">
                        <Line
                          height={100}
                          data={this.state.users}
                          options={options}
                        />
                        {/* <Line height={100} data={data} options={options} /> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RctCollapsibleCard>
          </div>
        </div>

        <div className="row">
          <div className="col-sm-12 col-md-12 w-xs-half-block">
            <RctCollapsibleCard
              heading="Daily Point Traffic"
              headingCustomClasses={"padding-bottom-25"}
              fullBlock
            >
              <div className="dash-cards">
                <div className="lazy-up">
                  <div className="card pt-30 mb-20">
                    <div className="row">
                      <div className="col-sm-12 col-md-12 col-xl-12">
                        <Line
                          height={100}
                          data={this.state.points}
                          options={options}
                        />
                        {/* <Line height={100} data={data} options={options} /> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RctCollapsibleCard>
          </div>
        </div>
      </>
    );
  }
}
