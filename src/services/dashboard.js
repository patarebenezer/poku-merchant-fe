import axios from "axios";
import { auth } from "../firebase";

axios.interceptors.response.use(undefined, (err) => {
  if (err?.response?.status === 401) {
    auth
      .signOut()
      .then(() => {
        //
      })
      .finally(() => {
        localStorage.removeItem("user_id");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("expires_at");
        window.location.reload();
      });
  }

  return Promise.reject(err);
});

var config = {
  apiUrl: process.env.REACT_APP_API_URL,
};

export const dashboardService = {
  search,
  getPartner,
  getTotalCustomer,
  getAgeDistribution,
  getGenderDistribution,
  getTierDistribution,
  getPreferenceDistribution,
  getActiveAds,
  getActiveAdstraffic,
  getActiveVoucher,
  getActiveVoucherCategory,
  getPointRate,
  getAverageEarningBehavior,
  getAverageBurningBehavior,
  getAverageBehavior,
  getPointIssuedSummary,
  getDailyUserTraffic,
  getDailyPointTraffic,
  getDailyActiveUsers,
  getVoucherStatus,
  getFavouriteRedeemptionCategory,
  getAdsCustomerInfo,
  getCSDashboardProfile,
  getCSDashboardEarning,
  getCSDashboardBurning,
  getCSDashboardCoalition,
  getFilterWeek,
  getAllPointRate,
  getPokuPerformanceSummary,
  getCoalitionPerformanceSummary,
  getFeedback,
  getPointExchangedPerPartner,
  getBehaviorPerPartner,
  getFilterForDownload,
  getDownloadPurchaseExchangeHistory,
  getDownloadVoucherPurchaseHistory,
  getMerchantVoucherSummary,
  getDownloadFile,
  getDownloadEarningHistory,
  getDownloadRatingHistory,
  getTotalCustomerPerMerchant,
  getDownloadCustomerInformation,
  getDownloadAdsHistory,
  getDownloadAdsCustomerInfo,
  getVoucherPerformanceSummary,
  getReportingDate,
  getVoucherPartnerFilter,
  getVoucherPartnerUnassigned,
  getVoucherPartnerList,
  submitVoucherPartnerList,
  deleteVoucherPartnerList,
  getDownloadPointExchangeHistory,
  getDefaultFilterWeek,
  getPortalClient,
  getVoucherAssigned,
  getVoucherAssignedDetail,
  submitVoucherAssigned,
  updateVoucherAssigned,
};

function search(data) {
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "post",
      url: `${config.apiUrl}/search`,
      data: data,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getPartner() {
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/partnerewallet`,
      headers: {
        "Content-Type": "application/json",
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getTotalCustomer(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/totalcustomers/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      console.log("api success total", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}


function getAgeDistribution(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/agedistribution/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      console.log("api success age", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getGenderDistribution(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/genderdistribution/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      console.log("api success gender distribution", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getTierDistribution(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/tierdistribution/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      console.log("api success tier", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getPreferenceDistribution(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/preferencedistribution/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getActiveAds() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/activeads/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getActiveAdstraffic(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/activeadstraffic/${clientId}?ads_channel=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getActiveVoucher(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/activevouchers/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getActiveVoucherCategory() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/activevoucherscategory/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getPointRate(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/pointrate/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getAverageEarningBehavior(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/averageearningbehavior/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getAverageBurningBehavior(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/averageburningbehavior/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getAverageBehavior(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/averagebehavior/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getPointIssuedSummary(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/pointissuedsummary/${clientId}?distribution_type=${param}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDailyUserTraffic(distribution_type, filter_week) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/dailyusertraffic/${clientId}?distribution_type=${distribution_type}&filter_week=${filter_week}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDailyPointTraffic(distribution_type, filter_week) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/dailypointtraffic/${clientId}?distribution_type=${distribution_type}&filter_week=${filter_week}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDailyActiveUsers(filter_week) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/dailyactiveuser/${clientId}?filter_week=${filter_week}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getVoucherStatus(distribution_type) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/voucherstatus/${clientId}?distribution_type=${distribution_type}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getFavouriteRedeemptionCategory(param) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/favouriteredemptioncategory/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getAdsCustomerInfo() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/adscustomerinfo/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getCSDashboardProfile(cust_id, msisdn) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/csdashboardprofile/${clientId}?cust_id=${cust_id}&msidn=${msisdn}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getCSDashboardEarning(cust_id, msisdn) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/csdashboardearning/${clientId}?cust_id=${cust_id}&msidn=${msisdn}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getCSDashboardBurning(cust_id, msisdn) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/csdashboardburning/${clientId}?cust_id=${cust_id}&msidn=${msisdn}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getCSDashboardCoalition(cust_id, msisdn) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/csdashboardcoalition/${clientId}?cust_id=${cust_id}&msidn=${msisdn}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getFilterWeek() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/filterweek/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getAllPointRate(distribution_type) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/allpointrate/${clientId}?distribution_type=${distribution_type}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getPokuPerformanceSummary(distribution_type) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/pokuperformancesummary/${clientId}?distribution_type=${distribution_type}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getCoalitionPerformanceSummary() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/coalitionperformancesummary/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getFeedback() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/feedbackscore/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getPointExchangedPerPartner(distribution_type) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/pointexchangedperpartner/${clientId}?distribution_type=${distribution_type}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getBehaviorPerPartner() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/behaviorperpartner/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getFilterForDownload(filter_download_type) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/filterfordownload/${clientId}?filter_download_type=${filter_download_type}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadPurchaseExchangeHistory(filter_month) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadpurchaseexchangehistory/${clientId}?filter_month=${filter_month}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadVoucherPurchaseHistory(filter_month) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadvoucherpurchasehistory/${clientId}?filter_month=${filter_month}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getMerchantVoucherSummary() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/merchantvouchersummary/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadFile(filename) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadfile/${clientId}?filename=${filename}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadEarningHistory(filter_month) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadearninghistory/${clientId}?filter_month=${filter_month}&filter_partner=6`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadRatingHistory(filter_month) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadratinghistory/${clientId}?filter_month=${filter_month}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getTotalCustomerPerMerchant() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/totalcustomerpermerchant/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadCustomerInformation(distribution_type) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadcustomerinformation/${clientId}?distribution_type=${distribution_type}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadAdsHistory(filter_ads) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadadshistory/${clientId}?filter_ads=${filter_ads}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadAdsCustomerInfo(filter_ads) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadadscustomerinfo/${clientId}?filter_ads=${filter_ads}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getVoucherPerformanceSummary(filter_week) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/voucherperformancesummary/${clientId}?filter_week=${filter_week}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getReportingDate() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/reportingdate/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getVoucherPartnerFilter() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/voucherpartnerfilter/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getVoucherPartnerUnassigned() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/voucherpartnerunassigned/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getVoucherPartnerList() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/voucherpartnerlist/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function submitVoucherPartnerList(dataForm) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "post",
      url: `${config.apiUrl}/portal/submitvoucherpartner`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      data: dataForm,
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function deleteVoucherPartnerList(dataForm) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "put",
      url: `${config.apiUrl}/portal/deletevoucherpartner`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      data: dataForm,
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDownloadPointExchangeHistory(filter_month) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/downloadpointexchangehistory/${clientId}?filter_month=${filter_month}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getDefaultFilterWeek(filter_month) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portal/defaultfilterweek/${clientId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getPortalClient() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portalclient`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Client_id: clientId,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getVoucherAssigned() {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portalvoucheraccess`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Client_id: clientId,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function getVoucherAssignedDetail(voucherAccessId) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "get",
      url: `${config.apiUrl}/portalvoucheraccessdetail?voucherAccessId=${voucherAccessId}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Client_id: clientId,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function submitVoucherAssigned(payload) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "post",
      url: `${config.apiUrl}/portalvoucheraccess`,
      data: payload,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Client_id: clientId,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}

function updateVoucherAssigned(payload) {
  let clientId = JSON.parse(localStorage.getItem("dataUser")).client_id;
  let token = JSON.parse(localStorage.getItem("accessToken"));
  return axios
    .request({
      method: "put",
      url: `${config.apiUrl}/portalvoucheraccess`,
      data: payload,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        Client_id: clientId,
      },
    })
    .then((response) => {
      // console.log("api success", response);
      return response;
    })
    .catch((error) => {
      console.error("api failed", error);
      return error;
    });
}
