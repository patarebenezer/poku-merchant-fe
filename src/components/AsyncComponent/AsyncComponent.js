/**
 * AsyncComponent
 * Code Splitting Component / Server Side Rendering
 */
import React from 'react';
import Loadable from 'react-loadable';

// rct page loader
import RctPageLoader from 'Components/RctPageLoader/RctPageLoader';


// earning merchant dashboard
const AsyncMerchantEarningComponent = Loadable({
   loader: () => import("Routes/merchant/earning"),
   loading: () => <RctPageLoader />,
});

// rewards merchant dashboard
const AsyncMerchantRewardsComponent = Loadable({
   loader: () => import("Routes/merchant/rewards"),
   loading: () => <RctPageLoader />,
});

// colaitions merchant dashboard
const AsyncMerchantCoalitionsComponent = Loadable({
   loader: () => import("Routes/merchant/coalitions"),
   loading: () => <RctPageLoader />,
});

// ads merchant dashboard
const AsyncMerchantAdsComponent = Loadable({
   loader: () => import("Routes/merchant/ads"),
   loading: () => <RctPageLoader />,
});


// home merchant dashboard
const AsyncMerchantHomeComponent = Loadable({
   loader: () => import("Routes/merchant/home"),
   loading: () => <RctPageLoader />,
});

// home merchant
const AsyncMerchantDownloadComponent = Loadable({
   loader: () => import("Routes/merchant/download"),
   loading: () => <RctPageLoader />,
});


// overview merchant dashboard
const AsyncMerchantOverviewComponent = Loadable({
   loader: () => import("Routes/merchant/overview"),
   loading: () => <RctPageLoader />,
});

// overview tsel dashboard
const AsyncTselOverviewComponent = Loadable({
   loader: () => import("Routes/tsel/overview"),
   loading: () => <RctPageLoader />,
});

// redemption tsel dashboard
const AsyncTselRedemptionComponent = Loadable({
   loader: () => import("Routes/tsel/redemption"),
   loading: () => <RctPageLoader />,
});

// earning tsel dashboard
const AsyncTselEarningComponent = Loadable({
   loader: () => import("Routes/tsel/earning"),
   loading: () => <RctPageLoader />,
});

// ads tsel dashboard
const AsyncTselAdsComponent = Loadable({
   loader: () => import("Routes/tsel/ads"),
   loading: () => <RctPageLoader />,
});

// download tsel dashboard
const AsyncTselDownloadComponent = Loadable({
   loader: () => import("Routes/tsel/download"),
   loading: () => <RctPageLoader />,
});

// voucher tsel dashboard
const AsyncTselVoucherComponent = Loadable({
   loader: () => import("Routes/tsel/voucher"),
   loading: () => <RctPageLoader />,
});

// voucher assign to
const AsyncTselVoucherAssignComponent = Loadable({
   loader: () => import("Routes/tsel/voucher-assign"),
   loading: () => <RctPageLoader />,
});

// customer service tsel dashboard
const AsyncTselCustomerComponent = Loadable({
   loader: () => import("Routes/tsel/customer"),
   loading: () => <RctPageLoader />,
});

// rewards tsel dashboard
const AsyncTselRewardsComponent = Loadable({
   loader: () => import("Routes/tsel/rewards"),
   loading: () => <RctPageLoader />,
});

// coalitions tsel dashboard
const AsyncTselCoalitionsComponent = Loadable({
   loader: () => import("Routes/tsel/coalitions"),
   loading: () => <RctPageLoader />,
});

// create ads
const AsyncAdsCreateComponent = Loadable({
   loader: () => import("Routes/adsfavourite/create-ads"),
   loading: () => <RctPageLoader />,
});

// list ads
const AsyncAdsListComponent = Loadable({
   loader: () => import("Routes/adsfavourite/list-ads"),
   loading: () => <RctPageLoader />,
});

// rank ads
const AsyncAdsRankComponent = Loadable({
   loader: () => import("Routes/adsfavourite/rank"),
   loading: () => <RctPageLoader />,
});

// update ads
const AsyncAdsUpdateComponent = Loadable({
   loader: () => import("Routes/adsfavourite/update-ads"),
   loading: () => <RctPageLoader />,
});

// favourite ads
const AsyncAdsFavouriteComponent = Loadable({
   loader: () => import("Routes/adsfavourite/favourite-ads"),
   loading: () => <RctPageLoader />,
});


/*---------------- Session ------------------*/

// Session Login
const AsyncSessionLoginComponent = Loadable({
   loader: () => import("Routes/session/login"),
   loading: () => <RctPageLoader />,
});

// Session Page 404
const AsyncSessionPage404Component = Loadable({
   loader: () => import("Routes/session/404"),
   loading: () => <RctPageLoader />,
});

// Session Page 404
const AsyncSessionPage500Component = Loadable({
   loader: () => import("Routes/session/500"),
   loading: () => <RctPageLoader />,
});




/*------------------ UI Components ---------------*/

// components Alerts
const AsyncUIAlertsComponent = Loadable({
   loader: () => import("Routes/components/alert"),
   loading: () => <RctPageLoader />,
});

// components Appbar
const AsyncUIAppbarComponent = Loadable({
   loader: () => import("Routes/components/app-bar"),
   loading: () => <RctPageLoader />,
});

// components BottomNavigation
const AsyncUIBottomNavigationComponent = Loadable({
   loader: () => import("Routes/components/bottom-navigation"),
   loading: () => <RctPageLoader />,
});

// components BottomNavigation
const AsyncUIAvatarsComponent = Loadable({
   loader: () => import("Routes/components/avatar"),
   loading: () => <RctPageLoader />,
});

// components Buttons
const AsyncUIButtonsComponent = Loadable({
   loader: () => import("Routes/components/buttons"),
   loading: () => <RctPageLoader />,
});

// components Badges
const AsyncUIBadgesComponent = Loadable({
   loader: () => import("Routes/components/badges"),
   loading: () => <RctPageLoader />,
});

// components CardMasonary
const AsyncUICardMasonaryComponent = Loadable({
   loader: () => import("Routes/components/card-masonry"),
   loading: () => <RctPageLoader />,
});

// components Cards
const AsyncUICardsComponent = Loadable({
   loader: () => import("Routes/components/cards"),
   loading: () => <RctPageLoader />,
});

// components Chips
const AsyncUIChipsComponent = Loadable({
   loader: () => import("Routes/components/chip"),
   loading: () => <RctPageLoader />,
});

// components Dialog
const AsyncUIDialogComponent = Loadable({
   loader: () => import("Routes/components/dialog"),
   loading: () => <RctPageLoader />,
});

// components Dividers
const AsyncUIDividersComponent = Loadable({
   loader: () => import("Routes/components/dividers"),
   loading: () => <RctPageLoader />,
});

// components Drawers
const AsyncUIDrawersComponent = Loadable({
   loader: () => import("Routes/components/drawers"),
   loading: () => <RctPageLoader />,
});

// components ExpansionPanel
const AsyncUIExpansionPanelComponent = Loadable({
   loader: () => import("Routes/components/expansion-panel"),
   loading: () => <RctPageLoader />,
});

// components Grid List
const AsyncUIGridListComponent = Loadable({
   loader: () => import("Routes/components/grid-list"),
   loading: () => <RctPageLoader />,
});

// components List
const AsyncUIListComponent = Loadable({
   loader: () => import("Routes/components/list"),
   loading: () => <RctPageLoader />,
});

// components Menu
const AsyncUIMenuComponent = Loadable({
   loader: () => import("Routes/components/menu"),
   loading: () => <RctPageLoader />,
});

// components Popover
const AsyncUIPopoverComponent = Loadable({
   loader: () => import("Routes/components/popover"),
   loading: () => <RctPageLoader />,
});

// components Progress
const AsyncUIProgressComponent = Loadable({
   loader: () => import("Routes/components/progress"),
   loading: () => <RctPageLoader />,
});

// components Snackbar
const AsyncUISnackbarComponent = Loadable({
   loader: () => import("Routes/components/snackbar"),
   loading: () => <RctPageLoader />,
});

// components SelectionControls
const AsyncUISelectionControlsComponent = Loadable({
   loader: () => import("Routes/components/selection-controls"),
   loading: () => <RctPageLoader />,
});


export {
   AsyncMerchantEarningComponent,
   AsyncMerchantRewardsComponent,
   AsyncMerchantCoalitionsComponent,
   AsyncMerchantAdsComponent,
   AsyncMerchantHomeComponent,
   AsyncMerchantOverviewComponent,
   AsyncMerchantDownloadComponent,

   AsyncTselOverviewComponent,
   AsyncTselRedemptionComponent,
   AsyncTselEarningComponent,
   AsyncTselAdsComponent,
   AsyncTselDownloadComponent,
   AsyncTselVoucherComponent,
   AsyncTselVoucherAssignComponent,
   AsyncTselCustomerComponent,
   AsyncTselRewardsComponent,
	AsyncTselCoalitionsComponent,

   AsyncAdsCreateComponent,
   AsyncAdsListComponent,
   AsyncAdsRankComponent,
   AsyncAdsUpdateComponent,
   AsyncAdsFavouriteComponent,
  
   AsyncSessionLoginComponent,
   AsyncSessionPage404Component,
   AsyncSessionPage500Component,
   AsyncUIAlertsComponent,
   AsyncUIAppbarComponent,
   AsyncUIBottomNavigationComponent,
   AsyncUIAvatarsComponent,
   AsyncUIButtonsComponent,
   AsyncUIBadgesComponent,
   AsyncUICardMasonaryComponent,
   AsyncUICardsComponent,
   AsyncUIChipsComponent,
   AsyncUIDialogComponent,
   AsyncUIDividersComponent,
   AsyncUIDrawersComponent,
   AsyncUIExpansionPanelComponent,
   AsyncUIGridListComponent,
   AsyncUIListComponent,
   AsyncUIMenuComponent,
   AsyncUIPopoverComponent,
   AsyncUIProgressComponent,
   AsyncUISnackbarComponent,
   AsyncUISelectionControlsComponent,
   
  
};
