/**
 * App Widgets
 */
import React from 'react';
import Loadable from 'react-loadable';
import PreloadWidget from 'Components/PreloadLayout/PreloadWidget';

const MyLoadingComponent = () => (
   <PreloadWidget />
)

const PointEarningStatsWidget = Loadable({
   loader: () => import("./PointEarningStatsWidget"),
   loading: MyLoadingComponent
})

const AvailableVouchersStatsWidget = Loadable({
   loader: () => import("./AvailableVouchersStatsWidget"),
   loading: MyLoadingComponent
})

const TotalCustomerStatsWidget = Loadable({
   loader: () => import("./TotalCustomerStatsWidget"),
   loading: MyLoadingComponent
})

const PointExchangeStatsWidget = Loadable({
   loader: () => import("./PointExchangeStatsWidget"),
   loading: MyLoadingComponent
})

const ActiveVoucherStatsWidget = Loadable({
   loader: () => import("./ActiveVoucherStatsWidget"),
   loading: MyLoadingComponent
})

const VoucherStatusStatsWidget = Loadable({
   loader: () => import("./VoucherStatusStatsWidget"),
   loading: MyLoadingComponent
})

const BurningCustomerStatsWidget = Loadable({
   loader: () => import("./BurningCustomerStatsWidget"),
   loading: MyLoadingComponent
})



const AgeDistributionStatsWidget = Loadable({
   loader: () => import("./AgeDistributionStatus"),
   loading: MyLoadingComponent
})

const PreferenceDistributionStatsWidget = Loadable({
   loader: () => import("./PreferenceDistributionStatus"),
   loading: MyLoadingComponent
})

const FavouriteVoucherStatsWidget = Loadable({
   loader: () => import("./FavouriteVoucherStatus"),
   loading: MyLoadingComponent
})

const PointIssueSummaryStatsWidget = Loadable({
   loader: () => import("./PointIssueSummaryStatus"),
   loading: MyLoadingComponent
})

const PokuPerformanceStatsWidget = Loadable({
   loader: () => import("./PokuPerformanceStatus"),
   loading: MyLoadingComponent
})

const VoucherCategoryStatsWidget = Loadable({
   loader: () => import("./VoucherCategoryStatus"),
   loading: MyLoadingComponent
})

const AverageCustomerBurningStatsWidget = Loadable({
   loader: () => import("./AverageCustomerBurningStatus"),
   loading: MyLoadingComponent
})

const AverageCustomerEarningStatsWidget = Loadable({
   loader: () => import("./AverageCustomerEarningStatus"),
   loading: MyLoadingComponent
})

const AverageBehaviorStatsWidget = Loadable({
   loader: () => import("./AverageBehaviorStatus"),
   loading: MyLoadingComponent
})

const CoalitionPerformanceSummaryStatsWidget = Loadable({
   loader: () => import("./CoalitionPerformanceSummaryStatus"),
   loading: MyLoadingComponent
})


const UserTrafficStatsWidget = Loadable({
   loader: () => import("./UserTrafficStatsWidget"),
   loading: MyLoadingComponent
})

const PointTrafficStatsWidget = Loadable({
   loader: () => import("./PointTrafficStatsWidget"),
   loading: MyLoadingComponent
})

const PokuDailyPerformanceStatsWidget = Loadable({
   loader: () => import("./PokuDailyPerformanceStatsWidget"),
   loading: MyLoadingComponent
})

const VoucherPerformanceStatsWidget = Loadable({
   loader: () => import("./VoucherPerformanceStatsWidget"),
   loading: MyLoadingComponent
})

const EarningCustomerStatsWidget = Loadable({
   loader: () => import("./EarningCustomerStatsWidget"),
   loading: MyLoadingComponent
})


const TierDistributionStatsWidget = Loadable({
   loader: () => import("./TierDistributionStatus"),
   loading: MyLoadingComponent
})

const GenderDistributionStatsWidget = Loadable({
   loader: () => import("./GenderDistributionStatus"),
   loading: MyLoadingComponent
})

const LineChart = Loadable({
   loader: () => import("./LineChart"),
   loading: MyLoadingComponent
})

export {
   GenderDistributionStatsWidget,
   TierDistributionStatsWidget,
   AgeDistributionStatsWidget,
   PreferenceDistributionStatsWidget,
   FavouriteVoucherStatsWidget,
   PointIssueSummaryStatsWidget,
   PokuPerformanceStatsWidget,
   VoucherCategoryStatsWidget,
   AverageCustomerBurningStatsWidget,
   AverageCustomerEarningStatsWidget,
   AverageBehaviorStatsWidget,
   CoalitionPerformanceSummaryStatsWidget,
   UserTrafficStatsWidget,
   PointTrafficStatsWidget,
   PokuDailyPerformanceStatsWidget,
   VoucherPerformanceStatsWidget,
   EarningCustomerStatsWidget,
   PointEarningStatsWidget,
   AvailableVouchersStatsWidget,
   TotalCustomerStatsWidget,
   PointExchangeStatsWidget,
   ActiveVoucherStatsWidget,
   VoucherStatusStatsWidget,
   BurningCustomerStatsWidget,
   LineChart,
}