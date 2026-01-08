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
import { dashboardService as service } from "../../services/dashboard";
import Moment from "moment";

export default class AverageCustomerBurningStatus extends Component {
  constructor(props) {
    super(props);
    this.state = {
      avgs: [],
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
      params = "coalition";
    }
    this.getAverageBurningBehavior(params);
  }

  getAverageBurningBehavior(distribution) {
    service.getAverageBurningBehavior(distribution).then((response) => {
      this.setState({ avgs: response.data.data });
    });
  }

  render() {
    return (
      <div className="col-sm-12 col-md-6 w-xs-half-block">
        <RctCollapsibleCard
          heading="Average Burning Behaviour – Platform wide​"
          fullBlock
        >
          <div className="dash-cards">
            <div className="lazy-up">
              <div className="card pt-30 mb-20">
                <div className="table-responsive">
                  <Table>
                    <TableHead>
                      <TableRow hover>
                        <TableCell>Tier</TableCell>
                        <TableCell align="right">Remaining Points</TableCell>
                        <TableCell align="right">
                          Point Burn Per Transactions
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <Fragment>
                        {this.state.avgs.map((row, index) => {
                          return (
                            <TableRow hover key={index}>
                              <TableCell>{row.tier}</TableCell>
                              <TableCell align="right">
                                {row.avg_remaining_pts}
                              </TableCell>
                              <TableCell align="right">
                                {row.avg_burn_per_trx}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </Fragment>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        </RctCollapsibleCard>
      </div>
    );
  }
}
