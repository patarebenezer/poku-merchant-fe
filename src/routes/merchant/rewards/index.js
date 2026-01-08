/**
 * Earning Dashboard
 */

import React, { Component, Fragment } from "react";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";

import { Helmet } from "react-helmet";
// intl messages
import IntlMessages from "Util/IntlMessages";

// page title bar
import PageTitleBar from "Components/PageTitleBar/PageTitleBar";

// rct collapsible card
import RctCollapsibleCard from "Components/RctCollapsibleCard/RctCollapsibleCard";
import { dashboardService as service } from "../../../services/dashboard";

import Moment from "moment";

import {
  BurningCustomerStatsWidget,
  ActiveVoucherStatsWidget,
  VoucherStatusStatsWidget,
  AgeDistributionStatsWidget,
  PreferenceDistributionStatsWidget,
  PokuDailyPerformanceStatsWidget,
  AverageCustomerBurningStatsWidget,
  TierDistributionStatsWidget,
  GenderDistributionStatsWidget,
} from "Components/Widgets";

// widgets data
import {
  visitorsData,
  salesData,
  ordersData,
  topSellingProducts,
  trafficStatus,
} from "./data";
const dataAvg = [
  {
    id: "1",
    name: "Platinum",
    remaining: "300",
    point: "100",
  },
  {
    id: "2",
    name: "Gold",
    remaining: "200",
    point: "150",
  },
  {
    id: "3",
    name: "Silver",
    remaining: "100",
    point: "200",
  },
];

const dataPoint = [
  {
    id: "1",
    name: "HappyFresh",
    m1: "",
    m2: "",
    m3: "",
    total: "",
  },
  {
    id: "2",
    name: "BNI Point",
    m1: "",
    m2: "",
    m3: "",
    total: "",
  },
  {
    id: "3",
    name: "LinkAja",
    m1: "",
    m2: "",
    m3: "",
    total: "",
  },
];

export default class RewardsWidgets extends Component {
  constructor(props) {
    super(props);
    this.state = {
      total_customer: 0,
      total_voucher: 0,
      avg_earning_behavior: [],
      fromReportingDate: null,
      toReportingDate: null,
      months: [],
      filter: "",
    };
  }

  componentDidMount() {
    this.getReportingDate();
    this.getTotalCustomer();
    this.getActiveVoucher();
    this.getFilterForDownload();
  }

  getReportingDate() {
    service.getReportingDate().then((response) => {
      let dateFrom = response.data.data.min_date
        ? Moment(response.data.data.min_date).format("YYYY-MM-DD") + " 00:00:00"
        : null;
      let dateTo = response.data.data.min_date
        ? Moment(response.data.data.max_date).format("YYYY-MM-DD") + " 23:59:59"
        : null;
      this.setState({ fromReportingDate: dateFrom, toReportingDate: dateTo });
    });
  }

  getTotalCustomer() {
    service.getTotalCustomer("burning").then((response) => {
      this.setState({ total_customer: response.data.data.value });
    });
  }

  getActiveVoucher() {
    service.getActiveVoucher("burning").then((response) => {
      this.setState({
        total_voucher: +response.data.data.value.replace(",", ""),
      });
    });
  }

  getFilterForDownload() {
    service.getFilterForDownload("burninghistory").then((response) => {
      this.setState({ months: response.data.data });
    });
  }

  handleUpdate = (e) => {
    e.preventDefault();
    this.setState({ filter: e.target.value });
  };

  downloadData = () => {
    this.getDownloadVoucherPurchaseHistory();
  };

  getDownloadVoucherPurchaseHistory() {
    service
      .getDownloadVoucherPurchaseHistory(this.state.filter)
      .then((response) => {
        console.log("getDownloadVoucherPurchaseHistory", response.data.data);
        //   this.setState({voucherPurchase: response.data.data.filename})
        this.getDownloadFile(response.data.data, "VoucherPurchase");
      });
  }

  getDownloadFile = (items, type) => {
    console.log("itemnya", items);
    let row = [];
    if (Object.keys(items).length > 0) {
      items.forEach((element) => {
        row.push(element);
      });

      const replacer = (key, value) => (value === null ? "" : value);
      const header = Object.keys(row[0]);
      let csv = row.map((row) =>
        header
          .map((fieldName) => JSON.stringify(row[fieldName], replacer))
          .join(",")
      );
      csv.unshift(header.join(","));
      csv = csv.join("\r\n");
      var downloadLink = document.createElement("a");
      var blob = new Blob(["\ufeff", csv]);
      var url = URL.createObjectURL(blob);
      downloadLink.href = url;
      downloadLink.download =
        "poku-download-" + type + "-" + Moment().format("YYYY-MM-DD") + ".csv";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    } else {
      NotificationManager.warning("Empty data");
    }
  };

  render() {
    const { match } = this.props;
    return (
      <div className="ecom-dashboard-wrapper">
        <Helmet>
          <title>Rewards | Dashboard</title>
          <meta name="description" content="Reactify Ecommerce Dashboard" />
        </Helmet>
        <PageTitleBar
          title={"Rewards Dashboard"}
          match={match}
          fromDate={this.state.fromReportingDate}
          toDate={this.state.toReportingDate}
        />

        <h1>POKU OVERVIEW</h1>

        <div className="row">
          <AverageCustomerBurningStatsWidget />
        </div>

        <hr style={{ border: "1px solid blue" }}></hr>

        <h1>MERCHANT OVERVIEW</h1>

        <div className="row">
          <div className="col-sm-4 col-md-4 w-xs-half-block">
            <div className="dash-cards">
              <div className="lazy-up">
                <div className="card pt-30 mb-20">
                  <BurningCustomerStatsWidget
                    TotalCustomer={this.state.total_customer}
                    colorData="text-center text-danger"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-sm-4 col-md-4 w-xs-half-block">
            <div className="dash-cards">
              <div className="lazy-up">
                <div className="card pt-30 mb-20">
                  <ActiveVoucherStatsWidget
                    colorData="text-center text-warning"
                    TotalVoucher={this.state.total_voucher}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-4 col-md-4 w-xs-half-block">
            <VoucherStatusStatsWidget />
          </div>
        </div>

        <div className="row">
          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard heading="Gender Distribution" fullBlock>
              <div className="dash-cards">
                <div className="lazy-up">
                  <div className="card pt-30 mb-20">
                    <GenderDistributionStatsWidget />
                  </div>
                </div>
              </div>
            </RctCollapsibleCard>
          </div>
          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard heading="Tier Distribution" fullBlock>
              <div className="dash-cards">
                <div className="lazy-up">
                  <div className="card pt-30 mb-20">
                    <TierDistributionStatsWidget />
                  </div>
                </div>
              </div>
            </RctCollapsibleCard>
          </div>
        </div>

        <div className="row">
          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard heading="Preference Distribution" fullBlock>
              <div className="dash-cards">
                <div className="lazy-up">
                  <div className="card pt-30 mb-20">
                    <PreferenceDistributionStatsWidget
                      chartData={trafficStatus}
                    />
                  </div>
                </div>
              </div>
            </RctCollapsibleCard>
          </div>
          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard heading="Age Distribution" fullBlock>
              <div className="dash-cards">
                <div className="lazy-up">
                  <div className="card pt-30 mb-20">
                    <AgeDistributionStatsWidget chartData={trafficStatus} />
                  </div>
                </div>
              </div>
            </RctCollapsibleCard>
          </div>
        </div>

        <PokuDailyPerformanceStatsWidget chartData="user_point" />

        <div className="row">
          <div className="col-sm-12 col-md-12 w-xs-half-block">
            <RctCollapsibleCard
              heading="Download Voucher Purchase History"
              headingCustomClasses={"padding-bottom-25"}
              fullBlock
            >
              <div className="sub-lvl-heading">
                <i>Choose time filter to download</i>
              </div>
              <div className="dash-cards">
                <div className="lazy-up">
                  <div className="card pt-30 mb-20">
                    <div className="row">
                      <div className="col-sm-12 col-md-12 col-xl-4">
                        <select
                          onChange={(e) => this.handleUpdate(e)}
                          value={this.state.value}
                        >
                          <option value="">Time Filter</option>
                          {this.state.months.map((row, index) => {
                            return (
                              <option key={index} value={row.month_no}>
                                {row.month_name}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                      <div className="col-sm-12 col-md-12 col-xl-8">
                        <button onClick={this.downloadData}>
                          Download CSV
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RctCollapsibleCard>
          </div>
        </div>
      </div>
    );
  }
}
