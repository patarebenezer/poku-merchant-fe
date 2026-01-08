import React, { Component, Fragment } from "react";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import CountUp from "react-countup";
import { dashboardService as service } from "../../services/dashboard";
// intl messages
import IntlMessages from "Util/IntlMessages";
import RctCollapsibleCard from "Components/RctCollapsibleCard/RctCollapsibleCard";

// rct card box
import { RctCardContent } from "Components/RctCard";

export default class VoucherStatusStats extends Component {
  constructor(props) {
    super(props);
    this.state = {
      vouchers: [],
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
    this.getVoucherStatus(params);
  }

  getVoucherStatus() {
    service.getVoucherStatus("burning").then((response) => {
      this.setState({ vouchers: response.data.data });
    });
  }

  render() {
    return (
      <RctCollapsibleCard
        heading="Voucher Status"
        headingCustomClasses="text-center"
        fullBlock
      >
        <div className="dash-cards">
          <div className="lazy-up">
            <div className="card pt-30 mb-20">
              <div className="table-responsive">
                <Table>
                  <TableBody>
                    <Fragment>
                      {this.state.vouchers.map((data, index) => {
                        return (
                          <TableRow key={index}>
                            <TableCell>{data.status}</TableCell>
                            <TableCell align="right">{data.count}</TableCell>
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
    );
  }
}
