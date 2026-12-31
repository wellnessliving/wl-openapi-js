"use strict";
// AUTO-GENERATED — DO NOT EDIT
// WellnessLiving SDK — dev channel
// OpenAPI spec version: 1.1.20261231085541
// Build date: 2026-12-31
// Endpoints: 858
// Enums: 307
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoreSidSortOrderSid = exports.WlVideoVideoEmbedSourceSid = exports.WlVideoVideoSourceSid = exports.WlVisitVisitSid = exports.RsRankTypeSid = exports.CoreLocaleLanguageLocaleLanguageSid = exports.CoreLocaleCurrencySid = exports.WlBusinessClaimBusinessClaimStatusSid = exports.RsBusinessCategorySid = exports.WlServiceServiceSid = exports.CoreAmazonRegionAmazonRegionSid = exports.CoreLocaleLocaleSid = exports.RsReportChartViewSid = exports.RsReportPageSid = exports.RsReportGroupSid = exports.RsReportSid = exports.WlLoginMemberVaccinationStatusVaccinationStatusSid = exports.WlGenderGenderSid = exports.WlLoginMemberIntentsMemberIntentsSid = exports.RsProgramTypeSid = exports.WlPromotionSaleWhereSid = exports.WlPromotionPurchaseRestrictionSid = exports.WlPromotionPriorityPromotionPrioritySid = exports.RsProgramSid = exports.WlPromotionPayPromotionPayHoldSid = exports.RsDurationTypeSid = exports.WlPromotionConvertPromotionConvertSid = exports.WlPromotionCancelPolicySid = exports.WlPromotionAfterExpireSid = exports.WlPromotionRestrictionLimitUnitEnum = exports.WlPromotionEditLimitCycleSid = exports.AFlagSid = exports.RsMailSid = exports.WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid = exports.ADurationSid = exports.WlBusinessAccountWebsiteSid = exports.WlAiAgentPhoneCallOutcomeEnum = exports.ThothWlPayPayExceptionSid = exports.ThothWlPayDisputeFinanceMailFailEnum = exports.WlClassesCancelCancelReasonEnum = exports.RsMailCopySid = exports.RsPurchaseItemSid = exports.RsServiceSid = exports.WlTuitionTuitionPlanStatusEnum = exports.WlModeModeSid = exports.WlTicketTicketContractStatusEnum = exports.AGenderSid = exports.WlClassesTabTabSid = exports.ADateWeekSid = exports.WlApiError = void 0;
exports.RsRepeatEndSid = exports.ThothPayProcessorStripeComPaymentIntentStatusSid = exports.RsPayActorSid = exports.ThothPayProcessorPayProcessorSid = exports.ThothPayProcessorStripeComTerminalStripeTerminalTypeSid = exports.ThothPayProcessorStripeComTerminalStripeReaderModelSid = exports.ThothWlPayCordovaCordovaCcrDeviceSid = exports.ThothPayProcessorTerminalTerminalTypeSid = exports.ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid = exports.ThothPayProcessorTerminalTerminalStatusSid = exports.ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid = exports.RsPayOwnerSid = exports.ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum = exports.WlImportCustomCustomSid = exports.ThothPayProcessorNuveiCodeCSResponseSid = exports.ThothWlPayBankCardCardTypeEnum = exports.ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid = exports.RsPayException = exports.ACardSystemSid = exports.WlVisitVisitDenyReasonSid = exports.WlMailVerifyMailVerifyStatusSid = exports.WlMailDomainDomainVerifyStatusSid = exports.ThothReportCoreGeneratorReportGeneratorStatusSid = exports.WlTaskTaskStatusSid = exports.CoreGoogleCaptchaCaptchaVersionSid = exports.RsTaxSid = exports.RsProjectSid = exports.RsHomeTourSid = exports.RsFieldTypeSid = exports.RsFieldGeneralSid = exports.RsScheduleTimeSid = exports.WlEventDenyReasonSid = exports.RsPayMethodSid = exports.RsSkinSid = exports.WlAnnouncementSortFieldSid = exports.WlAnnouncementAnnouncementStatusEnum = exports.WlQuizQuizFrequencySid = exports.WlQuizActivityActivitySid = exports.WlBusinessFranchiseTravelTravelModeSid = exports.WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid = exports.WlBusinessAccountSubscriptionBaseBaseSubscriptionSid = exports.WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid = exports.RsPlaceSid = exports.RsCurrencySid = exports.WlHolidayHolidayListSortEnum = exports.WlHolidayHolidayListFilterEnum = exports.RsPrivilegeRoleSid = exports.RsReviewStatusSid = exports.CoreSidYesNoSid = exports.WlVideoCatalogFilterSortFilterSortSid = void 0;
exports.WlLoginPromotionAttendanceRestrictionCalculateSid = exports.RsActivationSid = exports.WlSmsA2pRegistrationStatusSid = exports.CoreSmsA2pCampaignRegistrationStatusSid = exports.CoreSmsA2pBrandRegistrationStatusSid = exports.RsCommissionTypeSid = exports.RsProgramCategorySid = exports.WlMailDomainDomainTokenTypeSid = exports.WlMailCampaignMailCampaignStatusSid = exports.RsMailFormSid = exports.CoreSmsSmsStatusSid = exports.CorePushStatusSid = exports.RsMailHistorySid = exports.WlContactContactSid = exports.ASocialSid = exports.WlReportFilterPurchaseAccrualCashSid = exports.WlCatalogQuickPurchaseTypeSid = exports.WlCatalogTermsTermsActionSid = exports.WlShopCategoryShopCategorySortSid = exports.WlCatalogPurchaseOptionViewSid = exports.CoreDriveDriveTypeSid = exports.WlPromotionGuestPassGuestPassResetTypeSid = exports.WlCouponEditDurationTypeSid = exports.WlCouponEditActivationSid = exports.RsSaleSid = exports.WlVisitPassProspectSid = exports.WlProfileSensorSensorTypesSid = exports.CoreQuizResponseResponseStatusSid = exports.WlMemberProgressFieldTypeSid = exports.WlMemberProgressFieldMeasurementSid = exports.WlMemberProgressFieldProgressFieldSid = exports.WlCouponTypeSid = exports.WlReportFilterGiftCardRedemptionCouponStatusSid = exports.WlLoginCouponPointOfRedemptionSid = exports.ThothWlPayTransactionStatusPayTransactionStatusSid = exports.WlLoginTypeSystemSid = exports.WlLoginTypeClientTypeSid = exports.WlScheduleDesignWeekDaySid = exports.WlScheduleDesignOptionSid = exports.WlScheduleDesignCellSid = exports.WlScheduleDesignIntervalSid = exports.WlVirtualVirtualProviderSid = exports.WlVisitNoteSidNoteSid = exports.WlScheduleClassViewDenyReasonSid = exports.WlResourceResourceCategoryEnum = exports.WlClassesStaffNoteStaffNoteLayerEnum = exports.WlServiceBookableSid = exports.WlClassesRequirePaySid = exports.WlBookProcessProcessSpaSid = exports.RsFamilyRelationSid = void 0;
exports.WlTaskRepeatTaskRepeatUnitEnum = exports.WlTaskRepeatTaskRepeatMonthEnum = exports.WlTaskRepeatTaskRepeatModeEnum = exports.WlTaskRepeatTaskRepeatOrderEnum = exports.WlTaskManagerTaskManagerViewEnum = exports.WlReportFilterTaskLocationTaskLocationSid = exports.WlTaskManagerManagerTabSid = exports.WlTaskManagerTaskManagerColumnEnum = exports.RsStaffPaySid = exports.WlPrivilegeButtonTypeSid = exports.WlPrivilegePrivilegeSid = exports.WlBusinessFranchiseLocationBusinessFranchiseLocationSid = exports.WlIntegrationAutymateAutymateAccessModeSid = exports.WlIntegrationAutymateAutymateStatusSid = exports.WlUserTrackingFlowSid = exports.WlShopSupplierSupplierStatusEnum = exports.WlReviewReviewListReviewOrderSid = exports.RsRewardScoreSid = exports.WlVideoWatchWatchSourceSid = exports.WlAppointmentEditEditRangeSid = exports.RsAppointmentPaySid = exports.RsAppointmentRequestSid = exports.WlVisitKioskScanResultSid = exports.WlLogServiceLogServiceTypeEnum = exports.WlScheduleDesignStaffNameSid = exports.WlScheduleScheduleListShowDurationSid = exports.RsBusinessDesignLogoStyleSid = exports.RsBusinessDesignLogoPositionSid = exports.RsPageFrontendHeaderLayoutSid = exports.AImageRepeatSid = exports.WlBusinessIntegrationSid = exports.WlPageBackendNavMenuThemeSid = exports.WlPageBackendLeftPanelThemeSid = exports.WlPageBackendHeaderButtonTypeSid = exports.WlPageBackendHeaderButtonSizeSid = exports.RsBusinessPanelSid = exports.WlBusinessPolicyBusinessPolicyWaitListPromotionEnum = exports.WlBusinessPolicyChargeSid = exports.WlBusinessPolicyBlameSid = exports.RsReportCategorySid = exports.WlProfileAttachAttachPreviewSid = exports.WlDesignIconSid = exports.WlProfileActivityLoginActivityFilterSid = exports.RsLoginActivityTypeSid = exports.WlLocationFlagFlagSourceEnum = exports.RsLoginNoteFlagSid = exports.RsLoginNoteAccessSid = exports.RsProfileNoteSid = exports.WlProfileRegisterSourceSid = exports.WlFieldFieldLevelEnum = void 0;
exports.WlLoginTypeShapeSid = exports.WlLoginTypeDiscountDiscountSid = exports.RsClassModifyModeSid = exports.RsClassModifyActionSid = exports.WlBookProcessProcessCheckSid = exports.WlDiscountDiscountRuleSid = exports.RsPayBankAchTypeSid = exports.RsPayBankAchHolderSid = exports.RsPayTransactionProcessSid = exports.RsPayRefundMethodSid = exports.RsPayTransactionStatusSid = exports.RsPayAccountChargeSid = exports.CoreGoogleCaptchaCaptchaResponseSid = exports.CorePassportPasskeyPasskeyCredentialStatusEnum = exports.CorePassportPasskeyPasskeyDeviceTypeEnum = exports.WlWidgetAnalyticsWidgetAnalyticsEventVersionSid = exports.WlWidgetAnalyticsWidgetAnalyticsEventSid = exports.WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid = exports.WlSocialShareShareObjectSid = exports.RsRewardActionCategorySid = exports.RsRewardPrizeSid = exports.WlResourceLayoutLayoutItemSizeSid = exports.WlResourceLayoutShapeLayoutShapeSid = exports.RsVisitActionSid = exports.RsServiceRequireSid = exports.WlServiceEditPromotionAvailableModeSid = exports.WlResourceImageImageShapeSid = exports.WlResourceImageImageIconSid = exports.WlResourceImageImageSid = exports.WlServiceAgeRestrictionStatusSid = exports.RsServicePriceSid = exports.RsFacilitySid = exports.RsAgeSid = exports.WlLeadStageLeadStageSystemSid = exports.WlLeadStageLeadStageManagerSid = exports.WlLeadStageLeadStageShapeSid = exports.WlLeadStageLeadStageTypeSid = exports.WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid = exports.WlCollectorDebtStatusSid = exports.WlExplorerReservationReservationSourceEnum = exports.WlExplorerCircleCircleSearchStatusEnum = exports.WlExplorerCircleCirclePodStatusEnum = exports.WlExplorerCircleCircleSeatStatusEnum = exports.WlBusinessPromotePromoteEnum = exports.WlReceptionDesignCheckInSoundSid = exports.WlReceptionApplicationMemberInfoIconSid = exports.WlReceptionApplicationMemberInfoColorSid = exports.WlQuizResponseSourceSid = exports.WlCouponPurchaseRestrictionSid = exports.WlShopProductPurchaseRestrictionSid = void 0;
exports.WlReceptionRosterDirectSid = exports.WlSkinApplicationUpgradeAppUpdateTypeEnum = exports.WlSkinApplicationResourceApplicationCategorySid = exports.WlAchieveEligibilityExposureExposureActionEnum = exports.WlAchieveEligibilityEligibilityPlacementEnum = exports.WlAchieveEligibilityEligibilityReasonEnum = exports.WlShareShareSid = exports.WlSearchSearchOperationSid = exports.WlMemberGroupShapeSid = exports.WlLeadConversionLeadConversionTypeSid = exports.WlMemberProgressConfigMonthDateSid = exports.WlPageBackendFeatureFeatureSid = exports.RsShopProductUnitSid = exports.WlServiceServiceBookFlowSid = exports.WlLoginLoginRoleSid = exports.RsAppointmentEditConflictSid = exports.WlBusinessCustomTermsClientTermOptionSid = exports.WlBusinessCustomTermsCustomTermSid = exports.WlBusinessAccountSubscriptionReviewReviewSubscriptionSid = exports.WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid = exports.WlBusinessAccountSubscriptionApiApiSubscriptionSid = exports.WlBusinessAccountSubscriptionRewardRewardSubscriptionSid = exports.WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid = exports.WlBusinessAccountSubscriptionAssetAssetSubscriptionSid = exports.WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid = exports.WlBusinessAccountSubscriptionZoomZoomSubscriptionSid = exports.WlBusinessAccountSubscriptionZapierZapierSubscriptionSid = exports.WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid = exports.WlBusinessAccountSubscriptionQuizQuizSubscriptionSid = exports.WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid = exports.WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid = exports.WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid = exports.WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid = exports.WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid = exports.WlBusinessAccountSubscriptionEmailEmailSubscriptionSid = exports.WlBusinessAccountSubscriptionDoorDoorSubscriptionSid = exports.WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid = exports.WlBusinessAccountSubscriptionSmsSmsSubscriptionSid = exports.WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid = exports.WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid = exports.WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid = exports.WlPromotionEditorListListStatusEnum = exports.WlPromotionEditorListListSortEnum = exports.WlPromotionEditorListListColumnEnum = exports.WlPromotionEditorListListCreateTypeEnum = exports.RsMailPageSid = exports.RsMailGroupSid = exports.CoreQuizRenderModeSid = exports.WlLoginAttendanceAddOptionSid = exports.WlLoginPromotionConvertConvertWhenSid = void 0;
exports.WlLoginPromotionGuestPassClaimNamespace = exports.WlLoginPermissionNamespace = exports.WlLoginPermissionAccessNamespace = exports.WlLoginTypeNamespace = exports.WlLoginTypeEditNamespace = exports.WlScheduleNamespace = exports.WlScheduleScheduleListNamespace = exports.WlScheduleScheduleListStaffPeriodNamespace = exports.WlScheduleScheduleListStaffAppNamespace = exports.WlScheduleScheduleListStaffAppServiceNamespace = exports.WlScheduleScheduleListStaffAppLocationNamespace = exports.WlScheduleScheduleListStaffAppResourceNamespace = exports.WlScheduleScheduleListStaffAppClassesNamespace = exports.WlScheduleScheduleListStaffAppStaffNamespace = exports.WlScheduleScheduleListStaffAppFilterNamespace = exports.WlScheduleScheduleListStaffAppFilterEditNamespace = exports.WlScheduleTabNamespace = exports.WlScheduleScheduleDesignNamespace = exports.WlScheduleWorkingTimeNamespace = exports.WlScheduleClassListNamespace = exports.WlSchedulePageNamespace = exports.WlScheduleClassViewNamespace = exports.WlClassesNamespace = exports.WlClassesPeriodNamespace = exports.WlClassesPeriodAddNamespace = exports.WlClassesPeriodStaffNamespace = exports.WlClassesPeriodEditNamespace = exports.WlClassesPeriodModifyNamespace = exports.WlClassesInfoNamespace = exports.WlClassesCategoryNamespace = exports.WlClassesPromotionNamespace = exports.WlClassesClassListNamespace = exports.WlClassesStaffNoteNamespace = exports.WlClassesClassViewNamespace = exports.WlClassesTabNamespace = exports.SocialNamespace = exports.SocialFacebookNamespace = exports.SocialFacebookLoginNamespace = exports.SocialGoogleNamespace = exports.SocialGooglePlusNamespace = exports.SocialAppleNamespace = exports.SocialAppleLoginNamespace = exports.SocialMicrosoftNamespace = exports.WlBusinessConfigLocationDefaultSid = exports.WlLoginPromotionGuestPassInviteInviteStatusEnum = exports.RsPayBankAchSecSid = exports.RsPayBankSid = exports.RsPayModeSid = exports.WlCardCardSystemSid = exports.WlPassportLoginEnterOtpDeliveryStrategyEnum = void 0;
exports.WlProfileOverviewQuickContactNamespace = exports.WlProfileEditNamespace = exports.WlProfileEditEmailNamespace = exports.WlProfilePurchaseListNamespace = exports.WlProfilePurchaseNamespace = exports.WlProfileAttendanceNamespace = exports.WlProfileAttendanceScheduleNamespace = exports.WlProfileAttendanceScheduleFrontendNamespace = exports.WlSmsNamespace = exports.WlSmsPhoneNamespace = exports.WlSmsA2pNamespace = exports.WlPromotionNamespace = exports.WlPromotionEditorNamespace = exports.WlPromotionEditorListNamespace = exports.WlPromotionStaffNamespace = exports.WlPromotionIndexNamespace = exports.WlMailNamespace = exports.WlMailPatternNamespace = exports.WlMailPatternAutomatedMarketingNamespace = exports.WlMailPatternAutomatedMarketingCustomTemplateNamespace = exports.WlMailPatternEditNamespace = exports.WlMailDomainNamespace = exports.WlMailCampaignNamespace = exports.WlTuitionNamespace = exports.WlTuitionEnrollmentNamespace = exports.WlTicketNamespace = exports.WlTicketPurchaseNamespace = exports.WlLoginNamespace = exports.WlLoginProductNamespace = exports.WlLoginCodeNamespace = exports.WlLoginAgreeNamespace = exports.WlLoginMailNamespace = exports.WlLoginAddNamespace = exports.WlLoginRankNamespace = exports.WlLoginSearchNamespace = exports.WlLoginSearchStaffAppNamespace = exports.WlLoginSearchCreditCardSavedNamespace = exports.WlLoginAttendanceNamespace = exports.WlLoginAttendanceStaffAppNamespace = exports.WlLoginAttendanceStaffAppVirtualNamespace = exports.WlLoginAttendanceRowNamespace = exports.WlLoginAttendanceAddNamespace = exports.WlLoginCouponNamespace = exports.WlLoginMemberNamespace = exports.WlLoginMemberDynamicIdNamespace = exports.WlLoginPromotionNamespace = exports.WlLoginPromotionConvertNamespace = exports.WlLoginPromotionGuestPassNamespace = exports.WlLoginPromotionGuestPassApplyNamespace = exports.WlLoginPromotionGuestPassInviteNamespace = void 0;
exports.WlBusinessSearchNamespace = exports.WlBusinessClaimNamespace = exports.WlBusinessPhoneNamespace = exports.WlBusinessWaiverNamespace = exports.WlBusinessPartnerNamespace = exports.WlBusinessAuthorizeSupportNamespace = exports.WlBusinessAuthorizeSupportResponseNamespace = exports.WlBusinessAuthorizeSupportRequestNamespace = exports.WlBusinessDesignNamespace = exports.WlBusinessIntegrationNamespace = exports.WlBusinessLeadNamespace = exports.WlBusinessSmsNamespace = exports.WlBusinessSmsChatNamespace = exports.WlBusinessSmsChatDialogNamespace = exports.WlBusinessSmsReadsNamespace = exports.WlBusinessSmsPinNamespace = exports.WlBusinessSmsUnreadNamespace = exports.WlBusinessSkinNamespace = exports.WlBusinessConfigNamespace = exports.WlBusinessConfigEditNamespace = exports.WlBusinessConfigEditStoreSettingNamespace = exports.WlBusinessConfigOptionNamespace = exports.WlBusinessAccountNamespace = exports.WlBusinessAccountSubscriptionNamespace = exports.WlBusinessAccountSubscriptionCollectionsNamespace = exports.WlBusinessAccountSubscriptionAchieveNamespace = exports.WlReportNamespace = exports.WlReportFavoriteNamespace = exports.WlReportCustomizationNamespace = exports.WlReportDashboardNamespace = exports.WlReportSaveNamespace = exports.WlReportGeneratorNamespace = exports.WlProfileNamespace = exports.WlProfileAccountNamespace = exports.WlProfileAccountSelectNamespace = exports.WlProfileFormNamespace = exports.WlProfileFormResponseNamespace = exports.WlProfileVisitNamespace = exports.WlProfileTimezoneNamespace = exports.WlProfileWaiverNamespace = exports.WlProfileTermNamespace = exports.WlProfileContractNamespace = exports.WlProfileContractContractAllNamespace = exports.WlProfileAttachNamespace = exports.WlProfileActivityNamespace = exports.WlProfileSettingNamespace = exports.WlProfileSettingDeleteNamespace = exports.WlProfileRankNamespace = exports.WlProfileAlertNamespace = exports.WlProfileOverviewNamespace = void 0;
exports.WlHolidayEditNamespace = exports.WlVirtualNamespace = exports.WlVirtualMeetingNamespace = exports.WlVirtualMeetingZoomNamespace = exports.WlStaffNamespace = exports.WlStaffScheduleNamespace = exports.WlStaffScheduleEditNamespace = exports.WlStaffScheduleAddNamespace = exports.WlStaffLocationNamespace = exports.WlStaffStaffViewNamespace = exports.WlStaffLoadNamespace = exports.WlStaffStaffListNamespace = exports.WlStaffPasskeyNamespace = exports.WlStaffPayRateNamespace = exports.WlStaffRoleNamespace = exports.WlStaffPrivilegeNamespace = exports.WlReviewNamespace = exports.WlReviewReviewListNamespace = exports.WlVideoNamespace = exports.WlVideoWatchNamespace = exports.WlVideoTagNamespace = exports.WlVideoLevelNamespace = exports.WlVideoCategoryNamespace = exports.WlVisitNamespace = exports.WlVisitNoteNamespace = exports.WlVisitNoteEditNamespace = exports.WlVisitBillingNamespace = exports.WlVisitBillingCodeNamespace = exports.WlVisitPayNamespace = exports.WlVisitKioskNamespace = exports.WlVisitBlameNamespace = exports.WlVisitReceiptNamespace = exports.WlBusinessNamespace = exports.WlBusinessUserNamespace = exports.WlBusinessUserSubscribeNamespace = exports.WlBusinessRewardNamespace = exports.WlBusinessRewardConfigNamespace = exports.WlBusinessEditNamespace = exports.WlBusinessEditUrlNamespace = exports.WlBusinessEditGeneralNamespace = exports.WlBusinessEditMailNamespace = exports.WlBusinessFranchiseNamespace = exports.WlBusinessFranchiseLocationNamespace = exports.WlBusinessCustomNamespace = exports.WlBusinessCustomTermsNamespace = exports.WlBusinessAuthorizePartnerNamespace = exports.WlBusinessAmazonRegionNamespace = exports.WlBusinessTypeNamespace = exports.WlBusinessServiceNamespace = exports.WlBusinessSelectNamespace = void 0;
exports.WlPayBankNamespace = exports.WlPayBankAchNamespace = exports.WlPayBankAchWidgetNamespace = exports.WlPayBankAchAddNamespace = exports.WlPayBankCardNamespace = exports.WlPayBankCardAddNamespace = exports.WlPayBankCardWidgetNamespace = exports.WlPayFormNamespace = exports.WlPayFormSurchargeNamespace = exports.WlPayOwnerNamespace = exports.WlPayAccountNamespace = exports.WlPayAccountChargeNamespace = exports.WlZoomNamespace = exports.WlTaxNamespace = exports.WlTagNamespace = exports.WlRankNamespace = exports.WlRankCategoryNamespace = exports.WlLocationNamespace = exports.WlLocationFacilityNamespace = exports.WlLocationLocationRateNamespace = exports.WlLocationWorkTimeNamespace = exports.WlLocationFlagNamespace = exports.WlLocationViewNamespace = exports.WlLeadNamespace = exports.WlLeadStageNamespace = exports.WlLeadSourceNamespace = exports.WlFitbuilderNamespace = exports.WlFitbuilderSubscriptionNamespace = exports.WlFeedbackNamespace = exports.WlEventNamespace = exports.WlEventBookNamespace = exports.WlEventBookEventListNamespace = exports.WlEventBookEventViewNamespace = exports.WlDriveNamespace = exports.WlCurrencyNamespace = exports.WlCollectorNamespace = exports.WlCollectorDebtStatusNamespace = exports.WlSkinNamespace = exports.WlSkinWidgetNamespace = exports.WlSkinEditNamespace = exports.WlSkinApplicationNamespace = exports.WlSkinApplicationConnectNamespace = exports.WlSkinApplicationResourceNamespace = exports.WlAnnouncementNamespace = exports.WlAlertNamespace = exports.WlQuizNamespace = exports.WlQuizLoginNamespace = exports.WlQuizResponseNamespace = exports.WlSessionNamespace = exports.WlHolidayNamespace = void 0;
exports.WlNotificationSendNamespace = exports.WlPurchaseNamespace = exports.WlPurchaseShareNamespace = exports.WlPurchaseMailNamespace = exports.WlPurchaseReceiptNamespace = exports.WlPurchaseItemNamespace = exports.WlCatalogNamespace = exports.WlCatalogViewNamespace = exports.WlCatalogViewImageNamespace = exports.WlCatalogStaffAppNamespace = exports.WlCatalogStaffAppCatalogCouponNamespace = exports.WlCatalogStaffAppCatalogViewNamespace = exports.WlCatalogStaffAppCatalogCommissionNamespace = exports.WlCatalogStaffAppCatalogCartEditNamespace = exports.WlCatalogStaffAppCatalogCartNamespace = exports.WlCatalogStaffAppCatalogListNamespace = exports.WlCatalogQuizNamespace = exports.WlCatalogTermsNamespace = exports.WlCatalogPaymentNamespace = exports.WlCatalogCatalogListNamespace = exports.WlCatalogCartNamespace = exports.WlServiceNamespace = exports.WlServiceAgeRestrictionNamespace = exports.WlServiceServiceListNamespace = exports.WlServiceEditorNamespace = exports.WlBookNamespace = exports.WlBookCancelNamespace = exports.WlBookPromoteNamespace = exports.WlBookProcessNamespace = exports.WlBookProcessGuestNamespace = exports.WlBookProcessResourceNamespace = exports.WlBookProcessQuizNamespace = exports.WlBookProcessInfoNamespace = exports.WlBookProcessRelationNamespace = exports.WlBookProcessStoreNamespace = exports.WlBookProcessPaymentNamespace = exports.WlBookProcessPurchaseNamespace = exports.WlBookProcessFrequencyNamespace = exports.WlHardwareNamespace = exports.WlHardwareStripeComNamespace = exports.WlPayNamespace = exports.WlPayTransactionNamespace = exports.WlPayTransactionReportNamespace = exports.WlPayProcessorNamespace = exports.WlPayProcessorCyberSourceNamespace = exports.WlPayProcessorStripeComNamespace = exports.WlPayProcessorNuveiNamespace = exports.WlPayAddressNamespace = exports.WlPayAddressWidgetNamespace = exports.WlPayMethodNamespace = void 0;
exports.WlFamilyPayNamespace = exports.WlShopNamespace = exports.WlShopProductNamespace = exports.WlShopProductOptionNamespace = exports.WlShopProductOptionInventoryNamespace = exports.WlShopProductOptionInventoryCountNamespace = exports.WlShopProductEditNamespace = exports.WlShopCategoryNamespace = exports.WlShopCategoryStaffAppNamespace = exports.WlShopSupplierNamespace = exports.WlShopSupplierEditNamespace = exports.WlCalendarNamespace = exports.WlCalendarCordovaNamespace = exports.WlCalendarProviderNamespace = exports.WlUserNamespace = exports.WlUserReferrerNamespace = exports.WlUserInfoNamespace = exports.WlAppointmentNamespace = exports.WlAppointmentBookNamespace = exports.WlAppointmentBookProductNamespace = exports.WlAppointmentBookLocationNamespace = exports.WlAppointmentBookAssetNamespace = exports.WlAppointmentBookAssetServiceNamespace = exports.WlAppointmentBookQuestionNamespace = exports.WlAppointmentBookPromoteNamespace = exports.WlAppointmentBookBlockNamespace = exports.WlAppointmentBookQuizNamespace = exports.WlAppointmentBookPurchaseNamespace = exports.WlAppointmentBookServiceNamespace = exports.WlAppointmentBookStaffNamespace = exports.WlAppointmentBookConflictNamespace = exports.WlAppointmentBookFinishNamespace = exports.WlAppointmentBookScheduleNamespace = exports.WlAppointmentBookPaymentNamespace = exports.WlAppointmentRecentNamespace = exports.WlAppointmentMarkNamespace = exports.WlAppointmentWaitListNamespace = exports.WlAppointmentCancelNamespace = exports.WlAppointmentEditNamespace = exports.WlAppointmentRequestNamespace = exports.WlAppointmentPhoneNamespace = exports.WlAppointmentViewNamespace = exports.WlAppointmentInfoNamespace = exports.WlAppointmentRepeatNamespace = exports.WlLogNamespace = exports.WlLogServiceNamespace = exports.WlGoogleNamespace = exports.WlGoogleLoginNamespace = exports.WlNotificationNamespace = exports.WlNotificationOtpNamespace = void 0;
exports.WlAiAgentPhoneNamespace = exports.WlAiAgentLinkNamespace = exports.WlPassportNamespace = exports.WlPassportLoginNamespace = exports.WlPassportLoginRegisterNamespace = exports.WlPassportLoginEnterNamespace = exports.WlExplorerNamespace = exports.WlExplorerReservationNamespace = exports.WlExplorerCircleNamespace = exports.WlExplorerProgramNamespace = exports.WlReceptionNamespace = exports.WlReceptionDesignNamespace = exports.WlReceptionDesignEditorNamespace = exports.WlReceptionApplicationNamespace = exports.WlReceptionRosterNamespace = exports.WlReceptionRosterDesignNamespace = exports.WlCouponNamespace = exports.WlCouponCouponListNamespace = exports.WlCouponEditorNamespace = exports.WlMemberNamespace = exports.WlMemberGroupNamespace = exports.WlMemberGroupGroupListNamespace = exports.WlMemberGroupUserNamespace = exports.WlMemberGroupEditNamespace = exports.WlMemberProgressNamespace = exports.WlMemberProgressGoalNamespace = exports.WlMemberProgressGoalEditNamespace = exports.WlMemberProgressConfigNamespace = exports.WlMemberProgressLogNamespace = exports.WlMemberProgressLogCompareNamespace = exports.WlMemberProgressLogEditNamespace = exports.WlMemberProgressLogImageNamespace = exports.WlMemberProgressFieldNamespace = exports.WlMemberProgressFieldEditNamespace = exports.WlMemberPurchaseNamespace = exports.WlMemberInfoNamespace = exports.WlTaskNamespace = exports.WlTaskStaffNamespace = exports.WlTaskRemindNamespace = exports.WlTaskEditNamespace = exports.WlTaskManagerNamespace = exports.WlIntegrationNamespace = exports.WlIntegrationGoHighLevelNamespace = exports.WlIntegrationGoHighLevelLocationNamespace = exports.WlIntegrationDragonFlyNamespace = exports.WlIntegrationCurvesNamespace = exports.WlIntegrationAutymateNamespace = exports.WlIntegrationSamlNamespace = exports.WlFamilyNamespace = exports.WlFamilyRelationNamespace = void 0;
exports.WlAchieveEligibilityApiNamespace = exports.WlPageNamespace = exports.WlPageBackendNamespace = exports.WlPageBackendFeatureNamespace = exports.WlContactNamespace = exports.WlContactMemberNamespace = exports.WlContactMemberHistoryNamespace = exports.WlWidgetNamespace = exports.WlWidgetAnalyticsNamespace = exports.WlSocialNamespace = exports.WlSocialShareNamespace = exports.WlSearchNamespace = exports.WlSearchTagNamespace = exports.WlRewardNamespace = exports.WlRewardScoreNamespace = exports.WlRewardScoreCurrentNamespace = exports.WlRewardBoardNamespace = exports.WlRewardBoardBoardListNamespace = exports.WlRewardActionNamespace = exports.WlRewardActionCategoryListNamespace = exports.WlRewardActionActionListNamespace = exports.WlRewardPrizeNamespace = exports.WlResourceNamespace = exports.WlResourceScheduleNamespace = exports.WlResourceScheduleAddNamespace = exports.WlResourceScheduleEditNamespace = exports.WlResourceResourceListNamespace = exports.WlResourceLayoutNamespace = exports.WlResourceLayoutShapeNamespace = exports.WlResourceTypeNamespace = exports.WlResourceChangeNamespace = exports.WlResourceEditNamespace = exports.WlMicrosoftNamespace = exports.WlMicrosoftLoginNamespace = exports.WlInsuranceNamespace = exports.WlInsuranceEnrollmentNamespace = exports.WlInsuranceEnrollmentFieldNamespace = exports.WlInsuranceCatalogNamespace = exports.WlGymNamespace = exports.WlGymVisitNamespace = exports.WlFacebookNamespace = exports.WlFacebookLoginNamespace = exports.WlDiscountNamespace = exports.WlDiscountCodeNamespace = exports.WlDiscountCodeEditNamespace = exports.WlBillingNamespace = exports.WlBillingBulkNamespace = exports.WlBillingCodeNamespace = exports.WlAiAgentNamespace = exports.WlAiAgentAlertNamespace = void 0;
exports.ThothPayProcessorNuveiNamespace = exports.ThothPayProcessorNuveiTerminalNamespace = exports.ThothPayProcessorNuveiTerminalOMNIChannelApiNamespace = exports.ThothExplorerSearchNamespace = exports.ThothExplorerSearchClassSessionNamespace = exports.ThothLayoutBeNamespace = exports.ThothLayoutBeFooterNamespace = exports.CoreNamespace = exports.CoreDriveNamespace = exports.CoreDriveImageUploadNamespace = exports.CoreAINamespace = exports.CoreAILogTriageNamespace = exports.CorePassportNamespace = exports.CorePassportUserNamespace = exports.CorePassportUserEmailNamespace = exports.CorePassportEnterNamespace = exports.CorePassportEnterJwtNamespace = exports.CorePassportChangePasswordNamespace = exports.CorePassportLoginNamespace = exports.CorePassportLoginRegisterNamespace = exports.CorePassportLoginSignOutNamespace = exports.CorePassportLoginEnterNamespace = exports.CorePassportLoginEnterQuickNamespace = exports.CorePassportPasskeyNamespace = exports.CoreTestingNamespace = exports.CoreTestingAutomationNamespace = exports.CoreSpaNamespace = exports.CoreSpaApplicationNamespace = exports.CoreLocaleNamespace = exports.CoreLocaleLanguageNamespace = exports.CoreCaptchaNamespace = exports.CoreWebSocketNamespace = exports.CoreGoogleNamespace = exports.CoreGoogleCaptchaNamespace = exports.CoreGeoNamespace = exports.CoreGeoRegionNamespace = exports.CoreSidNamespace = exports.CoreDebugNamespace = exports.CoreRequestNamespace = exports.CoreRequestTokenNamespace = exports.CoreRequestApiNamespace = exports.CoreRequestApiApplicationNamespace = exports.CoreRequestApiApplicationCredentialNamespace = exports.CorePushNamespace = exports.WlNamespace = exports.WlDoorAccessNamespace = exports.WlDoorAccessBrivoNamespace = exports.WlDoorAccessBrivoInvitationNamespace = exports.WlAchieveNamespace = exports.WlAchieveEligibilityNamespace = void 0;
exports.WlClient = exports.ThothNamespace = exports.ThothReportNamespace = exports.ThothReportSalesReportNamespace = exports.ThothReportSalesReportClientNamespace = exports.ThothReportSalesReportClientClientStatementHistoryReportNamespace = exports.ThothReportSalesReportClientAccountReportNamespace = exports.ThothReportCoreNamespace = exports.ThothReportCoreQueryEngineNamespace = exports.ThothReportCoreQueryEngineReportNamespace = exports.ThothReportCoreQueryEngineReportCustomizationNamespace = exports.ThothWlPayNamespace = exports.ThothWlPayMethodNamespace = exports.ThothWlPayMethodEditNamespace = exports.ThothPayProcessorNamespace = void 0;
class WlApiError extends Error {
    constructor(status, body) {
        super('WlSdk: HTTP ' + status);
        this.name = 'WlApiError';
        this.status = status;
        const data = body;
        this.errors = (data != null && data.a_error != null) ? data.a_error : [];
    }
}
exports.WlApiError = WlApiError;
// --- Enum types (307 total) ---
/** A class for the days of the week. */
var ADateWeekSid;
(function (ADateWeekSid) {
    /** Friday */
    ADateWeekSid[ADateWeekSid["FRIDAY"] = 5] = "FRIDAY";
    /** Monday */
    ADateWeekSid[ADateWeekSid["MONDAY"] = 1] = "MONDAY";
    /** Saturday */
    ADateWeekSid[ADateWeekSid["SATURDAY"] = 6] = "SATURDAY";
    /** Sunday */
    ADateWeekSid[ADateWeekSid["SUNDAY"] = 7] = "SUNDAY";
    /** Thursday */
    ADateWeekSid[ADateWeekSid["THURSDAY"] = 4] = "THURSDAY";
    /** Tuesday */
    ADateWeekSid[ADateWeekSid["TUESDAY"] = 2] = "TUESDAY";
    /** Wednesday */
    ADateWeekSid[ADateWeekSid["WEDNESDAY"] = 3] = "WEDNESDAY";
})(ADateWeekSid || (exports.ADateWeekSid = ADateWeekSid = {}));
/** List of class tab objects. */
var WlClassesTabTabSid;
(function (WlClassesTabTabSid) {
    /** Enrolments */
    WlClassesTabTabSid[WlClassesTabTabSid["ENROLLMENT"] = 2] = "ENROLLMENT";
    /** Bookable Assets */
    WlClassesTabTabSid[WlClassesTabTabSid["RESOURCE"] = 4] = "RESOURCE";
    /** Appointments */
    WlClassesTabTabSid[WlClassesTabTabSid["SERVICE"] = 3] = "SERVICE";
    /** Classes */
    WlClassesTabTabSid[WlClassesTabTabSid["TRAINING"] = 1] = "TRAINING";
})(WlClassesTabTabSid || (exports.WlClassesTabTabSid = WlClassesTabTabSid = {}));
/** String identifiers for gender. */
var AGenderSid;
(function (AGenderSid) {
    /** Female gender */
    AGenderSid[AGenderSid["FEMALE"] = 2] = "FEMALE";
    /** Male gender */
    AGenderSid[AGenderSid["MALE"] = 1] = "MALE";
    /** Gender is undefined in cases where the user preferred not to identify their gender */
    AGenderSid[AGenderSid["UNDEFINED"] = 3] = "UNDEFINED";
})(AGenderSid || (exports.AGenderSid = AGenderSid = {}));
/** Status of the contract of a ticket order: the decision on the terms and conditions of the event that the order was */
var WlTicketTicketContractStatusEnum;
(function (WlTicketTicketContractStatusEnum) {
    /** The buyer agreed to the terms and conditions of the event */
    WlTicketTicketContractStatusEnum[WlTicketTicketContractStatusEnum["AGREE"] = 1] = "AGREE";
    /** The event had no terms and conditions when the order was sold, so there was nothing to agree to */
    WlTicketTicketContractStatusEnum[WlTicketTicketContractStatusEnum["NOT_REQUIRED"] = 3] = "NOT_REQUIRED";
    /** The staff member who made the sale skipped the terms and conditions of the event */
    WlTicketTicketContractStatusEnum[WlTicketTicketContractStatusEnum["SKIP"] = 2] = "SKIP";
})(WlTicketTicketContractStatusEnum || (exports.WlTicketTicketContractStatusEnum = WlTicketTicketContractStatusEnum = {}));
/** The source of a visit. */
var WlModeModeSid;
(function (WlModeModeSid) {
    /** Action made via Api Endpoint. Default for leads created via API, unless overridden */
    WlModeModeSid[WlModeModeSid["API"] = 28] = "API";
    /** Registered through `Azure` */
    WlModeModeSid[WlModeModeSid["AZURE"] = 21] = "AZURE";
    /** Visit has been checked-in by Brivo Door Access */
    WlModeModeSid[WlModeModeSid["BRIVO_DOOR_ACCESS"] = 31] = "BRIVO_DOOR_ACCESS";
    /** Purchase created by a bulk billing batch charge */
    WlModeModeSid[WlModeModeSid["BULK_BILLING"] = 33] = "BULK_BILLING";
    /** Visit has been created by `CENTRED` */
    WlModeModeSid[WlModeModeSid["CENTRED"] = 23] = "CENTRED";
    /** Visit has been created by `ClassPass` */
    WlModeModeSid[WlModeModeSid["CLASSPASS_BOOKING"] = 8] = "CLASSPASS_BOOKING";
    /** Debt paid via collections */
    WlModeModeSid[WlModeModeSid["COLLECTIONS"] = 22] = "COLLECTIONS";
    /** Debt paid via collections */
    WlModeModeSid[WlModeModeSid["COLLECTIONS_FUTURE"] = 26] = "COLLECTIONS_FUTURE";
    /** Action from Concerto */
    WlModeModeSid[WlModeModeSid["CONCERTO"] = 27] = "CONCERTO";
    /** Action made via email */
    WlModeModeSid[WlModeModeSid["EMAIL"] = 18] = "EMAIL";
    /** The booking is made by the application of Explorer */
    WlModeModeSid[WlModeModeSid["EXPLORER"] = 36] = "EXPLORER";
    /** Indicating that the source is Facebook */
    WlModeModeSid[WlModeModeSid["FACEBOOK"] = 20] = "FACEBOOK";
    /** Action from Go High Level */
    WlModeModeSid[WlModeModeSid["GO_HIGH_LEVEL"] = 30] = "GO_HIGH_LEVEL";
    /** Indicating that the source is Google */
    WlModeModeSid[WlModeModeSid["GOOGLE"] = 19] = "GOOGLE";
    /** Visit has been created by Google Booking Service */
    WlModeModeSid[WlModeModeSid["GOOGLE_BOOKING"] = 7] = "GOOGLE_BOOKING";
    /** Visit has been created by `GymPass` */
    WlModeModeSid[WlModeModeSid["GYMPASS_BOOKING"] = 14] = "GYMPASS_BOOKING";
    /** Visit was created during import */
    WlModeModeSid[WlModeModeSid["IMPORT"] = 5] = "IMPORT";
    /** Action made via microsite */
    WlModeModeSid[WlModeModeSid["MICROSITE"] = 12] = "MICROSITE";
    /** Indicating that the source is Microsoft */
    WlModeModeSid[WlModeModeSid["MICROSOFT"] = 24] = "MICROSOFT";
    /** Client booked session on My Presence Site */
    WlModeModeSid[WlModeModeSid["MY_PRESENCE_SITE"] = 13] = "MY_PRESENCE_SITE";
    /** Visit has been created by `Passport Door Access` */
    WlModeModeSid[WlModeModeSid["PASSPORT_DOOR_ACCESS"] = 32] = "PASSPORT_DOOR_ACCESS";
    /** Action made via SMS */
    WlModeModeSid[WlModeModeSid["SMS"] = 17] = "SMS";
    /** Staff booked session from spa backend */
    WlModeModeSid[WlModeModeSid["SPA_BACKEND"] = 4] = "SPA_BACKEND";
    /** Client booked session from spa frontend */
    WlModeModeSid[WlModeModeSid["SPA_FRONTEND"] = 3] = "SPA_FRONTEND";
    /** Staff member checked the client in at the staff check-in kiosk */
    WlModeModeSid[WlModeModeSid["STAFF_KIOSK"] = 35] = "STAFF_KIOSK";
    /** Created by system */
    WlModeModeSid[WlModeModeSid["SYSTEM"] = 10] = "SYSTEM";
    /** Means that we did not define mode */
    WlModeModeSid[WlModeModeSid["UNDEFINED"] = 6] = "UNDEFINED";
    /** Sale made automatically on wait list promotion */
    WlModeModeSid[WlModeModeSid["WAIT_LIST_PROMOTION"] = 34] = "WAIT_LIST_PROMOTION";
    /** Client booked session from Attendance Web App */
    WlModeModeSid[WlModeModeSid["WEB_APP_ATTENDANCE"] = 16] = "WEB_APP_ATTENDANCE";
    /** Client checked-in for the session through Check-In Web App */
    WlModeModeSid[WlModeModeSid["WEB_APP_CHECK_IN"] = 15] = "WEB_APP_CHECK_IN";
    /** Staff booked session for client from website backend */
    WlModeModeSid[WlModeModeSid["WEB_BACKEND"] = 2] = "WEB_BACKEND";
    /** Client booked session from website frontend */
    WlModeModeSid[WlModeModeSid["WEB_FRONTEND"] = 1] = "WEB_FRONTEND";
    /** Action made via widget (purchase, book etc) */
    WlModeModeSid[WlModeModeSid["WIDGET"] = 11] = "WIDGET";
    /** Action from Zapier */
    WlModeModeSid[WlModeModeSid["ZAPIER"] = 25] = "ZAPIER";
})(WlModeModeSid || (exports.WlModeModeSid = WlModeModeSid = {}));
/** List of tuition statuses. */
var WlTuitionTuitionPlanStatusEnum;
(function (WlTuitionTuitionPlanStatusEnum) {
    /** Tuition plan status - in progress right now */
    WlTuitionTuitionPlanStatusEnum[WlTuitionTuitionPlanStatusEnum["IN_PROGRESS"] = 1] = "IN_PROGRESS";
    /** Tuition plan status - cancelled */
    WlTuitionTuitionPlanStatusEnum[WlTuitionTuitionPlanStatusEnum["CANCELLED"] = 2] = "CANCELLED";
    /** Tuition plan status - completed */
    WlTuitionTuitionPlanStatusEnum[WlTuitionTuitionPlanStatusEnum["COMPLETED"] = 3] = "COMPLETED";
    /** Tuition plan status - undefined */
    WlTuitionTuitionPlanStatusEnum[WlTuitionTuitionPlanStatusEnum["UNDEFINED"] = 5] = "UNDEFINED";
    /** Tuition plan status - upcoming */
    WlTuitionTuitionPlanStatusEnum[WlTuitionTuitionPlanStatusEnum["UPCOMING"] = 4] = "UPCOMING";
})(WlTuitionTuitionPlanStatusEnum || (exports.WlTuitionTuitionPlanStatusEnum = WlTuitionTuitionPlanStatusEnum = {}));
/** Identifiers for services types. */
var RsServiceSid;
(function (RsServiceSid) {
    /** Appointments */
    RsServiceSid[RsServiceSid["APPOINTMENT"] = 1] = "APPOINTMENT";
    /** Classes */
    RsServiceSid[RsServiceSid["CLASSES"] = 2] = "CLASSES";
    /** Enrolments */
    RsServiceSid[RsServiceSid["ENROLLMENT"] = 3] = "ENROLLMENT";
    /** Resources */
    RsServiceSid[RsServiceSid["RESOURCE"] = 5] = "RESOURCE";
    /** Visits */
    RsServiceSid[RsServiceSid["VISIT"] = 4] = "VISIT";
})(RsServiceSid || (exports.RsServiceSid = RsServiceSid = {}));
/** A list of purchase types. */
var RsPurchaseItemSid;
(function (RsPurchaseItemSid) {
    /** Personal user's account refill */
    RsPurchaseItemSid[RsPurchaseItemSid["ACCOUNT"] = 7] = "ACCOUNT";
    /** Business account payment */
    RsPurchaseItemSid[RsPurchaseItemSid["ACCOUNT_BUSINESS"] = 11] = "ACCOUNT_BUSINESS";
    /** Single appointment reservation */
    RsPurchaseItemSid[RsPurchaseItemSid["APPOINTMENT"] = 8] = "APPOINTMENT";
    /** Single appointment reservation with deposit */
    RsPurchaseItemSid[RsPurchaseItemSid["APPOINTMENT_DEPOSIT"] = 18] = "APPOINTMENT_DEPOSIT";
    /** Tips for the appointment */
    RsPurchaseItemSid[RsPurchaseItemSid["APPOINTMENT_TIP"] = 22] = "APPOINTMENT_TIP";
    /** Expense that comes along with the payment business. It contains information about additional services which are */
    RsPurchaseItemSid[RsPurchaseItemSid["BUSINESS_EXPENSE"] = 16] = "BUSINESS_EXPENSE";
    /** A skipped purchase for the business account */
    RsPurchaseItemSid[RsPurchaseItemSid["BUSINESS_SKIP"] = 17] = "BUSINESS_SKIP";
    /** Business subscription payment */
    RsPurchaseItemSid[RsPurchaseItemSid["BUSINESS_SUBSCRIPTION"] = 23] = "BUSINESS_SUBSCRIPTION";
    /** Single classes */
    RsPurchaseItemSid[RsPurchaseItemSid["CLASS_PERIOD"] = 2] = "CLASS_PERIOD";
    /** Collectors payments */
    RsPurchaseItemSid[RsPurchaseItemSid["COLLECTOR_DEBT"] = 24] = "COLLECTOR_DEBT";
    /** Arbitrary money withdrawal with comment */
    RsPurchaseItemSid[RsPurchaseItemSid["COMMENT"] = 13] = "COMMENT";
    /** Gift Cards */
    RsPurchaseItemSid[RsPurchaseItemSid["COUPON"] = 10] = "COUPON";
    /** Events and enrollments. Client can not book only one class, he needs to book the whole enrollment */
    RsPurchaseItemSid[RsPurchaseItemSid["ENROLLMENT"] = 4] = "ENROLLMENT";
    /** Enrollment reservation with a deposit */
    RsPurchaseItemSid[RsPurchaseItemSid["ENROLLMENT_DEPOSIT"] = 19] = "ENROLLMENT_DEPOSIT";
    /** Enrollment reservation with a discount */
    RsPurchaseItemSid[RsPurchaseItemSid["ENROLLMENT_DISCOUNT"] = 21] = "ENROLLMENT_DISCOUNT";
    /** Payment by an installment plan */
    RsPurchaseItemSid[RsPurchaseItemSid["INSTALLMENT"] = 14] = "INSTALLMENT";
    /** Recurrent payments */
    RsPurchaseItemSid[RsPurchaseItemSid["MEMBERSHIP"] = 3] = "MEMBERSHIP";
    /** Products */
    RsPurchaseItemSid[RsPurchaseItemSid["PRODUCT"] = 9] = "PRODUCT";
    /** Promotions */
    RsPurchaseItemSid[RsPurchaseItemSid["PROMOTION"] = 1] = "PROMOTION";
    /** Early cancellation fee for a memberships */
    RsPurchaseItemSid[RsPurchaseItemSid["PROMOTION_CANCEL_FEE"] = 25] = "PROMOTION_CANCEL_FEE";
    /** A purchase to renew a promotion */
    RsPurchaseItemSid[RsPurchaseItemSid["PROMOTION_RENEW"] = 12] = "PROMOTION_RENEW";
    /** A purchase to book an asset */
    RsPurchaseItemSid[RsPurchaseItemSid["RESOURCE"] = 15] = "RESOURCE";
    /** A purchase to book a deposit asset */
    RsPurchaseItemSid[RsPurchaseItemSid["RESOURCE_DEPOSIT"] = 20] = "RESOURCE_DEPOSIT";
    /** Purchase item for appointments */
    RsPurchaseItemSid[RsPurchaseItemSid["SERVICE"] = 6] = "SERVICE";
    /** Ticket purchase item */
    RsPurchaseItemSid[RsPurchaseItemSid["TICKET"] = 29] = "TICKET";
    /** Tuition purchase item */
    RsPurchaseItemSid[RsPurchaseItemSid["TUITION"] = 26] = "TUITION";
    /** Tuition fee purchase item */
    RsPurchaseItemSid[RsPurchaseItemSid["TUITION_FEE"] = 27] = "TUITION_FEE";
    /** Tuition prorate purchase item */
    RsPurchaseItemSid[RsPurchaseItemSid["TUITION_PRORATE"] = 28] = "TUITION_PRORATE";
})(RsPurchaseItemSid || (exports.RsPurchaseItemSid = RsPurchaseItemSid = {}));
/** A list of types of mail copies. */
var RsMailCopySid;
(function (RsMailCopySid) {
    /** Blind carbon copy */
    RsMailCopySid[RsMailCopySid["BCC"] = 2] = "BCC";
    /** Carbon copy */
    RsMailCopySid[RsMailCopySid["CC"] = 1] = "CC";
})(RsMailCopySid || (exports.RsMailCopySid = RsMailCopySid = {}));
/** Why the system cancelled a class session by itself. */
var WlClassesCancelCancelReasonEnum;
(function (WlClassesCancelCancelReasonEnum) {
    /** Fewer clients were booked into the session than the minimum of the rule of the business or of the class, when */
    WlClassesCancelCancelReasonEnum[WlClassesCancelCancelReasonEnum["LOW_ATTENDANCE"] = 1] = "LOW_ATTENDANCE";
})(WlClassesCancelCancelReasonEnum || (exports.WlClassesCancelCancelReasonEnum = WlClassesCancelCancelReasonEnum = {}));
/** The step of the funds of a Stripe dispute that failed, and that Finance must do by hand. */
var ThothWlPayDisputeFinanceMailFailEnum;
(function (ThothWlPayDisputeFinanceMailFailEnum) {
    /** The funds came back to the platform, but the code did not recover them from the studio */
    ThothWlPayDisputeFinanceMailFailEnum[ThothWlPayDisputeFinanceMailFailEnum["REINSTATED"] = 3] = "REINSTATED";
    /** The studio was not repaid after a won dispute */
    ThothWlPayDisputeFinanceMailFailEnum[ThothWlPayDisputeFinanceMailFailEnum["REPAY"] = 2] = "REPAY";
    /** The transfer of the disputed payment was not reversed */
    ThothWlPayDisputeFinanceMailFailEnum[ThothWlPayDisputeFinanceMailFailEnum["REVERSE"] = 1] = "REVERSE";
})(ThothWlPayDisputeFinanceMailFailEnum || (exports.ThothWlPayDisputeFinanceMailFailEnum = ThothWlPayDisputeFinanceMailFailEnum = {}));
/** List of pay exceptions. */
var ThothWlPayPayExceptionSid;
(function (ThothWlPayPayExceptionSid) {
    /** Invalid ABA number chosen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ABAN_EMPTY"] = 58] = "ABAN_EMPTY";
    /** Invalid ABA number chosen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ABAN_INVALID"] = 57] = "ABAN_INVALID";
    /** User Authentication Failed */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCESS_AUTHENTICATE"] = 160] = "ACCESS_AUTHENTICATE";
    /** Authentication token is not valid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCESS_TOKEN_INVALID"] = 181] = "ACCESS_TOKEN_INVALID";
    /** Account payment entry method is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_ENTRY_EMPTY"] = 63] = "ACCOUNT_ENTRY_EMPTY";
    /** Account holder type is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_HOLDER_EMPTY"] = 64] = "ACCOUNT_HOLDER_EMPTY";
    /** Account name is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_NAME_EMPTY"] = 59] = "ACCOUNT_NAME_EMPTY";
    /** Account name is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_NAME_LONG"] = 60] = "ACCOUNT_NAME_LONG";
    /** Account number is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_NUMBER_EMPTY"] = 61] = "ACCOUNT_NUMBER_EMPTY";
    /** Account number invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_NUMBER_INVALID"] = 67] = "ACCOUNT_NUMBER_INVALID";
    /** Account number is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_NUMBER_LONG"] = 62] = "ACCOUNT_NUMBER_LONG";
    /** Account number is too short */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_NUMBER_SHORT"] = 66] = "ACCOUNT_NUMBER_SHORT";
    /** Account owner name does not equal billing name */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_OWNER_DOES_NOT_MATCH"] = 182] = "ACCOUNT_OWNER_DOES_NOT_MATCH";
    /** Account owner is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_OWNER_EMPTY"] = 69] = "ACCOUNT_OWNER_EMPTY";
    /** Account name is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_OWNER_LONG"] = 70] = "ACCOUNT_OWNER_LONG";
    /** Account type is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACCOUNT_TYPE_EMPTY"] = 65] = "ACCOUNT_TYPE_EMPTY";
    /** ACH check type or account type is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_ACCOUNT_TYPE"] = 185] = "ACH_ACCOUNT_TYPE";
    /** ACH: Account Closed */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E02"] = 198] = "ACH_E02";
    /** ACH: No Account / Unable to Locate Account */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E03"] = 199] = "ACH_E03";
    /** ACH: Invalid Account Number */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E04"] = 200] = "ACH_E04";
    /** ACH: Unauthorized Debit to Consumer Account Using Corporate SEC Code */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E05"] = 201] = "ACH_E05";
    /** ACH: Authorization Revoked by Customer */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E07"] = 202] = "ACH_E07";
    /** ACH: Payment Stopped */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E08"] = 203] = "ACH_E08";
    /** ACH: Customer Advises Originator Not Known / Not Authorized */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E10"] = 204] = "ACH_E10";
    /** ACH: Customer Advises Entry Not in Accordance with Authorization */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E11"] = 205] = "ACH_E11";
    /** ACH: RDFI Not Qualified to Participate */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E13"] = 206] = "ACH_E13";
    /** ACH: Representative Payee Deceased or Unable to Continue */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E14"] = 207] = "ACH_E14";
    /** ACH: Beneficiary or Account Holder Deceased */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E15"] = 208] = "ACH_E15";
    /** ACH: Account Frozen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E16"] = 209] = "ACH_E16";
    /** ACH: Invalid Account Number under Questionable Circumstances */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E17"] = 210] = "ACH_E17";
    /** ACH: Non-Transaction Account */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E20"] = 211] = "ACH_E20";
    /** ACH: Corporate Customer Advises Not Authorized */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E29"] = 212] = "ACH_E29";
    /** ACH: Invalid Image */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E92"] = 213] = "ACH_E92";
    /** ACH: Non-Negotiable */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E93"] = 214] = "ACH_E93";
    /** ACH: Breach of Warranty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E95"] = 215] = "ACH_E95";
    /** ACH: Counterfeit / Forgery */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E96"] = 216] = "ACH_E96";
    /** ACH: Refer to Maker */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_E97"] = 217] = "ACH_E97";
    /** Insufficient funds */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R01"] = 124] = "ACH_R01";
    /** Bank account closed */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R02"] = 125] = "ACH_R02";
    /** No bank account/unable to locate account */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R03"] = 126] = "ACH_R03";
    /** Invalid bank account number */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R04"] = 127] = "ACH_R04";
    /** Unauthorized Debit to Consumer Account Using Corporate SEC Code */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R05"] = 128] = "ACH_R05";
    /** Returned per ODFI request */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R06"] = 129] = "ACH_R06";
    /** Authorization revoked by customer */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R07"] = 130] = "ACH_R07";
    /** Payment stopped */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R08"] = 131] = "ACH_R08";
    /** Uncollected funds */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R09"] = 132] = "ACH_R09";
    /** Customer advises not authorized */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R10"] = 133] = "ACH_R10";
    /** Check truncation entry return */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R11"] = 134] = "ACH_R11";
    /** Branch sold to another RDFI */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R12"] = 135] = "ACH_R12";
    /** RDFI not qualified to participate */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R13"] = 136] = "ACH_R13";
    /** Representative payee deceased or unable to continue in that capacity */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R14"] = 137] = "ACH_R14";
    /** Beneficiary or bank account holder */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R15"] = 138] = "ACH_R15";
    /** Bank account frozen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R16"] = 139] = "ACH_R16";
    /** File record edit criteria */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R17"] = 140] = "ACH_R17";
    /** Improper effective entry date */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R18"] = 141] = "ACH_R18";
    /** Amount field error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R19"] = 142] = "ACH_R19";
    /** Non-payment bank account */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R20"] = 143] = "ACH_R20";
    /** Invalid company ID number */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R21"] = 144] = "ACH_R21";
    /** Invalid individual ID number */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R22"] = 145] = "ACH_R22";
    /** Credit entry refused by receiver */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R23"] = 146] = "ACH_R23";
    /** Duplicate entry */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R24"] = 147] = "ACH_R24";
    /** Addenda error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R25"] = 148] = "ACH_R25";
    /** Mandatory field error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R26"] = 149] = "ACH_R26";
    /** Trace number error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R27"] = 150] = "ACH_R27";
    /** Transit routing number check digit error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R28"] = 151] = "ACH_R28";
    /** Corporate customer advises not authorized */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R29"] = 152] = "ACH_R29";
    /** RDFI not participant in check truncation program */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R30"] = 153] = "ACH_R30";
    /** Permissible return entry (CCD and CTX only) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R31"] = 154] = "ACH_R31";
    /** RDFI non-settlement */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R32"] = 155] = "ACH_R32";
    /** Return of XCK entry */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R33"] = 156] = "ACH_R33";
    /** Limited participation RDFI */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R34"] = 157] = "ACH_R34";
    /** Return of improper debit entry */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R35"] = 158] = "ACH_R35";
    /** ACH: Return of Improper Credit Entry */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R36"] = 218] = "ACH_R36";
    /** ACH: Source Document Presented for Payment */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R37"] = 219] = "ACH_R37";
    /** ACH: Stop Payment on Source Document */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R38"] = 220] = "ACH_R38";
    /** ACH: Improper Source Document */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R39"] = 221] = "ACH_R39";
    /** ACH: Return of ENR Entry by Federal Government Agency */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R40"] = 222] = "ACH_R40";
    /** ACH: Invalid Transaction Code */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R41"] = 223] = "ACH_R41";
    /** ACH: Routing Number / Check Digit Error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R42"] = 224] = "ACH_R42";
    /** ACH: Invalid DFI Account Number */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R43"] = 225] = "ACH_R43";
    /** ACH: Invalid Individual ID Number / Identification */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R44"] = 226] = "ACH_R44";
    /** ACH: Invalid Individual Name / Company Name */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R45"] = 227] = "ACH_R45";
    /** ACH: Invalid Representative Payee Indicator */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R46"] = 228] = "ACH_R46";
    /** ACH: Duplicate Enrollment */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R47"] = 229] = "ACH_R47";
    /** ACH: State Law Affecting RCK Acceptance */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R50"] = 230] = "ACH_R50";
    /** ACH: Item is Ineligible, Notice Not Provided, etc */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R51"] = 231] = "ACH_R51";
    /** ACH: Stop Payment on Item (Adjustment Entries) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R52"] = 232] = "ACH_R52";
    /** ACH: Item and ACH Entry Presented for Payment */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R53"] = 233] = "ACH_R53";
    /** ACH: Misrouted Return */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R61"] = 234] = "ACH_R61";
    /** ACH: Incorrect Trace Number */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R62"] = 235] = "ACH_R62";
    /** ACH: Incorrect Dollar Amount */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R63"] = 236] = "ACH_R63";
    /** ACH: Incorrect Individual Identification */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R64"] = 237] = "ACH_R64";
    /** ACH: Incorrect Transaction Code */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R65"] = 238] = "ACH_R65";
    /** ACH: Incorrect Company Identification */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R66"] = 239] = "ACH_R66";
    /** ACH: Duplicate Return */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R67"] = 240] = "ACH_R67";
    /** ACH: Untimely Return */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R68"] = 241] = "ACH_R68";
    /** ACH: Multiple Errors */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R69"] = 242] = "ACH_R69";
    /** ACH: Permissible Return Entry Not Accepted */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R70"] = 243] = "ACH_R70";
    /** ACH: Misrouted Dishonored Return */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R71"] = 244] = "ACH_R71";
    /** ACH: Untimely Dishonored Return */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R72"] = 245] = "ACH_R72";
    /** ACH: Timely Original Return */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R73"] = 246] = "ACH_R73";
    /** ACH: Corrected Return */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R74"] = 247] = "ACH_R74";
    /** ACH: Return Not a Duplicate */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R75"] = 248] = "ACH_R75";
    /** ACH: No Errors Found */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R76"] = 249] = "ACH_R76";
    /** ACH: IAT Entry Coding Error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R80"] = 250] = "ACH_R80";
    /** ACH: Non-Participant in IAT Program */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R81"] = 251] = "ACH_R81";
    /** ACH: Invalid Foreign Receiving DFI Identification */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R82"] = 252] = "ACH_R82";
    /** ACH: Foreign Receiving DFI Unable to Settle */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R83"] = 253] = "ACH_R83";
    /** ACH: Entry Not Processed by Gateway */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R84"] = 254] = "ACH_R84";
    /** ACH: Incorrectly Coded Outbound International Payment */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_R85"] = 255] = "ACH_R85";
    /** ACH payment method is not supported by processor */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_SUPPORT"] = 105] = "ACH_SUPPORT";
    /** ACH error: uncollected */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ACH_UNCOLLECTED"] = 123] = "ACH_UNCOLLECTED";
    /** Invalid payment address chosen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ADDRESS_INVALID"] = 39] = "ADDRESS_INVALID";
    /** Chosen payment address does not exist */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["ADDRESS_NX"] = 40] = "ADDRESS_NX";
    /** Disagreement with the Payment Agreement */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["AGREEMENT_DISAGREE"] = 176] = "AGREEMENT_DISAGREE";
    /** Amount was unexpectedly changed during the purchase process */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["AMOUNT_CHANGE"] = 179] = "AMOUNT_CHANGE";
    /** Sum of amounts for all individual payment sources does not equal the total expected amount */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["AMOUNT_CONSOLIDATE"] = 35] = "AMOUNT_CONSOLIDATE";
    /** Total package price can't be divided equally between package items without loosing cents */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["AMOUNT_CONSOLIDATE_PACKAGE"] = 191] = "AMOUNT_CONSOLIDATE_PACKAGE";
    /** Amount is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["AMOUNT_INVALID"] = 34] = "AMOUNT_INVALID";
    /** Total price of cart greater than `1000000000.00` */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["AMOUNT_TOTAL"] = 75] = "AMOUNT_TOTAL";
    /** Amount equals zero */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["AMOUNT_ZERO"] = 32] = "AMOUNT_ZERO";
    /** AVS verification failed. Postal code or address are invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["AVS"] = 14] = "AVS";
    /** Invalid bank account ID */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["BANK_ACCOUNT_INVALID"] = 79] = "BANK_ACCOUNT_INVALID";
    /** Bank account ID does not exist */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["BANK_ACCOUNT_NX"] = 80] = "BANK_ACCOUNT_NX";
    /** Bank state branch is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["BSB_EMPTY"] = 77] = "BSB_EMPTY";
    /** Bank state branch is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["BSB_INVALID"] = 78] = "BSB_INVALID";
    /** This business is a lost customer */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["BUSINESS_CHURN"] = 173] = "BUSINESS_CHURN";
    /** Client must call issuer for further information */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CALL"] = 17] = "CALL";
    /** Element which should be paid with this payment has been canceled and payment should be blocked */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CANCELED"] = 177] = "CANCELED";
    /** Card data is valid, but you can not pay with it (e.g. hold placed on card) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_DECLINE"] = 5] = "CARD_DECLINE";
    /** Invalid payment card chosen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_INVALID"] = 42] = "CARD_INVALID";
    /** No such card issuer */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_ISSUER_INVALID"] = 184] = "CARD_ISSUER_INVALID";
    /** Card over limit */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_LIMIT"] = 73] = "CARD_LIMIT";
    /** Payment card nickname is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_NAME_EMPTY"] = 46] = "CARD_NAME_EMPTY";
    /** Payment card nickname is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_NAME_LONG"] = 47] = "CARD_NAME_LONG";
    /** The customer’s bank has declined the transaction as the credit card number has failed a security check, or the */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_NOT_HONOR"] = 71] = "CARD_NOT_HONOR";
    /** Insufficient funds available */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_NSF"] = 72] = "CARD_NSF";
    /** Chosen payment card does not exist */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_NX"] = 43] = "CARD_NX";
    /** User has chosen payment card but he had no such rights */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_SELECT"] = 44] = "CARD_SELECT";
    /** Card unsupported */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CARD_UNSUPPORTED"] = 190] = "CARD_UNSUPPORTED";
    /** The bank has declined the payment and asks for a challenge of 3-D Secure */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CHALLENGE_REQUIRED"] = 10] = "CHALLENGE_REQUIRED";
    /** Comment for payment method too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["COMMENT_LONG"] = 99] = "COMMENT_LONG";
    /** Can't connect to payment gateway */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CONNECT"] = 8] = "CONNECT";
    /** Unsupported country */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["COUNTRY_UNSUPPORTED"] = 164] = "COUNTRY_UNSUPPORTED";
    /** Gift card belongs to a foreign business */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["COUPON_BUSINESS"] = 55] = "COUPON_BUSINESS";
    /** Invalid payment card chosen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["COUPON_CURRENCY"] = 54] = "COUPON_CURRENCY";
    /** Coupon is inactive */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["COUPON_INACTIVE"] = 97] = "COUPON_INACTIVE";
    /** Coupon code is invalid (invalid length, or invalid characters encountered) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["COUPON_INVALID"] = 51] = "COUPON_INVALID";
    /** Invalid payment card chosen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["COUPON_NX"] = 52] = "COUPON_NX";
    /** Coupon is redeemed already */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["COUPON_REDEEM"] = 53] = "COUPON_REDEEM";
    /** Card credentials (number, csc, month, year) change ability is disabled. E.g. payment processor may not support */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CREDENTIAL_SUPPORT"] = 76] = "CREDENTIAL_SUPPORT";
    /** Invalid card security code (CSC) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CSC_EMPTY"] = 21] = "CSC_EMPTY";
    /** Invalid card security code (CSC) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["CSC_INVALID"] = 2] = "CSC_INVALID";
    /** Card is expired */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["DATE_EXPIRE"] = 24] = "DATE_EXPIRE";
    /** Card is inactive */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["DATE_INACTIVE"] = 163] = "DATE_INACTIVE";
    /** Invalid Expiration Date */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["DATE_INVALID"] = 183] = "DATE_INVALID";
    /** Month is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["DATE_MONTH"] = 22] = "DATE_MONTH";
    /** Multiple usage of this payment method is not allowed */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["DATE_YEAR"] = 23] = "DATE_YEAR";
    /** Duplicate transaction. Transaction data that is selected for comparison is payment gateway-specific */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["DUPLICATE"] = 1] = "DUPLICATE";
    /** Error, caused by one of the following cases: */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["FRAUD"] = 168] = "FRAUD";
    /** Terminal that should be used for payment is not found */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["HARDWARE_NOT_FOUND"] = 196] = "HARDWARE_NOT_FOUND";
    /** Informational field is not filled in */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INFO_EMPTY"] = 9] = "INFO_EMPTY";
    /** Informational field is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INFO_LONG"] = 41] = "INFO_LONG";
    /** Minimum payment amount is less then `1` */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_AMOUNT_MIN"] = 93] = "INSTALLMENT_AMOUNT_MIN";
    /** Installment plan: Number of payment is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_COUNT_FORMAT"] = 85] = "INSTALLMENT_COUNT_FORMAT";
    /** Installment plan: Number of payment is too large */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_COUNT_MAX"] = 87] = "INSTALLMENT_COUNT_MAX";
    /** Installment plan: Number of payment is too small (less then 2) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_COUNT_MIN"] = 86] = "INSTALLMENT_COUNT_MIN";
    /** Installment date is not specified */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_DATE_EMPTY"] = 81] = "INSTALLMENT_DATE_EMPTY";
    /** Installment date format is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_DATE_FORMAT"] = 82] = "INSTALLMENT_DATE_FORMAT";
    /** Installment date is too deep in the future */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_DATE_FUTURE"] = 84] = "INSTALLMENT_DATE_FUTURE";
    /** Installment date is in the past (minimum is today), or the day has changed since the payment form was opened */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_DATE_PAST"] = 83] = "INSTALLMENT_DATE_PAST";
    /** Installment plan: Duration of a period is not allowed */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_DURATION_DISABLE"] = 91] = "INSTALLMENT_DURATION_DISABLE";
    /** Installment plan: Maximum total duration of installment plan is 100 years */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_DURATION_MAX"] = 92] = "INSTALLMENT_DURATION_MAX";
    /** Installment plan: Duration of a period does not exist */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_DURATION_NX"] = 90] = "INSTALLMENT_DURATION_NX";
    /** Installment plan: Number of periods between two consecutive payments is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_PERIOD_FORMAT"] = 88] = "INSTALLMENT_PERIOD_FORMAT";
    /** Installment plan: Number of periods between two consecutive payments is too large */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_PERIOD_MAX"] = 89] = "INSTALLMENT_PERIOD_MAX";
    /** Template of installment plans: template is not selected */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_TEMPLATE_EMPTY"] = 95] = "INSTALLMENT_TEMPLATE_EMPTY";
    /** Template of installment plans: ID of the template does not exist */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INSTALLMENT_TEMPLATE_NX"] = 94] = "INSTALLMENT_TEMPLATE_NX";
    /** Internal errors that occurred in the browser (for example, some form data arrived to servers such that user should */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INTERNAL_BROWSER"] = 33] = "INTERNAL_BROWSER";
    /** Security throttling error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INTERNAL_HIT"] = 192] = "INTERNAL_HIT";
    /** Internal merchant error */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INTERNAL_MERCHANT"] = 186] = "INTERNAL_MERCHANT";
    /** Some strange service error (e.g. invalid merchant data passed, data format) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["INTERNAL_SERVER"] = 6] = "INTERNAL_SERVER";
    /** Payer email is required for payment, but empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["MAIL_EMPTY"] = 175] = "MAIL_EMPTY";
    /** The associated merchant account has been closed */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["MERCHANT_ACCOUNT_CLOSED"] = 189] = "MERCHANT_ACCOUNT_CLOSED";
    /** Invalid merchant data */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["MERCHANT_INVALID"] = 7] = "MERCHANT_INVALID";
    /** Transaction was rejected by gateway */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["MERCHANT_REJECT"] = 74] = "MERCHANT_REJECT";
    /** Merchant has invalid settings and does not return customer vault */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["MERCHANT_SETTINGS_VAULT"] = 166] = "MERCHANT_SETTINGS_VAULT";
    /** User has no access to the specified payment method */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["METHOD_ACCESS"] = 18] = "METHOD_ACCESS";
    /** This method does not support authorization request */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["METHOD_AUTHORIZE"] = 96] = "METHOD_AUTHORIZE";
    /** This payment method can not be used with this business */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["METHOD_BUSINESS"] = 19] = "METHOD_BUSINESS";
    /** Multiple usage of this payment method is not allowed */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["METHOD_MULTIPLE"] = 20] = "METHOD_MULTIPLE";
    /** Cardholder name is not typed in */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NAME_EMPTY"] = 25] = "NAME_EMPTY";
    /** Customer name is invalid (contains invalid characters) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NAME_INVALID"] = 106] = "NAME_INVALID";
    /** Cardholder name is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NAME_LONG"] = 26] = "NAME_LONG";
    /** Validation Rejection */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_900"] = 159] = "NMI_PAYSAFE_900";
    /** Not sufficient funds (debits only) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_901"] = 110] = "NMI_PAYSAFE_901";
    /** Payment stopped/recalled */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_903"] = 111] = "NMI_PAYSAFE_903";
    /** Post dated/stale dated */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_904"] = 112] = "NMI_PAYSAFE_904";
    /** Account closed */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_905"] = 113] = "NMI_PAYSAFE_905";
    /** Account transferred */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_906"] = 114] = "NMI_PAYSAFE_906";
    /** No chequing privileges */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_907"] = 115] = "NMI_PAYSAFE_907";
    /** Funds not cleared */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_908"] = 116] = "NMI_PAYSAFE_908";
    /** Payor/payee deceased */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_910"] = 117] = "NMI_PAYSAFE_910";
    /** Account frozen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_911"] = 118] = "NMI_PAYSAFE_911";
    /** Invalid/incorrect account number */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_912"] = 119] = "NMI_PAYSAFE_912";
    /** Incorrect payor/payee name */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_914"] = 120] = "NMI_PAYSAFE_914";
    /** Refused by payor/payee */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_915"] = 121] = "NMI_PAYSAFE_915";
    /** No Return Agreement */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NMI_PAYSAFE_998"] = 122] = "NMI_PAYSAFE_998";
    /** Card number is not typed in */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NUMBER_EMPTY"] = 27] = "NUMBER_EMPTY";
    /** Card number is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NUMBER_INVALID"] = 30] = "NUMBER_INVALID";
    /** Card number is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NUMBER_LONG"] = 28] = "NUMBER_LONG";
    /** Card number is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["NUMBER_SHORT"] = 29] = "NUMBER_SHORT";
    /** Some parameters client has provided are invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PARAMETER"] = 4] = "PARAMETER";
    /** Payment form is in passive mode */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PASSIVE"] = 165] = "PASSIVE";
    /** Error during authentication of the payer */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PAYER_AUTHENTICATION"] = 167] = "PAYER_AUTHENTICATION";
    /** The payment of a pre-authorized debit that waits for the bank was not stopped */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PAYMENT_NOT_STOPPED"] = 11] = "PAYMENT_NOT_STOPPED";
    /** There is other process currently running to update payment. Failed to wait until it ends */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PAYMENT_UPDATE_LOCK"] = 174] = "PAYMENT_UPDATE_LOCK";
    /** Phone number is not specified on user account */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PHONE_EMPTY"] = 107] = "PHONE_EMPTY";
    /** Phone number is invalid */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PHONE_INVALID"] = 178] = "PHONE_INVALID";
    /** Phone number is too long */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PHONE_LONG"] = 108] = "PHONE_LONG";
    /** Transaction error returned by processor */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PROCESSOR_ERROR"] = 98] = "PROCESSOR_ERROR";
    /** Internal error at processor side has occurred */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["PROCESSOR_INTERNAL"] = 109] = "PROCESSOR_INTERNAL";
    /** Refund operation is applied too early */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["REFUND_EARLY"] = 50] = "REFUND_EARLY";
    /** Amount about to refund is larger then the current rest of the transaction */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["REFUND_REST"] = 49] = "REFUND_REST";
    /** Transaction can not be refunded because it is in an invalid status */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["REFUND_STATUS"] = 48] = "REFUND_STATUS";
    /** Invalid region chosen */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["REGION_INVALID"] = 37] = "REGION_INVALID";
    /** Chosen region does not exist */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["REGION_NX"] = 38] = "REGION_NX";
    /** Can not repeat purchase transaction. Reference data is expired and invalid now */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["REPEAT_INVALID"] = 15] = "REPEAT_INVALID";
    /** Error during request to service. In case we have not even got response */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["REQUEST"] = 12] = "REQUEST";
    /** Too many requests */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["REQUEST_THROTTLE"] = 172] = "REQUEST_THROTTLE";
    /** Temporary service error. Repeat request */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["RETRY"] = 3] = "RETRY";
    /** The sale was approved, but the payment source could not be saved, and the reversal of the sale was not */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["SAVE_FAIL_CHARGED"] = 169] = "SAVE_FAIL_CHARGED";
    /** The sale was approved, but the payment source could not be saved, so the sale was refunded */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["SAVE_FAIL_REFUNDED"] = 170] = "SAVE_FAIL_REFUNDED";
    /** The sale of a card was approved, but the card could not be saved, so the sale was voided: nothing was charged */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["SAVE_FAIL_VOIDED"] = 171] = "SAVE_FAIL_VOIDED";
    /** Payment is blocked due security reasons (because payment amount is too large) */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["SECURITY_LARGE"] = 103] = "SECURITY_LARGE";
    /** Only for test, when there is an error in the test that we cannot influence, for example: “server is not available” */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["SKIP_IN_TESTS"] = 188] = "SKIP_IN_TESTS";
    /** Stripe data is empty */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["STRIPE_EMPTY"] = 31] = "STRIPE_EMPTY";
    /** Invalid data on magnetic stripe. Maybe some part does not exist */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["STRIPE_INVALID"] = 16] = "STRIPE_INVALID";
    /** Incorrect payment card type specified */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["TENDER_TYPE_INVALID"] = 195] = "TENDER_TYPE_INVALID";
    /** This recurrent payment token belongs to a different account of this merchant */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["TOKEN_ACCOUNT"] = 161] = "TOKEN_ACCOUNT";
    /** Payment token belongs to a different merchant processor */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["TOKEN_PROCESSOR"] = 162] = "TOKEN_PROCESSOR";
    /** Transaction does not exist. E.g. we want to make refund using nonexistent reference number */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["TRANSACTION_NX"] = 13] = "TRANSACTION_NX";
    /** Transaction is in unexpected status. For example, authorization process started but takes long time. While waiting */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["UNEXPECTED_TRANSACTION_STATUS"] = 187] = "UNEXPECTED_TRANSACTION_STATUS";
    /** If the user who pays through the account is a debtor */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["USER_DEBTOR"] = 194] = "USER_DEBTOR";
    /** If access denied to an anonymous user */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["USER_GUEST"] = 56] = "USER_GUEST";
    /** Error specific for payment processors that stores payer entity */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["USER_NOT_FOUND"] = 197] = "USER_NOT_FOUND";
    /** Some unpredicted error happened during void on processor side */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["VOID_ERROR"] = 193] = "VOID_ERROR";
    /** Operation Void is not possible, it's too late to do it */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["VOID_LATE"] = 180] = "VOID_LATE";
    /** Void operation can be done only for a total transaction amount and cannot be partial */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["VOID_PARTIAL"] = 100] = "VOID_PARTIAL";
    /** Void operation is restricted by rules of the system */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["VOID_RESTRICT"] = 102] = "VOID_RESTRICT";
    /** Void operation is not supported by the merchant processor */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["VOID_SUPPORT"] = 101] = "VOID_SUPPORT";
    /** Timeout waiting for settlement */
    ThothWlPayPayExceptionSid[ThothWlPayPayExceptionSid["WAIT_TIMEOUT"] = 104] = "WAIT_TIMEOUT";
})(ThothWlPayPayExceptionSid || (exports.ThothWlPayPayExceptionSid = ThothWlPayPayExceptionSid = {}));
/** List of outcomes of a CAASI Phone Agent call. */
var WlAiAgentPhoneCallOutcomeEnum;
(function (WlAiAgentPhoneCallOutcomeEnum) {
    /** The call was resolved by CAASI without staff involvement */
    WlAiAgentPhoneCallOutcomeEnum[WlAiAgentPhoneCallOutcomeEnum["RESOLVED"] = 1] = "RESOLVED";
    /** The call was transferred to a live staff member */
    WlAiAgentPhoneCallOutcomeEnum[WlAiAgentPhoneCallOutcomeEnum["TRANSFERRED"] = 2] = "TRANSFERRED";
    /** The caller requested a callback from staff */
    WlAiAgentPhoneCallOutcomeEnum[WlAiAgentPhoneCallOutcomeEnum["CALLBACK_REQUESTED"] = 3] = "CALLBACK_REQUESTED";
})(WlAiAgentPhoneCallOutcomeEnum || (exports.WlAiAgentPhoneCallOutcomeEnum = WlAiAgentPhoneCallOutcomeEnum = {}));
/** Possible website subscription plans. */
var WlBusinessAccountWebsiteSid;
(function (WlBusinessAccountWebsiteSid) {
    /** Basic edition */
    WlBusinessAccountWebsiteSid[WlBusinessAccountWebsiteSid["BASIC"] = 4] = "BASIC";
    /** Enterprise edition */
    WlBusinessAccountWebsiteSid[WlBusinessAccountWebsiteSid["ENTERPRISE"] = 3] = "ENTERPRISE";
    /** No payments considered */
    WlBusinessAccountWebsiteSid[WlBusinessAccountWebsiteSid["NONE"] = 1] = "NONE";
    /** Premium edition */
    WlBusinessAccountWebsiteSid[WlBusinessAccountWebsiteSid["PREMIUM"] = 5] = "PREMIUM";
    /** Professional edition */
    WlBusinessAccountWebsiteSid[WlBusinessAccountWebsiteSid["PRO"] = 2] = "PRO";
})(WlBusinessAccountWebsiteSid || (exports.WlBusinessAccountWebsiteSid = WlBusinessAccountWebsiteSid = {}));
/** A class for managing time intervals. */
var ADurationSid;
(function (ADurationSid) {
    /** Days */
    ADurationSid[ADurationSid["DAY"] = 4] = "DAY";
    /** Hours */
    ADurationSid[ADurationSid["HOUR"] = 3] = "HOUR";
    /** Minutes */
    ADurationSid[ADurationSid["MINUTE"] = 2] = "MINUTE";
    /** Months */
    ADurationSid[ADurationSid["MONTH"] = 5] = "MONTH";
    /** Seconds */
    ADurationSid[ADurationSid["SECOND"] = 1] = "SECOND";
    /** Weeks (7 days) */
    ADurationSid[ADurationSid["WEEK"] = 7] = "WEEK";
    /** Two weeks (14 days) */
    ADurationSid[ADurationSid["WEEK2"] = 9] = "WEEK2";
    /** Foursome of weeks (28 days) */
    ADurationSid[ADurationSid["WEEK4"] = 8] = "WEEK4";
    /** Years */
    ADurationSid[ADurationSid["YEAR"] = 6] = "YEAR";
})(ADurationSid || (exports.ADurationSid = ADurationSid = {}));
/** List of possible plans for FitvidSubscription subscription. */
var WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid;
(function (WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid) {
    /** Basic */
    WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid[WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid["BASIC"] = 2] = "BASIC";
    /** Enterprise */
    WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid[WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid["ENTERPRISE"] = 3] = "ENTERPRISE";
    /** None */
    WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid[WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid["FREE"] = 1] = "FREE";
    /** Premium */
    WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid[WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid["PREMIUM"] = 4] = "PREMIUM";
})(WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid || (exports.WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid = WlBusinessAccountSubscriptionFitvidFitvidSubscriptionSid = {}));
/** Mail types. */
var RsMailSid;
(function (RsMailSid) {
    /** Sent when a client abandons a checkout (used in automations) */
    RsMailSid[RsMailSid["ABANDONED_CHECKOUT"] = 220] = "ABANDONED_CHECKOUT";
    /** Sent by CASSI phone agent, when client requests a booking url */
    RsMailSid[RsMailSid["AI_LINK_BOOK"] = 206] = "AI_LINK_BOOK";
    /** Sent by CASSI phone agent, when client requests a purchase url */
    RsMailSid[RsMailSid["AI_LINK_PURCHASE"] = 207] = "AI_LINK_PURCHASE";
    /** Appointment approved by staff */
    RsMailSid[RsMailSid["APPOINTMENT_APPROVE_STAFF"] = 71] = "APPOINTMENT_APPROVE_STAFF";
    /** Sent when the AI Agent successfully books an appointment */
    RsMailSid[RsMailSid["APPOINTMENT_BOOKED_AI"] = 198] = "APPOINTMENT_BOOKED_AI";
    /** Appointment Cancelled by Client - Early */
    RsMailSid[RsMailSid["APPOINTMENT_CANCEL_EARLY_USER"] = 33] = "APPOINTMENT_CANCEL_EARLY_USER";
    /** Appointment Cancelled by Client - Late */
    RsMailSid[RsMailSid["APPOINTMENT_CANCEL_LATE_USER"] = 35] = "APPOINTMENT_CANCEL_LATE_USER";
    /** Appointment Cancelled Notification - Staff */
    RsMailSid[RsMailSid["APPOINTMENT_CANCEL_STAFF"] = 32] = "APPOINTMENT_CANCEL_STAFF";
    /** Sends to the client when appointment has been cancelled by staff */
    RsMailSid[RsMailSid["APPOINTMENT_CANCEL_STAFF_USER"] = 80] = "APPOINTMENT_CANCEL_STAFF_USER";
    /** Sends to the clients when appointment information has been changed */
    RsMailSid[RsMailSid["APPOINTMENT_CHANGE_GENERAL_CLIENT"] = 114] = "APPOINTMENT_CHANGE_GENERAL_CLIENT";
    /** Sends to the staff members when appointment information has been changed */
    RsMailSid[RsMailSid["APPOINTMENT_CHANGE_GENERAL_STAFF"] = 113] = "APPOINTMENT_CHANGE_GENERAL_STAFF";
    /** Appointment Change Notification - Staff */
    RsMailSid[RsMailSid["APPOINTMENT_CHANGE_STAFF"] = 36] = "APPOINTMENT_CHANGE_STAFF";
    /** Appointment Change Notification - Client */
    RsMailSid[RsMailSid["APPOINTMENT_CHANGE_USER"] = 37] = "APPOINTMENT_CHANGE_USER";
    /** New Appointment Notification - Staff */
    RsMailSid[RsMailSid["APPOINTMENT_CREATE_STAFF"] = 31] = "APPOINTMENT_CREATE_STAFF";
    /** Appointment Confirmation */
    RsMailSid[RsMailSid["APPOINTMENT_CREATE_USER"] = 30] = "APPOINTMENT_CREATE_USER";
    /** Multiple Appointment Confirmation (Client) */
    RsMailSid[RsMailSid["APPOINTMENT_CREATE_USER_MULTIPLE"] = 211] = "APPOINTMENT_CREATE_USER_MULTIPLE";
    /** Notification to a customer about an appointment that has been canceled because not paid */
    RsMailSid[RsMailSid["APPOINTMENT_PAY_CANCEL"] = 189] = "APPOINTMENT_PAY_CANCEL";
    /** Notification to a customer about mandatory payment for an appointment */
    RsMailSid[RsMailSid["APPOINTMENT_PAY_PAY"] = 188] = "APPOINTMENT_PAY_PAY";
    /** Sends one email to a client when several sessions of one or several appointments or single session of recurring */
    RsMailSid[RsMailSid["APPOINTMENT_REPEAT_CANCEL_CLIENT"] = 103] = "APPOINTMENT_REPEAT_CANCEL_CLIENT";
    /** Sends one email to staff when several sessions of one or several appointments or single session of recurring */
    RsMailSid[RsMailSid["APPOINTMENT_REPEAT_CANCEL_STAFF"] = 105] = "APPOINTMENT_REPEAT_CANCEL_STAFF";
    /** Sends one email to a client when several sessions of one or several appointments or single session of recurring */
    RsMailSid[RsMailSid["APPOINTMENT_REPEAT_CANCEL_USER"] = 131] = "APPOINTMENT_REPEAT_CANCEL_USER";
    /** Sends one email to a staff member with the recurring appointment series of clients whose last session comes within the */
    RsMailSid[RsMailSid["APPOINTMENT_REPEAT_ENDING_STAFF"] = 240] = "APPOINTMENT_REPEAT_ENDING_STAFF";
    /** Sends one email to a staff member with the dates of recurring appointments that could not be booked and the series that */
    RsMailSid[RsMailSid["APPOINTMENT_REPEAT_SKIP_STAFF"] = 239] = "APPOINTMENT_REPEAT_SKIP_STAFF";
    /** Sent to staff when the AI Agent receives an appointment request */
    RsMailSid[RsMailSid["APPOINTMENT_REQUEST_AI"] = 200] = "APPOINTMENT_REQUEST_AI";
    /** Requested appointment has been denied */
    RsMailSid[RsMailSid["APPOINTMENT_REQUEST_DENY"] = 88] = "APPOINTMENT_REQUEST_DENY";
    /** Appointment has been requested */
    RsMailSid[RsMailSid["APPOINTMENT_REQUEST_STAFF"] = 89] = "APPOINTMENT_REQUEST_STAFF";
    /** Appointment has been requested */
    RsMailSid[RsMailSid["APPOINTMENT_REQUEST_USER"] = 90] = "APPOINTMENT_REQUEST_USER";
    /** Appointment Wait List Cancellation */
    RsMailSid[RsMailSid["APPOINTMENT_WAIT_REMOVE"] = 195] = "APPOINTMENT_WAIT_REMOVE";
    /** Sent to staff when the AI Agent logs a billing or payment query */
    RsMailSid[RsMailSid["BILLING_RELATED_QUERY"] = 204] = "BILLING_RELATED_QUERY";
    /** Class Booking Confirmation */
    RsMailSid[RsMailSid["BOOK_ADD_CLASS"] = 1] = "BOOK_ADD_CLASS";
    /** Class Booking Notification - Staff */
    RsMailSid[RsMailSid["BOOK_ADD_STAFF"] = 47] = "BOOK_ADD_STAFF";
    /** Sent if a client cancels a booking (used in automations) */
    RsMailSid[RsMailSid["BOOK_CANCEL"] = 210] = "BOOK_CANCEL";
    /** Class Booking (Reservation) Cancelled by Staff */
    RsMailSid[RsMailSid["BOOK_CANCEL_ADMIN_CLASS"] = 23] = "BOOK_CANCEL_ADMIN_CLASS";
    /** Enrollment Booking Cancelled by Staff */
    RsMailSid[RsMailSid["BOOK_CANCEL_ADMIN_ENROLLMENT"] = 57] = "BOOK_CANCEL_ADMIN_ENROLLMENT";
    /** Enrollment Session Cancellation Notification */
    RsMailSid[RsMailSid["BOOK_CANCEL_ENROLLMENT_SESSION"] = 128] = "BOOK_CANCEL_ENROLLMENT_SESSION";
    /** Class Cancelled by Client - Early */
    RsMailSid[RsMailSid["BOOK_CANCEL_FREE_CLASS"] = 3] = "BOOK_CANCEL_FREE_CLASS";
    /** Enrollment Cancelled by Client - Early */
    RsMailSid[RsMailSid["BOOK_CANCEL_FREE_ENROLLMENT"] = 58] = "BOOK_CANCEL_FREE_ENROLLMENT";
    /** Class Cancelled By Client - Late */
    RsMailSid[RsMailSid["BOOK_CANCEL_PENALTY_CLASS"] = 4] = "BOOK_CANCEL_PENALTY_CLASS";
    /** Enrollment Cancelled By Client - Late */
    RsMailSid[RsMailSid["BOOK_CANCEL_PENALTY_ENROLLMENT"] = 59] = "BOOK_CANCEL_PENALTY_ENROLLMENT";
    /** Class Booking Cancellation Notification - Staff */
    RsMailSid[RsMailSid["BOOK_CANCEL_STAFF"] = 48] = "BOOK_CANCEL_STAFF";
    /** Enrollment Booking Confirmation */
    RsMailSid[RsMailSid["BOOK_ENROLLMENT"] = 69] = "BOOK_ENROLLMENT";
    /** Enrollment Booking Cancellation Notification - Staff */
    RsMailSid[RsMailSid["BOOK_ENROLLMENT_CANCEL_STAFF"] = 92] = "BOOK_ENROLLMENT_CANCEL_STAFF";
    /** Enrollment Booking Notification - Staff */
    RsMailSid[RsMailSid["BOOK_ENROLLMENT_STAFF"] = 91] = "BOOK_ENROLLMENT_STAFF";
    /** Thanks for your interest */
    RsMailSid[RsMailSid["BOOK_FIRST"] = 73] = "BOOK_FIRST";
    /** Appointment Wait List Promotion (Client Confirmation Required) */
    RsMailSid[RsMailSid["BOOK_PROMOTE_CONFIRM_APPOINTMENT"] = 169] = "BOOK_PROMOTE_CONFIRM_APPOINTMENT";
    /** Waitlist Promotion (Client Confirmation Required) */
    RsMailSid[RsMailSid["BOOK_PROMOTE_CONFIRM_CLASS"] = 53] = "BOOK_PROMOTE_CONFIRM_CLASS";
    /** Waitlist Promotion (Client Confirmation Required) */
    RsMailSid[RsMailSid["BOOK_PROMOTE_CONFIRM_ENROLLMENT"] = 60] = "BOOK_PROMOTE_CONFIRM_ENROLLMENT";
    /** Appointment Wait List Promotion (Confirmation not Required) */
    RsMailSid[RsMailSid["BOOK_PROMOTE_DIRECT_APPOINTMENT"] = 168] = "BOOK_PROMOTE_DIRECT_APPOINTMENT";
    /** Waitlist Promotion (Client Confirmation Not Required) */
    RsMailSid[RsMailSid["BOOK_PROMOTE_DIRECT_CLASS"] = 8] = "BOOK_PROMOTE_DIRECT_CLASS";
    /** Waitlist Promotion (Client Confirmation Not Required) */
    RsMailSid[RsMailSid["BOOK_PROMOTE_DIRECT_ENROLLMENT"] = 61] = "BOOK_PROMOTE_DIRECT_ENROLLMENT";
    /** Class Reminder */
    RsMailSid[RsMailSid["BOOK_REMIND_CLASS"] = 25] = "BOOK_REMIND_CLASS";
    /** Enrollment Reminder */
    RsMailSid[RsMailSid["BOOK_REMIND_ENROLLMENT"] = 62] = "BOOK_REMIND_ENROLLMENT";
    /** Multiple Appointment Reminder (Client) */
    RsMailSid[RsMailSid["BOOK_REMIND_SERVICE_LIST_USER"] = 234] = "BOOK_REMIND_SERVICE_LIST_USER";
    /** Appointment Reminder - Staff */
    RsMailSid[RsMailSid["BOOK_REMIND_SERVICE_STAFF"] = 27] = "BOOK_REMIND_SERVICE_STAFF";
    /** Appointment Reminder */
    RsMailSid[RsMailSid["BOOK_REMIND_SERVICE_USER"] = 26] = "BOOK_REMIND_SERVICE_USER";
    /** Class Booking Confirmation */
    RsMailSid[RsMailSid["BOOK_REPEAT_ADD"] = 101] = "BOOK_REPEAT_ADD";
    /** Class Booking Cancelled */
    RsMailSid[RsMailSid["BOOK_REPEAT_CANCEL"] = 102] = "BOOK_REPEAT_CANCEL";
    /** Recurrent Class Reservation Wait List */
    RsMailSid[RsMailSid["BOOK_REPEAT_WAIT"] = 166] = "BOOK_REPEAT_WAIT";
    /** Class Review Request */
    RsMailSid[RsMailSid["BOOK_VISIT"] = 39] = "BOOK_VISIT";
    /** Appointment Reservation Wait List */
    RsMailSid[RsMailSid["BOOK_WAIT_APPOINTMENT"] = 165] = "BOOK_WAIT_APPOINTMENT";
    /** Class Reservation Wait List */
    RsMailSid[RsMailSid["BOOK_WAIT_CLASS"] = 2] = "BOOK_WAIT_CLASS";
    /** Enrollment Reservation Wait List */
    RsMailSid[RsMailSid["BOOK_WAIT_ENROLLMENT"] = 63] = "BOOK_WAIT_ENROLLMENT";
    /** Sent when a business account or location is churned */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_CHURN"] = 154] = "BUSINESS_ACCOUNT_CHURN";
    /** Sent to business owner if payment for account failed */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_PAY_FAIL"] = 82] = "BUSINESS_ACCOUNT_PAY_FAIL";
    /** Sent to business owners as notification in one day before payment for account */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_PAY_NOTIFY"] = 83] = "BUSINESS_ACCOUNT_PAY_NOTIFY";
    /** Sent to business owner on successful payment for account */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_PAY_OK"] = 81] = "BUSINESS_ACCOUNT_PAY_OK";
    /** Sent when the monthly postcard limit is exceeded */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_POSTCARD_LIMIT"] = 155] = "BUSINESS_ACCOUNT_POSTCARD_LIMIT";
    /** Sent when subscription price has been overridden and is less than the configured notification threshold */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_SUBSCRIPTION_DISCOUNT"] = 158] = "BUSINESS_ACCOUNT_SUBSCRIPTION_DISCOUNT";
    /** Sent when subscription price has been overridden twice or more */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_SUBSCRIPTION_OVERRIDE"] = 151] = "BUSINESS_ACCOUNT_SUBSCRIPTION_OVERRIDE";
    /** Sent when a subscription payment is marked as paid */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_SUBSCRIPTION_PAYMENT"] = 156] = "BUSINESS_ACCOUNT_SUBSCRIPTION_PAYMENT";
    /** Sent when subscription skip payment setting has been changed */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_SUBSCRIPTION_SKIP"] = 134] = "BUSINESS_ACCOUNT_SUBSCRIPTION_SKIP";
    /** Sent when a new subscription has been added, and the business is paying for fewer locations than they have */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_SUBSCRIPTION_UNDERPAYING"] = 152] = "BUSINESS_ACCOUNT_SUBSCRIPTION_UNDERPAYING";
    /** Sent when a user signs up for the virtual service */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_VIRTUAL_SIGNUP"] = 157] = "BUSINESS_ACCOUNT_VIRTUAL_SIGNUP";
    /** Sent when a business adds more licenses to their `FitLIVE` subscription */
    RsMailSid[RsMailSid["BUSINESS_ACCOUNT_VIRTUAL_UPGRADE"] = 175] = "BUSINESS_ACCOUNT_VIRTUAL_UPGRADE";
    /** Sends to client after the first-level onboarding, providing them with login information */
    RsMailSid[RsMailSid["BUSINESS_CREATE"] = 192] = "BUSINESS_CREATE";
    /** Email sales@wellnessliving.com when user changes Message Center plan */
    RsMailSid[RsMailSid["BUSINESS_MESSAGE_SUBSCRIBE"] = 164] = "BUSINESS_MESSAGE_SUBSCRIBE";
    /** Email to the marketing to remind to upload the 'Partner Program 30-Day Notification Banner' to all businesses accounts */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_BANNER"] = 179] = "BUSINESS_PARTNER_BANNER";
    /** Email to the marketing to remind to upload the 'Partner Program 30-Day Notification Banner' to business account */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_BANNER_CUSTOMER"] = 180] = "BUSINESS_PARTNER_BANNER_CUSTOMER";
    /** Email to the admins that business staff member wants to take a part in the partner program */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_ENROLL"] = 119] = "BUSINESS_PARTNER_ENROLL";
    /** Email to the staff members of the partner business when a new lead comes in through his partnership */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_REFERRAL_MAIL_NEW"] = 143] = "BUSINESS_PARTNER_REFERRAL_MAIL_NEW";
    /** Email to the admins when a referral reaches a certain period of paid subscription about sending a check to partner business */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_REFERRAL_MAIL_REACH_ADMIN_PARTNER"] = 145] = "BUSINESS_PARTNER_REFERRAL_MAIL_REACH_ADMIN_PARTNER";
    /** Email to the admins when a referral reaches a certain period of paid subscription about sending a check to referral business */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_REFERRAL_MAIL_REACH_ADMIN_REFERRAL"] = 148] = "BUSINESS_PARTNER_REFERRAL_MAIL_REACH_ADMIN_REFERRAL";
    /** Email to the staff members of the partner business when a referral reaches a certain period of paid subscription */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_REFERRAL_MAIL_REACH_PARTNER"] = 146] = "BUSINESS_PARTNER_REFERRAL_MAIL_REACH_PARTNER";
    /** Email to the staff members of the referred business when they reaches a certain period of paid subscription */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_REFERRAL_MAIL_REACH_REFERRAL"] = 147] = "BUSINESS_PARTNER_REFERRAL_MAIL_REACH_REFERRAL";
    /** Email to the staff members of the partner business when a referral has been subscribed */
    RsMailSid[RsMailSid["BUSINESS_PARTNER_REFERRAL_MAIL_SUBSCRIBE"] = 144] = "BUSINESS_PARTNER_REFERRAL_MAIL_SUBSCRIBE";
    /** Business registered its business phone number */
    RsMailSid[RsMailSid["BUSINESS_PHONE"] = 139] = "BUSINESS_PHONE";
    /** Sent when send/receive SMS in Two-Way SMS chat */
    RsMailSid[RsMailSid["BUSINESS_SMS_CHAT"] = 141] = "BUSINESS_SMS_CHAT";
    /** Sent to staff when the AI Agent captures a cancellation request */
    RsMailSid[RsMailSid["CANCELLATION_REQUEST_AI"] = 202] = "CANCELLATION_REQUEST_AI";
    /** Sent to staff when CAASI receives a request for booking */
    RsMailSid[RsMailSid["CLASS_BOOK_AI"] = 201] = "CLASS_BOOK_AI";
    /** Alerts staff that the AI Agent has completed a class booking for a client */
    RsMailSid[RsMailSid["CLASS_BOOKED_AI"] = 199] = "CLASS_BOOKED_AI";
    /** Class Type Modified Has Changed */
    RsMailSid[RsMailSid["CLASS_EDIT_CLASS"] = 24] = "CLASS_EDIT_CLASS";
    /** Enrollment Type Modified Has Changed */
    RsMailSid[RsMailSid["CLASS_EDIT_ENROLLMENT"] = 64] = "CLASS_EDIT_ENROLLMENT";
    /** Class cancelled by staff */
    RsMailSid[RsMailSid["CLASS_PERIOD_CANCEL_CLASS"] = 16] = "CLASS_PERIOD_CANCEL_CLASS";
    /** Enrollment cancelled by staff */
    RsMailSid[RsMailSid["CLASS_PERIOD_CANCEL_ENROLLMENT"] = 66] = "CLASS_PERIOD_CANCEL_ENROLLMENT";
    /** Class Schedule Details Changed Modified */
    RsMailSid[RsMailSid["CLASS_PERIOD_CHANGE_CLASS"] = 17] = "CLASS_PERIOD_CHANGE_CLASS";
    /** Enrollment Schedule Details Changed Modified */
    RsMailSid[RsMailSid["CLASS_PERIOD_CHANGE_ENROLLMENT"] = 65] = "CLASS_PERIOD_CHANGE_ENROLLMENT";
    /** Class Cancellation Notification - Staff */
    RsMailSid[RsMailSid["CLASSES_CANCEL_STAFF"] = 135] = "CLASSES_CANCEL_STAFF";
    /** Class Schedule Details Changed */
    RsMailSid[RsMailSid["CLASSES_PERIOD_CHANGE_CLASSES_STAFF"] = 100] = "CLASSES_PERIOD_CHANGE_CLASSES_STAFF";
    /** Email to the business members with information about newly added class schedule */
    RsMailSid[RsMailSid["CLASSES_PROMOTE"] = 109] = "CLASSES_PROMOTE";
    /** A reminder for the staff about an upcoming recurrent class */
    RsMailSid[RsMailSid["CLASSES_STAFF_RECURRENT"] = 124] = "CLASSES_STAFF_RECURRENT";
    /** A notification to the staff about a cancellation of a recurrent class */
    RsMailSid[RsMailSid["CLASSES_STAFF_RECURRENT_CANCEL"] = 125] = "CLASSES_STAFF_RECURRENT_CANCEL";
    /** Staff member that conducts the class is changed (a new staff member is added, or an existing staff member is substituted) */
    RsMailSid[RsMailSid["CLASSES_STAFF_SUBSTITUTION"] = 110] = "CLASSES_STAFF_SUBSTITUTION";
    /** Send to the staff a remind about an upcoming class session */
    RsMailSid[RsMailSid["CLASSES_STAFF_SUBSTITUTION_REMIND"] = 117] = "CLASSES_STAFF_SUBSTITUTION_REMIND";
    /** Sent to the client after a video uploaded to an attendance list is published */
    RsMailSid[RsMailSid["CLASSES_VIDEO_PUBLISH"] = 161] = "CLASSES_VIDEO_PUBLISH";
    /** Automated marketing email sent on the client's birthday */
    RsMailSid[RsMailSid["CLIENT_BIRTHDAY"] = 221] = "CLIENT_BIRTHDAY";
    /** Sent to a client who referred another client (used in automations: the trigger "Client made a referral") */
    RsMailSid[RsMailSid["CLIENT_MADE_REFERRAL"] = 238] = "CLIENT_MADE_REFERRAL";
    /** Sent to a client who was referred by another client (used in automations: the trigger "Client was referred") */
    RsMailSid[RsMailSid["CLIENT_REFERRED"] = 237] = "CLIENT_REFERRED";
    /** Send a copy of contract */
    RsMailSid[RsMailSid["CONTRACT_COPY"] = 98] = "CONTRACT_COPY";
    /** Sent after purchase of coupon */
    RsMailSid[RsMailSid["COUPON_PURCHASE"] = 84] = "COUPON_PURCHASE";
    /** Enrollment Session(s) Booking Confirmation */
    RsMailSid[RsMailSid["EVENT_BOOK_SESSION_CLIENT"] = 129] = "EVENT_BOOK_SESSION_CLIENT";
    /** Enrollment Session(s) Booking Notification - Staff */
    RsMailSid[RsMailSid["EVENT_BOOK_SESSION_STAFF"] = 130] = "EVENT_BOOK_SESSION_STAFF";
    /** Email to the business members with information about newly added event schedule */
    RsMailSid[RsMailSid["EVENT_PROMOTE"] = 160] = "EVENT_PROMOTE";
    /** Sent to the client after a video uploaded to an attendance list is published */
    RsMailSid[RsMailSid["EVENT_VIDEO_PUBLISH"] = 162] = "EVENT_VIDEO_PUBLISH";
    /** Staff sent feedback with some comment */
    RsMailSid[RsMailSid["FEEDBACK_DIALOG"] = 133] = "FEEDBACK_DIALOG";
    /** New Comment on Logged Result */
    RsMailSid[RsMailSid["FITBUILDER_MAIL_COMMENT"] = 182] = "FITBUILDER_MAIL_COMMENT";
    /** New Likes on Comment */
    RsMailSid[RsMailSid["FITBUILDER_MAIL_LIKE"] = 183] = "FITBUILDER_MAIL_LIKE";
    /** Thumbs up on Logged Result */
    RsMailSid[RsMailSid["FITBUILDER_MAIL_THUMB"] = 184] = "FITBUILDER_MAIL_THUMB";
    /** Workout of the day */
    RsMailSid[RsMailSid["FITBUILDER_MAIL_WORKOUT"] = 185] = "FITBUILDER_MAIL_WORKOUT";
    /** Guest Pass invitation expired */
    RsMailSid[RsMailSid["GUEST_PASS_EXPIRED"] = 218] = "GUEST_PASS_EXPIRED";
    /** Guest Pass invitation sent */
    RsMailSid[RsMailSid["GUEST_PASS_INVITATION"] = 217] = "GUEST_PASS_INVITATION";
    /** Guest Pass invitation reminder */
    RsMailSid[RsMailSid["GUEST_PASS_REMINDER"] = 219] = "GUEST_PASS_REMINDER";
    /** For staff members to send emails to support using the help popup */
    RsMailSid[RsMailSid["HELP_POPUP_EMAIL"] = 150] = "HELP_POPUP_EMAIL";
    /** Sent when a business enrolls in Autymate */
    RsMailSid[RsMailSid["INTEGRATION_AUTYMATE_ENROLLMENT"] = 176] = "INTEGRATION_AUTYMATE_ENROLLMENT";
    /** Sent when a business subscribes to collections */
    RsMailSid[RsMailSid["INTEGRATION_COLLECTION_ALDOUS"] = 178] = "INTEGRATION_COLLECTION_ALDOUS";
    /** Email, which is sent when a customer has connected a paid Zoom account */
    RsMailSid[RsMailSid["INTEGRATION_ZOOM_CONFIRMATION"] = 138] = "INTEGRATION_ZOOM_CONFIRMATION";
    /** Request a demo from landing page */
    RsMailSid[RsMailSid["LANDING_CONTACT"] = 97] = "LANDING_CONTACT";
    /** Sent to staff member informing them that a new client has entered their information into the Lead Capture Widget */
    RsMailSid[RsMailSid["LEAD_ADDED_STAFF"] = 163] = "LEAD_ADDED_STAFF";
    /** Sent to the client after they fill out a Lead Capture Form on the website of a business */
    RsMailSid[RsMailSid["LEAD_CAPTURE"] = 87] = "LEAD_CAPTURE";
    /** Sent to staff when CAASI captures a new lead from a conversation, */
    RsMailSid[RsMailSid["LEAD_CAPTURE_AI"] = 197] = "LEAD_CAPTURE_AI";
    /** Sent to a client when they have stayed in a lead stage for a set time without any activity of their own */
    RsMailSid[RsMailSid["LEAD_STAGE_NO_ACTIVITY"] = 231] = "LEAD_STAGE_NO_ACTIVITY";
    /** Sent to staff when a lead's stage is updated in the Lead Capture Form */
    RsMailSid[RsMailSid["LEAD_STAGE_UPDATED"] = 224] = "LEAD_STAGE_UPDATED";
    /** Sent to client on annual anniversary of the Member Since date */
    RsMailSid[RsMailSid["LOGIN_ANNIVERSARY"] = 96] = "LOGIN_ANNIVERSARY";
    /** Attendance List */
    RsMailSid[RsMailSid["LOGIN_ATTENDANCE"] = 42] = "LOGIN_ATTENDANCE";
    /** Sent when user long time did not visit location, and it not has active promotion */
    RsMailSid[RsMailSid["LOGIN_BACK"] = 79] = "LOGIN_BACK";
    /** Email to send on the day, when client has birthday */
    RsMailSid[RsMailSid["LOGIN_BIRTHDAY"] = 49] = "LOGIN_BIRTHDAY";
    /** Clients Payment Card expires this month */
    RsMailSid[RsMailSid["LOGIN_CARD_EXPIRE"] = 51] = "LOGIN_CARD_EXPIRE";
    /** Email address confirmation */
    RsMailSid[RsMailSid["LOGIN_MAIL_CONFIRM"] = 123] = "LOGIN_MAIL_CONFIRM";
    /** Custom Client Email #1 */
    RsMailSid[RsMailSid["LOGIN_MESSAGE"] = 22] = "LOGIN_MESSAGE";
    /** Client no show */
    RsMailSid[RsMailSid["LOGIN_PENALTY_APPOINTMENT"] = 72] = "LOGIN_PENALTY_APPOINTMENT";
    /** Client no show */
    RsMailSid[RsMailSid["LOGIN_PENALTY_CLASS"] = 15] = "LOGIN_PENALTY_CLASS";
    /** Client no show */
    RsMailSid[RsMailSid["LOGIN_PENALTY_ENROLLMENT"] = 67] = "LOGIN_PENALTY_ENROLLMENT";
    /** Billed to Account. Sent to the client when any purchase was billed to their account balance */
    RsMailSid[RsMailSid["LOGIN_PURCHASE_ACCOUNT"] = 159] = "LOGIN_PURCHASE_ACCOUNT";
    /** Sent to a staff member when a client has met the criteria for promotion to the next belt */
    RsMailSid[RsMailSid["LOGIN_RANK_READY_STAFF"] = 235] = "LOGIN_RANK_READY_STAFF";
    /** Sent to a client when they haven't visited in a set number of days, */
    RsMailSid[RsMailSid["LOGIN_RETENTION"] = 50] = "LOGIN_RETENTION";
    /** Sent to the client when a new account statement becomes available */
    RsMailSid[RsMailSid["LOGIN_STATEMENT_NEW"] = 213] = "LOGIN_STATEMENT_NEW";
    /** Sent to all new users after they create an account for the first time */
    RsMailSid[RsMailSid["LOGIN_WELCOME"] = 9] = "LOGIN_WELCOME";
    /** Sent to selected staff or staff roles when a marketing automation flow reaches a Notify Staff step */
    RsMailSid[RsMailSid["MARKETING_AUTOMATION_NOTIFY_STAFF"] = 223] = "MARKETING_AUTOMATION_NOTIFY_STAFF";
    /** Client added to a member group */
    RsMailSid[RsMailSid["MEMBER_GROUP_USER_ADD"] = 214] = "MEMBER_GROUP_USER_ADD";
    /** Client removed from a member group */
    RsMailSid[RsMailSid["MEMBER_GROUP_USER_REMOVE"] = 215] = "MEMBER_GROUP_USER_REMOVE";
    /** Sent to staff when the AI Agent logs a membership or purchase query */
    RsMailSid[RsMailSid["MEMBERSHIP_QUERY"] = 203] = "MEMBERSHIP_QUERY";
    /** Sent OTP code by sms or email to validate phone number or email address */
    RsMailSid[RsMailSid["NOTIFICATION_OTP"] = 191] = "NOTIFICATION_OTP";
    /** Sent OTP code by sms and email for the user sign in */
    RsMailSid[RsMailSid["PASSPORT_LOGIN_ENTER"] = 187] = "PASSPORT_LOGIN_ENTER";
    /** Notification about email address is changed due to merge */
    RsMailSid[RsMailSid["PASSPORT_LOGIN_MERGE"] = 205] = "PASSPORT_LOGIN_MERGE";
    /** Notification to a staff member that a passkey was added to their account */
    RsMailSid[RsMailSid["PASSPORT_PASSKEY_ADD"] = 226] = "PASSPORT_PASSKEY_ADD";
    /** Notification to a staff member that a passkey was removed from their account */
    RsMailSid[RsMailSid["PASSPORT_PASSKEY_REMOVE"] = 227] = "PASSPORT_PASSKEY_REMOVE";
    /** E-mail with a list of user's payment account transactions for last `62` days */
    RsMailSid[RsMailSid["PAY_ACCOUNT_INVOICE"] = 85] = "PAY_ACCOUNT_INVOICE";
    /** Automatic payment success */
    RsMailSid[RsMailSid["PAY_AUTOMATIC_SUCCESS"] = 116] = "PAY_AUTOMATIC_SUCCESS";
    /** A bank payment of a client to the studio failed */
    RsMailSid[RsMailSid["PAY_BANK_FAIL_STUDIO"] = 236] = "PAY_BANK_FAIL_STUDIO";
    /** Funds of a Stripe dispute must be moved by hand */
    RsMailSid[RsMailSid["PAY_DISPUTE_FUNDS_FAIL"] = 228] = "PAY_DISPUTE_FUNDS_FAIL";
    /** A client disputed a payment to the studio */
    RsMailSid[RsMailSid["PAY_DISPUTE_STUDIO"] = 229] = "PAY_DISPUTE_STUDIO";
    /** A chargeback that Smart Disputes does not take must be contested by Support */
    RsMailSid[RsMailSid["PAY_DISPUTE_SUPPORT"] = 230] = "PAY_DISPUTE_SUPPORT";
    /** Transaction failed */
    RsMailSid[RsMailSid["PAY_TRANSACTION_FAIL"] = 181] = "PAY_TRANSACTION_FAIL";
    /** Sent to staff when CAASI's Phone Agent concludes a call, regardless of outcome */
    RsMailSid[RsMailSid["PHONE_AGENT_CALL_RECEIVED"] = 222] = "PHONE_AGENT_CALL_RECEIVED";
    /** Request a custom website subscription */
    RsMailSid[RsMailSid["PRESENCE_ACTIVATE"] = 137] = "PRESENCE_ACTIVATE";
    /** Sent after purchase of product */
    RsMailSid[RsMailSid["PRODUCT_PURCHASE"] = 127] = "PRODUCT_PURCHASE";
    /** Email to inform user that they email is changed */
    RsMailSid[RsMailSid["PROFILE_MAIL_CHANGE"] = 93] = "PROFILE_MAIL_CHANGE";
    /** Email to confirm new email address after it was changed */
    RsMailSid[RsMailSid["PROFILE_MAIL_CONFIRM"] = 86] = "PROFILE_MAIL_CONFIRM";
    /** Mail to inform the user that their password has been changed */
    RsMailSid[RsMailSid["PROFILE_PASSWORD_CHANGE"] = 111] = "PROFILE_PASSWORD_CHANGE";
    /** Mail containing reset password link to allow the user to change their password */
    RsMailSid[RsMailSid["PROFILE_PASSWORD_RESET"] = 142] = "PROFILE_PASSWORD_RESET";
    /** Few Pass Visits Remaining */
    RsMailSid[RsMailSid["PROMOTION_LOW"] = 43] = "PROMOTION_LOW";
    /** Sent when membership is canceled */
    RsMailSid[RsMailSid["PROMOTION_MEMBERSHIP_CANCEL"] = 153] = "PROMOTION_MEMBERSHIP_CANCEL";
    /** Sent to staff when membership is canceled */
    RsMailSid[RsMailSid["PROMOTION_MEMBERSHIP_CANCEL_STAFF"] = 193] = "PROMOTION_MEMBERSHIP_CANCEL_STAFF";
    /** Sent when membership expires */
    RsMailSid[RsMailSid["PROMOTION_MEMBERSHIP_EXPIRE"] = 77] = "PROMOTION_MEMBERSHIP_EXPIRE";
    /** Membership Payment - Billed to Account */
    RsMailSid[RsMailSid["PROMOTION_MEMBERSHIP_PAY_ACCOUNT"] = 106] = "PROMOTION_MEMBERSHIP_PAY_ACCOUNT";
    /** Automatic Payment Failed */
    RsMailSid[RsMailSid["PROMOTION_MEMBERSHIP_PAY_FAIL"] = 55] = "PROMOTION_MEMBERSHIP_PAY_FAIL";
    /** Membership Payment Confirmation */
    RsMailSid[RsMailSid["PROMOTION_MEMBERSHIP_PAY_OK"] = 56] = "PROMOTION_MEMBERSHIP_PAY_OK";
    /** Sent to the customer after their membership is renewed */
    RsMailSid[RsMailSid["PROMOTION_MEMBERSHIP_REACTIVATE"] = 75] = "PROMOTION_MEMBERSHIP_REACTIVATE";
    /** Sent before certain count of days before membership renews */
    RsMailSid[RsMailSid["PROMOTION_MEMBERSHIP_RENEW"] = 78] = "PROMOTION_MEMBERSHIP_RENEW";
    /** Sent after purchase of promotion */
    RsMailSid[RsMailSid["PROMOTION_PURCHASE"] = 76] = "PROMOTION_PURCHASE";
    /** Receipt sent after purchase of promotion */
    RsMailSid[RsMailSid["PROMOTION_RECEIPT"] = 136] = "PROMOTION_RECEIPT";
    /** Sent after a client attended a visit using a purchase option (used in automations) */
    RsMailSid[RsMailSid["PROMOTION_USED"] = 212] = "PROMOTION_USED";
    /** Sent to the customer when a promotion is paused */
    RsMailSid[RsMailSid["PURCHASE_HOLD"] = 194] = "PURCHASE_HOLD";
    /** Sends to the clients when purchase option hold expiring soon */
    RsMailSid[RsMailSid["PURCHASE_HOLD_EXPIRING"] = 186] = "PURCHASE_HOLD_EXPIRING";
    /** Purchase Receipt */
    RsMailSid[RsMailSid["PURCHASE_PAYMENT"] = 52] = "PURCHASE_PAYMENT";
    /** Purchase Receipt */
    RsMailSid[RsMailSid["PURCHASE_PAYMENT_ACCOUNT"] = 107] = "PURCHASE_PAYMENT_ACCOUNT";
    /** Purchase Receipt */
    RsMailSid[RsMailSid["PURCHASE_PAYMENT_POS"] = 115] = "PURCHASE_PAYMENT_POS";
    /** Sent to Business Owner when the re-order level has been reached for some product */
    RsMailSid[RsMailSid["PURCHASE_PRODUCT_INVENTORY"] = 95] = "PURCHASE_PRODUCT_INVENTORY";
    /** Thanks for purchasing an introductory offer */
    RsMailSid[RsMailSid["PURCHASE_PROMOTION_INTRODUCTORY"] = 74] = "PURCHASE_PROMOTION_INTRODUCTORY";
    /** Send refund receipt */
    RsMailSid[RsMailSid["PURCHASE_REFUND"] = 108] = "PURCHASE_REFUND";
    /** Quiz form submission - Client */
    RsMailSid[RsMailSid["QUIZ_FORM_SUBMITTION"] = 172] = "QUIZ_FORM_SUBMITTION";
    /** Email to wellnessliving team when user changes Quiz Subscription plan */
    RsMailSid[RsMailSid["QUIZ_INDEX"] = 174] = "QUIZ_INDEX";
    /** Quiz submitted - Staff */
    RsMailSid[RsMailSid["QUIZ_NOTIFICATION"] = 171] = "QUIZ_NOTIFICATION";
    /** Quiz submitted - Staff */
    RsMailSid[RsMailSid["QUIZ_NOTIFICATION_REMIND"] = 173] = "QUIZ_NOTIFICATION_REMIND";
    /** Sent to a client after they submitted a form (used in automations: the trigger "Form submitted") */
    RsMailSid[RsMailSid["QUIZ_RESPONSE_SUBMIT"] = 232] = "QUIZ_RESPONSE_SUBMIT";
    /** Email to wellnessliving team when businesses perform actions which is exporting data */
    RsMailSid[RsMailSid["REPORT_EXPORT"] = 177] = "REPORT_EXPORT";
    /** New Customer Review - Staff */
    RsMailSid[RsMailSid["REVIEW_ADD"] = 38] = "REVIEW_ADD";
    /** Owner Replied to Review */
    RsMailSid[RsMailSid["REVIEW_REPLY"] = 45] = "REVIEW_REPLY";
    /** Client left a review */
    RsMailSid[RsMailSid["REVIEW_USER_LEFT"] = 216] = "REVIEW_USER_LEFT";
    /** Event redeems a reward (points or prizes) for client */
    RsMailSid[RsMailSid["REWARD_PRIZE_CLIENT"] = 120] = "REWARD_PRIZE_CLIENT";
    /** Event redeems a reward (points or prizes) for staff */
    RsMailSid[RsMailSid["REWARD_PRIZE_STAFF"] = 121] = "REWARD_PRIZE_STAFF";
    /** Sale Has Been Made */
    RsMailSid[RsMailSid["SALE_STAFF"] = 126] = "SALE_STAFF";
    /** Sent after booking a service (used in automations) */
    RsMailSid[RsMailSid["SERVICE_BOOK"] = 208] = "SERVICE_BOOK";
    /** Event when finished push certification for ios devices */
    RsMailSid[RsMailSid["SKIN_APPLICATION_CONNECT"] = 122] = "SKIN_APPLICATION_CONNECT";
    /** Notifies staff when CAASI captures a client request for a staff connect, */
    RsMailSid[RsMailSid["STAFF_CALLBACK_REQUEST"] = 196] = "STAFF_CALLBACK_REQUEST";
    /** Sends when task assigned to staff */
    RsMailSid[RsMailSid["TASK_ASSIGN"] = 104] = "TASK_ASSIGN";
    /** Sends to a staff member to remind them that a task is due soon */
    RsMailSid[RsMailSid["TASK_REMIND"] = 233] = "TASK_REMIND";
    /** Send a copy of waiver */
    RsMailSid[RsMailSid["TERM_COPY"] = 99] = "TERM_COPY";
    /** Sent after a ticketed event is purchased */
    RsMailSid[RsMailSid["TICKET_PURCHASE"] = 225] = "TICKET_PURCHASE";
    /** Global email campaigns allows to send email to all clients, business owners, admins, etc */
    RsMailSid[RsMailSid["USER_CAMPAIGN"] = 112] = "USER_CAMPAIGN";
    /** Request a video subscription */
    RsMailSid[RsMailSid["VIDEO_SUBSCRIPTION_UPGRADE"] = 140] = "VIDEO_SUBSCRIPTION_UPGRADE";
    /** Sent after visit the service */
    RsMailSid[RsMailSid["VISIT_CAMPAIGN"] = 94] = "VISIT_CAMPAIGN";
    /** Sent if a client does not show up to a service reserved by (used in automations) */
    RsMailSid[RsMailSid["VISIT_NOSHOW"] = 209] = "VISIT_NOSHOW";
    /** Visit receipt */
    RsMailSid[RsMailSid["VISIT_RECEIPT_RECEIPT"] = 190] = "VISIT_RECEIPT_RECEIPT";
    /** Email, which is sent when a Zoom license is lack */
    RsMailSid[RsMailSid["ZOOM_LICENSE_LACK"] = 149] = "ZOOM_LICENSE_LACK";
})(RsMailSid || (exports.RsMailSid = RsMailSid = {}));
/** A class for filter states for flagged fields. */
var AFlagSid;
(function (AFlagSid) {
    /** All records */
    AFlagSid[AFlagSid["ALL"] = 1] = "ALL";
    /** Records with the flag turned off */
    AFlagSid[AFlagSid["OFF"] = 2] = "OFF";
    /** Records with the flag turned on */
    AFlagSid[AFlagSid["ON"] = 3] = "ON";
})(AFlagSid || (exports.AFlagSid = AFlagSid = {}));
/** Attendance Restriction cycle type. */
var WlPromotionEditLimitCycleSid;
(function (WlPromotionEditLimitCycleSid) {
    /** Attendance Restriction is applied at the start of the calendar cycle */
    WlPromotionEditLimitCycleSid[WlPromotionEditLimitCycleSid["CALENDAR"] = 1] = "CALENDAR";
    /** Attendance Restriction is applied at the start of the payment cycle */
    WlPromotionEditLimitCycleSid[WlPromotionEditLimitCycleSid["PAYMENT"] = 2] = "PAYMENT";
})(WlPromotionEditLimitCycleSid || (exports.WlPromotionEditLimitCycleSid = WlPromotionEditLimitCycleSid = {}));
/** The unit that an attendance limit of a Purchase Option counts in (WL-97026). */
var WlPromotionRestrictionLimitUnitEnum;
(function (WlPromotionRestrictionLimitUnitEnum) {
    /** The limit counts hours. The row keeps minutes, the page shows hours */
    WlPromotionRestrictionLimitUnitEnum[WlPromotionRestrictionLimitUnitEnum["HOUR"] = 3] = "HOUR";
    /** The limit counts minutes */
    WlPromotionRestrictionLimitUnitEnum[WlPromotionRestrictionLimitUnitEnum["MINUTE"] = 2] = "MINUTE";
    /** The limit counts visits. The unit of a row that has no unit */
    WlPromotionRestrictionLimitUnitEnum[WlPromotionRestrictionLimitUnitEnum["VISIT"] = 1] = "VISIT";
})(WlPromotionRestrictionLimitUnitEnum || (exports.WlPromotionRestrictionLimitUnitEnum = WlPromotionRestrictionLimitUnitEnum = {}));
/** List of actions that can be done when promotion expires. */
var WlPromotionAfterExpireSid;
(function (WlPromotionAfterExpireSid) {
    /** After expiration promotion will be converted */
    WlPromotionAfterExpireSid[WlPromotionAfterExpireSid["CONVERT"] = 3] = "CONVERT";
    /** After expiration does nothing */
    WlPromotionAfterExpireSid[WlPromotionAfterExpireSid["NONE"] = 1] = "NONE";
    /** After expiration package will be auto-renewed */
    WlPromotionAfterExpireSid[WlPromotionAfterExpireSid["PACKAGE_RENEW"] = 4] = "PACKAGE_RENEW";
    /** After expiration package will be auto-renewed and current contents will be cancelled */
    WlPromotionAfterExpireSid[WlPromotionAfterExpireSid["PACKAGE_RENEW_CANCEL"] = 5] = "PACKAGE_RENEW_CANCEL";
    /** After expiration promotion will be auto-renewed */
    WlPromotionAfterExpireSid[WlPromotionAfterExpireSid["RENEW"] = 2] = "RENEW";
})(WlPromotionAfterExpireSid || (exports.WlPromotionAfterExpireSid = WlPromotionAfterExpireSid = {}));
/** Cancel policy for cancel memberships. */
var WlPromotionCancelPolicySid;
(function (WlPromotionCancelPolicySid) {
    /** Clients can use remaining visits after membership cancellation */
    WlPromotionCancelPolicySid[WlPromotionCancelPolicySid["USE_CLIENT"] = 1] = "USE_CLIENT";
    /** Clients cannot use remaining visits after membership cancellation */
    WlPromotionCancelPolicySid[WlPromotionCancelPolicySid["USE_NONE"] = 2] = "USE_NONE";
    /** Staff member can choose whether a client can use remaining visits after membership cancellation */
    WlPromotionCancelPolicySid[WlPromotionCancelPolicySid["USE_STAFF"] = 3] = "USE_STAFF";
})(WlPromotionCancelPolicySid || (exports.WlPromotionCancelPolicySid = WlPromotionCancelPolicySid = {}));
/** List of options to convert promotion. */
var WlPromotionConvertPromotionConvertSid;
(function (WlPromotionConvertPromotionConvertSid) {
    /** Promotion conversion downgraded */
    WlPromotionConvertPromotionConvertSid[WlPromotionConvertPromotionConvertSid["DOWNGRADE"] = 1] = "DOWNGRADE";
    /** Type of the promotion conversion */
    WlPromotionConvertPromotionConvertSid[WlPromotionConvertPromotionConvertSid["EQUAL_VALUE"] = 2] = "EQUAL_VALUE";
    /** Promotion conversion upgraded */
    WlPromotionConvertPromotionConvertSid[WlPromotionConvertPromotionConvertSid["UPGRADE"] = 3] = "UPGRADE";
})(WlPromotionConvertPromotionConvertSid || (exports.WlPromotionConvertPromotionConvertSid = WlPromotionConvertPromotionConvertSid = {}));
/** Class to process string identifiers for duration types */
var RsDurationTypeSid;
(function (RsDurationTypeSid) {
    /** Specific date. Example, 2013-12-24 */
    RsDurationTypeSid[RsDurationTypeSid["DATE"] = 2] = "DATE";
    /** No ending date */
    RsDurationTypeSid[RsDurationTypeSid["ETERNAL"] = 3] = "ETERNAL";
    /** Examples: 12 days, 2 months, 2 hours etc */
    RsDurationTypeSid[RsDurationTypeSid["PERIOD"] = 1] = "PERIOD";
})(RsDurationTypeSid || (exports.RsDurationTypeSid = RsDurationTypeSid = {}));
/** Contains a list of schemes of processing of on-hold periods. */
var WlPromotionPayPromotionPayHoldSid;
(function (WlPromotionPayPromotionPayHoldSid) {
    /** Mindbody scheme */
    WlPromotionPayPromotionPayHoldSid[WlPromotionPayPromotionPayHoldSid["MINDBODY"] = 2] = "MINDBODY";
    /** WellnessLiving scheme (default) */
    WlPromotionPayPromotionPayHoldSid[WlPromotionPayPromotionPayHoldSid["WL"] = 1] = "WL";
    /** WellnessLiving scheme in which payments that fall on a suspended day, are not skipped */
    WlPromotionPayPromotionPayHoldSid[WlPromotionPayPromotionPayHoldSid["WL_STICK"] = 3] = "WL_STICK";
    /** Scheme in which payments continue on schedule with standard amount regardless of pauses */
    WlPromotionPayPromotionPayHoldSid[WlPromotionPayPromotionPayHoldSid["WL_STRICT_SCHEDULE"] = 4] = "WL_STRICT_SCHEDULE";
})(WlPromotionPayPromotionPayHoldSid || (exports.WlPromotionPayPromotionPayHoldSid = WlPromotionPayPromotionPayHoldSid = {}));
/** Program types. */
var RsProgramSid;
(function (RsProgramSid) {
    /** Special Membership that does not allow client to visit anything but fill client's account after purchase */
    RsProgramSid[RsProgramSid["ACCOUNT_MEMBERSHIP"] = 21] = "ACCOUNT_MEMBERSHIP";
    /** Special Time-Based pass that does not allow client to visit anything but fill client's account after purchase */
    RsProgramSid[RsProgramSid["ACCOUNT_PASS"] = 20] = "ACCOUNT_PASS";
    /** Class Duration Pass */
    RsProgramSid[RsProgramSid["CLASS_DURATION"] = 26] = "CLASS_DURATION";
    /** Class Guest pass */
    RsProgramSid[RsProgramSid["CLASS_GUEST"] = 25] = "CLASS_GUEST";
    /** Class Pass */
    RsProgramSid[RsProgramSid["CLASS_LIMIT"] = 1] = "CLASS_LIMIT";
    /** Class Membership */
    RsProgramSid[RsProgramSid["CLASS_MEMBERSHIP"] = 5] = "CLASS_MEMBERSHIP";
    /** Class Time-Based pass */
    RsProgramSid[RsProgramSid["CLASS_PASS"] = 6] = "CLASS_PASS";
    /** WellnessLiving Promotion */
    RsProgramSid[RsProgramSid["CLASS_PROSPECT"] = 4] = "CLASS_PROSPECT";
    /** Daily Deal Integration: not for sale, only redemption codes */
    RsProgramSid[RsProgramSid["DEAL"] = 7] = "DEAL";
    /** Enrollment */
    RsProgramSid[RsProgramSid["ENROLLMENT"] = 14] = "ENROLLMENT";
    /** "Wellness Program" membership */
    RsProgramSid[RsProgramSid["INSURANCE_MEMBERSHIP"] = 22] = "INSURANCE_MEMBERSHIP";
    /** Package */
    RsProgramSid[RsProgramSid["PACKAGE"] = 3] = "PACKAGE";
    /** Resource Duration Pass */
    RsProgramSid[RsProgramSid["RESOURCE_DURATION"] = 19] = "RESOURCE_DURATION";
    /** Resource Limit Pass */
    RsProgramSid[RsProgramSid["RESOURCE_LIMIT"] = 15] = "RESOURCE_LIMIT";
    /** Resource Membership */
    RsProgramSid[RsProgramSid["RESOURCE_MEMBERSHIP"] = 16] = "RESOURCE_MEMBERSHIP";
    /** Resource Time-Based pass */
    RsProgramSid[RsProgramSid["RESOURCE_PASS"] = 17] = "RESOURCE_PASS";
    /** Appointment Duration Pass */
    RsProgramSid[RsProgramSid["SERVICE_DURATION"] = 18] = "SERVICE_DURATION";
    /** Appointment session pass */
    RsProgramSid[RsProgramSid["SERVICE_LIMIT"] = 11] = "SERVICE_LIMIT";
    /** Appointment membership */
    RsProgramSid[RsProgramSid["SERVICE_MEMBERSHIP"] = 12] = "SERVICE_MEMBERSHIP";
    /** Appointment Time-Based pass */
    RsProgramSid[RsProgramSid["SERVICE_PASS"] = 13] = "SERVICE_PASS";
    /** Video Membership */
    RsProgramSid[RsProgramSid["VIDEO_MEMBERSHIP"] = 23] = "VIDEO_MEMBERSHIP";
    /** Gym Guest pass */
    RsProgramSid[RsProgramSid["VISIT_GUEST"] = 24] = "VISIT_GUEST";
    /** Gym Pass */
    RsProgramSid[RsProgramSid["VISIT_LIMIT"] = 8] = "VISIT_LIMIT";
    /** Gym Membership */
    RsProgramSid[RsProgramSid["VISIT_MEMBERSHIP"] = 9] = "VISIT_MEMBERSHIP";
    /** Gym Time-Based pass */
    RsProgramSid[RsProgramSid["VISIT_PASS"] = 10] = "VISIT_PASS";
})(RsProgramSid || (exports.RsProgramSid = RsProgramSid = {}));
/** Priorities in which order promotion should be applied to pay for the visit. */
var WlPromotionPriorityPromotionPrioritySid;
(function (WlPromotionPriorityPromotionPrioritySid) {
    /** High priority */
    WlPromotionPriorityPromotionPrioritySid[WlPromotionPriorityPromotionPrioritySid["HIGH"] = 3] = "HIGH";
    /** Low priority */
    WlPromotionPriorityPromotionPrioritySid[WlPromotionPriorityPromotionPrioritySid["LOW"] = 1] = "LOW";
    /** Medium priority */
    WlPromotionPriorityPromotionPrioritySid[WlPromotionPriorityPromotionPrioritySid["MEDIUM"] = 2] = "MEDIUM";
})(WlPromotionPriorityPromotionPrioritySid || (exports.WlPromotionPriorityPromotionPrioritySid = WlPromotionPriorityPromotionPrioritySid = {}));
/** Purchase restrictions. */
var WlPromotionPurchaseRestrictionSid;
(function (WlPromotionPurchaseRestrictionSid) {
    /** Purchase option available for all clients */
    WlPromotionPurchaseRestrictionSid[WlPromotionPurchaseRestrictionSid["ALL"] = 1] = "ALL";
    /** Purchase option introductory offer, available for new clients only */
    WlPromotionPurchaseRestrictionSid[WlPromotionPurchaseRestrictionSid["INTRODUCTORY"] = 2] = "INTRODUCTORY";
    /** Purchase option available for clients with special login type or member group */
    WlPromotionPurchaseRestrictionSid[WlPromotionPurchaseRestrictionSid["TYPE"] = 3] = "TYPE";
})(WlPromotionPurchaseRestrictionSid || (exports.WlPromotionPurchaseRestrictionSid = WlPromotionPurchaseRestrictionSid = {}));
/** Where clients can buy a purchase option online. */
var WlPromotionSaleWhereSid;
(function (WlPromotionSaleWhereSid) {
    /** Clients can buy the purchase option anywhere online */
    WlPromotionSaleWhereSid[WlPromotionSaleWhereSid["ANYWHERE"] = 1] = "ANYWHERE";
    /** Clients can buy the purchase option only during booking */
    WlPromotionSaleWhereSid[WlPromotionSaleWhereSid["BOOKING_ONLY"] = 3] = "BOOKING_ONLY";
    /** Clients can buy the purchase option only through its direct buy URL */
    WlPromotionSaleWhereSid[WlPromotionSaleWhereSid["DIRECT_URL"] = 2] = "DIRECT_URL";
})(WlPromotionSaleWhereSid || (exports.WlPromotionSaleWhereSid = WlPromotionSaleWhereSid = {}));
/** Program types. */
var RsProgramTypeSid;
(function (RsProgramTypeSid) {
    /** Duration Pass */
    RsProgramTypeSid[RsProgramTypeSid["DURATION"] = 7] = "DURATION";
    /** Guest passes */
    RsProgramTypeSid[RsProgramTypeSid["GUEST"] = 8] = "GUEST";
    /** Class pass */
    RsProgramTypeSid[RsProgramTypeSid["LIMIT"] = 1] = "LIMIT";
    /** This promotion is a membership */
    RsProgramTypeSid[RsProgramTypeSid["MEMBERSHIP"] = 3] = "MEMBERSHIP";
    /** Type for programs that are not presented in {@link RsProgramSid} */
    RsProgramTypeSid[RsProgramTypeSid["OTHER"] = 6] = "OTHER";
    /** Packages and Daily deals */
    RsProgramTypeSid[RsProgramTypeSid["PACKAGE"] = 4] = "PACKAGE";
    /** Unlimited pass. Day/week/month pass */
    RsProgramTypeSid[RsProgramTypeSid["PASS"] = 2] = "PASS";
    /** Special WellnessLiving promote passes that allow to visit specific classes to get acquainted with the business */
    RsProgramTypeSid[RsProgramTypeSid["PROSPECT"] = 5] = "PROSPECT";
})(RsProgramTypeSid || (exports.RsProgramTypeSid = RsProgramTypeSid = {}));
/** List of intents of the user in the business. */
var WlLoginMemberIntentsMemberIntentsSid;
(function (WlLoginMemberIntentsMemberIntentsSid) {
    /** Customer asks about payment methods, financing, invoices, payment issues, or billing to insurance */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["BILLING_INQUIRY"] = 1] = "BILLING_INQUIRY";
    /** Customer clearly expresses intent to schedule a new class, appointment, event, or asset */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["BOOKING"] = 2] = "BOOKING";
    /** Customer explicitly asks to cancel an existing booking with no intent to reschedule */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["BOOKING_CANCELLATION"] = 3] = "BOOKING_CANCELLATION";
    /** Customer explicitly asks to change the date, time, or provider for an existing booking */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["BOOKING_RESCHEDULE"] = 4] = "BOOKING_RESCHEDULE";
    /** Customer requests operational or logistical details about the business (address, hours, contacts) */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["BUSINESS_INFORMATION"] = 5] = "BUSINESS_INFORMATION";
    /** Customer asks whether a specific instructor, staff member, or service is available */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["CHECK_AVAILABILITY"] = 6] = "CHECK_AVAILABILITY";
    /** Customer asks general wellness or fitness questions not tied to appointments, pricing, or availability */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["GENERAL_INQUIRY"] = 7] = "GENERAL_INQUIRY";
    /** Customer wants to leave a voicemail, voice note, or message for staff */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["LEAVE_MESSAGE"] = 8] = "LEAVE_MESSAGE";
    /** Customer requests cost or pricing details for services */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["PRICING_INQUIRY"] = 9] = "PRICING_INQUIRY";
    /** Customer asks about packages, session passes, or membership options */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["PURCHASE_OPTIONS_INQUIRY"] = 10] = "PURCHASE_OPTIONS_INQUIRY";
    /** Customer mentions they were referred by someone */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["REFERRAL"] = 11] = "REFERRAL";
    /** Customer expresses interest in a service without asking about pricing or availability specifically */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["SERVICE_INQUIRY"] = 12] = "SERVICE_INQUIRY";
    /** Customer requests to speak with a staff member, receive a callback, or staff follow-up is needed */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["STAFF_ASSISTANCE_REQUEST"] = 13] = "STAFF_ASSISTANCE_REQUEST";
    /** Customer insists on immediate live transfer to a staff member */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["TRANSFER_CALL_TO_STAFF"] = 14] = "TRANSFER_CALL_TO_STAFF";
    /** Customer asks about their already scheduled or upcoming appointments */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["VIEW_BOOKINGS"] = 15] = "VIEW_BOOKINGS";
    /** Customer asks about their purchased memberships, session passes, or packages */
    WlLoginMemberIntentsMemberIntentsSid[WlLoginMemberIntentsMemberIntentsSid["VIEW_CLIENT_PO_DETAILS"] = 16] = "VIEW_CLIENT_PO_DETAILS";
})(WlLoginMemberIntentsMemberIntentsSid || (exports.WlLoginMemberIntentsMemberIntentsSid = WlLoginMemberIntentsMemberIntentsSid = {}));
/** Class to work with gender string identifiers. */
var WlGenderGenderSid;
(function (WlGenderGenderSid) {
    /** Female gender */
    WlGenderGenderSid[WlGenderGenderSid["FEMALE"] = 2] = "FEMALE";
    /** Male gender */
    WlGenderGenderSid[WlGenderGenderSid["MALE"] = 1] = "MALE";
    /** Gender is undefined in cases where the user preferred not to identify their gender */
    WlGenderGenderSid[WlGenderGenderSid["UNDEFINED"] = 3] = "UNDEFINED";
})(WlGenderGenderSid || (exports.WlGenderGenderSid = WlGenderGenderSid = {}));
/** List of member vaccination statuses. */
var WlLoginMemberVaccinationStatusVaccinationStatusSid;
(function (WlLoginMemberVaccinationStatusVaccinationStatusSid) {
    /** Fully Vaccinated */
    WlLoginMemberVaccinationStatusVaccinationStatusSid[WlLoginMemberVaccinationStatusVaccinationStatusSid["FULL"] = 3] = "FULL";
    /** Unvaccinated */
    WlLoginMemberVaccinationStatusVaccinationStatusSid[WlLoginMemberVaccinationStatusVaccinationStatusSid["NONE"] = 1] = "NONE";
    /** Partially Vaccinated */
    WlLoginMemberVaccinationStatusVaccinationStatusSid[WlLoginMemberVaccinationStatusVaccinationStatusSid["PARTIAL"] = 2] = "PARTIAL";
    /** Unknown */
    WlLoginMemberVaccinationStatusVaccinationStatusSid[WlLoginMemberVaccinationStatusVaccinationStatusSid["UNKNOWN"] = 4] = "UNKNOWN";
})(WlLoginMemberVaccinationStatusVaccinationStatusSid || (exports.WlLoginMemberVaccinationStatusVaccinationStatusSid = WlLoginMemberVaccinationStatusVaccinationStatusSid = {}));
/** A list of reports. */
var RsReportSid;
(function (RsReportSid) {
    /** Report with list of canceled appointments */
    RsReportSid[RsReportSid["APPOINTMENT_CANCEL"] = 163] = "APPOINTMENT_CANCEL";
    /** Report with list of requested appointments */
    RsReportSid[RsReportSid["APPOINTMENT_REQUEST"] = 54] = "APPOINTMENT_REQUEST";
    /** Report with list of requested appointments */
    RsReportSid[RsReportSid["APPOINTMENT_REQUEST_SHORT"] = 55] = "APPOINTMENT_REQUEST_SHORT";
    /** Booking metric */
    RsReportSid[RsReportSid["BOOK_METRIC_CHART"] = 204] = "BOOK_METRIC_CHART";
    /** Report about revenue for application */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_APPLICATION"] = 117] = "BUSINESS_ACCOUNT_APPLICATION";
    /** Report with the list of 'Annual Application Fees' transactions */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_APPLICATION_ANNUAL"] = 135] = "BUSINESS_ACCOUNT_APPLICATION_ANNUAL";
    /** Report about first paid application subscription */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_APPLICATION_NEW"] = 221] = "BUSINESS_ACCOUNT_APPLICATION_NEW";
    /** Report with the list of customers lost during the period */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_CHURN"] = 81] = "BUSINESS_ACCOUNT_CHURN";
    /** Gift card usages */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_COUPON"] = 237] = "BUSINESS_ACCOUNT_COUPON";
    /** The number of WellnessLiving customers */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_CUSTOMER"] = 84] = "BUSINESS_ACCOUNT_CUSTOMER";
    /** The number of WellnessLiving customers during the selected period */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_CUSTOMER_BEGIN"] = 85] = "BUSINESS_ACCOUNT_CUSTOMER_BEGIN";
    /** The list of all locations from WellnessLiving customers during the selected period including */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_CUSTOMER_LOCATION"] = 244] = "BUSINESS_ACCOUNT_CUSTOMER_LOCATION";
    /** Report with the list of customers that has failed payments */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_DEBT"] = 105] = "BUSINESS_ACCOUNT_DEBT";
    /** Report with list of changes to business account settings */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_LOG"] = 248] = "BUSINESS_ACCOUNT_LOG";
    /** Report with list of changes to business account settings */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_LOG_ALL"] = 267] = "BUSINESS_ACCOUNT_LOG_ALL";
    /** Report with the list of all payments from businesses to Wellnessliving Inc */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_REVENUE"] = 227] = "BUSINESS_ACCOUNT_REVENUE";
    /** Report with the list of all subscription payments */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_REVENUE_SUBSCRIPTION"] = 222] = "BUSINESS_ACCOUNT_REVENUE_SUBSCRIPTION";
    /** Report with taxes of all payments from businesses */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_REVENUE_TAX"] = 236] = "BUSINESS_ACCOUNT_REVENUE_TAX";
    /** Report with list of previous payments for business account */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_SCHEDULE_PREVIOUS"] = 251] = "BUSINESS_ACCOUNT_SCHEDULE_PREVIOUS";
    /** Report with list of future payments for business account */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_SCHEDULE_UPCOMING"] = 252] = "BUSINESS_ACCOUNT_SCHEDULE_UPCOMING";
    /** Skipped customers (who skipped business subscription payment) */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_SKIP"] = 98] = "BUSINESS_ACCOUNT_SKIP";
    /** Report with business subscription information */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_SUBSCRIPTION"] = 254] = "BUSINESS_ACCOUNT_SUBSCRIPTION";
    /** Report with business subscription information for churned businesses */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_SUBSCRIPTION_CHURN"] = 256] = "BUSINESS_ACCOUNT_SUBSCRIPTION_CHURN";
    /** Report with the list of 'Annual merchant processing fees' and 'Annual PCI fees' transactions */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_TRANSACTION_ANNUAL"] = 100] = "BUSINESS_ACCOUNT_TRANSACTION_ANNUAL";
    /** Report with the list of bonus transactions */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_TRANSACTION_BONUS"] = 88] = "BUSINESS_ACCOUNT_TRANSACTION_BONUS";
    /** Report with the list of 'Direct Connect Bonuses' transactions */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_TRANSACTION_BONUS_DIRECT"] = 114] = "BUSINESS_ACCOUNT_TRANSACTION_BONUS_DIRECT";
    /** Report with the list of failed transactions */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_TRANSACTION_FAIL"] = 87] = "BUSINESS_ACCOUNT_TRANSACTION_FAIL";
    /** Report with the list of 'Optimal Merchant' transactions */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_TRANSACTION_MERCHANT_REVENUE"] = 95] = "BUSINESS_ACCOUNT_TRANSACTION_MERCHANT_REVENUE";
    /** Report with the list of 'NMI' transactions */
    RsReportSid[RsReportSid["BUSINESS_ACCOUNT_TRANSACTION_NMI"] = 89] = "BUSINESS_ACCOUNT_TRANSACTION_NMI";
    /** Report with the list of all businesses */
    RsReportSid[RsReportSid["BUSINESS_ALL"] = 107] = "BUSINESS_ALL";
    /** Achieve clients metric */
    RsReportSid[RsReportSid["BUSINESS_APPLICATION_METRIC_CHART"] = 208] = "BUSINESS_APPLICATION_METRIC_CHART";
    /** Report with the list of 'MP Approval Fee' transactions */
    RsReportSid[RsReportSid["BUSINESS_CHARGE_APPROVAL"] = 90] = "BUSINESS_CHARGE_APPROVAL";
    /** Report with the list of 'Credit Card Import Fees' transactions */
    RsReportSid[RsReportSid["BUSINESS_CHARGE_CCIMPORT"] = 91] = "BUSINESS_CHARGE_CCIMPORT";
    /** Report with the list of 'Early Termination' transactions */
    RsReportSid[RsReportSid["BUSINESS_CHARGE_EARLY"] = 104] = "BUSINESS_CHARGE_EARLY";
    /** Report with the list of 'Hardware' transactions */
    RsReportSid[RsReportSid["BUSINESS_CHARGE_HARDWARE"] = 92] = "BUSINESS_CHARGE_HARDWARE";
    /** Report with the list of 'OTHER' transactions */
    RsReportSid[RsReportSid["BUSINESS_CHARGE_OTHER"] = 96] = "BUSINESS_CHARGE_OTHER";
    /** Report with the list of 'Set Up Fees' transactions */
    RsReportSid[RsReportSid["BUSINESS_CHARGE_SETUP"] = 93] = "BUSINESS_CHARGE_SETUP";
    /** Report with list of customers' churn status history */
    RsReportSid[RsReportSid["BUSINESS_CUSTOMER_STATUS_HISTORY"] = 226] = "BUSINESS_CUSTOMER_STATUS_HISTORY";
    /** Report with list of customers' statuses */
    RsReportSid[RsReportSid["BUSINESS_CUSTOMER_STATUS_LOCATION"] = 225] = "BUSINESS_CUSTOMER_STATUS_LOCATION";
    /** List of franchisee business hours */
    RsReportSid[RsReportSid["BUSINESS_FRANCHISE_HOURS"] = 247] = "BUSINESS_FRANCHISE_HOURS";
    /** List of franchisee locations */
    RsReportSid[RsReportSid["BUSINESS_FRANCHISE_LOCATION"] = 141] = "BUSINESS_FRANCHISE_LOCATION";
    /** List of franchise region */
    RsReportSid[RsReportSid["BUSINESS_FRANCHISE_REGION_LIST"] = 142] = "BUSINESS_FRANCHISE_REGION_LIST";
    /** Saba files report */
    RsReportSid[RsReportSid["BUSINESS_FRANCHISE_REPORT_CURVES_SABA"] = 219] = "BUSINESS_FRANCHISE_REPORT_CURVES_SABA";
    /** Report with list of customer leads */
    RsReportSid[RsReportSid["BUSINESS_LEAD"] = 125] = "BUSINESS_LEAD";
    /** The number of unique merchant accounts that have processed more than $100 from the beginning */
    RsReportSid[RsReportSid["BUSINESS_MERCHANT_PROCESS"] = 82] = "BUSINESS_MERCHANT_PROCESS";
    /** The number of unique merchant accounts that processed greater than $100 for the first time during the selected period */
    RsReportSid[RsReportSid["BUSINESS_MERCHANT_PROCESS_BEGIN"] = 83] = "BUSINESS_MERCHANT_PROCESS_BEGIN";
    /** Report with list of business having active Sms subscription */
    RsReportSid[RsReportSid["BUSINESS_MESSAGE"] = 260] = "BUSINESS_MESSAGE";
    /** WellnessLiving Key Metrics */
    RsReportSid[RsReportSid["BUSINESS_METRIC"] = 94] = "BUSINESS_METRIC";
    /** Report with amount that should be paid to partners for their referrals */
    RsReportSid[RsReportSid["BUSINESS_PARTNER_PAY"] = 126] = "BUSINESS_PARTNER_PAY";
    /** Report with list of all referrals of the given business */
    RsReportSid[RsReportSid["BUSINESS_PARTNER_REFERRAL_DETAIL"] = 128] = "BUSINESS_PARTNER_REFERRAL_DETAIL";
    /** Report with list of all businesses which gave us at least one new customer */
    RsReportSid[RsReportSid["BUSINESS_PARTNER_REFERRAL_SUMMARY"] = 129] = "BUSINESS_PARTNER_REFERRAL_SUMMARY";
    /** Report which allows to view list of classes that starts or ends within specific date range */
    RsReportSid[RsReportSid["CLASSES_SCHEDULE"] = 127] = "CLASSES_SCHEDULE";
    /** Class capacity utilization metric */
    RsReportSid[RsReportSid["CLASSES_UTILIZATION_CHART"] = 205] = "CLASSES_UTILIZATION_CHART";
    /** History of a contacts with clients */
    RsReportSid[RsReportSid["CONTACT_MEMBER_HISTORY"] = 110] = "CONTACT_MEMBER_HISTORY";
    /** History of a contacts for one certain client */
    RsReportSid[RsReportSid["CONTACT_MEMBER_HISTORY_USER"] = 152] = "CONTACT_MEMBER_HISTORY_USER";
    /** Event capacity utilization metric */
    RsReportSid[RsReportSid["EVENT_UTILIZATION_CHART"] = 215] = "EVENT_UTILIZATION_CHART";
    /** List of all relatives in the business */
    RsReportSid[RsReportSid["FAMILY_ALL"] = 134] = "FAMILY_ALL";
    /** Franchise membership transfer history report */
    RsReportSid[RsReportSid["FRANCHISE_TRANSFER_MEMBERSHIP_HISTORY_LIST"] = 159] = "FRANCHISE_TRANSFER_MEMBERSHIP_HISTORY_LIST";
    /** Franchise membership requested transfers report */
    RsReportSid[RsReportSid["FRANCHISE_TRANSFER_MEMBERSHIP_REQUESTED_LIST"] = 160] = "FRANCHISE_TRANSFER_MEMBERSHIP_REQUESTED_LIST";
    /** Report to view list of locations with gympass integration status */
    RsReportSid[RsReportSid["GYMPASS_LOCATION"] = 266] = "GYMPASS_LOCATION";
    /** List of all link that import could not process correctly even after max count of attempts */
    RsReportSid[RsReportSid["IMPORT_MIGRATION_COMPANY_URL_FAIL"] = 121] = "IMPORT_MIGRATION_COMPANY_URL_FAIL";
    /** A list of imported visits */
    RsReportSid[RsReportSid["IMPORT_MIGRATION_COMPANY_VISIT_LIST"] = 220] = "IMPORT_MIGRATION_COMPANY_VISIT_LIST";
    /** "Wellness Program" report on user profile */
    RsReportSid[RsReportSid["INSURANCE_PROFILE_PROGRAM"] = 181] = "INSURANCE_PROFILE_PROGRAM";
    /** Detail wellness program report on user profile */
    RsReportSid[RsReportSid["INSURANCE_PROFILE_PROGRAM_DETAIL"] = 184] = "INSURANCE_PROFILE_PROGRAM_DETAIL";
    /** List of clients, which got reimbursement */
    RsReportSid[RsReportSid["INSURANCE_REIMBURSEMENT_DETAIL"] = 183] = "INSURANCE_REIMBURSEMENT_DETAIL";
    /** List of clients, which got reimbursement */
    RsReportSid[RsReportSid["INSURANCE_REIMBURSEMENT_FRANCHISE_DETAIL"] = 217] = "INSURANCE_REIMBURSEMENT_FRANCHISE_DETAIL";
    /** Total amounts of reimbursement by partner */
    RsReportSid[RsReportSid["INSURANCE_REIMBURSEMENT_FRANCHISE_SUMMARY"] = 218] = "INSURANCE_REIMBURSEMENT_FRANCHISE_SUMMARY";
    /** List of partner, which support reimbursement export and import */
    RsReportSid[RsReportSid["INSURANCE_REIMBURSEMENT_REBATE_FILE"] = 233] = "INSURANCE_REIMBURSEMENT_REBATE_FILE";
    /** Total amounts of reimbursement by partner */
    RsReportSid[RsReportSid["INSURANCE_REIMBURSEMENT_SUMMARY"] = 182] = "INSURANCE_REIMBURSEMENT_SUMMARY";
    /** Isaac control report */
    RsReportSid[RsReportSid["ISAAC_CONTROL"] = 241] = "ISAAC_CONTROL";
    /** Franchise leads from lead capture forms. Chart representation */
    RsReportSid[RsReportSid["LEAD_FRANCHISE_REPORT_CHART"] = 173] = "LEAD_FRANCHISE_REPORT_CHART";
    /** Franchise leads from lead capture forms. Table representation */
    RsReportSid[RsReportSid["LEAD_FRANCHISE_REPORT_LIST"] = 167] = "LEAD_FRANCHISE_REPORT_LIST";
    /** Franchise leads from lead capture forms. Year-by-year chart representation */
    RsReportSid[RsReportSid["LEAD_FRANCHISE_REPORT_YOY"] = 176] = "LEAD_FRANCHISE_REPORT_YOY";
    /** Leads from lead capture forms */
    RsReportSid[RsReportSid["LEAD_LIST"] = 42] = "LEAD_LIST";
    /** New leads metric */
    RsReportSid[RsReportSid["LEAD_NEWEST_METRIC_CHART"] = 200] = "LEAD_NEWEST_METRIC_CHART";
    /** New leads YOY metric */
    RsReportSid[RsReportSid["LEAD_NEWEST_METRIC_YOY"] = 203] = "LEAD_NEWEST_METRIC_YOY";
    /** Leads from lead capture forms */
    RsReportSid[RsReportSid["LEAD_REPORT_CHART"] = 166] = "LEAD_REPORT_CHART";
    /** List of market locations */
    RsReportSid[RsReportSid["LOCATION_MARKET"] = 35] = "LOCATION_MARKET";
    /** Log report of staff activity */
    RsReportSid[RsReportSid["LOG"] = 136] = "LOG";
    /** List of clients with information about account state */
    RsReportSid[RsReportSid["LOGIN_ACCOUNT"] = 43] = "LOGIN_ACCOUNT";
    /** List of clients with upcoming birthdays within a specified date range */
    RsReportSid[RsReportSid["LOGIN_BIRTHDAY"] = 75] = "LOGIN_BIRTHDAY";
    /** For the past 4 years, shows the number of clients whose */
    RsReportSid[RsReportSid["LOGIN_CLIENT_NEWEST_METRIC_CHART"] = 199] = "LOGIN_CLIENT_NEWEST_METRIC_CHART";
    /** List of all Gift Cards purchased */
    RsReportSid[RsReportSid["LOGIN_COUPON"] = 76] = "LOGIN_COUPON";
    /** Detail franchise client report table */
    RsReportSid[RsReportSid["LOGIN_FRANCHISE_DETAIL_LIST"] = 156] = "LOGIN_FRANCHISE_DETAIL_LIST";
    /** Franchise client status report table */
    RsReportSid[RsReportSid["LOGIN_FRANCHISE_STATUS_LIST"] = 162] = "LOGIN_FRANCHISE_STATUS_LIST";
    /** Login list */
    RsReportSid[RsReportSid["LOGIN_LIST"] = 22] = "LOGIN_LIST";
    /** Login list all */
    RsReportSid[RsReportSid["LOGIN_LIST_ALL"] = 33] = "LOGIN_LIST_ALL";
    /** Report with conversions of Login Types */
    RsReportSid[RsReportSid["LOGIN_MEMBER_TYPE_HISTORY"] = 122] = "LOGIN_MEMBER_TYPE_HISTORY";
    /** Report "Client Data" */
    RsReportSid[RsReportSid["LOGIN_PROFILE"] = 72] = "LOGIN_PROFILE";
    /** Report about client's ranks */
    RsReportSid[RsReportSid["LOGIN_RANK"] = 40] = "LOGIN_RANK";
    /** List of clients that are at churn risk according to isaac prediction */
    RsReportSid[RsReportSid["LOGIN_RISK"] = 261] = "LOGIN_RISK";
    /** Count of sent mail and sms per business */
    RsReportSid[RsReportSid["MAIL_BUSINESS_LIST"] = 46] = "MAIL_BUSINESS_LIST";
    /** Mail campaign details list report */
    RsReportSid[RsReportSid["MAIL_CAMPAIGN_DETAIL"] = 37] = "MAIL_CAMPAIGN_DETAIL";
    /** Mail campaign history list report */
    RsReportSid[RsReportSid["MAIL_CAMPAIGN_LIST"] = 36] = "MAIL_CAMPAIGN_LIST";
    /** Mail history list report */
    RsReportSid[RsReportSid["MAIL_HISTORY_LIST"] = 38] = "MAIL_HISTORY_LIST";
    /** Member progress body fat report in chart view */
    RsReportSid[RsReportSid["MEMBER_PROGRESS_LOG_BODY_FAT"] = 149] = "MEMBER_PROGRESS_LOG_BODY_FAT";
    /** Member progress report collection for charts */
    RsReportSid[RsReportSid["MEMBER_PROGRESS_LOG_CHART"] = 146] = "MEMBER_PROGRESS_LOG_CHART";
    /** Report with list of progress log per client */
    RsReportSid[RsReportSid["MEMBER_PROGRESS_LOG_CLIENT"] = 150] = "MEMBER_PROGRESS_LOG_CLIENT";
    /** Member progress main report in table view */
    RsReportSid[RsReportSid["MEMBER_PROGRESS_LOG_LIST"] = 147] = "MEMBER_PROGRESS_LOG_LIST";
    /** Member progress report collection for table */
    RsReportSid[RsReportSid["MEMBER_PROGRESS_LOG_TABLE"] = 145] = "MEMBER_PROGRESS_LOG_TABLE";
    /** Member progress weight report in chart view */
    RsReportSid[RsReportSid["MEMBER_PROGRESS_LOG_WEIGHT"] = 148] = "MEMBER_PROGRESS_LOG_WEIGHT";
    /** List of clients' credit cards with expiration date */
    RsReportSid[RsReportSid["PAY_BANK_CARD_EXPIRE"] = 44] = "PAY_BANK_CARD_EXPIRE";
    /** Total Sum Processed by all Businesses */
    RsReportSid[RsReportSid["PAY_METHOD_BUSINESS"] = 235] = "PAY_METHOD_BUSINESS";
    /** Total Sum Processed from all Businesses to wellnessliving */
    RsReportSid[RsReportSid["PAY_METHOD_SYSTEM"] = 78] = "PAY_METHOD_SYSTEM";
    /** Processing per Business with Login Date */
    RsReportSid[RsReportSid["PAY_METHOD_SYSTEM_LOGIN"] = 242] = "PAY_METHOD_SYSTEM_LOGIN";
    /** A report to track history of refunds */
    RsReportSid[RsReportSid["PAY_REFUND"] = 45] = "PAY_REFUND";
    /** A list of payment transactions that are in the NMI batches */
    RsReportSid[RsReportSid["PAY_TRANSACTION_BATCH"] = 77] = "PAY_TRANSACTION_BATCH";
    /** List of Cash Outs */
    RsReportSid[RsReportSid["PAY_TRANSACTION_CASH"] = 113] = "PAY_TRANSACTION_CASH";
    /** If the report is opened in backend it shows a list of transactions for the current business */
    RsReportSid[RsReportSid["PAY_TRANSACTION_LIST"] = 34] = "PAY_TRANSACTION_LIST";
    /** If the report is opened in backend it shows a list of transactions for the current business */
    RsReportSid[RsReportSid["PAY_TRANSACTION_SUM"] = 119] = "PAY_TRANSACTION_SUM";
    /** Revenue Report for WellnessLiving Accounting */
    RsReportSid[RsReportSid["PAY_TRANSACTION_SYSTEM_ALL"] = 79] = "PAY_TRANSACTION_SYSTEM_ALL";
    /** If the report is opened in backend it shows a list of system transactions for the current business */
    RsReportSid[RsReportSid["PAY_TRANSACTION_SYSTEM_LIST"] = 62] = "PAY_TRANSACTION_SYSTEM_LIST";
    /** Revenue Report for WellnessLiving Accounting */
    RsReportSid[RsReportSid["PAY_TRANSACTION_SYSTEM_REFUND"] = 106] = "PAY_TRANSACTION_SYSTEM_REFUND";
    /** Sum of all transactions from businesses to system merchants */
    RsReportSid[RsReportSid["PAY_TRANSACTION_SYSTEM_SUMMARY"] = 143] = "PAY_TRANSACTION_SYSTEM_SUMMARY";
    /** If the report is opened in backend it shows a list of transactions for the one given user in the current business */
    RsReportSid[RsReportSid["PAY_TRANSACTION_USER"] = 120] = "PAY_TRANSACTION_USER";
    /** This report is available for user in client app */
    RsReportSid[RsReportSid["PAY_TRANSACTION_USER_CLIENT"] = 253] = "PAY_TRANSACTION_USER_CLIENT";
    /** Postcard history list report */
    RsReportSid[RsReportSid["POSTCARD_HISTORY"] = 103] = "POSTCARD_HISTORY";
    /** Attendance history report in frontend */
    RsReportSid[RsReportSid["PROFILE_ATTENDANCE_SCHEDULE_FRONTEND_HISTORY"] = 180] = "PROFILE_ATTENDANCE_SCHEDULE_FRONTEND_HISTORY";
    /** Upcoming schedule report in frontend */
    RsReportSid[RsReportSid["PROFILE_ATTENDANCE_SCHEDULE_FRONTEND_UPCOMING"] = 179] = "PROFILE_ATTENDANCE_SCHEDULE_FRONTEND_UPCOMING";
    /** Attendance history report */
    RsReportSid[RsReportSid["PROFILE_ATTENDANCE_SCHEDULE_HISTORY"] = 178] = "PROFILE_ATTENDANCE_SCHEDULE_HISTORY";
    /** Attendance history report for given login promotion */
    RsReportSid[RsReportSid["PROFILE_ATTENDANCE_SCHEDULE_LOGIN_PROMOTION_HISTORY"] = 262] = "PROFILE_ATTENDANCE_SCHEDULE_LOGIN_PROMOTION_HISTORY";
    /** Upcoming schedule report for given login promotion */
    RsReportSid[RsReportSid["PROFILE_ATTENDANCE_SCHEDULE_LOGIN_PROMOTION_UPCOMING"] = 263] = "PROFILE_ATTENDANCE_SCHEDULE_LOGIN_PROMOTION_UPCOMING";
    /** Upcoming schedule report */
    RsReportSid[RsReportSid["PROFILE_ATTENDANCE_SCHEDULE_UPCOMING"] = 177] = "PROFILE_ATTENDANCE_SCHEDULE_UPCOMING";
    /** Contract list report in client profile */
    RsReportSid[RsReportSid["PROFILE_CONTRACT_LIST"] = 255] = "PROFILE_CONTRACT_LIST";
    /** Report to view list of responses for specific user in client profile */
    RsReportSid[RsReportSid["PROFILE_FORM_RESPONSE"] = 265] = "PROFILE_FORM_RESPONSE";
    /** Gift Card report in client profile */
    RsReportSid[RsReportSid["PROFILE_PURCHASE_REPORT_COUPON"] = 193] = "PROFILE_PURCHASE_REPORT_COUPON";
    /** Session Pass report in client profile */
    RsReportSid[RsReportSid["PROFILE_PURCHASE_REPORT_EVENT"] = 192] = "PROFILE_PURCHASE_REPORT_EVENT";
    /** Groupon report in client profile */
    RsReportSid[RsReportSid["PROFILE_PURCHASE_REPORT_GROUPON"] = 213] = "PROFILE_PURCHASE_REPORT_GROUPON";
    /** Membership report in client profile */
    RsReportSid[RsReportSid["PROFILE_PURCHASE_REPORT_MEMBERSHIP"] = 188] = "PROFILE_PURCHASE_REPORT_MEMBERSHIP";
    /** Package report in client profile */
    RsReportSid[RsReportSid["PROFILE_PURCHASE_REPORT_PACKAGE"] = 189] = "PROFILE_PURCHASE_REPORT_PACKAGE";
    /** Duration Pass report in client profile */
    RsReportSid[RsReportSid["PROFILE_PURCHASE_REPORT_SESSION_DURATION"] = 190] = "PROFILE_PURCHASE_REPORT_SESSION_DURATION";
    /** Session Pass report in client profile */
    RsReportSid[RsReportSid["PROFILE_PURCHASE_REPORT_SESSION_PASS"] = 191] = "PROFILE_PURCHASE_REPORT_SESSION_PASS";
    /** Single Session report in client profile */
    RsReportSid[RsReportSid["PROFILE_PURCHASE_REPORT_SESSION_SINGLE"] = 194] = "PROFILE_PURCHASE_REPORT_SESSION_SINGLE";
    /** Intro offers metric */
    RsReportSid[RsReportSid["PROMOTION_INTRODUCTORY_METRIC_CHART"] = 206] = "PROMOTION_INTRODUCTORY_METRIC_CHART";
    /** Shows list of memberships with negative balances */
    RsReportSid[RsReportSid["PROMOTION_MEMBERSHIP_NEGATIVE"] = 130] = "PROMOTION_MEMBERSHIP_NEGATIVE";
    /** Shows list of pricing options from that were imported mindbody and converted into memberships */
    RsReportSid[RsReportSid["PROMOTION_PASS_MEMBERSHIP"] = 108] = "PROMOTION_PASS_MEMBERSHIP";
    /** A list of payment transactions including scheduled transaction (recurrent payments for memberships and renewals of */
    RsReportSid[RsReportSid["PURCHASE_AUTO_LIST"] = 60] = "PURCHASE_AUTO_LIST";
    /** Report with list of sales per client */
    RsReportSid[RsReportSid["PURCHASE_CLIENT_SUMMARY"] = 115] = "PURCHASE_CLIENT_SUMMARY";
    /** Summary franchise memberships report (chart view) */
    RsReportSid[RsReportSid["PURCHASE_FRANCHISE_MEMBERSHIP_CHART"] = 175] = "PURCHASE_FRANCHISE_MEMBERSHIP_CHART";
    /** Summary franchise memberships report */
    RsReportSid[RsReportSid["PURCHASE_FRANCHISE_MEMBERSHIP_DETAIL"] = 257] = "PURCHASE_FRANCHISE_MEMBERSHIP_DETAIL";
    /** Summary franchise memberships report */
    RsReportSid[RsReportSid["PURCHASE_FRANCHISE_MEMBERSHIP_LIST"] = 174] = "PURCHASE_FRANCHISE_MEMBERSHIP_LIST";
    /** Purchases that have been bought divided by payment methods */
    RsReportSid[RsReportSid["PURCHASE_ITEM_ACCRUAL_CASH"] = 123] = "PURCHASE_ITEM_ACCRUAL_CASH";
    /** Purchases that have been bought divided by time */
    RsReportSid[RsReportSid["PURCHASE_ITEM_ACCRUAL_CASH_CHART"] = 171] = "PURCHASE_ITEM_ACCRUAL_CASH_CHART";
    /** Special quick purchases report for migration */
    RsReportSid[RsReportSid["PURCHASE_ITEM_ACCRUAL_MIGRATION"] = 132] = "PURCHASE_ITEM_ACCRUAL_MIGRATION";
    /** Summaries of the sales divided by days, months or years */
    RsReportSid[RsReportSid["PURCHASE_ITEM_ACCRUAL_SUMMARY"] = 133] = "PURCHASE_ITEM_ACCRUAL_SUMMARY";
    /** Purchase item count */
    RsReportSid[RsReportSid["PURCHASE_ITEM_COUNT"] = 27] = "PURCHASE_ITEM_COUNT";
    /** Purchase item count product */
    RsReportSid[RsReportSid["PURCHASE_ITEM_COUNT_PRODUCT"] = 50] = "PURCHASE_ITEM_COUNT_PRODUCT";
    /** Purchase item count revenue */
    RsReportSid[RsReportSid["PURCHASE_ITEM_COUNT_REVENUE"] = 51] = "PURCHASE_ITEM_COUNT_REVENUE";
    /** Purchase item list */
    RsReportSid[RsReportSid["PURCHASE_ITEM_LIST"] = 26] = "PURCHASE_ITEM_LIST";
    /** All sales report */
    RsReportSid[RsReportSid["PURCHASE_ITEM_LIST_PRODUCT"] = 48] = "PURCHASE_ITEM_LIST_PRODUCT";
    /** Sales With Revenue Categories report */
    RsReportSid[RsReportSid["PURCHASE_ITEM_LIST_REVENUE"] = 49] = "PURCHASE_ITEM_LIST_REVENUE";
    /** List of sale for the one user */
    RsReportSid[RsReportSid["PURCHASE_ITEM_LIST_USER"] = 118] = "PURCHASE_ITEM_LIST_USER";
    /** List of memberships in chart format */
    RsReportSid[RsReportSid["PURCHASE_MEMBERSHIP_CHART"] = 165] = "PURCHASE_MEMBERSHIP_CHART";
    /** List of memberships */
    RsReportSid[RsReportSid["PURCHASE_MEMBERSHIP_LIST"] = 71] = "PURCHASE_MEMBERSHIP_LIST";
    /** Lost members metric */
    RsReportSid[RsReportSid["PURCHASE_MEMBERSHIP_METRIC_CHART"] = 198] = "PURCHASE_MEMBERSHIP_METRIC_CHART";
    /** Recurring revenue metric */
    RsReportSid[RsReportSid["PURCHASE_MEMBERSHIP_RECURRING_METRIC_CHART"] = 202] = "PURCHASE_MEMBERSHIP_RECURRING_METRIC_CHART";
    /** All sales metric */
    RsReportSid[RsReportSid["PURCHASE_METRIC_CHART"] = 195] = "PURCHASE_METRIC_CHART";
    /** All sales YOY metric */
    RsReportSid[RsReportSid["PURCHASE_METRIC_YOY"] = 201] = "PURCHASE_METRIC_YOY";
    /** Report with list of sales grouped by purchase options. Products and drop-ins are not included */
    RsReportSid[RsReportSid["PURCHASE_OPTION_SUMMARY"] = 109] = "PURCHASE_OPTION_SUMMARY";
    /** Purchase tag count */
    RsReportSid[RsReportSid["PURCHASE_TAG_COUNT"] = 30] = "PURCHASE_TAG_COUNT";
    /** Purchase tag list */
    RsReportSid[RsReportSid["PURCHASE_TAG_LIST"] = 31] = "PURCHASE_TAG_LIST";
    /** Report taxes of business in list format */
    RsReportSid[RsReportSid["PURCHASE_TAX_COUNT"] = 29] = "PURCHASE_TAX_COUNT";
    /** Report taxes of business in chart format */
    RsReportSid[RsReportSid["PURCHASE_TAX_LIST"] = 28] = "PURCHASE_TAX_LIST";
    /** List of sales with non zero tips */
    RsReportSid[RsReportSid["PURCHASE_TIP"] = 99] = "PURCHASE_TIP";
    /** Tips summary by staff */
    RsReportSid[RsReportSid["PURCHASE_TIP_SUM"] = 101] = "PURCHASE_TIP_SUM";
    /** Report to view list of responses for specific quiz */
    RsReportSid[RsReportSid["QUIZ_RESPONSE"] = 264] = "QUIZ_RESPONSE";
    /** Report with list of generated reports */
    RsReportSid[RsReportSid["REPORT_BACKGROUND_GENERATE"] = 246] = "REPORT_BACKGROUND_GENERATE";
    /** Report with list of customers reviews. Available only in business backend and contains reviews on this business */
    RsReportSid[RsReportSid["REVIEW_LIST"] = 47] = "REVIEW_LIST";
    /** Report with list of customers reviews. Available out of the backend and contains reviews on all businesses */
    RsReportSid[RsReportSid["REVIEW_ROOT"] = 53] = "REVIEW_ROOT";
    /** Report client's reward points */
    RsReportSid[RsReportSid["REWARD_BOARD"] = 56] = "REWARD_BOARD";
    /** Schedule prospect count */
    RsReportSid[RsReportSid["SCHEDULE_PROSPECT_COUNT"] = 9] = "SCHEDULE_PROSPECT_COUNT";
    /** Daily Tracker */
    RsReportSid[RsReportSid["SCHEDULE_PROSPECT_LIST"] = 10] = "SCHEDULE_PROSPECT_LIST";
    /** Report about daily booking activity special for dashboard */
    RsReportSid[RsReportSid["SCHEDULE_PROSPECT_LIST_TODAY"] = 39] = "SCHEDULE_PROSPECT_LIST_TODAY";
    /** Schedule wait list */
    RsReportSid[RsReportSid["SCHEDULE_WAIT_LIST"] = 11] = "SCHEDULE_WAIT_LIST";
    /** Products, Purchase Options and Packages with Barcode */
    RsReportSid[RsReportSid["SHOP_BARCODE"] = 102] = "SHOP_BARCODE";
    /** Inventory On Hand */
    RsReportSid[RsReportSid["SHOP_PRODUCT"] = 80] = "SHOP_PRODUCT";
    /** Physical Inventory Count */
    RsReportSid[RsReportSid["SHOP_PRODUCT_OPTION_INVENTORY_COUNT"] = 243] = "SHOP_PRODUCT_OPTION_INVENTORY_COUNT";
    /** SMS history report */
    RsReportSid[RsReportSid["SMS_HISTORY"] = 116] = "SMS_HISTORY";
    /** Social sharing details */
    RsReportSid[RsReportSid["SOCIAL_SHARE_DETAILS_LIST"] = 212] = "SOCIAL_SHARE_DETAILS_LIST";
    /** All social sharing */
    RsReportSid[RsReportSid["SOCIAL_SHARE_METRIC_CHART"] = 197] = "SOCIAL_SHARE_METRIC_CHART";
    /** Social sharing summary by user */
    RsReportSid[RsReportSid["SOCIAL_SHARE_SUMMARY_LIST"] = 214] = "SOCIAL_SHARE_SUMMARY_LIST";
    /** Chart version of {@link RsReportSid} report */
    RsReportSid[RsReportSid["STAFF_PAY_COUNT"] = 24] = "STAFF_PAY_COUNT";
    /** Report that contains detail information about staff payments for each option */
    RsReportSid[RsReportSid["STAFF_PAY_DETAIL"] = 25] = "STAFF_PAY_DETAIL";
    /** Report that contains general information about payments for each staff */
    RsReportSid[RsReportSid["STAFF_PAY_LIST"] = 23] = "STAFF_PAY_LIST";
    /** Staff retention report collection */
    RsReportSid[RsReportSid["STAFF_RETENTION"] = 137] = "STAFF_RETENTION";
    /** Staff Member New Clients Retention report */
    RsReportSid[RsReportSid["STAFF_RETENTION_CLIENT_NEW"] = 138] = "STAFF_RETENTION_CLIENT_NEW";
    /** Staff Member Repeat Clients Retention report */
    RsReportSid[RsReportSid["STAFF_RETENTION_CLIENT_REPEAT"] = 139] = "STAFF_RETENTION_CLIENT_REPEAT";
    /** Staff Member Client Retention Summary report */
    RsReportSid[RsReportSid["STAFF_RETENTION_CLIENT_SUMMARY"] = 140] = "STAFF_RETENTION_CLIENT_SUMMARY";
    /** Report that contains detailed information about staff clock-in and clock-out, total load, hourly pay rates, average */
    RsReportSid[RsReportSid["STAFF_TIME_DETAIL"] = 111] = "STAFF_TIME_DETAIL";
    /** Report that contains summary information about staff clock-in and clock-out, total load, hourly pay rates, average */
    RsReportSid[RsReportSid["STAFF_TIME_SUMMARY"] = 112] = "STAFF_TIME_SUMMARY";
    /** Staff task manager */
    RsReportSid[RsReportSid["TASK_MANAGER"] = 86] = "TASK_MANAGER";
    /** Report that contains regional taxes */
    RsReportSid[RsReportSid["TAX_REGION"] = 234] = "TAX_REGION";
    /** Report with potential client duplicates */
    RsReportSid[RsReportSid["USER_DUPLICATE"] = 185] = "USER_DUPLICATE";
    /** Report with all businesses, which has videos and count of videos and total size of the videos */
    RsReportSid[RsReportSid["VIDEO_BUSINESS_ALL"] = 239] = "VIDEO_BUSINESS_ALL";
    /** Report with all businesses, which has videos and count of videos and total size of the videos */
    RsReportSid[RsReportSid["VIDEO_BUSINESS_UPLOAD"] = 240] = "VIDEO_BUSINESS_UPLOAD";
    /** Report with all business videos and basic information about these videos */
    RsReportSid[RsReportSid["VIDEO_DETAIL"] = 238] = "VIDEO_DETAIL";
    /** Report with all business videos and detail information about these videos */
    RsReportSid[RsReportSid["VIDEO_SUMMARY"] = 250] = "VIDEO_SUMMARY";
    /** Report with all views of videos and information about a viewers */
    RsReportSid[RsReportSid["VIDEO_VIEW_DETAIL"] = 249] = "VIDEO_VIEW_DETAIL";
    /** Report with list of canceled appointments */
    RsReportSid[RsReportSid["VIRTUAL_ZOOM_USER_HISTORY"] = 245] = "VIRTUAL_ZOOM_USER_HISTORY";
    /** Controls visit appointment report in chart format */
    RsReportSid[RsReportSid["VISIT_APPOINTMENT_COUNT"] = 70] = "VISIT_APPOINTMENT_COUNT";
    /** Appointment details analysis report */
    RsReportSid[RsReportSid["VISIT_APPOINTMENT_DETAIL"] = 66] = "VISIT_APPOINTMENT_DETAIL";
    /** Appointment details analysis report */
    RsReportSid[RsReportSid["VISIT_APPOINTMENT_LIST"] = 65] = "VISIT_APPOINTMENT_LIST";
    /** List of visits in attended state */
    RsReportSid[RsReportSid["VISIT_ATTEND_LIST"] = 64] = "VISIT_ATTEND_LIST";
    /** List of visits in attended state */
    RsReportSid[RsReportSid["VISIT_ATTEND_LIST_LEGACY"] = 268] = "VISIT_ATTEND_LIST_LEGACY";
    /** Visit book count */
    RsReportSid[RsReportSid["VISIT_BOOK_COUNT"] = 4] = "VISIT_BOOK_COUNT";
    /** Visit book list */
    RsReportSid[RsReportSid["VISIT_BOOK_LIST"] = 6] = "VISIT_BOOK_LIST";
    /** Visit class average count */
    RsReportSid[RsReportSid["VISIT_CLASS_AVERAGE_COUNT"] = 20] = "VISIT_CLASS_AVERAGE_COUNT";
    /** Visit class average list */
    RsReportSid[RsReportSid["VISIT_CLASS_AVERAGE_LIST"] = 18] = "VISIT_CLASS_AVERAGE_LIST";
    /** Visit class buy */
    RsReportSid[RsReportSid["VISIT_CLASS_BUY"] = 32] = "VISIT_CLASS_BUY";
    /** Controls list report for attendance. With information about usage purchase option */
    RsReportSid[RsReportSid["VISIT_CLASS_BUY_DETAIL"] = 61] = "VISIT_CLASS_BUY_DETAIL";
    /** Controls visit class report in chart format */
    RsReportSid[RsReportSid["VISIT_CLASS_COUNT"] = 16] = "VISIT_CLASS_COUNT";
    /** Class analysis report */
    RsReportSid[RsReportSid["VISIT_CLASS_DETAIL"] = 59] = "VISIT_CLASS_DETAIL";
    /** Simplified variation of report {@link RsReportSid} */
    RsReportSid[RsReportSid["VISIT_CLASS_LIST"] = 14] = "VISIT_CLASS_LIST";
    /** Report with list of duplicated visits */
    RsReportSid[RsReportSid["VISIT_DUPLICATE"] = 131] = "VISIT_DUPLICATE";
    /** Controls visit event report in chart format */
    RsReportSid[RsReportSid["VISIT_EVENT_COUNT"] = 69] = "VISIT_EVENT_COUNT";
    /** Event details analysis report */
    RsReportSid[RsReportSid["VISIT_EVENT_DETAIL"] = 68] = "VISIT_EVENT_DETAIL";
    /** Event analysis report */
    RsReportSid[RsReportSid["VISIT_EVENT_LIST"] = 67] = "VISIT_EVENT_LIST";
    /** Old first visits report */
    RsReportSid[RsReportSid["VISIT_FIRST_COUNT"] = 3] = "VISIT_FIRST_COUNT";
    /** Old first visits report */
    RsReportSid[RsReportSid["VISIT_FIRST_LIST"] = 2] = "VISIT_FIRST_LIST";
    /** Filterable first visit list report, allowing to see first visits to certain criteria (locations/events/etc.) */
    RsReportSid[RsReportSid["VISIT_FIRST_SCOPED_COUNT"] = 224] = "VISIT_FIRST_SCOPED_COUNT";
    /** Filterable first visit list report, allowing to see first visits to certain criteria (locations/events/etc.) */
    RsReportSid[RsReportSid["VISIT_FIRST_SCOPED_LIST"] = 223] = "VISIT_FIRST_SCOPED_LIST";
    /** Detail franchise cross-location visits table for franchisee */
    RsReportSid[RsReportSid["VISIT_FRANCHISE_LOCATION_CROSS_DETAIL_FRANCHISEE"] = 186] = "VISIT_FRANCHISE_LOCATION_CROSS_DETAIL_FRANCHISEE";
    /** Detail franchise cross-location visits table */
    RsReportSid[RsReportSid["VISIT_FRANCHISE_LOCATION_CROSS_DETAIL_LIST"] = 157] = "VISIT_FRANCHISE_LOCATION_CROSS_DETAIL_LIST";
    /** Summary franchise cross-location visits chart */
    RsReportSid[RsReportSid["VISIT_FRANCHISE_LOCATION_CROSS_SUMMARY_CHART"] = 164] = "VISIT_FRANCHISE_LOCATION_CROSS_SUMMARY_CHART";
    /** Summary franchise cross-location visits table for franchisee */
    RsReportSid[RsReportSid["VISIT_FRANCHISE_LOCATION_CROSS_SUMMARY_FRANCHISEE"] = 187] = "VISIT_FRANCHISE_LOCATION_CROSS_SUMMARY_FRANCHISEE";
    /** Summary franchise cross-location visits table */
    RsReportSid[RsReportSid["VISIT_FRANCHISE_LOCATION_CROSS_SUMMARY_LIST"] = 158] = "VISIT_FRANCHISE_LOCATION_CROSS_SUMMARY_LIST";
    /** Expired passes report in chart format */
    RsReportSid[RsReportSid["VISIT_LAST_COUNT"] = 8] = "VISIT_LAST_COUNT";
    /** Expired passes report in list format */
    RsReportSid[RsReportSid["VISIT_LAST_LIST"] = 7] = "VISIT_LAST_LIST";
    /** Detail cross-location visits table. For regular businesses */
    RsReportSid[RsReportSid["VISIT_LOCATION_CROSS_DETAIL_LIST"] = 168] = "VISIT_LOCATION_CROSS_DETAIL_LIST";
    /** Summary cross-location visits chart. For regular businesses */
    RsReportSid[RsReportSid["VISIT_LOCATION_CROSS_SUMMARY_CHART"] = 170] = "VISIT_LOCATION_CROSS_SUMMARY_CHART";
    /** Summary cross-location visits table. For regular businesses */
    RsReportSid[RsReportSid["VISIT_LOCATION_CROSS_SUMMARY_LIST"] = 169] = "VISIT_LOCATION_CROSS_SUMMARY_LIST";
    /** Visit login list */
    RsReportSid[RsReportSid["VISIT_LOGIN_LIST"] = 12] = "VISIT_LOGIN_LIST";
    /** Visits Remaining */
    RsReportSid[RsReportSid["VISIT_REMAIN_LIST"] = 63] = "VISIT_REMAIN_LIST";
    /** Visits Remaining */
    RsReportSid[RsReportSid["VISIT_REMAIN_LIST_TEMP"] = 144] = "VISIT_REMAIN_LIST_TEMP";
    /** Detailed revenue by service */
    RsReportSid[RsReportSid["VISIT_REVENUE_DETAIL"] = 58] = "VISIT_REVENUE_DETAIL";
    /** Service revenue analysis */
    RsReportSid[RsReportSid["VISIT_REVENUE_LIST"] = 57] = "VISIT_REVENUE_LIST";
    /** Risky clients */
    RsReportSid[RsReportSid["VISIT_RISK"] = 41] = "VISIT_RISK";
    /** Event capacity utilization metric */
    RsReportSid[RsReportSid["VISIT_RISK_ISAAC"] = 216] = "VISIT_RISK_ISAAC";
    /** Visit staff average count */
    RsReportSid[RsReportSid["VISIT_STAFF_AVERAGE_COUNT"] = 19] = "VISIT_STAFF_AVERAGE_COUNT";
    /** Visit staff average list */
    RsReportSid[RsReportSid["VISIT_STAFF_AVERAGE_LIST"] = 17] = "VISIT_STAFF_AVERAGE_LIST";
    /** Visit staff count */
    RsReportSid[RsReportSid["VISIT_STAFF_COUNT"] = 15] = "VISIT_STAFF_COUNT";
    /** Visit staff list */
    RsReportSid[RsReportSid["VISIT_STAFF_LIST"] = 13] = "VISIT_STAFF_LIST";
    /** Detail list of unpaid visits */
    RsReportSid[RsReportSid["VISIT_UNPAID_DETAIL"] = 74] = "VISIT_UNPAID_DETAIL";
    /** List of unpaid visits */
    RsReportSid[RsReportSid["VISIT_UNPAID_LIST"] = 73] = "VISIT_UNPAID_LIST";
    /** Monthly coaching sessions YOY report for Curves business */
    RsReportSid[RsReportSid["VISIT_WORKOUT_APPOINTMENT_LIST"] = 210] = "VISIT_WORKOUT_APPOINTMENT_LIST";
    /** Monthly coaching sessions YOY report for Curves business */
    RsReportSid[RsReportSid["VISIT_WORKOUT_APPOINTMENT_YOY"] = 211] = "VISIT_WORKOUT_APPOINTMENT_YOY";
    /** Workout list report for Curves business */
    RsReportSid[RsReportSid["VISIT_WORKOUT_GYM_LIST"] = 209] = "VISIT_WORKOUT_GYM_LIST";
    /** Workout YOY report for Curves business */
    RsReportSid[RsReportSid["VISIT_WORKOUT_GYM_YOY"] = 207] = "VISIT_WORKOUT_GYM_YOY";
    /** Report with list of businesses connected to FitLIVE */
    RsReportSid[RsReportSid["ZOOM_SYSTEM_BUSINESS"] = 258] = "ZOOM_SYSTEM_BUSINESS";
    /** Report with list of businesses connected to FitLIVE */
    RsReportSid[RsReportSid["ZOOM_SYSTEM_COUNT"] = 259] = "ZOOM_SYSTEM_COUNT";
})(RsReportSid || (exports.RsReportSid = RsReportSid = {}));
/** Describes reports grouping dates ranges. */
var RsReportGroupSid;
(function (RsReportGroupSid) {
    /** Step 1 day */
    RsReportGroupSid[RsReportGroupSid["DAY"] = 1] = "DAY";
    /** Step 1 hour */
    RsReportGroupSid[RsReportGroupSid["HOUR"] = 5] = "HOUR";
    /** Step 1 month */
    RsReportGroupSid[RsReportGroupSid["MONTH"] = 3] = "MONTH";
    /** Step 1 week */
    RsReportGroupSid[RsReportGroupSid["WEEK"] = 2] = "WEEK";
    /** Step 1 year */
    RsReportGroupSid[RsReportGroupSid["YEAR"] = 4] = "YEAR";
})(RsReportGroupSid || (exports.RsReportGroupSid = RsReportGroupSid = {}));
/** Set of pages for dashboard. */
var RsReportPageSid;
(function (RsReportPageSid) {
    /** List of requested appointments */
    RsReportPageSid[RsReportPageSid["APPOINTMENT_REQUEST"] = 4] = "APPOINTMENT_REQUEST";
    /** Collection with following reports: */
    RsReportPageSid[RsReportPageSid["BUSINESS_CUSTOMER_STATUS"] = 12] = "BUSINESS_CUSTOMER_STATUS";
    /** Collection with list of searches and "All clients" report */
    RsReportPageSid[RsReportPageSid["LOGIN_CLIENT_ALL"] = 7] = "LOGIN_CLIENT_ALL";
    /** Collection with list of progress log charts */
    RsReportPageSid[RsReportPageSid["MEMBER_PROGRESS_LOG_CHART"] = 8] = "MEMBER_PROGRESS_LOG_CHART";
    /** Collection with list of progress log table */
    RsReportPageSid[RsReportPageSid["MEMBER_PROGRESS_LOG_TABLE"] = 9] = "MEMBER_PROGRESS_LOG_TABLE";
    /** Collection with {@link RsReportSid} */
    RsReportPageSid[RsReportPageSid["PROFILE_ATTENDANCE_SCHEDULE"] = 10] = "PROFILE_ATTENDANCE_SCHEDULE";
    /** Collection with following reports: */
    RsReportPageSid[RsReportPageSid["PROFILE_PURCHASE"] = 11] = "PROFILE_PURCHASE";
    /** Leaderboard to display in backend */
    RsReportPageSid[RsReportPageSid["REWARD_BOARD"] = 5] = "REWARD_BOARD";
    /** Current schedule */
    RsReportPageSid[RsReportPageSid["SCHEDULE_PROSPECT"] = 3] = "SCHEDULE_PROSPECT";
    /** Set of staff retention list reports */
    RsReportPageSid[RsReportPageSid["STAFF_RETENTION"] = 6] = "STAFF_RETENTION";
    /** Set of attendance reports */
    RsReportPageSid[RsReportPageSid["VISIT"] = 2] = "VISIT";
})(RsReportPageSid || (exports.RsReportPageSid = RsReportPageSid = {}));
/** Describes charts types (bar, line, area) and chart modes. */
var RsReportChartViewSid;
(function (RsReportChartViewSid) {
    /** Area chart */
    RsReportChartViewSid[RsReportChartViewSid["AREA"] = 2] = "AREA";
    /** Column chart */
    RsReportChartViewSid[RsReportChartViewSid["COLUMN"] = 1] = "COLUMN";
    /** Donut chart */
    RsReportChartViewSid[RsReportChartViewSid["DONUT"] = 5] = "DONUT";
    /** Line chart */
    RsReportChartViewSid[RsReportChartViewSid["LINE"] = 3] = "LINE";
    /** Year-by-year comparisons in the column chart */
    RsReportChartViewSid[RsReportChartViewSid["YEAR_COLUMN"] = 4] = "YEAR_COLUMN";
})(RsReportChartViewSid || (exports.RsReportChartViewSid = RsReportChartViewSid = {}));
/** A list of locales. */
var CoreLocaleLocaleSid;
(function (CoreLocaleLocaleSid) {
    /** Australia */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["AUSTRALIA"] = 4] = "AUSTRALIA";
    /** Bahamas */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["BAHAMAS"] = 20] = "BAHAMAS";
    /** Bermuda */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["BERMUDA"] = 19] = "BERMUDA";
    /** Canada */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["CANADA"] = 2] = "CANADA";
    /** Cayman Islands */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["CAYMAN"] = 5] = "CAYMAN";
    /** Cyprus */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["CYPRUS"] = 13] = "CYPRUS";
    /** Egypt */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["EGYPT"] = 8] = "EGYPT";
    /** Republic of Ireland */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["IRELAND"] = 18] = "IRELAND";
    /** Kuwait */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["KUWAIT"] = 14] = "KUWAIT";
    /** Republic of Mauritius */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["MAURITIUS"] = 16] = "MAURITIUS";
    /** A special locale that can be used for testing or a business situated in an unknown region */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["NEVERLAND"] = 9] = "NEVERLAND";
    /** New Zealand */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["NEW_ZEALAND"] = 10] = "NEW_ZEALAND";
    /** Philippines */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["PHILIPPINES"] = 12] = "PHILIPPINES";
    /** Saudi Arabia */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["SAUDI_ARABIA"] = 15] = "SAUDI_ARABIA";
    /** Senegal */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["SENEGAL"] = 17] = "SENEGAL";
    /** Singapore */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["SINGAPORE"] = 21] = "SINGAPORE";
    /** South Africa */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["SOUTH_AFRICA"] = 6] = "SOUTH_AFRICA";
    /** United Arab Emirates */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["UAE"] = 11] = "UAE";
    /** United Kingdom */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["UK"] = 3] = "UK";
    /** United States of America */
    CoreLocaleLocaleSid[CoreLocaleLocaleSid["USA"] = 1] = "USA";
})(CoreLocaleLocaleSid || (exports.CoreLocaleLocaleSid = CoreLocaleLocaleSid = {}));
/** List of available data center regions. */
var CoreAmazonRegionAmazonRegionSid;
(function (CoreAmazonRegionAmazonRegionSid) {
    /** Sydney, Australia */
    CoreAmazonRegionAmazonRegionSid[CoreAmazonRegionAmazonRegionSid["AP_SOUTHEAST_2"] = 2] = "AP_SOUTHEAST_2";
    /** North Virginia, USA */
    CoreAmazonRegionAmazonRegionSid[CoreAmazonRegionAmazonRegionSid["US_EAST_1"] = 1] = "US_EAST_1";
})(CoreAmazonRegionAmazonRegionSid || (exports.CoreAmazonRegionAmazonRegionSid = CoreAmazonRegionAmazonRegionSid = {}));
/** A list of services. */
var WlServiceServiceSid;
(function (WlServiceServiceSid) {
    /** Appointment */
    WlServiceServiceSid[WlServiceServiceSid["APPOINTMENT"] = 1] = "APPOINTMENT";
    /** Belts */
    WlServiceServiceSid[WlServiceServiceSid["BELT"] = 6] = "BELT";
    /** Bookable asset */
    WlServiceServiceSid[WlServiceServiceSid["BOOKABLE_ASSET"] = 4] = "BOOKABLE_ASSET";
    /** Class */
    WlServiceServiceSid[WlServiceServiceSid["CLASSES"] = 2] = "CLASSES";
    /** Event */
    WlServiceServiceSid[WlServiceServiceSid["EVENT"] = 3] = "EVENT";
    /** Gym visits */
    WlServiceServiceSid[WlServiceServiceSid["GYM"] = 5] = "GYM";
})(WlServiceServiceSid || (exports.WlServiceServiceSid = WlServiceServiceSid = {}));
/** A list of client booking flow types. */
var RsBusinessCategorySid;
(function (RsBusinessCategorySid) {
    /** Musician schools */
    RsBusinessCategorySid[RsBusinessCategorySid["EDUCATION"] = 6] = "EDUCATION";
    /** Traditional medicine */
    RsBusinessCategorySid[RsBusinessCategorySid["HEALTH"] = 3] = "HEALTH";
    /** Spa saloons */
    RsBusinessCategorySid[RsBusinessCategorySid["RECREATION"] = 2] = "RECREATION";
    /** Yoga and Fitness studios and gyms */
    RsBusinessCategorySid[RsBusinessCategorySid["SPORT"] = 1] = "SPORT";
})(RsBusinessCategorySid || (exports.RsBusinessCategorySid = RsBusinessCategorySid = {}));
/** Business status for managing claim request behavior. */
var WlBusinessClaimBusinessClaimStatusSid;
(function (WlBusinessClaimBusinessClaimStatusSid) {
    /** Business HAD a contract with WL, but decided not to continue it, i.e. it is a churned business, or a business */
    WlBusinessClaimBusinessClaimStatusSid[WlBusinessClaimBusinessClaimStatusSid["CHURN"] = 4] = "CHURN";
    /** Business has a contract with WL, be it a trial (with all fields updated and actual), or a subscription */
    WlBusinessClaimBusinessClaimStatusSid[WlBusinessClaimBusinessClaimStatusSid["CUSTOMER"] = 3] = "CUSTOMER";
    /** Business is not a WL client and never was, i.e. it is a true prospect business */
    WlBusinessClaimBusinessClaimStatusSid[WlBusinessClaimBusinessClaimStatusSid["PROSPECT"] = 1] = "PROSPECT";
    /** Business claiming process started, the contact information was verified, the trial has started, but company */
    WlBusinessClaimBusinessClaimStatusSid[WlBusinessClaimBusinessClaimStatusSid["UNVERIFY"] = 2] = "UNVERIFY";
})(WlBusinessClaimBusinessClaimStatusSid || (exports.WlBusinessClaimBusinessClaimStatusSid = WlBusinessClaimBusinessClaimStatusSid = {}));
/** A list of currencies. */
var CoreLocaleCurrencySid;
(function (CoreLocaleCurrencySid) {
    /** United Arab Emirates dirham */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["AED"] = 11] = "AED";
    /** Australian dollar */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["AUD"] = 6] = "AUD";
    /** Bermudian Dollar */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["BMD"] = 18] = "BMD";
    /** Bahamian dollar */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["BSD"] = 19] = "BSD";
    /** Canadian dollar */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["CAD"] = 4] = "CAD";
    /** Egypt Pound */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["EGP"] = 8] = "EGP";
    /** Euro */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["EUR"] = 13] = "EUR";
    /** British pound */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["GBP"] = 3] = "GBP";
    /** Kuwaiti dinar */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["KWD"] = 14] = "KWD";
    /** Cayman Islands dollar */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["KYD"] = 5] = "KYD";
    /** Mauritian Rupee */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["MUR"] = 16] = "MUR";
    /** New Zealand Dollar */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["NZD"] = 10] = "NZD";
    /** Philippines Pesco */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["PHP"] = 12] = "PHP";
    /** Saudi Riyal */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["SAR"] = 15] = "SAR";
    /** Singapore dollar */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["SGD"] = 20] = "SGD";
    /** Unknown code */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["UNKNOWN"] = 2] = "UNKNOWN";
    /** US dollars */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["USD"] = 1] = "USD";
    /** West African CFA franc */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["XOF"] = 17] = "XOF";
    /** South African rand */
    CoreLocaleCurrencySid[CoreLocaleCurrencySid["ZAR"] = 7] = "ZAR";
})(CoreLocaleCurrencySid || (exports.CoreLocaleCurrencySid = CoreLocaleCurrencySid = {}));
/** A list of all languages. */
var CoreLocaleLanguageLocaleLanguageSid;
(function (CoreLocaleLanguageLocaleLanguageSid) {
    /** German */
    CoreLocaleLanguageLocaleLanguageSid[CoreLocaleLanguageLocaleLanguageSid["DE"] = 6] = "DE";
    /** English */
    CoreLocaleLanguageLocaleLanguageSid[CoreLocaleLanguageLocaleLanguageSid["EN"] = 2] = "EN";
    /** Spanish */
    CoreLocaleLanguageLocaleLanguageSid[CoreLocaleLanguageLocaleLanguageSid["ES"] = 9] = "ES";
    /** French */
    CoreLocaleLanguageLocaleLanguageSid[CoreLocaleLanguageLocaleLanguageSid["FR"] = 4] = "FR";
    /** Portuguese */
    CoreLocaleLanguageLocaleLanguageSid[CoreLocaleLanguageLocaleLanguageSid["PT"] = 5] = "PT";
    /** Russian */
    CoreLocaleLanguageLocaleLanguageSid[CoreLocaleLanguageLocaleLanguageSid["RU"] = 1] = "RU";
    /** Turkish */
    CoreLocaleLanguageLocaleLanguageSid[CoreLocaleLanguageLocaleLanguageSid["TR"] = 8] = "TR";
    /** Ukrainian */
    CoreLocaleLanguageLocaleLanguageSid[CoreLocaleLanguageLocaleLanguageSid["UK"] = 3] = "UK";
})(CoreLocaleLanguageLocaleLanguageSid || (exports.CoreLocaleLanguageLocaleLanguageSid = CoreLocaleLanguageLocaleLanguageSid = {}));
/** Types of the possible ranks in different business. */
var RsRankTypeSid;
(function (RsRankTypeSid) {
    /** Belts for Martial Arts */
    RsRankTypeSid[RsRankTypeSid["BELT"] = 1] = "BELT";
})(RsRankTypeSid || (exports.RsRankTypeSid = RsRankTypeSid = {}));
/** Possible states of the visit: book, attended, cancelled, etc. */
var WlVisitVisitSid;
(function (WlVisitVisitSid) {
    /** Client has attended the session */
    WlVisitVisitSid[WlVisitVisitSid["ATTEND"] = 3] = "ATTEND";
    /** Active reservation means that user is going to attend the session */
    WlVisitVisitSid[WlVisitVisitSid["BOOK"] = 1] = "BOOK";
    /** Client has cancelled the reservation in time and without penalty */
    WlVisitVisitSid[WlVisitVisitSid["CANCEL"] = 6] = "CANCEL";
    /** Client has cancelled the reservation early and qualified for a make-up pass under the business's Make-up */
    WlVisitVisitSid[WlVisitVisitSid["CANCEL_MAKEUP"] = 9] = "CANCEL_MAKEUP";
    /** Client has cancelled his reservation too late */
    WlVisitVisitSid[WlVisitVisitSid["PENALTY"] = 4] = "PENALTY";
    /** This state means that visit is registered, but it is unknown is it {@link WlVisitVisitSid} */
    WlVisitVisitSid[WlVisitVisitSid["PENDING"] = 7] = "PENDING";
    /** Visit was removed */
    WlVisitVisitSid[WlVisitVisitSid["REMOVE"] = 8] = "REMOVE";
    /** Client has missed the session without cancellation */
    WlVisitVisitSid[WlVisitVisitSid["TRUANCY"] = 5] = "TRUANCY";
    /** Reservation in a wait list means that user is going to attend the session if someone will cancel his reservation */
    WlVisitVisitSid[WlVisitVisitSid["WAIT"] = 2] = "WAIT";
})(WlVisitVisitSid || (exports.WlVisitVisitSid = WlVisitVisitSid = {}));
/** List of video types. */
var WlVideoVideoSourceSid;
(function (WlVideoVideoSourceSid) {
    /** Embedded video */
    WlVideoVideoSourceSid[WlVideoVideoSourceSid["EMBED"] = 2] = "EMBED";
    /** Uploaded video */
    WlVideoVideoSourceSid[WlVideoVideoSourceSid["UPLOAD"] = 1] = "UPLOAD";
})(WlVideoVideoSourceSid || (exports.WlVideoVideoSourceSid = WlVideoVideoSourceSid = {}));
/** List of embed video sources. */
var WlVideoVideoEmbedSourceSid;
(function (WlVideoVideoEmbedSourceSid) {
    /** Les Mills */
    WlVideoVideoEmbedSourceSid[WlVideoVideoEmbedSourceSid["LES_MILLS"] = 4] = "LES_MILLS";
    /** Vimeo */
    WlVideoVideoEmbedSourceSid[WlVideoVideoEmbedSourceSid["VIMEO"] = 2] = "VIMEO";
    /** Wistia */
    WlVideoVideoEmbedSourceSid[WlVideoVideoEmbedSourceSid["WISTIA"] = 3] = "WISTIA";
    /** YouTube */
    WlVideoVideoEmbedSourceSid[WlVideoVideoEmbedSourceSid["YOUTUBE"] = 1] = "YOUTUBE";
})(WlVideoVideoEmbedSourceSid || (exports.WlVideoVideoEmbedSourceSid = WlVideoVideoEmbedSourceSid = {}));
/** List of possible sort order. */
var CoreSidSortOrderSid;
(function (CoreSidSortOrderSid) {
    /** Ascending order */
    CoreSidSortOrderSid[CoreSidSortOrderSid["ASC"] = 2] = "ASC";
    /** Descending order */
    CoreSidSortOrderSid[CoreSidSortOrderSid["DESC"] = 1] = "DESC";
})(CoreSidSortOrderSid || (exports.CoreSidSortOrderSid = CoreSidSortOrderSid = {}));
/** List of video catalog sorting types. */
var WlVideoCatalogFilterSortFilterSortSid;
(function (WlVideoCatalogFilterSortFilterSortSid) {
    /** Sort alphabetically */
    WlVideoCatalogFilterSortFilterSortSid[WlVideoCatalogFilterSortFilterSortSid["ALPHABET"] = 1] = "ALPHABET";
    /** Sort by custom */
    WlVideoCatalogFilterSortFilterSortSid[WlVideoCatalogFilterSortFilterSortSid["CUSTOM"] = 4] = "CUSTOM";
    /** Sort by most recently added */
    WlVideoCatalogFilterSortFilterSortSid[WlVideoCatalogFilterSortFilterSortSid["RECENT"] = 2] = "RECENT";
    /** Sorted by number of views */
    WlVideoCatalogFilterSortFilterSortSid[WlVideoCatalogFilterSortFilterSortSid["VIEW"] = 3] = "VIEW";
})(WlVideoCatalogFilterSortFilterSortSid || (exports.WlVideoCatalogFilterSortFilterSortSid = WlVideoCatalogFilterSortFilterSortSid = {}));
/** A list of two answers for any question: Yes or No. */
var CoreSidYesNoSid;
(function (CoreSidYesNoSid) {
    /** The answer is "no" */
    CoreSidYesNoSid[CoreSidYesNoSid["NO"] = 2] = "NO";
    /** The answer is "yes" */
    CoreSidYesNoSid[CoreSidYesNoSid["YES"] = 1] = "YES";
})(CoreSidYesNoSid || (exports.CoreSidYesNoSid = CoreSidYesNoSid = {}));
/** Review status identifiers. */
var RsReviewStatusSid;
(function (RsReviewStatusSid) {
    /** Admin */
    RsReviewStatusSid[RsReviewStatusSid["ADMIN"] = 1] = "ADMIN";
    /** Hidden */
    RsReviewStatusSid[RsReviewStatusSid["HIDDEN"] = 4] = "HIDDEN";
    /** Publish */
    RsReviewStatusSid[RsReviewStatusSid["PUBLISH"] = 3] = "PUBLISH";
})(RsReviewStatusSid || (exports.RsReviewStatusSid = RsReviewStatusSid = {}));
/** String identifiers for rs.privilege.role. */
var RsPrivilegeRoleSid;
(function (RsPrivilegeRoleSid) {
    /** Staff role business owner */
    RsPrivilegeRoleSid[RsPrivilegeRoleSid["BUSINESS_OWNER"] = 1] = "BUSINESS_OWNER";
    /** Staff role front desk */
    RsPrivilegeRoleSid[RsPrivilegeRoleSid["FRONT_DESK"] = 4] = "FRONT_DESK";
    /** Staff role instructor */
    RsPrivilegeRoleSid[RsPrivilegeRoleSid["INSTRUCTOR"] = 3] = "INSTRUCTOR";
    /** Staff role location owner */
    RsPrivilegeRoleSid[RsPrivilegeRoleSid["LOCATION_OWNER"] = 2] = "LOCATION_OWNER";
})(RsPrivilegeRoleSid || (exports.RsPrivilegeRoleSid = RsPrivilegeRoleSid = {}));
/** The quick filters of the list of the closed days of a business. */
var WlHolidayHolidayListFilterEnum;
(function (WlHolidayHolidayListFilterEnum) {
    /** Every closed day of the business */
    WlHolidayHolidayListFilterEnum[WlHolidayHolidayListFilterEnum["ALL"] = 1] = "ALL";
    /** The closed days that ended before today in the time zones of all their locations */
    WlHolidayHolidayListFilterEnum[WlHolidayHolidayListFilterEnum["PAST"] = 3] = "PAST";
    /** The closed days that end today or later in the time zone of at least one of their locations, those that are */
    WlHolidayHolidayListFilterEnum[WlHolidayHolidayListFilterEnum["UPCOMING"] = 2] = "UPCOMING";
})(WlHolidayHolidayListFilterEnum || (exports.WlHolidayHolidayListFilterEnum = WlHolidayHolidayListFilterEnum = {}));
/** The sorts of the list of the closed days of a business, one a column of the list. */
var WlHolidayHolidayListSortEnum;
(function (WlHolidayHolidayListSortEnum) {
    /** By the name of the staff member who added the closed day, then by the date when it was added */
    WlHolidayHolidayListSortEnum[WlHolidayHolidayListSortEnum["CREATE"] = 5] = "CREATE";
    /** By the name of the staff member who saved the closed day last, then by the date of that save. The closed days */
    WlHolidayHolidayListSortEnum[WlHolidayHolidayListSortEnum["EDIT"] = 6] = "EDIT";
    /** By the last date of the closed day */
    WlHolidayHolidayListSortEnum[WlHolidayHolidayListSortEnum["END"] = 3] = "END";
    /** By the locations of the closed day: the closed days of all the locations first, then by the names of the */
    WlHolidayHolidayListSortEnum[WlHolidayHolidayListSortEnum["LOCATION"] = 4] = "LOCATION";
    /** By the first date of the closed day */
    WlHolidayHolidayListSortEnum[WlHolidayHolidayListSortEnum["START"] = 2] = "START";
    /** By the message of the closed day, the case of the letters ignored */
    WlHolidayHolidayListSortEnum[WlHolidayHolidayListSortEnum["TITLE"] = 1] = "TITLE";
})(WlHolidayHolidayListSortEnum || (exports.WlHolidayHolidayListSortEnum = WlHolidayHolidayListSortEnum = {}));
/** A list of currency codes. */
var RsCurrencySid;
(function (RsCurrencySid) {
    /** United Arab Emirates dirham */
    RsCurrencySid[RsCurrencySid["AED"] = 11] = "AED";
    /** Australian dollar */
    RsCurrencySid[RsCurrencySid["AUD"] = 6] = "AUD";
    /** Bermudian Dollar */
    RsCurrencySid[RsCurrencySid["BMD"] = 18] = "BMD";
    /** Bahamian dollar */
    RsCurrencySid[RsCurrencySid["BSD"] = 19] = "BSD";
    /** Canadian dollar */
    RsCurrencySid[RsCurrencySid["CAD"] = 4] = "CAD";
    /** Egypt Pound */
    RsCurrencySid[RsCurrencySid["EGP"] = 8] = "EGP";
    /** Euro */
    RsCurrencySid[RsCurrencySid["EUR"] = 13] = "EUR";
    /** British pound */
    RsCurrencySid[RsCurrencySid["GBP"] = 3] = "GBP";
    /** Kuwaiti dinar */
    RsCurrencySid[RsCurrencySid["KWD"] = 14] = "KWD";
    /** Cayman Islands dollar */
    RsCurrencySid[RsCurrencySid["KYD"] = 5] = "KYD";
    /** Mauritian Rupee */
    RsCurrencySid[RsCurrencySid["MUR"] = 16] = "MUR";
    /** New Zealand Dollar */
    RsCurrencySid[RsCurrencySid["NZD"] = 10] = "NZD";
    /** Philippines Pesco */
    RsCurrencySid[RsCurrencySid["PHP"] = 12] = "PHP";
    /** Saudi Riyal */
    RsCurrencySid[RsCurrencySid["SAR"] = 15] = "SAR";
    /** Singapore dollar */
    RsCurrencySid[RsCurrencySid["SGD"] = 20] = "SGD";
    /** Unknown code */
    RsCurrencySid[RsCurrencySid["UNKNOWN"] = 2] = "UNKNOWN";
    /** US dollars */
    RsCurrencySid[RsCurrencySid["USD"] = 1] = "USD";
    /** West African CFA franc */
    RsCurrencySid[RsCurrencySid["XOF"] = 17] = "XOF";
    /** South African rand */
    RsCurrencySid[RsCurrencySid["ZAR"] = 7] = "ZAR";
})(RsCurrencySid || (exports.RsCurrencySid = RsCurrencySid = {}));
/** The list of available modes. */
var RsPlaceSid;
(function (RsPlaceSid) {
    /** Backend mode */
    RsPlaceSid[RsPlaceSid["BACKEND"] = 2] = "BACKEND";
    /** The script is executed in the background (like an asynchronous task, regular task or a cron method) */
    RsPlaceSid[RsPlaceSid["BACKGROUND"] = 5] = "BACKGROUND";
    /** Directory pages */
    RsPlaceSid[RsPlaceSid["DIRECTORY"] = 3] = "DIRECTORY";
    /** Default frontend mode. All pages not in backend mode except microsite and directory pages */
    RsPlaceSid[RsPlaceSid["FRONTEND"] = 1] = "FRONTEND";
    /** Microsite pages */
    RsPlaceSid[RsPlaceSid["MICROSITE"] = 4] = "MICROSITE";
})(RsPlaceSid || (exports.RsPlaceSid = RsPlaceSid = {}));
/** List of possible plans for AchieveSubscription subscription. */
var WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid;
(function (WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid) {
    /** Basic */
    WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid[WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid["FREE"] = 1] = "FREE";
    /** Premium */
    WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid[WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid["PREMIUM"] = 2] = "PREMIUM";
    /** White Label (Legacy) */
    WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid[WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid["WHITE"] = 3] = "WHITE";
    /** White Label */
    WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid[WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid["WHITE0125"] = 7] = "WHITE0125";
    /** White Label (Business Max) */
    WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid[WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid["WHITE_MAX"] = 4] = "WHITE_MAX";
    /** White Label (Legacy) */
    WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid[WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid["WHITE_PLUS"] = 6] = "WHITE_PLUS";
    /** White Label (Business Pro) */
    WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid[WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid["WHITE_PRO"] = 5] = "WHITE_PRO";
})(WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid || (exports.WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid = WlBusinessAccountSubscriptionAchieveAchieveSubscriptionSid = {}));
/** List of possible plans for BaseSubscription subscription. */
var WlBusinessAccountSubscriptionBaseBaseSubscriptionSid;
(function (WlBusinessAccountSubscriptionBaseBaseSubscriptionSid) {
    /** Advanced */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["ADVANCED"] = 4] = "ADVANCED";
    /** Basic */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["BASIC"] = 3] = "BASIC";
    /** Business(Legacy) */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["BUSINESS"] = 7] = "BUSINESS";
    /** Business */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["BUSINESS_2405"] = 11] = "BUSINESS_2405";
    /** Business(Legacy) */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["BUSINESS_LIGHT"] = 8] = "BUSINESS_LIGHT";
    /** Business Max */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["BUSINESS_MAX"] = 9] = "BUSINESS_MAX";
    /** Business Pro */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["BUSINESS_PRO"] = 10] = "BUSINESS_PRO";
    /** Enterprise */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["ENTERPRISE"] = 6] = "ENTERPRISE";
    /** None */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["FREE"] = 1] = "FREE";
    /** Business Partner */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["PARTNER"] = 2] = "PARTNER";
    /** Platform Access */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["PLATFORM_ACCESS"] = 15] = "PLATFORM_ACCESS";
    /** Professional */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["PROFESSIONAL"] = 5] = "PROFESSIONAL";
    /** Starter */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["STARTER"] = 12] = "STARTER";
    /** Starter */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["STARTER_2502"] = 13] = "STARTER_2502";
    /** Trial */
    WlBusinessAccountSubscriptionBaseBaseSubscriptionSid[WlBusinessAccountSubscriptionBaseBaseSubscriptionSid["TRIAL"] = 14] = "TRIAL";
})(WlBusinessAccountSubscriptionBaseBaseSubscriptionSid || (exports.WlBusinessAccountSubscriptionBaseBaseSubscriptionSid = WlBusinessAccountSubscriptionBaseBaseSubscriptionSid = {}));
/** List of possible plans for MarketingSuiteSubscription subscription. */
var WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid;
(function (WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid) {
    /** Pro */
    WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid[WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid["BASIC"] = 2] = "BASIC";
    /** Standard (Business) */
    WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid[WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid["BASIC_BUSINESS"] = 4] = "BASIC_BUSINESS";
    /** Standard (Legacy) */
    WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid[WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid["BASIC_OLD"] = 3] = "BASIC_OLD";
    /** Base */
    WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid[WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid["FREE"] = 1] = "FREE";
    /** Ultimate */
    WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid[WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid["PRO"] = 5] = "PRO";
})(WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid || (exports.WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid = WlBusinessAccountSubscriptionMarketingSuiteMarketingSuiteSubscriptionSid = {}));
/** Contains travel modes. */
var WlBusinessFranchiseTravelTravelModeSid;
(function (WlBusinessFranchiseTravelTravelModeSid) {
    /** Curves travel mode */
    WlBusinessFranchiseTravelTravelModeSid[WlBusinessFranchiseTravelTravelModeSid["CURVES"] = 1] = "CURVES";
    /** Flexible travel mode */
    WlBusinessFranchiseTravelTravelModeSid[WlBusinessFranchiseTravelTravelModeSid["FLEXIBLE"] = 2] = "FLEXIBLE";
})(WlBusinessFranchiseTravelTravelModeSid || (exports.WlBusinessFranchiseTravelTravelModeSid = WlBusinessFranchiseTravelTravelModeSid = {}));
/** The status of form actions. */
var WlQuizActivityActivitySid;
(function (WlQuizActivityActivitySid) {
    /** Form was added to the profile */
    WlQuizActivityActivitySid[WlQuizActivityActivitySid["ADD"] = 1] = "ADD";
    /** Form was saved as a draft */
    WlQuizActivityActivitySid[WlQuizActivityActivitySid["DRAFT"] = 2] = "DRAFT";
    /** Form was edited */
    WlQuizActivityActivitySid[WlQuizActivityActivitySid["EDIT"] = 3] = "EDIT";
    /** Form was exported to CSV file */
    WlQuizActivityActivitySid[WlQuizActivityActivitySid["EXPORT_CSV"] = 4] = "EXPORT_CSV";
    /** Form was exported to PDF file */
    WlQuizActivityActivitySid[WlQuizActivityActivitySid["EXPORT_PDF"] = 5] = "EXPORT_PDF";
    /** Form was printed */
    WlQuizActivityActivitySid[WlQuizActivityActivitySid["PRINTING"] = 6] = "PRINTING";
    /** Form was submitted */
    WlQuizActivityActivitySid[WlQuizActivityActivitySid["SUBMIT"] = 7] = "SUBMIT";
    /** Form was viewed */
    WlQuizActivityActivitySid[WlQuizActivityActivitySid["VIEW"] = 8] = "VIEW";
})(WlQuizActivityActivitySid || (exports.WlQuizActivityActivitySid = WlQuizActivityActivitySid = {}));
/** List of quiz frequency types. */
var WlQuizQuizFrequencySid;
(function (WlQuizQuizFrequencySid) {
    /** Client will be asked to complete the quiz every time they book a service or purchase item */
    WlQuizQuizFrequencySid[WlQuizQuizFrequencySid["EVERY"] = 1] = "EVERY";
    /** Client will be asked to complete the quiz the first time they book a service or purchase item */
    WlQuizQuizFrequencySid[WlQuizQuizFrequencySid["FIRST"] = 2] = "FIRST";
    /** Client will be asked to complete the quiz only one time when they book a service or purchase item */
    WlQuizQuizFrequencySid[WlQuizQuizFrequencySid["ONCE"] = 3] = "ONCE";
})(WlQuizQuizFrequencySid || (exports.WlQuizQuizFrequencySid = WlQuizQuizFrequencySid = {}));
/** List of announcement statuses. */
var WlAnnouncementAnnouncementStatusEnum;
(function (WlAnnouncementAnnouncementStatusEnum) {
    /** Announcement does not have publish/unpublish dates */
    WlAnnouncementAnnouncementStatusEnum[WlAnnouncementAnnouncementStatusEnum["DRAFT"] = 1] = "DRAFT";
    /** Announcement currently is published */
    WlAnnouncementAnnouncementStatusEnum[WlAnnouncementAnnouncementStatusEnum["PUBLISH"] = 2] = "PUBLISH";
    /** Announcement scheduled for publishing */
    WlAnnouncementAnnouncementStatusEnum[WlAnnouncementAnnouncementStatusEnum["SCHEDULE"] = 3] = "SCHEDULE";
    /** Announcement previously will be published, but now not published */
    WlAnnouncementAnnouncementStatusEnum[WlAnnouncementAnnouncementStatusEnum["UNPUBLISH"] = 4] = "UNPUBLISH";
})(WlAnnouncementAnnouncementStatusEnum || (exports.WlAnnouncementAnnouncementStatusEnum = WlAnnouncementAnnouncementStatusEnum = {}));
/** List of fields by which you can sort. */
var WlAnnouncementSortFieldSid;
(function (WlAnnouncementSortFieldSid) {
    /** Created by field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["CREATED_BY"] = 1] = "CREATED_BY";
    /** Created date field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["CREATED_DATE"] = 2] = "CREATED_DATE";
    /** Description field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["DESCRIPTION"] = 3] = "DESCRIPTION";
    /** Image field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["IMAGE"] = 4] = "IMAGE";
    /** Location field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["LOCATION"] = 5] = "LOCATION";
    /** Publish date field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["PUBLISH_DATE"] = 6] = "PUBLISH_DATE";
    /** Status field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["STATUS"] = 7] = "STATUS";
    /** Title field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["TITLE"] = 8] = "TITLE";
    /** Unpublish date field */
    WlAnnouncementSortFieldSid[WlAnnouncementSortFieldSid["UNPUBLISH_DATE"] = 9] = "UNPUBLISH_DATE";
})(WlAnnouncementSortFieldSid || (exports.WlAnnouncementSortFieldSid = WlAnnouncementSortFieldSid = {}));
/** A list of skin types. */
var RsSkinSid;
(function (RsSkinSid) {
    /** Ai Agent web-chat */
    RsSkinSid[RsSkinSid["AI_AGENT"] = 19] = "AI_AGENT";
    /** Application skin */
    RsSkinSid[RsSkinSid["APPLICATION"] = 13] = "APPLICATION";
    /** Appointment booking wizard */
    RsSkinSid[RsSkinSid["APPOINTMENT"] = 7] = "APPOINTMENT";
    /** Appointment booking wizard built by microservice widget team */
    RsSkinSid[RsSkinSid["APPOINTMENT_FOREIGN"] = 22] = "APPOINTMENT_FOREIGN";
    /** Online store widget */
    RsSkinSid[RsSkinSid["CATALOG_FOREIGN"] = 21] = "CATALOG_FOREIGN";
    /** Event enrollment wizard widget */
    RsSkinSid[RsSkinSid["ENROLLMENT"] = 8] = "ENROLLMENT";
    /** Event widget built by microservice widget team */
    RsSkinSid[RsSkinSid["EVENT_FOREIGN"] = 23] = "EVENT_FOREIGN";
    /** Fitbuilder widget */
    RsSkinSid[RsSkinSid["FITBUILDER"] = 17] = "FITBUILDER";
    /** Skin for lead tracking form */
    RsSkinSid[RsSkinSid["LEAD"] = 9] = "LEAD";
    /** Skin for lead tracking form from microservice */
    RsSkinSid[RsSkinSid["LEAD_FOREIGN"] = 20] = "LEAD_FOREIGN";
    /** Mobile schedule version */
    RsSkinSid[RsSkinSid["MOBILE_SCHEDULE"] = 10] = "MOBILE_SCHEDULE";
    /** Asset booking wizard */
    RsSkinSid[RsSkinSid["RESOURCE"] = 16] = "RESOURCE";
    /** Asset booking widget built by microservice widget team */
    RsSkinSid[RsSkinSid["RESOURCE_FOREIGN"] = 24] = "RESOURCE_FOREIGN";
    /** Review list widget */
    RsSkinSid[RsSkinSid["REVIEW_LIST"] = 4] = "REVIEW_LIST";
    /** General schedule design appearance */
    RsSkinSid[RsSkinSid["SCHEDULE_DESIGN"] = 15] = "SCHEDULE_DESIGN";
    /** Foreign schedule widget on react language */
    RsSkinSid[RsSkinSid["SCHEDULE_FOREIGN"] = 18] = "SCHEDULE_FOREIGN";
    /** Schedule list widget */
    RsSkinSid[RsSkinSid["SCHEDULE_LIST"] = 1] = "SCHEDULE_LIST";
    /** Standard version of schedule */
    RsSkinSid[RsSkinSid["SCHEDULE_STANDARD"] = 14] = "SCHEDULE_STANDARD";
    /** Staff widget */
    RsSkinSid[RsSkinSid["STAFF"] = 12] = "STAFF";
    /** Online store widget */
    RsSkinSid[RsSkinSid["STORE"] = 11] = "STORE";
})(RsSkinSid || (exports.RsSkinSid = RsSkinSid = {}));
/** A list of payment methods. */
var RsPayMethodSid;
(function (RsPayMethodSid) {
    /** Payment with personal user account (rs.pay.account) */
    RsPayMethodSid[RsPayMethodSid["ACCOUNT"] = 7] = "ACCOUNT";
    /** ACH system (USA-specific direct banking transactions) */
    RsPayMethodSid[RsPayMethodSid["ACH"] = 9] = "ACH";
    /** Payment with cash */
    RsPayMethodSid[RsPayMethodSid["CASH"] = 4] = "CASH";
    /** Payment with a cheque */
    RsPayMethodSid[RsPayMethodSid["CHEQUE"] = 5] = "CHEQUE";
    /** Payment with a coupon */
    RsPayMethodSid[RsPayMethodSid["COUPON"] = 8] = "COUPON";
    /** Direct Entry system (australian-specific direct banking transactions) */
    RsPayMethodSid[RsPayMethodSid["DIRECT_ENTRY"] = 10] = "DIRECT_ENTRY";
    /** Online payment. Card not present */
    RsPayMethodSid[RsPayMethodSid["ECOMMERCE"] = 2] = "ECOMMERCE";
    /** Payment with an external terminal */
    RsPayMethodSid[RsPayMethodSid["EXTERNAL"] = 6] = "EXTERNAL";
    /** Special method to be used for migration process */
    RsPayMethodSid[RsPayMethodSid["IMPORT_ACCRUAL"] = 11] = "IMPORT_ACCRUAL";
    /** Payment method at a Points of sale */
    RsPayMethodSid[RsPayMethodSid["POS"] = 1] = "POS";
})(RsPayMethodSid || (exports.RsPayMethodSid = RsPayMethodSid = {}));
/** Reasons why the client can't book this event. */
var WlEventDenyReasonSid;
(function (WlEventDenyReasonSid) {
    /** User is trying to book on behalf of another client, but does not have permission to do so */
    WlEventDenyReasonSid[WlEventDenyReasonSid["ACCESS_DENIED"] = 1] = "ACCESS_DENIED";
    /** Manual restriction to book business, location or a certain class */
    WlEventDenyReasonSid[WlEventDenyReasonSid["ACCESS_LIMITED"] = 2] = "ACCESS_LIMITED";
    /** The business can not take one more client because of business subscription limitations */
    WlEventDenyReasonSid[WlEventDenyReasonSid["ACCOUNT_LIMIT"] = 3] = "ACCOUNT_LIMIT";
    /** Class is not available for certain age */
    WlEventDenyReasonSid[WlEventDenyReasonSid["AGE_RESTRICTION"] = 4] = "AGE_RESTRICTION";
    /** Liability Release needs to be agreed */
    WlEventDenyReasonSid[WlEventDenyReasonSid["AGREE_NX"] = 5] = "AGREE_NX";
    /** Client has unpaid fees */
    WlEventDenyReasonSid[WlEventDenyReasonSid["BALANCE_NEGATIVE"] = 22] = "BALANCE_NEGATIVE";
    /** It's too early to book a class */
    WlEventDenyReasonSid[WlEventDenyReasonSid["BOOK_EARLY"] = 7] = "BOOK_EARLY";
    /** It's too late to book a class */
    WlEventDenyReasonSid[WlEventDenyReasonSid["BOOK_LATE"] = 8] = "BOOK_LATE";
    /** User's visit overlaps with another visit */
    WlEventDenyReasonSid[WlEventDenyReasonSid["BOOK_OVERLAP"] = 25] = "BOOK_OVERLAP";
    /** User's pricing options do not allow booking another visit within a certain period because of pricing option limitations */
    WlEventDenyReasonSid[WlEventDenyReasonSid["BOOK_RESTRICT"] = 9] = "BOOK_RESTRICT";
    /** Client is already booked for this session */
    WlEventDenyReasonSid[WlEventDenyReasonSid["BOOKED_ALREADY"] = 6] = "BOOKED_ALREADY";
    /** Business is inactive */
    WlEventDenyReasonSid[WlEventDenyReasonSid["BUSINESS_INACTIVE"] = 10] = "BUSINESS_INACTIVE";
    /** Class is canceled */
    WlEventDenyReasonSid[WlEventDenyReasonSid["CLASS_CANCELED"] = 11] = "CLASS_CANCELED";
    /** Class is finished */
    WlEventDenyReasonSid[WlEventDenyReasonSid["CLASS_FINISHED"] = 26] = "CLASS_FINISHED";
    /** Class is full */
    WlEventDenyReasonSid[WlEventDenyReasonSid["CLASS_FULL"] = 14] = "CLASS_FULL";
    /** Class does not exist anymore */
    WlEventDenyReasonSid[WlEventDenyReasonSid["CLASS_NOT_AVAILABLE_ANYMORE"] = 15] = "CLASS_NOT_AVAILABLE_ANYMORE";
    /** Client is flagged at location */
    WlEventDenyReasonSid[WlEventDenyReasonSid["CLIENT_FLAGGED"] = 12] = "CLIENT_FLAGGED";
    /** Credit card is required for booking services */
    WlEventDenyReasonSid[WlEventDenyReasonSid["CREDIT_CARD_REQUIRE"] = 13] = "CREDIT_CARD_REQUIRE";
    /** Business is closed */
    WlEventDenyReasonSid[WlEventDenyReasonSid["HOLIDAY"] = 16] = "HOLIDAY";
    /** Login is required */
    WlEventDenyReasonSid[WlEventDenyReasonSid["LOGIN_REQUIRED"] = 17] = "LOGIN_REQUIRED";
    /** Online booking is disabled for the class */
    WlEventDenyReasonSid[WlEventDenyReasonSid["NOT_BOOKABLE"] = 18] = "NOT_BOOKABLE";
    /** Online booking is disabled for this type of client */
    WlEventDenyReasonSid[WlEventDenyReasonSid["NOT_BOOKABLE_BY_TYPE"] = 24] = "NOT_BOOKABLE_BY_TYPE";
    /** Required personal details missing */
    WlEventDenyReasonSid[WlEventDenyReasonSid["USER_INFO_MISSING"] = 19] = "USER_INFO_MISSING";
    /** Visit to another class is required first */
    WlEventDenyReasonSid[WlEventDenyReasonSid["VISIT_BEFORE"] = 20] = "VISIT_BEFORE";
    /** The wait list is full */
    WlEventDenyReasonSid[WlEventDenyReasonSid["WAIT_LIST_LIMIT_MAX"] = 21] = "WAIT_LIST_LIMIT_MAX";
    /** Client has unsigned waiver */
    WlEventDenyReasonSid[WlEventDenyReasonSid["WAIVER_NX"] = 23] = "WAIVER_NX";
})(WlEventDenyReasonSid || (exports.WlEventDenyReasonSid = WlEventDenyReasonSid = {}));
/** Day time periods. */
var RsScheduleTimeSid;
(function (RsScheduleTimeSid) {
    /** Afternoon */
    RsScheduleTimeSid[RsScheduleTimeSid["AFTERNOON"] = 2] = "AFTERNOON";
    /** Evening */
    RsScheduleTimeSid[RsScheduleTimeSid["EVENING"] = 3] = "EVENING";
    /** Morning */
    RsScheduleTimeSid[RsScheduleTimeSid["MORNING"] = 1] = "MORNING";
})(RsScheduleTimeSid || (exports.RsScheduleTimeSid = RsScheduleTimeSid = {}));
/** List of general fields in user's profile. */
var RsFieldGeneralSid;
(function (RsFieldGeneralSid) {
    /** Set of fields to choose address */
    RsFieldGeneralSid[RsFieldGeneralSid["ADDRESS"] = 9] = "ADDRESS";
    /** Set of fields to choose birthday date */
    RsFieldGeneralSid[RsFieldGeneralSid["BIRTHDAY"] = 7] = "BIRTHDAY";
    /** Gender field */
    RsFieldGeneralSid[RsFieldGeneralSid["GENDER"] = 8] = "GENDER";
    /** Image */
    RsFieldGeneralSid[RsFieldGeneralSid["IMAGE"] = 13] = "IMAGE";
    /** Home location */
    RsFieldGeneralSid[RsFieldGeneralSid["LOCATION"] = 10] = "LOCATION";
    /** Block with login information (email and password) */
    RsFieldGeneralSid[RsFieldGeneralSid["LOGIN"] = 3] = "LOGIN";
    /** Member ID */
    RsFieldGeneralSid[RsFieldGeneralSid["MEMBER"] = 11] = "MEMBER";
    /** First name */
    RsFieldGeneralSid[RsFieldGeneralSid["NAME_FIRST"] = 2] = "NAME_FIRST";
    /** Last name */
    RsFieldGeneralSid[RsFieldGeneralSid["NAME_LAST"] = 1] = "NAME_LAST";
    /** Cell phone number */
    RsFieldGeneralSid[RsFieldGeneralSid["PHONE_CELL"] = 4] = "PHONE_CELL";
    /** Home phone number */
    RsFieldGeneralSid[RsFieldGeneralSid["PHONE_HOME"] = 5] = "PHONE_HOME";
    /** Work phone number + ext */
    RsFieldGeneralSid[RsFieldGeneralSid["PHONE_WORK"] = 6] = "PHONE_WORK";
    /** Referred by */
    RsFieldGeneralSid[RsFieldGeneralSid["REFERRER"] = 12] = "REFERRER";
    /** Client status (client/member types). System default client/member types see {@link WlLoginTypeSystemSid} */
    RsFieldGeneralSid[RsFieldGeneralSid["STATUS"] = 14] = "STATUS";
    /** Timezone field */
    RsFieldGeneralSid[RsFieldGeneralSid["TIMEZONE"] = 15] = "TIMEZONE";
    /** Vaccination status. See {@link WlLoginMemberVaccinationStatusVaccinationStatusSid} */
    RsFieldGeneralSid[RsFieldGeneralSid["VACCINATION_STATUS"] = 16] = "VACCINATION_STATUS";
})(RsFieldGeneralSid || (exports.RsFieldGeneralSid = RsFieldGeneralSid = {}));
/** Possible types of the custom fields: text, checkbox, radio buttons, etc. */
var RsFieldTypeSid;
(function (RsFieldTypeSid) {
    /** Checkbox field. The `s_value` for this type of field can be 1 if checkbox is checked and 0 otherwise */
    RsFieldTypeSid[RsFieldTypeSid["CHECKBOX"] = 2] = "CHECKBOX";
    /** General field. Has its own format */
    RsFieldTypeSid[RsFieldTypeSid["GENERAL"] = 5] = "GENERAL";
    /** Radio buttons */
    RsFieldTypeSid[RsFieldTypeSid["RADIO"] = 4] = "RADIO";
    /** Drop-down menu */
    RsFieldTypeSid[RsFieldTypeSid["SELECT"] = 3] = "SELECT";
    /** One line text field */
    RsFieldTypeSid[RsFieldTypeSid["TEXT"] = 1] = "TEXT";
})(RsFieldTypeSid || (exports.RsFieldTypeSid = RsFieldTypeSid = {}));
/** List of different types for landing pages based on business types. */
var RsHomeTourSid;
(function (RsHomeTourSid) {
    /** Barbershops */
    RsHomeTourSid[RsHomeTourSid["BARBERSHOP"] = 26] = "BARBERSHOP";
    /** Boot camps */
    RsHomeTourSid[RsHomeTourSid["BOOTCAMP"] = 24] = "BOOTCAMP";
    /** Boxing studios */
    RsHomeTourSid[RsHomeTourSid["BOXING"] = 25] = "BOXING";
    /** Special industry free landing page with only contact us form */
    RsHomeTourSid[RsHomeTourSid["BUSINESS_MANAGEMENT"] = 21] = "BUSINESS_MANAGEMENT";
    /** Health clubs */
    RsHomeTourSid[RsHomeTourSid["CLUB"] = 10] = "CLUB";
    /** Affiliate Gym */
    RsHomeTourSid[RsHomeTourSid["CROSSFIT"] = 9] = "CROSSFIT";
    /** Dance studios */
    RsHomeTourSid[RsHomeTourSid["DANCE"] = 11] = "DANCE";
    /** Dental studios */
    RsHomeTourSid[RsHomeTourSid["DENTAL"] = 14] = "DENTAL";
    /** Fitness gyms */
    RsHomeTourSid[RsHomeTourSid["FITNESS"] = 6] = "FITNESS";
    /** Functional fitness also known as functional training or functional movement */
    RsHomeTourSid[RsHomeTourSid["FUNCTIONAL_FITNESS"] = 29] = "FUNCTIONAL_FITNESS";
    /** Fitness gyms */
    RsHomeTourSid[RsHomeTourSid["GYM"] = 22] = "GYM";
    /** Health clubs */
    RsHomeTourSid[RsHomeTourSid["HEALTH_CLUB"] = 23] = "HEALTH_CLUB";
    /** Health and beauty salons at one place */
    RsHomeTourSid[RsHomeTourSid["INTEGRATIVE_HEALTH_CENTER"] = 30] = "INTEGRATIVE_HEALTH_CENTER";
    /** Martial arts */
    RsHomeTourSid[RsHomeTourSid["MARTIAL_ART"] = 8] = "MARTIAL_ART";
    /** Massage salons */
    RsHomeTourSid[RsHomeTourSid["MASSAGE"] = 4] = "MASSAGE";
    /** Massage salons */
    RsHomeTourSid[RsHomeTourSid["MEDICAL_SPA"] = 28] = "MEDICAL_SPA";
    /** Alternative medical offices */
    RsHomeTourSid[RsHomeTourSid["MEDICINE_ALTERNATIVE"] = 15] = "MEDICINE_ALTERNATIVE";
    /** Hospitals and private doctors */
    RsHomeTourSid[RsHomeTourSid["MEDICINE_TRADITIONAL"] = 13] = "MEDICINE_TRADITIONAL";
    /** Music schools */
    RsHomeTourSid[RsHomeTourSid["MUSIC"] = 19] = "MUSIC";
    /** Personal trainings */
    RsHomeTourSid[RsHomeTourSid["PERSONAL_TRAINING"] = 5] = "PERSONAL_TRAINING";
    /** Pilates */
    RsHomeTourSid[RsHomeTourSid["PILATES"] = 7] = "PILATES";
    /** Play cafes */
    RsHomeTourSid[RsHomeTourSid["PLAY_CAFE"] = 32] = "PLAY_CAFE";
    /** Pole dancing studios */
    RsHomeTourSid[RsHomeTourSid["POLE_DANCING"] = 18] = "POLE_DANCING";
    /** Salons */
    RsHomeTourSid[RsHomeTourSid["SALON"] = 3] = "SALON";
    /** Spa salons */
    RsHomeTourSid[RsHomeTourSid["SPA"] = 2] = "SPA";
    /** Spinning */
    RsHomeTourSid[RsHomeTourSid["SPINNING"] = 17] = "SPINNING";
    /** Swim schools */
    RsHomeTourSid[RsHomeTourSid["SWIM_SCHOOL"] = 33] = "SWIM_SCHOOL";
    /** Tattoo salons */
    RsHomeTourSid[RsHomeTourSid["TATTOO"] = 31] = "TATTOO";
    /** Tours and events */
    RsHomeTourSid[RsHomeTourSid["TOUR"] = 12] = "TOUR";
    /** Wellness Centers */
    RsHomeTourSid[RsHomeTourSid["WELLNESS_CENTER"] = 20] = "WELLNESS_CENTER";
    /** Yoga */
    RsHomeTourSid[RsHomeTourSid["YOGA"] = 1] = "YOGA";
    /** Zumba */
    RsHomeTourSid[RsHomeTourSid["ZUMBA"] = 27] = "ZUMBA";
})(RsHomeTourSid || (exports.RsHomeTourSid = RsHomeTourSid = {}));
/** List of different directories, which can use wellnessliving as a source of data. */
var RsProjectSid;
(function (RsProjectSid) {
    /** WellnessLiving Explorer */
    RsProjectSid[RsProjectSid["WELLNESSLIVING"] = 4] = "WELLNESSLIVING";
})(RsProjectSid || (exports.RsProjectSid = RsProjectSid = {}));
/** Types of taxes. */
var RsTaxSid;
(function (RsTaxSid) {
    /** Tax is accounted based on percents */
    RsTaxSid[RsTaxSid["PERCENT"] = 2] = "PERCENT";
})(RsTaxSid || (exports.RsTaxSid = RsTaxSid = {}));
/** List of Google reCaptcha versions. */
var CoreGoogleCaptchaCaptchaVersionSid;
(function (CoreGoogleCaptchaCaptchaVersionSid) {
    /** Version 2 (invisible) */
    CoreGoogleCaptchaCaptchaVersionSid[CoreGoogleCaptchaCaptchaVersionSid["V2"] = 1] = "V2";
    /** Version 3 */
    CoreGoogleCaptchaCaptchaVersionSid[CoreGoogleCaptchaCaptchaVersionSid["V3"] = 2] = "V3";
})(CoreGoogleCaptchaCaptchaVersionSid || (exports.CoreGoogleCaptchaCaptchaVersionSid = CoreGoogleCaptchaCaptchaVersionSid = {}));
/** A list of task statuses. */
var WlTaskTaskStatusSid;
(function (WlTaskTaskStatusSid) {
    /** Task is not started */
    WlTaskTaskStatusSid[WlTaskTaskStatusSid["BACKLOG"] = 1] = "BACKLOG";
    /** Task completed */
    WlTaskTaskStatusSid[WlTaskTaskStatusSid["COMPLETE"] = 3] = "COMPLETE";
    /** Task in progress */
    WlTaskTaskStatusSid[WlTaskTaskStatusSid["PROGRESS"] = 2] = "PROGRESS";
})(WlTaskTaskStatusSid || (exports.WlTaskTaskStatusSid = WlTaskTaskStatusSid = {}));
/** Lists statuses of reports from point of view of its generation. */
var ThothReportCoreGeneratorReportGeneratorStatusSid;
(function (ThothReportCoreGeneratorReportGeneratorStatusSid) {
    /** Report is in an inconsistent state */
    ThothReportCoreGeneratorReportGeneratorStatusSid[ThothReportCoreGeneratorReportGeneratorStatusSid["ABORTED"] = 6] = "ABORTED";
    /** Current operation is being aborted now */
    ThothReportCoreGeneratorReportGeneratorStatusSid[ThothReportCoreGeneratorReportGeneratorStatusSid["ABORTING"] = 5] = "ABORTING";
    /** This report is being deleted now */
    ThothReportCoreGeneratorReportGeneratorStatusSid[ThothReportCoreGeneratorReportGeneratorStatusSid["DELETING"] = 4] = "DELETING";
    /** This report is being generated now */
    ThothReportCoreGeneratorReportGeneratorStatusSid[ThothReportCoreGeneratorReportGeneratorStatusSid["GENERATING"] = 2] = "GENERATING";
    /** Generation of this report is queued */
    ThothReportCoreGeneratorReportGeneratorStatusSid[ThothReportCoreGeneratorReportGeneratorStatusSid["QUEUED"] = 1] = "QUEUED";
    /** Generation of this report is now completed */
    ThothReportCoreGeneratorReportGeneratorStatusSid[ThothReportCoreGeneratorReportGeneratorStatusSid["READY"] = 3] = "READY";
})(ThothReportCoreGeneratorReportGeneratorStatusSid || (exports.ThothReportCoreGeneratorReportGeneratorStatusSid = ThothReportCoreGeneratorReportGeneratorStatusSid = {}));
/** Statuses of domain verification. */
var WlMailDomainDomainVerifyStatusSid;
(function (WlMailDomainDomainVerifyStatusSid) {
    /** Domain is not verified */
    WlMailDomainDomainVerifyStatusSid[WlMailDomainDomainVerifyStatusSid["FAIL"] = 2] = "FAIL";
    /** Domain verification is pending */
    WlMailDomainDomainVerifyStatusSid[WlMailDomainDomainVerifyStatusSid["PENDING"] = 1] = "PENDING";
    /** Domain is verified */
    WlMailDomainDomainVerifyStatusSid[WlMailDomainDomainVerifyStatusSid["SUCCESS"] = 3] = "SUCCESS";
})(WlMailDomainDomainVerifyStatusSid || (exports.WlMailDomainDomainVerifyStatusSid = WlMailDomainDomainVerifyStatusSid = {}));
/** Statuses of mail verification. Based on statuses that returns Amazon SES API. */
var WlMailVerifyMailVerifyStatusSid;
(function (WlMailVerifyMailVerifyStatusSid) {
    /** Email is not verified */
    WlMailVerifyMailVerifyStatusSid[WlMailVerifyMailVerifyStatusSid["FAIL"] = 4] = "FAIL";
    /** Verification request is not running */
    WlMailVerifyMailVerifyStatusSid[WlMailVerifyMailVerifyStatusSid["NONE"] = 1] = "NONE";
    /** Email is verified */
    WlMailVerifyMailVerifyStatusSid[WlMailVerifyMailVerifyStatusSid["VERIFY"] = 3] = "VERIFY";
    /** Verification in progress */
    WlMailVerifyMailVerifyStatusSid[WlMailVerifyMailVerifyStatusSid["WAIT_FOR_VERIFY"] = 2] = "WAIT_FOR_VERIFY";
})(WlMailVerifyMailVerifyStatusSid || (exports.WlMailVerifyMailVerifyStatusSid = WlMailVerifyMailVerifyStatusSid = {}));
/** Reasons of failed book or check-in. */
var WlVisitVisitDenyReasonSid;
(function (WlVisitVisitDenyReasonSid) {
    /** The business can not take one more client */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["ACCESS_DENIED"] = 1] = "ACCESS_DENIED";
    /** Access is limited */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["ACCESS_LIMITED"] = 2] = "ACCESS_LIMITED";
    /** The business can not take one more client */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["ACCOUNT_LIMIT"] = 3] = "ACCOUNT_LIMIT";
    /** Class is not available for certain age */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["AGE_RESTRICTION"] = 4] = "AGE_RESTRICTION";
    /** Liability Release needs to be agreed */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["AGREE_NX"] = 5] = "AGREE_NX";
    /** Service approval denied */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["APPOINTMENT_DENY"] = 25] = "APPOINTMENT_DENY";
    /** Service requires staff approval */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["APPOINTMENT_REQUEST"] = 26] = "APPOINTMENT_REQUEST";
    /** Business Policy restricts Gym Visits */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["ATTEND_GYM_DISABLE"] = 23] = "ATTEND_GYM_DISABLE";
    /** The client already has a checked-in gym visit on the same local day, at any location of the business */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["ATTEND_ONCE"] = 38] = "ATTEND_ONCE";
    /** Self check-in not available for this service */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["ATTEND_SELF_DISABLE"] = 22] = "ATTEND_SELF_DISABLE";
    /** Business policy prevents unpaid check-ins */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["ATTEND_UNPAID"] = 28] = "ATTEND_UNPAID";
    /** Client is on the Wait List */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["ATTEND_WAIT"] = 27] = "ATTEND_WAIT";
    /** Client has a negative account balance */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["BALANCE_NEGATIVE"] = 37] = "BALANCE_NEGATIVE";
    /** It's too early to book a class */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["BOOK_EARLY"] = 7] = "BOOK_EARLY";
    /** It's too late to book a class */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["BOOK_LATE"] = 8] = "BOOK_LATE";
    /** Visit must be booked before check-in */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["BOOK_NX"] = 24] = "BOOK_NX";
    /** Cannot book to this class anymore */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["BOOK_RESTRICT"] = 9] = "BOOK_RESTRICT";
    /** Client is already booked for this session */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["BOOKED_ALREADY"] = 6] = "BOOKED_ALREADY";
    /** Business is inactive */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["BUSINESS_INACTIVE"] = 10] = "BUSINESS_INACTIVE";
    /** Class is canceled */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["CLASS_CANCELED"] = 11] = "CLASS_CANCELED";
    /** Class is full */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["CLASS_FULL"] = 14] = "CLASS_FULL";
    /** Class does not exist anymore */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["CLASS_NOT_AVAILABLE_ANYMORE"] = 15] = "CLASS_NOT_AVAILABLE_ANYMORE";
    /** Client is flagged at location */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["CLIENT_FLAGGED"] = 12] = "CLIENT_FLAGGED";
    /** Credit card is required for booking services */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["CREDIT_CARD_REQUIRE"] = 13] = "CREDIT_CARD_REQUIRE";
    /** Business is closed */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["HOLIDAY"] = 16] = "HOLIDAY";
    /** Login is required */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["LOGIN_REQUIRED"] = 17] = "LOGIN_REQUIRED";
    /** Online booking is disabled for the class */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["NOT_BOOKABLE"] = 18] = "NOT_BOOKABLE";
    /** Contract not signed */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["PAYMENT_CONTRACT"] = 35] = "PAYMENT_CONTRACT";
    /** Purchase Option expired */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["PAYMENT_EXPIRE"] = 36] = "PAYMENT_EXPIRE";
    /** Purchase Option on hold */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["PAYMENT_HOLD"] = 34] = "PAYMENT_HOLD";
    /** No valid Purchase Option */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["PAYMENT_NX"] = 30] = "PAYMENT_NX";
    /** Purchase Option has no visits left */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["PAYMENT_REMAIN"] = 33] = "PAYMENT_REMAIN";
    /** Purchase Option not active yet */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["PAYMENT_START"] = 32] = "PAYMENT_START";
    /** Attendance limit on Purchase Option reached */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["SCHEDULE_RESTRICT"] = 31] = "SCHEDULE_RESTRICT";
    /** Check-in could not be completed */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["UNKNOWN"] = 29] = "UNKNOWN";
    /** Required personal details missing */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["USER_INFO_MISSING"] = 19] = "USER_INFO_MISSING";
    /** Visit to another class is required first */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["VISIT_BEFORE"] = 20] = "VISIT_BEFORE";
    /** The wait list is full */
    WlVisitVisitDenyReasonSid[WlVisitVisitDenyReasonSid["WAIT_LIST_LIMIT_MAX"] = 21] = "WAIT_LIST_LIMIT_MAX";
})(WlVisitVisitDenyReasonSid || (exports.WlVisitVisitDenyReasonSid = WlVisitVisitDenyReasonSid = {}));
/** A class for a list of card systems. */
var ACardSystemSid;
(function (ACardSystemSid) {
    /** American Express */
    ACardSystemSid[ACardSystemSid["AMERICAN_EXPRESS"] = 1] = "AMERICAN_EXPRESS";
    /** Bank of Montreal (BMO) */
    ACardSystemSid[ACardSystemSid["BMO"] = 2] = "BMO";
    /** Canadian Imperial Bank of Commerce (CIBC) */
    ACardSystemSid[ACardSystemSid["CIBC"] = 3] = "CIBC";
    /** Diners Club International */
    ACardSystemSid[ACardSystemSid["DINNER_CLUB"] = 4] = "DINNER_CLUB";
    /** Discover */
    ACardSystemSid[ACardSystemSid["DISCOVER"] = 5] = "DISCOVER";
    /** HSBC Bank Canada */
    ACardSystemSid[ACardSystemSid["HSBC_CANADA"] = 6] = "HSBC_CANADA";
    /** Japan Credit Bureau (JCB) */
    ACardSystemSid[ACardSystemSid["JCB"] = 7] = "JCB";
    /** Mastercard */
    ACardSystemSid[ACardSystemSid["MASTERCARD"] = 8] = "MASTERCARD";
    /** Royal Bank of Canada */
    ACardSystemSid[ACardSystemSid["ROYAL_BANK"] = 9] = "ROYAL_BANK";
    /** Scotiabank */
    ACardSystemSid[ACardSystemSid["SCOTIBANK"] = 10] = "SCOTIBANK";
    /** TD Canada Trust */
    ACardSystemSid[ACardSystemSid["TD_CANADA"] = 11] = "TD_CANADA";
    /** The card system can't be determined */
    ACardSystemSid[ACardSystemSid["UNDEFINED"] = 13] = "UNDEFINED";
    /** Union Pay */
    ACardSystemSid[ACardSystemSid["UNION_PAY"] = 14] = "UNION_PAY";
    /** Visa */
    ACardSystemSid[ACardSystemSid["VISA"] = 12] = "VISA";
})(ACardSystemSid || (exports.ACardSystemSid = ACardSystemSid = {}));
/** An exception that is thrown in a case of a payment error. */
var RsPayException;
(function (RsPayException) {
    /** Invalid ABA number chosen */
    RsPayException[RsPayException["ABAN_EMPTY"] = 58] = "ABAN_EMPTY";
    /** Invalid ABA number chosen */
    RsPayException[RsPayException["ABAN_INVALID"] = 57] = "ABAN_INVALID";
    /** User Authentication Failed */
    RsPayException[RsPayException["ACCESS_AUTHENTICATE"] = 160] = "ACCESS_AUTHENTICATE";
    /** Authentication token is not valid */
    RsPayException[RsPayException["ACCESS_TOKEN_INVALID"] = 181] = "ACCESS_TOKEN_INVALID";
    /** Account payment entry method is empty */
    RsPayException[RsPayException["ACCOUNT_ENTRY_EMPTY"] = 63] = "ACCOUNT_ENTRY_EMPTY";
    /** Account holder type is empty */
    RsPayException[RsPayException["ACCOUNT_HOLDER_EMPTY"] = 64] = "ACCOUNT_HOLDER_EMPTY";
    /** Account name is empty */
    RsPayException[RsPayException["ACCOUNT_NAME_EMPTY"] = 59] = "ACCOUNT_NAME_EMPTY";
    /** Account name is too long */
    RsPayException[RsPayException["ACCOUNT_NAME_LONG"] = 60] = "ACCOUNT_NAME_LONG";
    /** Account number is empty */
    RsPayException[RsPayException["ACCOUNT_NUMBER_EMPTY"] = 61] = "ACCOUNT_NUMBER_EMPTY";
    /** Account number invalid */
    RsPayException[RsPayException["ACCOUNT_NUMBER_INVALID"] = 67] = "ACCOUNT_NUMBER_INVALID";
    /** Account number is too long */
    RsPayException[RsPayException["ACCOUNT_NUMBER_LONG"] = 62] = "ACCOUNT_NUMBER_LONG";
    /** Account number is too short */
    RsPayException[RsPayException["ACCOUNT_NUMBER_SHORT"] = 66] = "ACCOUNT_NUMBER_SHORT";
    /** Account owner name does not equal billing name */
    RsPayException[RsPayException["ACCOUNT_OWNER_DOES_NOT_MATCH"] = 182] = "ACCOUNT_OWNER_DOES_NOT_MATCH";
    /** Account owner is empty */
    RsPayException[RsPayException["ACCOUNT_OWNER_EMPTY"] = 69] = "ACCOUNT_OWNER_EMPTY";
    /** Account name is too long */
    RsPayException[RsPayException["ACCOUNT_OWNER_LONG"] = 70] = "ACCOUNT_OWNER_LONG";
    /** Account type is empty */
    RsPayException[RsPayException["ACCOUNT_TYPE_EMPTY"] = 65] = "ACCOUNT_TYPE_EMPTY";
    /** ACH check type or account type is invalid */
    RsPayException[RsPayException["ACH_ACCOUNT_TYPE"] = 185] = "ACH_ACCOUNT_TYPE";
    /** ACH: Account Closed */
    RsPayException[RsPayException["ACH_E02"] = 198] = "ACH_E02";
    /** ACH: No Account / Unable to Locate Account */
    RsPayException[RsPayException["ACH_E03"] = 199] = "ACH_E03";
    /** ACH: Invalid Account Number */
    RsPayException[RsPayException["ACH_E04"] = 200] = "ACH_E04";
    /** ACH: Unauthorized Debit to Consumer Account Using Corporate SEC Code */
    RsPayException[RsPayException["ACH_E05"] = 201] = "ACH_E05";
    /** ACH: Authorization Revoked by Customer */
    RsPayException[RsPayException["ACH_E07"] = 202] = "ACH_E07";
    /** ACH: Payment Stopped */
    RsPayException[RsPayException["ACH_E08"] = 203] = "ACH_E08";
    /** ACH: Customer Advises Originator Not Known / Not Authorized */
    RsPayException[RsPayException["ACH_E10"] = 204] = "ACH_E10";
    /** ACH: Customer Advises Entry Not in Accordance with Authorization */
    RsPayException[RsPayException["ACH_E11"] = 205] = "ACH_E11";
    /** ACH: RDFI Not Qualified to Participate */
    RsPayException[RsPayException["ACH_E13"] = 206] = "ACH_E13";
    /** ACH: Representative Payee Deceased or Unable to Continue */
    RsPayException[RsPayException["ACH_E14"] = 207] = "ACH_E14";
    /** ACH: Beneficiary or Account Holder Deceased */
    RsPayException[RsPayException["ACH_E15"] = 208] = "ACH_E15";
    /** ACH: Account Frozen */
    RsPayException[RsPayException["ACH_E16"] = 209] = "ACH_E16";
    /** ACH: Invalid Account Number under Questionable Circumstances */
    RsPayException[RsPayException["ACH_E17"] = 210] = "ACH_E17";
    /** ACH: Non-Transaction Account */
    RsPayException[RsPayException["ACH_E20"] = 211] = "ACH_E20";
    /** ACH: Corporate Customer Advises Not Authorized */
    RsPayException[RsPayException["ACH_E29"] = 212] = "ACH_E29";
    /** ACH: Invalid Image */
    RsPayException[RsPayException["ACH_E92"] = 213] = "ACH_E92";
    /** ACH: Non-Negotiable */
    RsPayException[RsPayException["ACH_E93"] = 214] = "ACH_E93";
    /** ACH: Breach of Warranty */
    RsPayException[RsPayException["ACH_E95"] = 215] = "ACH_E95";
    /** ACH: Counterfeit / Forgery */
    RsPayException[RsPayException["ACH_E96"] = 216] = "ACH_E96";
    /** ACH: Refer to Maker */
    RsPayException[RsPayException["ACH_E97"] = 217] = "ACH_E97";
    /** Insufficient funds */
    RsPayException[RsPayException["ACH_R01"] = 124] = "ACH_R01";
    /** Bank account closed */
    RsPayException[RsPayException["ACH_R02"] = 125] = "ACH_R02";
    /** No bank account/unable to locate account */
    RsPayException[RsPayException["ACH_R03"] = 126] = "ACH_R03";
    /** Invalid bank account number */
    RsPayException[RsPayException["ACH_R04"] = 127] = "ACH_R04";
    /** Unauthorized Debit to Consumer Account Using Corporate SEC Code */
    RsPayException[RsPayException["ACH_R05"] = 128] = "ACH_R05";
    /** Returned per ODFI request */
    RsPayException[RsPayException["ACH_R06"] = 129] = "ACH_R06";
    /** Authorization revoked by customer */
    RsPayException[RsPayException["ACH_R07"] = 130] = "ACH_R07";
    /** Payment stopped */
    RsPayException[RsPayException["ACH_R08"] = 131] = "ACH_R08";
    /** Uncollected funds */
    RsPayException[RsPayException["ACH_R09"] = 132] = "ACH_R09";
    /** Customer advises not authorized */
    RsPayException[RsPayException["ACH_R10"] = 133] = "ACH_R10";
    /** Check truncation entry return */
    RsPayException[RsPayException["ACH_R11"] = 134] = "ACH_R11";
    /** Branch sold to another RDFI */
    RsPayException[RsPayException["ACH_R12"] = 135] = "ACH_R12";
    /** RDFI not qualified to participate */
    RsPayException[RsPayException["ACH_R13"] = 136] = "ACH_R13";
    /** Representative payee deceased or unable to continue in that capacity */
    RsPayException[RsPayException["ACH_R14"] = 137] = "ACH_R14";
    /** Beneficiary or bank account holder */
    RsPayException[RsPayException["ACH_R15"] = 138] = "ACH_R15";
    /** Bank account frozen */
    RsPayException[RsPayException["ACH_R16"] = 139] = "ACH_R16";
    /** File record edit criteria */
    RsPayException[RsPayException["ACH_R17"] = 140] = "ACH_R17";
    /** Improper effective entry date */
    RsPayException[RsPayException["ACH_R18"] = 141] = "ACH_R18";
    /** Amount field error */
    RsPayException[RsPayException["ACH_R19"] = 142] = "ACH_R19";
    /** Non-payment bank account */
    RsPayException[RsPayException["ACH_R20"] = 143] = "ACH_R20";
    /** Invalid company ID number */
    RsPayException[RsPayException["ACH_R21"] = 144] = "ACH_R21";
    /** Invalid individual ID number */
    RsPayException[RsPayException["ACH_R22"] = 145] = "ACH_R22";
    /** Credit entry refused by receiver */
    RsPayException[RsPayException["ACH_R23"] = 146] = "ACH_R23";
    /** Duplicate entry */
    RsPayException[RsPayException["ACH_R24"] = 147] = "ACH_R24";
    /** Addenda error */
    RsPayException[RsPayException["ACH_R25"] = 148] = "ACH_R25";
    /** Mandatory field error */
    RsPayException[RsPayException["ACH_R26"] = 149] = "ACH_R26";
    /** Trace number error */
    RsPayException[RsPayException["ACH_R27"] = 150] = "ACH_R27";
    /** Transit routing number check digit error */
    RsPayException[RsPayException["ACH_R28"] = 151] = "ACH_R28";
    /** Corporate customer advises not authorized */
    RsPayException[RsPayException["ACH_R29"] = 152] = "ACH_R29";
    /** RDFI not participant in check truncation program */
    RsPayException[RsPayException["ACH_R30"] = 153] = "ACH_R30";
    /** Permissible return entry (CCD and CTX only) */
    RsPayException[RsPayException["ACH_R31"] = 154] = "ACH_R31";
    /** RDFI non-settlement */
    RsPayException[RsPayException["ACH_R32"] = 155] = "ACH_R32";
    /** Return of XCK entry */
    RsPayException[RsPayException["ACH_R33"] = 156] = "ACH_R33";
    /** Limited participation RDFI */
    RsPayException[RsPayException["ACH_R34"] = 157] = "ACH_R34";
    /** Return of improper debit entry */
    RsPayException[RsPayException["ACH_R35"] = 158] = "ACH_R35";
    /** ACH: Return of Improper Credit Entry */
    RsPayException[RsPayException["ACH_R36"] = 218] = "ACH_R36";
    /** ACH: Source Document Presented for Payment */
    RsPayException[RsPayException["ACH_R37"] = 219] = "ACH_R37";
    /** ACH: Stop Payment on Source Document */
    RsPayException[RsPayException["ACH_R38"] = 220] = "ACH_R38";
    /** ACH: Improper Source Document */
    RsPayException[RsPayException["ACH_R39"] = 221] = "ACH_R39";
    /** ACH: Return of ENR Entry by Federal Government Agency */
    RsPayException[RsPayException["ACH_R40"] = 222] = "ACH_R40";
    /** ACH: Invalid Transaction Code */
    RsPayException[RsPayException["ACH_R41"] = 223] = "ACH_R41";
    /** ACH: Routing Number / Check Digit Error */
    RsPayException[RsPayException["ACH_R42"] = 224] = "ACH_R42";
    /** ACH: Invalid DFI Account Number */
    RsPayException[RsPayException["ACH_R43"] = 225] = "ACH_R43";
    /** ACH: Invalid Individual ID Number / Identification */
    RsPayException[RsPayException["ACH_R44"] = 226] = "ACH_R44";
    /** ACH: Invalid Individual Name / Company Name */
    RsPayException[RsPayException["ACH_R45"] = 227] = "ACH_R45";
    /** ACH: Invalid Representative Payee Indicator */
    RsPayException[RsPayException["ACH_R46"] = 228] = "ACH_R46";
    /** ACH: Duplicate Enrollment */
    RsPayException[RsPayException["ACH_R47"] = 229] = "ACH_R47";
    /** ACH: State Law Affecting RCK Acceptance */
    RsPayException[RsPayException["ACH_R50"] = 230] = "ACH_R50";
    /** ACH: Item is Ineligible, Notice Not Provided, etc */
    RsPayException[RsPayException["ACH_R51"] = 231] = "ACH_R51";
    /** ACH: Stop Payment on Item (Adjustment Entries) */
    RsPayException[RsPayException["ACH_R52"] = 232] = "ACH_R52";
    /** ACH: Item and ACH Entry Presented for Payment */
    RsPayException[RsPayException["ACH_R53"] = 233] = "ACH_R53";
    /** ACH: Misrouted Return */
    RsPayException[RsPayException["ACH_R61"] = 234] = "ACH_R61";
    /** ACH: Incorrect Trace Number */
    RsPayException[RsPayException["ACH_R62"] = 235] = "ACH_R62";
    /** ACH: Incorrect Dollar Amount */
    RsPayException[RsPayException["ACH_R63"] = 236] = "ACH_R63";
    /** ACH: Incorrect Individual Identification */
    RsPayException[RsPayException["ACH_R64"] = 237] = "ACH_R64";
    /** ACH: Incorrect Transaction Code */
    RsPayException[RsPayException["ACH_R65"] = 238] = "ACH_R65";
    /** ACH: Incorrect Company Identification */
    RsPayException[RsPayException["ACH_R66"] = 239] = "ACH_R66";
    /** ACH: Duplicate Return */
    RsPayException[RsPayException["ACH_R67"] = 240] = "ACH_R67";
    /** ACH: Untimely Return */
    RsPayException[RsPayException["ACH_R68"] = 241] = "ACH_R68";
    /** ACH: Multiple Errors */
    RsPayException[RsPayException["ACH_R69"] = 242] = "ACH_R69";
    /** ACH: Permissible Return Entry Not Accepted */
    RsPayException[RsPayException["ACH_R70"] = 243] = "ACH_R70";
    /** ACH: Misrouted Dishonored Return */
    RsPayException[RsPayException["ACH_R71"] = 244] = "ACH_R71";
    /** ACH: Untimely Dishonored Return */
    RsPayException[RsPayException["ACH_R72"] = 245] = "ACH_R72";
    /** ACH: Timely Original Return */
    RsPayException[RsPayException["ACH_R73"] = 246] = "ACH_R73";
    /** ACH: Corrected Return */
    RsPayException[RsPayException["ACH_R74"] = 247] = "ACH_R74";
    /** ACH: Return Not a Duplicate */
    RsPayException[RsPayException["ACH_R75"] = 248] = "ACH_R75";
    /** ACH: No Errors Found */
    RsPayException[RsPayException["ACH_R76"] = 249] = "ACH_R76";
    /** ACH: IAT Entry Coding Error */
    RsPayException[RsPayException["ACH_R80"] = 250] = "ACH_R80";
    /** ACH: Non-Participant in IAT Program */
    RsPayException[RsPayException["ACH_R81"] = 251] = "ACH_R81";
    /** ACH: Invalid Foreign Receiving DFI Identification */
    RsPayException[RsPayException["ACH_R82"] = 252] = "ACH_R82";
    /** ACH: Foreign Receiving DFI Unable to Settle */
    RsPayException[RsPayException["ACH_R83"] = 253] = "ACH_R83";
    /** ACH: Entry Not Processed by Gateway */
    RsPayException[RsPayException["ACH_R84"] = 254] = "ACH_R84";
    /** ACH: Incorrectly Coded Outbound International Payment */
    RsPayException[RsPayException["ACH_R85"] = 255] = "ACH_R85";
    /** ACH payment method is not supported by processor */
    RsPayException[RsPayException["ACH_SUPPORT"] = 105] = "ACH_SUPPORT";
    /** ACH error: uncollected */
    RsPayException[RsPayException["ACH_UNCOLLECTED"] = 123] = "ACH_UNCOLLECTED";
    /** Invalid payment address chosen */
    RsPayException[RsPayException["ADDRESS_INVALID"] = 39] = "ADDRESS_INVALID";
    /** Chosen payment address does not exist */
    RsPayException[RsPayException["ADDRESS_NX"] = 40] = "ADDRESS_NX";
    /** Disagreement with the Payment Agreement */
    RsPayException[RsPayException["AGREEMENT_DISAGREE"] = 176] = "AGREEMENT_DISAGREE";
    /** Amount was unexpectedly changed during the purchase process */
    RsPayException[RsPayException["AMOUNT_CHANGE"] = 179] = "AMOUNT_CHANGE";
    /** Sum of amounts for all individual payment sources does not equal the total expected amount */
    RsPayException[RsPayException["AMOUNT_CONSOLIDATE"] = 35] = "AMOUNT_CONSOLIDATE";
    /** Total package price can't be divided equally between package items without loosing cents */
    RsPayException[RsPayException["AMOUNT_CONSOLIDATE_PACKAGE"] = 191] = "AMOUNT_CONSOLIDATE_PACKAGE";
    /** Amount is invalid */
    RsPayException[RsPayException["AMOUNT_INVALID"] = 34] = "AMOUNT_INVALID";
    /** Total price of cart greater than `1000000000.00` */
    RsPayException[RsPayException["AMOUNT_TOTAL"] = 75] = "AMOUNT_TOTAL";
    /** Amount equals zero */
    RsPayException[RsPayException["AMOUNT_ZERO"] = 32] = "AMOUNT_ZERO";
    /** AVS verification failed. Postal code or address are invalid */
    RsPayException[RsPayException["AVS"] = 14] = "AVS";
    /** Invalid bank account ID */
    RsPayException[RsPayException["BANK_ACCOUNT_INVALID"] = 79] = "BANK_ACCOUNT_INVALID";
    /** Bank account ID does not exist */
    RsPayException[RsPayException["BANK_ACCOUNT_NX"] = 80] = "BANK_ACCOUNT_NX";
    /** Bank state branch is empty */
    RsPayException[RsPayException["BSB_EMPTY"] = 77] = "BSB_EMPTY";
    /** Bank state branch is invalid */
    RsPayException[RsPayException["BSB_INVALID"] = 78] = "BSB_INVALID";
    /** This business is a lost customer */
    RsPayException[RsPayException["BUSINESS_CHURN"] = 173] = "BUSINESS_CHURN";
    /** Client must call issuer for further information */
    RsPayException[RsPayException["CALL"] = 17] = "CALL";
    /** Element which should be paid with this payment has been canceled and payment should be blocked */
    RsPayException[RsPayException["CANCELED"] = 177] = "CANCELED";
    /** Card data is valid, but you can not pay with it (e.g. hold placed on card) */
    RsPayException[RsPayException["CARD_DECLINE"] = 5] = "CARD_DECLINE";
    /** Invalid payment card chosen */
    RsPayException[RsPayException["CARD_INVALID"] = 42] = "CARD_INVALID";
    /** No such card issuer */
    RsPayException[RsPayException["CARD_ISSUER_INVALID"] = 184] = "CARD_ISSUER_INVALID";
    /** Card over limit */
    RsPayException[RsPayException["CARD_LIMIT"] = 73] = "CARD_LIMIT";
    /** Payment card nickname is empty */
    RsPayException[RsPayException["CARD_NAME_EMPTY"] = 46] = "CARD_NAME_EMPTY";
    /** Payment card nickname is too long */
    RsPayException[RsPayException["CARD_NAME_LONG"] = 47] = "CARD_NAME_LONG";
    /** The customer’s bank has declined the transaction as the credit card number has failed a security check, or the */
    RsPayException[RsPayException["CARD_NOT_HONOR"] = 71] = "CARD_NOT_HONOR";
    /** Insufficient funds available */
    RsPayException[RsPayException["CARD_NSF"] = 72] = "CARD_NSF";
    /** Chosen payment card does not exist */
    RsPayException[RsPayException["CARD_NX"] = 43] = "CARD_NX";
    /** User has chosen payment card but he had no such rights */
    RsPayException[RsPayException["CARD_SELECT"] = 44] = "CARD_SELECT";
    /** Card unsupported */
    RsPayException[RsPayException["CARD_UNSUPPORTED"] = 190] = "CARD_UNSUPPORTED";
    /** The bank has declined the payment and asks for a challenge of 3-D Secure */
    RsPayException[RsPayException["CHALLENGE_REQUIRED"] = 10] = "CHALLENGE_REQUIRED";
    /** Comment for payment method too long */
    RsPayException[RsPayException["COMMENT_LONG"] = 99] = "COMMENT_LONG";
    /** Can't connect to payment gateway */
    RsPayException[RsPayException["CONNECT"] = 8] = "CONNECT";
    /** Unsupported country */
    RsPayException[RsPayException["COUNTRY_UNSUPPORTED"] = 164] = "COUNTRY_UNSUPPORTED";
    /** Gift card belongs to a foreign business */
    RsPayException[RsPayException["COUPON_BUSINESS"] = 55] = "COUPON_BUSINESS";
    /** Invalid payment card chosen */
    RsPayException[RsPayException["COUPON_CURRENCY"] = 54] = "COUPON_CURRENCY";
    /** Coupon is inactive */
    RsPayException[RsPayException["COUPON_INACTIVE"] = 97] = "COUPON_INACTIVE";
    /** Coupon code is invalid (invalid length, or invalid characters encountered) */
    RsPayException[RsPayException["COUPON_INVALID"] = 51] = "COUPON_INVALID";
    /** Invalid payment card chosen */
    RsPayException[RsPayException["COUPON_NX"] = 52] = "COUPON_NX";
    /** Coupon is redeemed already */
    RsPayException[RsPayException["COUPON_REDEEM"] = 53] = "COUPON_REDEEM";
    /** Card credentials (number, csc, month, year) change ability is disabled. E.g. payment processor may not support */
    RsPayException[RsPayException["CREDENTIAL_SUPPORT"] = 76] = "CREDENTIAL_SUPPORT";
    /** Invalid card security code (CSC) */
    RsPayException[RsPayException["CSC_EMPTY"] = 21] = "CSC_EMPTY";
    /** Invalid card security code (CSC) */
    RsPayException[RsPayException["CSC_INVALID"] = 2] = "CSC_INVALID";
    /** Card is expired */
    RsPayException[RsPayException["DATE_EXPIRE"] = 24] = "DATE_EXPIRE";
    /** Card is inactive */
    RsPayException[RsPayException["DATE_INACTIVE"] = 163] = "DATE_INACTIVE";
    /** Invalid Expiration Date */
    RsPayException[RsPayException["DATE_INVALID"] = 183] = "DATE_INVALID";
    /** Month is invalid */
    RsPayException[RsPayException["DATE_MONTH"] = 22] = "DATE_MONTH";
    /** Multiple usage of this payment method is not allowed */
    RsPayException[RsPayException["DATE_YEAR"] = 23] = "DATE_YEAR";
    /** Duplicate transaction. Transaction data that is selected for comparison is payment gateway-specific */
    RsPayException[RsPayException["DUPLICATE"] = 1] = "DUPLICATE";
    /** Error, caused by one of the following cases: */
    RsPayException[RsPayException["FRAUD"] = 168] = "FRAUD";
    /** Terminal that should be used for payment is not found */
    RsPayException[RsPayException["HARDWARE_NOT_FOUND"] = 196] = "HARDWARE_NOT_FOUND";
    /** Informational field is not filled in */
    RsPayException[RsPayException["INFO_EMPTY"] = 9] = "INFO_EMPTY";
    /** Informational field is too long */
    RsPayException[RsPayException["INFO_LONG"] = 41] = "INFO_LONG";
    /** Minimum payment amount is less then `1` */
    RsPayException[RsPayException["INSTALLMENT_AMOUNT_MIN"] = 93] = "INSTALLMENT_AMOUNT_MIN";
    /** Installment plan: Number of payment is invalid */
    RsPayException[RsPayException["INSTALLMENT_COUNT_FORMAT"] = 85] = "INSTALLMENT_COUNT_FORMAT";
    /** Installment plan: Number of payment is too large */
    RsPayException[RsPayException["INSTALLMENT_COUNT_MAX"] = 87] = "INSTALLMENT_COUNT_MAX";
    /** Installment plan: Number of payment is too small (less then 2) */
    RsPayException[RsPayException["INSTALLMENT_COUNT_MIN"] = 86] = "INSTALLMENT_COUNT_MIN";
    /** Installment date is not specified */
    RsPayException[RsPayException["INSTALLMENT_DATE_EMPTY"] = 81] = "INSTALLMENT_DATE_EMPTY";
    /** Installment date format is invalid */
    RsPayException[RsPayException["INSTALLMENT_DATE_FORMAT"] = 82] = "INSTALLMENT_DATE_FORMAT";
    /** Installment date is too deep in the future */
    RsPayException[RsPayException["INSTALLMENT_DATE_FUTURE"] = 84] = "INSTALLMENT_DATE_FUTURE";
    /** Installment date is in the past (minimum is today), or the day has changed since the payment form was opened */
    RsPayException[RsPayException["INSTALLMENT_DATE_PAST"] = 83] = "INSTALLMENT_DATE_PAST";
    /** Installment plan: Duration of a period is not allowed */
    RsPayException[RsPayException["INSTALLMENT_DURATION_DISABLE"] = 91] = "INSTALLMENT_DURATION_DISABLE";
    /** Installment plan: Maximum total duration of installment plan is 100 years */
    RsPayException[RsPayException["INSTALLMENT_DURATION_MAX"] = 92] = "INSTALLMENT_DURATION_MAX";
    /** Installment plan: Duration of a period does not exist */
    RsPayException[RsPayException["INSTALLMENT_DURATION_NX"] = 90] = "INSTALLMENT_DURATION_NX";
    /** Installment plan: Number of periods between two consecutive payments is invalid */
    RsPayException[RsPayException["INSTALLMENT_PERIOD_FORMAT"] = 88] = "INSTALLMENT_PERIOD_FORMAT";
    /** Installment plan: Number of periods between two consecutive payments is too large */
    RsPayException[RsPayException["INSTALLMENT_PERIOD_MAX"] = 89] = "INSTALLMENT_PERIOD_MAX";
    /** Template of installment plans: template is not selected */
    RsPayException[RsPayException["INSTALLMENT_TEMPLATE_EMPTY"] = 95] = "INSTALLMENT_TEMPLATE_EMPTY";
    /** Template of installment plans: ID of the template does not exist */
    RsPayException[RsPayException["INSTALLMENT_TEMPLATE_NX"] = 94] = "INSTALLMENT_TEMPLATE_NX";
    /** Internal errors that occurred in the browser (for example, some form data arrived to servers such that user should */
    RsPayException[RsPayException["INTERNAL_BROWSER"] = 33] = "INTERNAL_BROWSER";
    /** Security throttling error */
    RsPayException[RsPayException["INTERNAL_HIT"] = 192] = "INTERNAL_HIT";
    /** Internal merchant error */
    RsPayException[RsPayException["INTERNAL_MERCHANT"] = 186] = "INTERNAL_MERCHANT";
    /** Some strange service error (e.g. invalid merchant data passed, data format) */
    RsPayException[RsPayException["INTERNAL_SERVER"] = 6] = "INTERNAL_SERVER";
    /** Payer email is required for payment, but empty */
    RsPayException[RsPayException["MAIL_EMPTY"] = 175] = "MAIL_EMPTY";
    /** The associated merchant account has been closed */
    RsPayException[RsPayException["MERCHANT_ACCOUNT_CLOSED"] = 189] = "MERCHANT_ACCOUNT_CLOSED";
    /** Invalid merchant data */
    RsPayException[RsPayException["MERCHANT_INVALID"] = 7] = "MERCHANT_INVALID";
    /** Transaction was rejected by gateway */
    RsPayException[RsPayException["MERCHANT_REJECT"] = 74] = "MERCHANT_REJECT";
    /** Merchant has invalid settings and does not return customer vault */
    RsPayException[RsPayException["MERCHANT_SETTINGS_VAULT"] = 166] = "MERCHANT_SETTINGS_VAULT";
    /** User has no access to the specified payment method */
    RsPayException[RsPayException["METHOD_ACCESS"] = 18] = "METHOD_ACCESS";
    /** This method does not support authorization request */
    RsPayException[RsPayException["METHOD_AUTHORIZE"] = 96] = "METHOD_AUTHORIZE";
    /** This payment method can not be used with this business */
    RsPayException[RsPayException["METHOD_BUSINESS"] = 19] = "METHOD_BUSINESS";
    /** Multiple usage of this payment method is not allowed */
    RsPayException[RsPayException["METHOD_MULTIPLE"] = 20] = "METHOD_MULTIPLE";
    /** Cardholder name is not typed in */
    RsPayException[RsPayException["NAME_EMPTY"] = 25] = "NAME_EMPTY";
    /** Customer name is invalid (contains invalid characters) */
    RsPayException[RsPayException["NAME_INVALID"] = 106] = "NAME_INVALID";
    /** Cardholder name is too long */
    RsPayException[RsPayException["NAME_LONG"] = 26] = "NAME_LONG";
    /** Validation Rejection */
    RsPayException[RsPayException["NMI_PAYSAFE_900"] = 159] = "NMI_PAYSAFE_900";
    /** Not sufficient funds (debits only) */
    RsPayException[RsPayException["NMI_PAYSAFE_901"] = 110] = "NMI_PAYSAFE_901";
    /** Payment stopped/recalled */
    RsPayException[RsPayException["NMI_PAYSAFE_903"] = 111] = "NMI_PAYSAFE_903";
    /** Post dated/stale dated */
    RsPayException[RsPayException["NMI_PAYSAFE_904"] = 112] = "NMI_PAYSAFE_904";
    /** Account closed */
    RsPayException[RsPayException["NMI_PAYSAFE_905"] = 113] = "NMI_PAYSAFE_905";
    /** Account transferred */
    RsPayException[RsPayException["NMI_PAYSAFE_906"] = 114] = "NMI_PAYSAFE_906";
    /** No chequing privileges */
    RsPayException[RsPayException["NMI_PAYSAFE_907"] = 115] = "NMI_PAYSAFE_907";
    /** Funds not cleared */
    RsPayException[RsPayException["NMI_PAYSAFE_908"] = 116] = "NMI_PAYSAFE_908";
    /** Payor/payee deceased */
    RsPayException[RsPayException["NMI_PAYSAFE_910"] = 117] = "NMI_PAYSAFE_910";
    /** Account frozen */
    RsPayException[RsPayException["NMI_PAYSAFE_911"] = 118] = "NMI_PAYSAFE_911";
    /** Invalid/incorrect account number */
    RsPayException[RsPayException["NMI_PAYSAFE_912"] = 119] = "NMI_PAYSAFE_912";
    /** Incorrect payor/payee name */
    RsPayException[RsPayException["NMI_PAYSAFE_914"] = 120] = "NMI_PAYSAFE_914";
    /** Refused by payor/payee */
    RsPayException[RsPayException["NMI_PAYSAFE_915"] = 121] = "NMI_PAYSAFE_915";
    /** No Return Agreement */
    RsPayException[RsPayException["NMI_PAYSAFE_998"] = 122] = "NMI_PAYSAFE_998";
    /** Card number is not typed in */
    RsPayException[RsPayException["NUMBER_EMPTY"] = 27] = "NUMBER_EMPTY";
    /** Card number is invalid */
    RsPayException[RsPayException["NUMBER_INVALID"] = 30] = "NUMBER_INVALID";
    /** Card number is too long */
    RsPayException[RsPayException["NUMBER_LONG"] = 28] = "NUMBER_LONG";
    /** Card number is too long */
    RsPayException[RsPayException["NUMBER_SHORT"] = 29] = "NUMBER_SHORT";
    /** Some parameters client has provided are invalid */
    RsPayException[RsPayException["PARAMETER"] = 4] = "PARAMETER";
    /** Payment form is in passive mode */
    RsPayException[RsPayException["PASSIVE"] = 165] = "PASSIVE";
    /** Error during authentication of the payer */
    RsPayException[RsPayException["PAYER_AUTHENTICATION"] = 167] = "PAYER_AUTHENTICATION";
    /** The payment of a pre-authorized debit that waits for the bank was not stopped */
    RsPayException[RsPayException["PAYMENT_NOT_STOPPED"] = 11] = "PAYMENT_NOT_STOPPED";
    /** There is other process currently running to update payment. Failed to wait until it ends */
    RsPayException[RsPayException["PAYMENT_UPDATE_LOCK"] = 174] = "PAYMENT_UPDATE_LOCK";
    /** Phone number is not specified on user account */
    RsPayException[RsPayException["PHONE_EMPTY"] = 107] = "PHONE_EMPTY";
    /** Phone number is invalid */
    RsPayException[RsPayException["PHONE_INVALID"] = 178] = "PHONE_INVALID";
    /** Phone number is too long */
    RsPayException[RsPayException["PHONE_LONG"] = 108] = "PHONE_LONG";
    /** Transaction error returned by processor */
    RsPayException[RsPayException["PROCESSOR_ERROR"] = 98] = "PROCESSOR_ERROR";
    /** Internal error at processor side has occurred */
    RsPayException[RsPayException["PROCESSOR_INTERNAL"] = 109] = "PROCESSOR_INTERNAL";
    /** Refund operation is applied too early */
    RsPayException[RsPayException["REFUND_EARLY"] = 50] = "REFUND_EARLY";
    /** Amount about to refund is larger then the current rest of the transaction */
    RsPayException[RsPayException["REFUND_REST"] = 49] = "REFUND_REST";
    /** Transaction can not be refunded because it is in an invalid status */
    RsPayException[RsPayException["REFUND_STATUS"] = 48] = "REFUND_STATUS";
    /** Invalid region chosen */
    RsPayException[RsPayException["REGION_INVALID"] = 37] = "REGION_INVALID";
    /** Chosen region does not exist */
    RsPayException[RsPayException["REGION_NX"] = 38] = "REGION_NX";
    /** Can not repeat purchase transaction. Reference data is expired and invalid now */
    RsPayException[RsPayException["REPEAT_INVALID"] = 15] = "REPEAT_INVALID";
    /** Error during request to service. In case we have not even got response */
    RsPayException[RsPayException["REQUEST"] = 12] = "REQUEST";
    /** Too many requests */
    RsPayException[RsPayException["REQUEST_THROTTLE"] = 172] = "REQUEST_THROTTLE";
    /** Temporary service error. Repeat request */
    RsPayException[RsPayException["RETRY"] = 3] = "RETRY";
    /** The sale was approved, but the payment source could not be saved, and the reversal of the sale was not */
    RsPayException[RsPayException["SAVE_FAIL_CHARGED"] = 169] = "SAVE_FAIL_CHARGED";
    /** The sale was approved, but the payment source could not be saved, so the sale was refunded */
    RsPayException[RsPayException["SAVE_FAIL_REFUNDED"] = 170] = "SAVE_FAIL_REFUNDED";
    /** The sale of a card was approved, but the card could not be saved, so the sale was voided: nothing was charged */
    RsPayException[RsPayException["SAVE_FAIL_VOIDED"] = 171] = "SAVE_FAIL_VOIDED";
    /** Payment is blocked due security reasons (because payment amount is too large) */
    RsPayException[RsPayException["SECURITY_LARGE"] = 103] = "SECURITY_LARGE";
    /** Only for test, when there is an error in the test that we cannot influence, for example: “server is not available” */
    RsPayException[RsPayException["SKIP_IN_TESTS"] = 188] = "SKIP_IN_TESTS";
    /** Stripe data is empty */
    RsPayException[RsPayException["STRIPE_EMPTY"] = 31] = "STRIPE_EMPTY";
    /** Invalid data on magnetic stripe. Maybe some part does not exist */
    RsPayException[RsPayException["STRIPE_INVALID"] = 16] = "STRIPE_INVALID";
    /** Incorrect payment card type specified */
    RsPayException[RsPayException["TENDER_TYPE_INVALID"] = 195] = "TENDER_TYPE_INVALID";
    /** This recurrent payment token belongs to a different account of this merchant */
    RsPayException[RsPayException["TOKEN_ACCOUNT"] = 161] = "TOKEN_ACCOUNT";
    /** Payment token belongs to a different merchant processor */
    RsPayException[RsPayException["TOKEN_PROCESSOR"] = 162] = "TOKEN_PROCESSOR";
    /** Transaction does not exist. E.g. we want to make refund using nonexistent reference number */
    RsPayException[RsPayException["TRANSACTION_NX"] = 13] = "TRANSACTION_NX";
    /** Transaction is in unexpected status. For example, authorization process started but takes long time. While waiting */
    RsPayException[RsPayException["UNEXPECTED_TRANSACTION_STATUS"] = 187] = "UNEXPECTED_TRANSACTION_STATUS";
    /** If the user who pays through the account is a debtor */
    RsPayException[RsPayException["USER_DEBTOR"] = 194] = "USER_DEBTOR";
    /** If access denied to an anonymous user */
    RsPayException[RsPayException["USER_GUEST"] = 56] = "USER_GUEST";
    /** Error specific for payment processors that stores payer entity */
    RsPayException[RsPayException["USER_NOT_FOUND"] = 197] = "USER_NOT_FOUND";
    /** Some unpredicted error happened during void on processor side */
    RsPayException[RsPayException["VOID_ERROR"] = 193] = "VOID_ERROR";
    /** Operation Void is not possible, it's too late to do it */
    RsPayException[RsPayException["VOID_LATE"] = 180] = "VOID_LATE";
    /** Void operation can be done only for a total transaction amount and cannot be partial */
    RsPayException[RsPayException["VOID_PARTIAL"] = 100] = "VOID_PARTIAL";
    /** Void operation is restricted by rules of the system */
    RsPayException[RsPayException["VOID_RESTRICT"] = 102] = "VOID_RESTRICT";
    /** Void operation is not supported by the merchant processor */
    RsPayException[RsPayException["VOID_SUPPORT"] = 101] = "VOID_SUPPORT";
    /** Timeout waiting for settlement */
    RsPayException[RsPayException["WAIT_TIMEOUT"] = 104] = "WAIT_TIMEOUT";
})(RsPayException || (exports.RsPayException = RsPayException = {}));
/** Paragon ticket status. */
var ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid;
(function (ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid) {
    /** Ticket was canceled */
    ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid[ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid["CANCELLED"] = 1] = "CANCELLED";
    /** Ticket was completed */
    ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid[ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid["COMPLETE"] = 2] = "COMPLETE";
    /** Ticket in error state */
    ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid[ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid["ERROR"] = 3] = "ERROR";
    /** Ticket is processed */
    ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid[ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid["INPROCESS"] = 4] = "INPROCESS";
    /** Ticket is opened */
    ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid[ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid["OPEN"] = 6] = "OPEN";
    /** Ticket was reversed */
    ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid[ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid["REVERSED"] = 7] = "REVERSED";
})(ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid || (exports.ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid = ThothPayProcessorDirectConnectTicketDirectConnectTicketStatusSid = {}));
/** An enum of credit card types. */
var ThothWlPayBankCardCardTypeEnum;
(function (ThothWlPayBankCardCardTypeEnum) {
    /** Credit Card */
    ThothWlPayBankCardCardTypeEnum[ThothWlPayBankCardCardTypeEnum["CREDIT"] = 1] = "CREDIT";
    /** Debit Card */
    ThothWlPayBankCardCardTypeEnum[ThothWlPayBankCardCardTypeEnum["DEBIT"] = 2] = "DEBIT";
})(ThothWlPayBankCardCardTypeEnum || (exports.ThothWlPayBankCardCardTypeEnum = ThothWlPayBankCardCardTypeEnum = {}));
/** CS Response code class. */
var ThothPayProcessorNuveiCodeCSResponseSid;
(function (ThothPayProcessorNuveiCodeCSResponseSid) {
    /** Service has been successfully provided */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["APPROVED"] = 1] = "APPROVED";
    /** Transaction cannot be cancelled */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["CANNOT_CANCEL"] = 2] = "CANNOT_CANCEL";
    /** Service is declined */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["DECLINED"] = 3] = "DECLINED";
    /** Device is busy */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["DEVICE_BUSY"] = 4] = "DEVICE_BUSY";
    /** Duplicate transmission */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["DUPLICATE_TRANSMISSION"] = 5] = "DUPLICATE_TRANSMISSION";
    /** Invalid identification data for the sender */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["INITIATING_PARTY"] = 6] = "INITIATING_PARTY";
    /** Invalid envelope of the message */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["INVALID_MESSAGE"] = 7] = "INVALID_MESSAGE";
    /** Type of message the recipient receives is unknown or unsupported */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["MESSAGE_TYPE"] = 8] = "MESSAGE_TYPE";
    /** NO Ticket/Emtpy */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["NO_TICKET"] = 9] = "NO_TICKET";
    /** Invalid message: At least one of the data element or data structure is not present, */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["PARSING_ERROR"] = 10] = "PARSING_ERROR";
    /** Version of the protocol couldn't be supported by the recipient */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["PROTOCOL_VERSION"] = 11] = "PROTOCOL_VERSION";
    /** Invalid identification data for the receiver */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["RECIPIENT_PARTY"] = 12] = "RECIPIENT_PARTY";
    /** Ticket is locked */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["TICKET_LOCKED"] = 13] = "TICKET_LOCKED";
    /** Timeout error */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["TIMEOUT_ERROR"] = 14] = "TIMEOUT_ERROR";
    /** Transaction has been cancelled */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["TRANSACTION_CANCELLED"] = 16] = "TRANSACTION_CANCELLED";
    /** There is an unfinish transactions */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["TRANSACTION_IN_PROCESS"] = 15] = "TRANSACTION_IN_PROCESS";
    /** Transaction has been cancelled */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["TRANSACTION_NOT_FOUND"] = 17] = "TRANSACTION_NOT_FOUND";
    /** Transaction with unadjusted tip */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["UN_ADJUSTED_TIP"] = 20] = "UN_ADJUSTED_TIP";
    /** Not possible to process the message, for instance the security module is unavailable, */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["UNABLE_TO_PROCESS"] = 18] = "UNABLE_TO_PROCESS";
    /** No relationship between register and terminal */
    ThothPayProcessorNuveiCodeCSResponseSid[ThothPayProcessorNuveiCodeCSResponseSid["UNMAPPED"] = 19] = "UNMAPPED";
})(ThothPayProcessorNuveiCodeCSResponseSid || (exports.ThothPayProcessorNuveiCodeCSResponseSid = ThothPayProcessorNuveiCodeCSResponseSid = {}));
/** List of all custom imports that are supported by system. */
var WlImportCustomCustomSid;
(function (WlImportCustomCustomSid) {
    /** Creates recurring appointments with no end date */
    WlImportCustomCustomSid[WlImportCustomCustomSid["APPOINTMENT_RECURRING"] = 8] = "APPOINTMENT_RECURRING";
    /** Custom import which allows to import client account balance */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CLIENT_ACCOUNT_BALANCE"] = 10] = "CLIENT_ACCOUNT_BALANCE";
    /** Custom import which allows to import client note */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CLIENT_NOTE"] = 5] = "CLIENT_NOTE";
    /** Custom import which allows to import client purchase refund */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CLIENT_PURCHASE_REFUND"] = 11] = "CLIENT_PURCHASE_REFUND";
    /** Custom import which allows to import client relationship */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CLIENT_RELATIONSHIP"] = 12] = "CLIENT_RELATIONSHIP";
    /** Custom import which allows to import contact block information */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CLIENTS"] = 20] = "CLIENTS";
    /** Custom import which allows to import contact log information */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CONTACT"] = 1] = "CONTACT";
    /** Custom import which allows to import curves staff-manager custom fields */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CURVE_EXT_MANAGER"] = 15] = "CURVE_EXT_MANAGER";
    /** Custom import which allows to import curves franchisee custom fields */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CURVE_EXT_ORGANIZATION"] = 13] = "CURVE_EXT_ORGANIZATION";
    /** Custom import which allows to import curves staff-owner custom fields */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CURVE_EXT_OWNER"] = 14] = "CURVE_EXT_OWNER";
    /** Custom import which allows to import curves franchisee */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CURVE_FRANCHISE"] = 7] = "CURVE_FRANCHISE";
    /** Custom import which allows to import curves client historical visits */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CURVE_HISTORICAL_VISIT"] = 16] = "CURVE_HISTORICAL_VISIT";
    /** Custom import which allows to import curves members */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CURVE_MEMBER"] = 4] = "CURVE_MEMBER";
    /** Custom import which allows to start import for the list of franchisees */
    WlImportCustomCustomSid[WlImportCustomCustomSid["CURVE_START"] = 9] = "CURVE_START";
    /** Creates sold gift cards for clients */
    WlImportCustomCustomSid[WlImportCustomCustomSid["LOGIN_COUPON"] = 17] = "LOGIN_COUPON";
    /** Custom import which allows to import purchase members */
    WlImportCustomCustomSid[WlImportCustomCustomSid["PURCHASE_MEMBER"] = 6] = "PURCHASE_MEMBER";
    /** Allows to remove list of purchases from specific file */
    WlImportCustomCustomSid[WlImportCustomCustomSid["PURCHASE_REMOVE"] = 18] = "PURCHASE_REMOVE";
    /** Custom import which allows to import forms */
    WlImportCustomCustomSid[WlImportCustomCustomSid["QUIZ"] = 19] = "QUIZ";
    /** Custom import which allows to import refund dates to update transactions */
    WlImportCustomCustomSid[WlImportCustomCustomSid["REFUND"] = 2] = "REFUND";
    /** Custom import which allows to import client reward balance */
    WlImportCustomCustomSid[WlImportCustomCustomSid["REWARD"] = 3] = "REWARD";
})(WlImportCustomCustomSid || (exports.WlImportCustomCustomSid = WlImportCustomCustomSid = {}));
/** Experience types for class sessions to differentiate virtual and in-person sessions. */
var ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum;
(function (ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum) {
    /** In-person session at a physical location */
    ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum[ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum["IN_PERSON"] = 1] = "IN_PERSON";
    /** Virtual session conducted through a virtual provider */
    ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum[ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum["VIRTUAL"] = 2] = "VIRTUAL";
})(ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum || (exports.ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum = ThothExplorerSearchClassSessionSearchWordClassSessionExperienceTypeEnum = {}));
/** A list of money owners from which account money can be transferred. */
var RsPayOwnerSid;
(function (RsPayOwnerSid) {
    /** Anonymous user (Walk-In) */
    RsPayOwnerSid[RsPayOwnerSid["ANONYMOUS"] = 3] = "ANONYMOUS";
    /** Business */
    RsPayOwnerSid[RsPayOwnerSid["BUSINESS"] = 2] = "BUSINESS";
    /** System user */
    RsPayOwnerSid[RsPayOwnerSid["USER"] = 1] = "USER";
})(RsPayOwnerSid || (exports.RsPayOwnerSid = RsPayOwnerSid = {}));
/** List of {@link ThothPayProcessorPayProcessorSid} supported terminal types. */
var ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid;
(function (ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid) {
    /** Card terminals that work via OMNI Channel API */
    ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid[ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid["OMNICHANNEL"] = 2] = "OMNICHANNEL";
    /** Magtek USB */
    ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid[ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid["MAGTEK_USB"] = 1] = "MAGTEK_USB";
})(ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid || (exports.ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid = ThothPayProcessorNuveiTerminalNuveiTerminalTypeSid = {}));
/** List of possible status of readers. */
var ThothPayProcessorTerminalTerminalStatusSid;
(function (ThothPayProcessorTerminalTerminalStatusSid) {
    /** Status active */
    ThothPayProcessorTerminalTerminalStatusSid[ThothPayProcessorTerminalTerminalStatusSid["ACTIVE"] = 1] = "ACTIVE";
    /** Status inactive */
    ThothPayProcessorTerminalTerminalStatusSid[ThothPayProcessorTerminalTerminalStatusSid["INACTIVE"] = 2] = "INACTIVE";
    /** Status setup, reader is active but not added to stripe yet */
    ThothPayProcessorTerminalTerminalStatusSid[ThothPayProcessorTerminalTerminalStatusSid["SETUP"] = 3] = "SETUP";
})(ThothPayProcessorTerminalTerminalStatusSid || (exports.ThothPayProcessorTerminalTerminalStatusSid = ThothPayProcessorTerminalTerminalStatusSid = {}));
/** Paragon device type of reader. */
var ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid;
(function (ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid) {
    /** Verifone e285 reader */
    ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid[ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid["E285"] = 1] = "E285";
    /** Verifone P200 reader */
    ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid[ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid["P200"] = 2] = "P200";
    /** Verifone P400 plus reader */
    ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid[ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid["P400_PLUS"] = 3] = "P400_PLUS";
    /** Verifone V200c reader */
    ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid[ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid["V200_C"] = 4] = "V200_C";
    /** Verifone V200c plus reader */
    ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid[ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid["V200_C_PLUS"] = 5] = "V200_C_PLUS";
    /** Verifone V400c plus reader */
    ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid[ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid["V400_C_PLUS"] = 7] = "V400_C_PLUS";
    /** Verifone V400m reader */
    ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid[ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid["V400_M"] = 6] = "V400_M";
})(ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid || (exports.ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid = ThothPayProcessorDirectConnectTerminalDirectConnectReaderModelSid = {}));
/** List of supported terminal interaction types. */
var ThothPayProcessorTerminalTerminalTypeSid;
(function (ThothPayProcessorTerminalTerminalTypeSid) {
    /** Magtek USB */
    ThothPayProcessorTerminalTerminalTypeSid[ThothPayProcessorTerminalTerminalTypeSid["MAGTEK_USB"] = 1] = "MAGTEK_USB";
})(ThothPayProcessorTerminalTerminalTypeSid || (exports.ThothPayProcessorTerminalTerminalTypeSid = ThothPayProcessorTerminalTerminalTypeSid = {}));
/** A list of devices supported by credit card reader plugin. */
var ThothWlPayCordovaCordovaCcrDeviceSid;
(function (ThothWlPayCordovaCordovaCcrDeviceSid) {
    /** Payment processor: Direct Connect */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_IDT_AUGUSTA"] = 4] = "DC_IDT_AUGUSTA";
    /** Payment processor: Direct Connect */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_IDT_BT_MAG"] = 5] = "DC_IDT_BT_MAG";
    /** Payment processor: Direct Connect */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_IDT_UNI_MAG"] = 6] = "DC_IDT_UNI_MAG";
    /** Payment processor: Direct Connect */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_IDT_UNI_PAY"] = 7] = "DC_IDT_UNI_PAY";
    /** Payment processor: Direct Connect */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_MAGTEK_AUDIO"] = 11] = "DC_MAGTEK_AUDIO";
    /** Payment processor: Paragon (ex. Direct Connect) */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_MAGTEK_BLUETOOTH"] = 13] = "DC_MAGTEK_BLUETOOTH";
    /** Payment processor: Direct Connect */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_MAGTEK_LIGHTNING"] = 12] = "DC_MAGTEK_LIGHTNING";
    /** Payment processor: Direct Connect */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_MIURA"] = 8] = "DC_MIURA";
    /** Payment processor: Direct Connect */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["DC_PAX"] = 9] = "DC_PAX";
    /** Payment processor: NMI */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["NMI_ENTERPRISE"] = 3] = "NMI_ENTERPRISE";
    /** Payment processor: NMI */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["NMI_IPS"] = 2] = "NMI_IPS";
    /** Payment processor: NMI */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["NMI_UNIMAG"] = 1] = "NMI_UNIMAG";
    /** Payment processor: Stripe */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["STRIPE_BBPOS_SIMULATED_WISEPOS_E"] = 17] = "STRIPE_BBPOS_SIMULATED_WISEPOS_E";
    /** Payment processor: Stripe */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["STRIPE_BBPOS_WISEPAD_3_BLUETOOTH"] = 14] = "STRIPE_BBPOS_WISEPAD_3_BLUETOOTH";
    /** Payment processor: Stripe */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["STRIPE_BBPOS_WISEPOS_E_INTERNET"] = 15] = "STRIPE_BBPOS_WISEPOS_E_INTERNET";
    /** Payment processor: Stripe */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["STRIPE_READER_M2_BLUETOOTH"] = 16] = "STRIPE_READER_M2_BLUETOOTH";
    /** Virtual device for testing purposes */
    ThothWlPayCordovaCordovaCcrDeviceSid[ThothWlPayCordovaCordovaCcrDeviceSid["VIRTUAL"] = 10] = "VIRTUAL";
})(ThothWlPayCordovaCordovaCcrDeviceSid || (exports.ThothWlPayCordovaCordovaCcrDeviceSid = ThothWlPayCordovaCordovaCcrDeviceSid = {}));
/** Stripe device type of reader. */
var ThothPayProcessorStripeComTerminalStripeReaderModelSid;
(function (ThothPayProcessorStripeComTerminalStripeReaderModelSid) {
    /** The BBPOS Wise Pad 3 is a handheld reader for use with mobile applications */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["BBPOS_WISEPAD3"] = 1] = "BBPOS_WISEPAD3";
    /** The BBPOS Wise POS E is a countertop reader for Stripe Terminal apps */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["BBPOS_WISEPOS_E"] = 4] = "BBPOS_WISEPOS_E";
    /** A phone of the staff that takes contactless payments itself by Tap to Pay of the Elevate Staff app */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["MOBILE_PHONE_READER"] = 11] = "MOBILE_PHONE_READER";
    /** Simulated Stripe Reader S700, for tests without a device */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["SIMULATED_STRIPE_S700"] = 9] = "SIMULATED_STRIPE_S700";
    /** Simulated Stripe Reader S710, for tests without a device */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["SIMULATED_STRIPE_S710"] = 10] = "SIMULATED_STRIPE_S710";
    /** SIMULATED Wise POS E */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["SIMULATED_WISEPOS_E"] = 6] = "SIMULATED_WISEPOS_E";
    /** Stripe Reader M2 is a small, robust reader for use with mobile applications */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["STRIPE_M2"] = 2] = "STRIPE_M2";
    /** Stripe Reader S700 is a countertop smart reader for Stripe Terminal apps */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["STRIPE_S700"] = 7] = "STRIPE_S700";
    /** Stripe Reader S710 is the Stripe Reader S700 with a cellular connection as well */
    ThothPayProcessorStripeComTerminalStripeReaderModelSid[ThothPayProcessorStripeComTerminalStripeReaderModelSid["STRIPE_S710"] = 8] = "STRIPE_S710";
})(ThothPayProcessorStripeComTerminalStripeReaderModelSid || (exports.ThothPayProcessorStripeComTerminalStripeReaderModelSid = ThothPayProcessorStripeComTerminalStripeReaderModelSid = {}));
/** List of {@link ThothPayProcessorPayProcessorSid} supported terminal types. */
var ThothPayProcessorStripeComTerminalStripeTerminalTypeSid;
(function (ThothPayProcessorStripeComTerminalStripeTerminalTypeSid) {
    /** Terminals that work via Stripe javascript SDK */
    ThothPayProcessorStripeComTerminalStripeTerminalTypeSid[ThothPayProcessorStripeComTerminalStripeTerminalTypeSid["JS_SDK"] = 2] = "JS_SDK";
    /** Magtek USB */
    ThothPayProcessorStripeComTerminalStripeTerminalTypeSid[ThothPayProcessorStripeComTerminalStripeTerminalTypeSid["MAGTEK_USB"] = 1] = "MAGTEK_USB";
})(ThothPayProcessorStripeComTerminalStripeTerminalTypeSid || (exports.ThothPayProcessorStripeComTerminalStripeTerminalTypeSid = ThothPayProcessorStripeComTerminalStripeTerminalTypeSid = {}));
/** A list of payment gateways or processors. */
var ThothPayProcessorPayProcessorSid;
(function (ThothPayProcessorPayProcessorSid) {
    /** Payment gateway for `cybersource.com` */
    ThothPayProcessorPayProcessorSid[ThothPayProcessorPayProcessorSid["CYBER_SOURCE"] = 11] = "CYBER_SOURCE";
    /** Payment gateway for Direct Connect */
    ThothPayProcessorPayProcessorSid[ThothPayProcessorPayProcessorSid["DIRECT_CONNECT"] = 9] = "DIRECT_CONNECT";
    /** Payment gateway for Lucy */
    ThothPayProcessorPayProcessorSid[ThothPayProcessorPayProcessorSid["LUCY"] = 2] = "LUCY";
    /** Payment gateway for Netbanx */
    ThothPayProcessorPayProcessorSid[ThothPayProcessorPayProcessorSid["NETBANX"] = 1] = "NETBANX";
    /** Payment gateway for NMI */
    ThothPayProcessorPayProcessorSid[ThothPayProcessorPayProcessorSid["NMI"] = 6] = "NMI";
    /** Payment gateway for Nuvei */
    ThothPayProcessorPayProcessorSid[ThothPayProcessorPayProcessorSid["NUVEI"] = 12] = "NUVEI";
    /** Payment gateway for Paychoice */
    ThothPayProcessorPayProcessorSid[ThothPayProcessorPayProcessorSid["PAYCHOICE"] = 7] = "PAYCHOICE";
    /** Payment gateway for `stripe.com` */
    ThothPayProcessorPayProcessorSid[ThothPayProcessorPayProcessorSid["STRIPE_COM"] = 10] = "STRIPE_COM";
})(ThothPayProcessorPayProcessorSid || (exports.ThothPayProcessorPayProcessorSid = ThothPayProcessorPayProcessorSid = {}));
/** Payment actors (staff member, user or business owner). */
var RsPayActorSid;
(function (RsPayActorSid) {
    /** Business owner */
    RsPayActorSid[RsPayActorSid["BUSINESS"] = 3] = "BUSINESS";
    /** Staff member */
    RsPayActorSid[RsPayActorSid["STAFF"] = 1] = "STAFF";
    /** User */
    RsPayActorSid[RsPayActorSid["USER"] = 2] = "USER";
})(RsPayActorSid || (exports.RsPayActorSid = RsPayActorSid = {}));
/** Statuses of payment intents. */
var ThothPayProcessorStripeComPaymentIntentStatusSid;
(function (ThothPayProcessorStripeComPaymentIntentStatusSid) {
    /** You may cancel a Payment Intent at any point before it is processing or succeeded. This invalidates the */
    ThothPayProcessorStripeComPaymentIntentStatusSid[ThothPayProcessorStripeComPaymentIntentStatusSid["CANCELED"] = 7] = "CANCELED";
    /** Once required actions are handled, the Payment Intent moves to processing. While for some payment methods */
    ThothPayProcessorStripeComPaymentIntentStatusSid[ThothPayProcessorStripeComPaymentIntentStatusSid["PROCESSING"] = 4] = "PROCESSING";
    /** If the payment requires additional actions, such as authenticating with 3D Secure , the Payment Intent has a status */
    ThothPayProcessorStripeComPaymentIntentStatusSid[ThothPayProcessorStripeComPaymentIntentStatusSid["REQUIRES_ACTION"] = 3] = "REQUIRES_ACTION";
    /** Requires capture */
    ThothPayProcessorStripeComPaymentIntentStatusSid[ThothPayProcessorStripeComPaymentIntentStatusSid["REQUIRES_CAPTURE"] = 6] = "REQUIRES_CAPTURE";
    /** After the customer provides their payment information, the Payment Intent is ready to be confirmed */
    ThothPayProcessorStripeComPaymentIntentStatusSid[ThothPayProcessorStripeComPaymentIntentStatusSid["REQUIRES_CONFIRMATION"] = 2] = "REQUIRES_CONFIRMATION";
    /** When the Payment Intent is created, it has a status of `requires_payment_method` until a payment method is */
    ThothPayProcessorStripeComPaymentIntentStatusSid[ThothPayProcessorStripeComPaymentIntentStatusSid["REQUIRES_PAYMENT_METHOD"] = 1] = "REQUIRES_PAYMENT_METHOD";
    /** A Payment Intent with a status of succeeded means that the payment flow it is driving is complete */
    ThothPayProcessorStripeComPaymentIntentStatusSid[ThothPayProcessorStripeComPaymentIntentStatusSid["SUCCEEDED"] = 5] = "SUCCEEDED";
})(ThothPayProcessorStripeComPaymentIntentStatusSid || (exports.ThothPayProcessorStripeComPaymentIntentStatusSid = ThothPayProcessorStripeComPaymentIntentStatusSid = {}));
/** Possible ways to stop repeatable events. */
var RsRepeatEndSid;
(function (RsRepeatEndSid) {
    /** Stop after a certain number of repeats */
    RsRepeatEndSid[RsRepeatEndSid["COUNT"] = 2] = "COUNT";
    /** Stop after a certain date. Including this date */
    RsRepeatEndSid[RsRepeatEndSid["DATE"] = 3] = "DATE";
    /** Eternal appointments. Such appointments are scheduled for one year */
    RsRepeatEndSid[RsRepeatEndSid["ETERNAL"] = 1] = "ETERNAL";
})(RsRepeatEndSid || (exports.RsRepeatEndSid = RsRepeatEndSid = {}));
/** Relation type between two relatives. */
var RsFamilyRelationSid;
(function (RsFamilyRelationSid) {
    /** Care participant */
    RsFamilyRelationSid[RsFamilyRelationSid["CARE_PARTICIPANT"] = 12] = "CARE_PARTICIPANT";
    /** Care recipient */
    RsFamilyRelationSid[RsFamilyRelationSid["CARE_RECEIVER"] = 9] = "CARE_RECEIVER";
    /** Care provider */
    RsFamilyRelationSid[RsFamilyRelationSid["CAREGIVER"] = 8] = "CAREGIVER";
    /** Case load */
    RsFamilyRelationSid[RsFamilyRelationSid["CASE_LOAD"] = 16] = "CASE_LOAD";
    /** Case Manager */
    RsFamilyRelationSid[RsFamilyRelationSid["CASE_MANAGER"] = 15] = "CASE_MANAGER";
    /** Child of the parent */
    RsFamilyRelationSid[RsFamilyRelationSid["CHILD"] = 5] = "CHILD";
    /** Dependent */
    RsFamilyRelationSid[RsFamilyRelationSid["DEPENDENT"] = 10] = "DEPENDENT";
    /** Friend */
    RsFamilyRelationSid[RsFamilyRelationSid["FRIEND"] = 2] = "FRIEND";
    /** Guardian */
    RsFamilyRelationSid[RsFamilyRelationSid["GUARDIAN"] = 7] = "GUARDIAN";
    /** Not specified custom relationship */
    RsFamilyRelationSid[RsFamilyRelationSid["OTHER"] = 6] = "OTHER";
    /** Parent of the child */
    RsFamilyRelationSid[RsFamilyRelationSid["PARENT"] = 3] = "PARENT";
    /** Sibling. A brother or sister */
    RsFamilyRelationSid[RsFamilyRelationSid["SIBLING"] = 4] = "SIBLING";
    /** Spouse. A husband or wife */
    RsFamilyRelationSid[RsFamilyRelationSid["SPOUSE"] = 1] = "SPOUSE";
    /** Student */
    RsFamilyRelationSid[RsFamilyRelationSid["STUDENT"] = 14] = "STUDENT";
    /** Teacher */
    RsFamilyRelationSid[RsFamilyRelationSid["TEACHER"] = 13] = "TEACHER";
    /** Therapist */
    RsFamilyRelationSid[RsFamilyRelationSid["THERAPIST"] = 11] = "THERAPIST";
})(RsFamilyRelationSid || (exports.RsFamilyRelationSid = RsFamilyRelationSid = {}));
/** Class/Event booking process sid class. */
var WlBookProcessProcessSpaSid;
(function (WlBookProcessProcessSpaSid) {
    /** Step "Class details" */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["DETAIL"] = 10] = "DETAIL";
    /** Step "Documents" */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["DOCUMENT"] = 8] = "DOCUMENT";
    /** Step "Frequency" */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["FREQUENCY"] = 9] = "FREQUENCY";
    /** Information about the class */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["INFO"] = 2] = "INFO";
    /** Installment selection */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["INSTALLMENT"] = 4] = "INSTALLMENT";
    /** Sign in, Sign up, fill in all necessary account data */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["PASSPORT"] = 1] = "PASSPORT";
    /** Card data and the booking confirmation */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["PAYMENT"] = 5] = "PAYMENT";
    /** Quizzes attached to the class */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["QUIZ"] = 7] = "QUIZ";
    /** Booking for */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["RELATION"] = 12] = "RELATION";
    /** Selection of assets */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["RESOURCE"] = 6] = "RESOURCE";
    /** Session selection step for a session event */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["SESSION"] = 11] = "SESSION";
    /** A list of possible Purchase Options to be bought */
    WlBookProcessProcessSpaSid[WlBookProcessProcessSpaSid["STORE"] = 3] = "STORE";
})(WlBookProcessProcessSpaSid || (exports.WlBookProcessProcessSpaSid = WlBookProcessProcessSpaSid = {}));
/** List of possible modes to require amount while booking a class. */
var WlClassesRequirePaySid;
(function (WlClassesRequirePaySid) {
    /** Clients can pay online or pay when they visit */
    WlClassesRequirePaySid[WlClassesRequirePaySid["ADVANCE"] = 3] = "ADVANCE";
    /** Client should leave a deposit before booking an event */
    WlClassesRequirePaySid[WlClassesRequirePaySid["DEPOSIT"] = 4] = "DEPOSIT";
    /** Client must purchase online */
    WlClassesRequirePaySid[WlClassesRequirePaySid["ONLINE"] = 1] = "ONLINE";
    /** Clients can only pay when they visit. Online payment is not available */
    WlClassesRequirePaySid[WlClassesRequirePaySid["VISIT"] = 2] = "VISIT";
})(WlClassesRequirePaySid || (exports.WlClassesRequirePaySid = WlClassesRequirePaySid = {}));
/** A list of bookable types. */
var WlServiceBookableSid;
(function (WlServiceBookableSid) {
    /** All users can book */
    WlServiceBookableSid[WlServiceBookableSid["ALL"] = 1] = "ALL";
    /** Only special client groups can book */
    WlServiceBookableSid[WlServiceBookableSid["CUSTOM"] = 3] = "CUSTOM";
    /** Nobody can book */
    WlServiceBookableSid[WlServiceBookableSid["NONE"] = 2] = "NONE";
})(WlServiceBookableSid || (exports.WlServiceBookableSid = WlServiceBookableSid = {}));
/** Places a staff note shown for a class session can come from. */
var WlClassesStaffNoteStaffNoteLayerEnum;
(function (WlClassesStaffNoteStaffNoteLayerEnum) {
    /** The default note of the class, shown by every session of the class that has no other note */
    WlClassesStaffNoteStaffNoteLayerEnum[WlClassesStaffNoteStaffNoteLayerEnum["CLASS_DEFAULT"] = 4] = "CLASS_DEFAULT";
    /** There is no note to show */
    WlClassesStaffNoteStaffNoteLayerEnum[WlClassesStaffNoteStaffNoteLayerEnum["NONE"] = 1] = "NONE";
    /** The note of the schedule of the session, shown by every session of the schedule that has no note of its own */
    WlClassesStaffNoteStaffNoteLayerEnum[WlClassesStaffNoteStaffNoteLayerEnum["SCHEDULE"] = 3] = "SCHEDULE";
    /** The note of the session itself, even an empty one */
    WlClassesStaffNoteStaffNoteLayerEnum[WlClassesStaffNoteStaffNoteLayerEnum["SESSION"] = 2] = "SESSION";
})(WlClassesStaffNoteStaffNoteLayerEnum || (exports.WlClassesStaffNoteStaffNoteLayerEnum = WlClassesStaffNoteStaffNoteLayerEnum = {}));
/** List of resource categories. */
var WlResourceResourceCategoryEnum;
(function (WlResourceResourceCategoryEnum) {
    /** Asset resource category */
    WlResourceResourceCategoryEnum[WlResourceResourceCategoryEnum["ASSET"] = 1] = "ASSET";
    /** Off-site location resource category */
    WlResourceResourceCategoryEnum[WlResourceResourceCategoryEnum["LOCATION"] = 2] = "LOCATION";
})(WlResourceResourceCategoryEnum || (exports.WlResourceResourceCategoryEnum = WlResourceResourceCategoryEnum = {}));
/** Reasons why the client can't book this class. */
var WlScheduleClassViewDenyReasonSid;
(function (WlScheduleClassViewDenyReasonSid) {
    /** User is trying to book on behalf of another client, but does not have permission to do so */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["ACCESS_DENIED"] = 1] = "ACCESS_DENIED";
    /** Manual restriction to book business, location or a certain class */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["ACCESS_LIMITED"] = 2] = "ACCESS_LIMITED";
    /** The business can not take one more client because of business subscription limitations */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["ACCOUNT_LIMIT"] = 3] = "ACCOUNT_LIMIT";
    /** Class is not available for certain age */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["AGE_RESTRICTION"] = 4] = "AGE_RESTRICTION";
    /** Liability Release needs to be agreed */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["AGREE_NX"] = 5] = "AGREE_NX";
    /** Client has unpaid fees */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["BALANCE_NEGATIVE"] = 22] = "BALANCE_NEGATIVE";
    /** It's too early to book a class */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["BOOK_EARLY"] = 7] = "BOOK_EARLY";
    /** It's too late to book a class */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["BOOK_LATE"] = 8] = "BOOK_LATE";
    /** User's visit overlaps with another visit */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["BOOK_OVERLAP"] = 25] = "BOOK_OVERLAP";
    /** User's pricing options do not allow booking another visit within a certain period because of pricing option limitations */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["BOOK_RESTRICT"] = 9] = "BOOK_RESTRICT";
    /** Client is already booked for this session */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["BOOKED_ALREADY"] = 6] = "BOOKED_ALREADY";
    /** Business is inactive */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["BUSINESS_INACTIVE"] = 10] = "BUSINESS_INACTIVE";
    /** Class is canceled */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["CLASS_CANCELED"] = 11] = "CLASS_CANCELED";
    /** Class is finished */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["CLASS_FINISHED"] = 26] = "CLASS_FINISHED";
    /** Class is full */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["CLASS_FULL"] = 14] = "CLASS_FULL";
    /** Class does not exist anymore */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["CLASS_NOT_AVAILABLE_ANYMORE"] = 15] = "CLASS_NOT_AVAILABLE_ANYMORE";
    /** Client is flagged at location */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["CLIENT_FLAGGED"] = 12] = "CLIENT_FLAGGED";
    /** Credit card is required for booking services */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["CREDIT_CARD_REQUIRE"] = 13] = "CREDIT_CARD_REQUIRE";
    /** Business is closed */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["HOLIDAY"] = 16] = "HOLIDAY";
    /** Login is required */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["LOGIN_REQUIRED"] = 17] = "LOGIN_REQUIRED";
    /** Online booking is disabled for the class */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["NOT_BOOKABLE"] = 18] = "NOT_BOOKABLE";
    /** Online booking is disabled for this type of client */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["NOT_BOOKABLE_BY_TYPE"] = 24] = "NOT_BOOKABLE_BY_TYPE";
    /** Required personal details missing */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["USER_INFO_MISSING"] = 19] = "USER_INFO_MISSING";
    /** Visit to another class is required first */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["VISIT_BEFORE"] = 20] = "VISIT_BEFORE";
    /** The wait list is full */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["WAIT_LIST_LIMIT_MAX"] = 21] = "WAIT_LIST_LIMIT_MAX";
    /** Client has unsigned waiver */
    WlScheduleClassViewDenyReasonSid[WlScheduleClassViewDenyReasonSid["WAIVER_NX"] = 23] = "WAIVER_NX";
})(WlScheduleClassViewDenyReasonSid || (exports.WlScheduleClassViewDenyReasonSid = WlScheduleClassViewDenyReasonSid = {}));
/** A list of types of visit note. */
var WlVisitNoteSidNoteSid;
(function (WlVisitNoteSidNoteSid) {
    /** The usual quick accompanying note for the customer visit */
    WlVisitNoteSidNoteSid[WlVisitNoteSidNoteSid["QUICK"] = 2] = "QUICK";
    /** Accompanying medical note for the customer visit */
    WlVisitNoteSidNoteSid[WlVisitNoteSidNoteSid["SOAP"] = 1] = "SOAP";
})(WlVisitNoteSidNoteSid || (exports.WlVisitNoteSidNoteSid = WlVisitNoteSidNoteSid = {}));
/** List of possible value of virtual integrations. */
var WlVirtualVirtualProviderSid;
(function (WlVirtualVirtualProviderSid) {
    /** The service is delivered in person */
    WlVirtualVirtualProviderSid[WlVirtualVirtualProviderSid["IN_PERSON"] = 4] = "IN_PERSON";
    /** Virtual integration non implemented */
    WlVirtualVirtualProviderSid[WlVirtualVirtualProviderSid["NON_INTEGRATED"] = 2] = "NON_INTEGRATED";
    /** Staff call the client at the number given at booking */
    WlVirtualVirtualProviderSid[WlVirtualVirtualProviderSid["PHONE_CALL"] = 3] = "PHONE_CALL";
    /** Virtual Zoom service integration */
    WlVirtualVirtualProviderSid[WlVirtualVirtualProviderSid["ZOOM"] = 1] = "ZOOM";
})(WlVirtualVirtualProviderSid || (exports.WlVirtualVirtualProviderSid = WlVirtualVirtualProviderSid = {}));
/** Time intervals on schedule for cells. */
var WlScheduleDesignIntervalSid;
(function (WlScheduleDesignIntervalSid) {
    /** 10 minutes */
    WlScheduleDesignIntervalSid[WlScheduleDesignIntervalSid["TIME10"] = 10] = "TIME10";
    /** 15 minutes */
    WlScheduleDesignIntervalSid[WlScheduleDesignIntervalSid["TIME15"] = 15] = "TIME15";
    /** 30 minutes */
    WlScheduleDesignIntervalSid[WlScheduleDesignIntervalSid["TIME30"] = 30] = "TIME30";
})(WlScheduleDesignIntervalSid || (exports.WlScheduleDesignIntervalSid = WlScheduleDesignIntervalSid = {}));
/** Height of cells on schedule. */
var WlScheduleDesignCellSid;
(function (WlScheduleDesignCellSid) {
    /** Large height */
    WlScheduleDesignCellSid[WlScheduleDesignCellSid["LARGE"] = 40] = "LARGE";
    /** Medium height */
    WlScheduleDesignCellSid[WlScheduleDesignCellSid["MEDIUM"] = 25] = "MEDIUM";
    /** Small height */
    WlScheduleDesignCellSid[WlScheduleDesignCellSid["SMALL"] = 15] = "SMALL";
})(WlScheduleDesignCellSid || (exports.WlScheduleDesignCellSid = WlScheduleDesignCellSid = {}));
/** Appointment display option. */
var WlScheduleDesignOptionSid;
(function (WlScheduleDesignOptionSid) {
    /** Appointment name in header */
    WlScheduleDesignOptionSid[WlScheduleDesignOptionSid["APPOINTMENT_NAME"] = 1] = "APPOINTMENT_NAME";
    /** Client name in header */
    WlScheduleDesignOptionSid[WlScheduleDesignOptionSid["CLIENT_NAME"] = 3] = "CLIENT_NAME";
    /** Staff name in header */
    WlScheduleDesignOptionSid[WlScheduleDesignOptionSid["STAFF_NAME"] = 2] = "STAFF_NAME";
})(WlScheduleDesignOptionSid || (exports.WlScheduleDesignOptionSid = WlScheduleDesignOptionSid = {}));
/** Start day of the week on the schedule. */
var WlScheduleDesignWeekDaySid;
(function (WlScheduleDesignWeekDaySid) {
    /** Current day */
    WlScheduleDesignWeekDaySid[WlScheduleDesignWeekDaySid["CURRENT_DAY"] = 8] = "CURRENT_DAY";
    /** Friday */
    WlScheduleDesignWeekDaySid[WlScheduleDesignWeekDaySid["FRIDAY"] = 5] = "FRIDAY";
    /** Monday */
    WlScheduleDesignWeekDaySid[WlScheduleDesignWeekDaySid["MONDAY"] = 1] = "MONDAY";
    /** Saturday */
    WlScheduleDesignWeekDaySid[WlScheduleDesignWeekDaySid["SATURDAY"] = 6] = "SATURDAY";
    /** Sunday */
    WlScheduleDesignWeekDaySid[WlScheduleDesignWeekDaySid["SUNDAY"] = 7] = "SUNDAY";
    /** Thursday */
    WlScheduleDesignWeekDaySid[WlScheduleDesignWeekDaySid["THURSDAY"] = 4] = "THURSDAY";
    /** Tuesday */
    WlScheduleDesignWeekDaySid[WlScheduleDesignWeekDaySid["TUESDAY"] = 2] = "TUESDAY";
    /** Wednesday */
    WlScheduleDesignWeekDaySid[WlScheduleDesignWeekDaySid["WEDNESDAY"] = 3] = "WEDNESDAY";
})(WlScheduleDesignWeekDaySid || (exports.WlScheduleDesignWeekDaySid = WlScheduleDesignWeekDaySid = {}));
/** A list of client type IDs. */
var WlLoginTypeClientTypeSid;
(function (WlLoginTypeClientTypeSid) {
    /** Record contains type of member */
    WlLoginTypeClientTypeSid[WlLoginTypeClientTypeSid["MEMBER"] = 3] = "MEMBER";
    /** Record is {@link WlLoginTypeSystemSid} */
    WlLoginTypeClientTypeSid[WlLoginTypeClientTypeSid["NOTHING"] = 1] = "NOTHING";
    /** Record contains type of client */
    WlLoginTypeClientTypeSid[WlLoginTypeClientTypeSid["PASSHOLDER"] = 2] = "PASSHOLDER";
})(WlLoginTypeClientTypeSid || (exports.WlLoginTypeClientTypeSid = WlLoginTypeClientTypeSid = {}));
/** System default client/member types. */
var WlLoginTypeSystemSid;
(function (WlLoginTypeSystemSid) {
    /** Active client or member */
    WlLoginTypeSystemSid[WlLoginTypeSystemSid["ACTIVE"] = 1] = "ACTIVE";
    /** Inactive client or member */
    WlLoginTypeSystemSid[WlLoginTypeSystemSid["INACTIVE"] = 2] = "INACTIVE";
    /** Newcomer, who has not bought anything that can make him a regular client of the business */
    WlLoginTypeSystemSid[WlLoginTypeSystemSid["PROSPECT"] = 3] = "PROSPECT";
})(WlLoginTypeSystemSid || (exports.WlLoginTypeSystemSid = WlLoginTypeSystemSid = {}));
/** Payment transaction statuses. */
var ThothWlPayTransactionStatusPayTransactionStatusSid;
(function (ThothWlPayTransactionStatusPayTransactionStatusSid) {
    /** The authorization or store transaction is being performed now */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["AUTHORIZE_ACTIVE"] = 8] = "AUTHORIZE_ACTIVE";
    /** Authorization or store transaction is completed with errors */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["AUTHORIZE_ERROR"] = 10] = "AUTHORIZE_ERROR";
    /** Authorization or store transaction is completed successfully */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["AUTHORIZE_OK"] = 9] = "AUTHORIZE_OK";
    /** The transaction is being performed now */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["PURCHASE_ACTIVE"] = 1] = "PURCHASE_ACTIVE";
    /** Transaction is completed with errors */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["PURCHASE_ERROR"] = 3] = "PURCHASE_ERROR";
    /** Transaction is completed successfully, but the purchase wasn't finished (failed by a temporary error) */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["PURCHASE_FAILED"] = 15] = "PURCHASE_FAILED";
    /** Transaction is completed successfully */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["PURCHASE_OK"] = 2] = "PURCHASE_OK";
    /** Transaction is completed successfully, but should be hidden from reports */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["PURCHASE_OK_HIDDEN"] = 14] = "PURCHASE_OK_HIDDEN";
    /** We are waiting when financial institution (e.g. bank) will process our transaction. For example, cheques or bank */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["PURCHASE_WAIT"] = 11] = "PURCHASE_WAIT";
    /** Transaction is being refunded now, and previous status was successful payment */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["REFUND_ACTIVE"] = 5] = "REFUND_ACTIVE";
    /** Transaction is being refunded now */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["REFUND_ACTIVE_WAIT"] = 13] = "REFUND_ACTIVE_WAIT";
    /** Refund operation has failed */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["REFUND_ERROR"] = 6] = "REFUND_ERROR";
    /** Transaction was refunded fully */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["REFUND_FULL"] = 4] = "REFUND_FULL";
    /** Transaction was refunded partially */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["REFUND_PARTIAL"] = 7] = "REFUND_PARTIAL";
    /** Transaction was refunded fully and purchase has been cancelled */
    ThothWlPayTransactionStatusPayTransactionStatusSid[ThothWlPayTransactionStatusPayTransactionStatusSid["VOID"] = 12] = "VOID";
})(ThothWlPayTransactionStatusPayTransactionStatusSid || (exports.ThothWlPayTransactionStatusPayTransactionStatusSid = ThothWlPayTransactionStatusPayTransactionStatusSid = {}));
/** List of point of redemptions. */
var WlLoginCouponPointOfRedemptionSid;
(function (WlLoginCouponPointOfRedemptionSid) {
    /** If gift card got redeemed at the client's profile */
    WlLoginCouponPointOfRedemptionSid[WlLoginCouponPointOfRedemptionSid["CLIENT_PROFILE"] = 1] = "CLIENT_PROFILE";
    /** If gift card got redeemed at the online store in the staff’s backend, Client Web App, Achieve App, or Elevate App */
    WlLoginCouponPointOfRedemptionSid[WlLoginCouponPointOfRedemptionSid["ONLINE_STORE"] = 2] = "ONLINE_STORE";
})(WlLoginCouponPointOfRedemptionSid || (exports.WlLoginCouponPointOfRedemptionSid = WlLoginCouponPointOfRedemptionSid = {}));
/** Redemption status of the gift card. */
var WlReportFilterGiftCardRedemptionCouponStatusSid;
(function (WlReportFilterGiftCardRedemptionCouponStatusSid) {
    /** Redemption date is null and is not active */
    WlReportFilterGiftCardRedemptionCouponStatusSid[WlReportFilterGiftCardRedemptionCouponStatusSid["DEACTIVATED"] = 3] = "DEACTIVATED";
    /** Redemption date is null and end date is before today */
    WlReportFilterGiftCardRedemptionCouponStatusSid[WlReportFilterGiftCardRedemptionCouponStatusSid["EXPIRED"] = 4] = "EXPIRED";
    /** Redemption date is null and end date is today or after */
    WlReportFilterGiftCardRedemptionCouponStatusSid[WlReportFilterGiftCardRedemptionCouponStatusSid["NOT_REDEEMED"] = 5] = "NOT_REDEEMED";
    /** Redemption date is not null */
    WlReportFilterGiftCardRedemptionCouponStatusSid[WlReportFilterGiftCardRedemptionCouponStatusSid["REDEEMED"] = 1] = "REDEEMED";
})(WlReportFilterGiftCardRedemptionCouponStatusSid || (exports.WlReportFilterGiftCardRedemptionCouponStatusSid = WlReportFilterGiftCardRedemptionCouponStatusSid = {}));
/** List of possible types of Gift Cards. */
var WlCouponTypeSid;
(function (WlCouponTypeSid) {
    /** Amount Gift Card */
    WlCouponTypeSid[WlCouponTypeSid["AMOUNT"] = 2] = "AMOUNT";
    /** Product Gift Card */
    WlCouponTypeSid[WlCouponTypeSid["COMPONENT"] = 1] = "COMPONENT";
    /** Quick Gift Card */
    WlCouponTypeSid[WlCouponTypeSid["QUICK"] = 3] = "QUICK";
})(WlCouponTypeSid || (exports.WlCouponTypeSid = WlCouponTypeSid = {}));
/** List of progress log fields. */
var WlMemberProgressFieldProgressFieldSid;
(function (WlMemberProgressFieldProgressFieldSid) {
    /** Abdomen field */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["ABDOMEN"] = 6] = "ABDOMEN";
    /** Arms field */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["ARMS"] = 3] = "ARMS";
    /** Blood pressure field */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["BLOOD_PRESSURE"] = 2] = "BLOOD_PRESSURE";
    /** Body fat field */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["BODY_FAT"] = 11] = "BODY_FAT";
    /** Bust field */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["BUST"] = 4] = "BUST";
    /** Height of the client */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["HEIGHT"] = 9] = "HEIGHT";
    /** Client hips size */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["HIPS"] = 7] = "HIPS";
    /** Long term goals */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["LONG_TERM_GOALS"] = 14] = "LONG_TERM_GOALS";
    /** Pre workout heart rate */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["PRE_WORKOUT_HEART_RATE"] = 1] = "PRE_WORKOUT_HEART_RATE";
    /** Progress picture */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["PROGRESS_PICTURE"] = 12] = "PROGRESS_PICTURE";
    /** Short term goals */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["SHORT_TERM_GOALS"] = 13] = "SHORT_TERM_GOALS";
    /** THIGHS */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["THIGHS"] = 8] = "THIGHS";
    /** Waist */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["WAIST"] = 5] = "WAIST";
    /** Client weight */
    WlMemberProgressFieldProgressFieldSid[WlMemberProgressFieldProgressFieldSid["WEIGHT"] = 10] = "WEIGHT";
})(WlMemberProgressFieldProgressFieldSid || (exports.WlMemberProgressFieldProgressFieldSid = WlMemberProgressFieldProgressFieldSid = {}));
/** Possible measurement units of the progress fields values. */
var WlMemberProgressFieldMeasurementSid;
(function (WlMemberProgressFieldMeasurementSid) {
    /** Value in beats per minutes */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["BEATS_PER_MINUTE"] = 7] = "BEATS_PER_MINUTE";
    /** Value in centimeters */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["CENTIMETRES"] = 1] = "CENTIMETRES";
    /** Value in feet */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["FEET"] = 3] = "FEET";
    /** Value in feet and inches */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["FEET_AND_INCHES"] = 11] = "FEET_AND_INCHES";
    /** Value in grams */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["GRAMS"] = 9] = "GRAMS";
    /** Value in inches */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["INCHES"] = 4] = "INCHES";
    /** Value in kilograms */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["KILOGRAMS"] = 5] = "KILOGRAMS";
    /** Value in metres */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["METRES"] = 2] = "METRES";
    /** Value in metres and centimetres */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["METRES_AND_CENTIMETRES"] = 12] = "METRES_AND_CENTIMETRES";
    /** Value in mmHG */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["MMHG"] = 8] = "MMHG";
    /** Value in percentages */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["PERCENTAGES"] = 10] = "PERCENTAGES";
    /** Value in pounds */
    WlMemberProgressFieldMeasurementSid[WlMemberProgressFieldMeasurementSid["POUNDS"] = 6] = "POUNDS";
})(WlMemberProgressFieldMeasurementSid || (exports.WlMemberProgressFieldMeasurementSid = WlMemberProgressFieldMeasurementSid = {}));
/** Possible types of the progress fields values. */
var WlMemberProgressFieldTypeSid;
(function (WlMemberProgressFieldTypeSid) {
    /** Value is decimal */
    WlMemberProgressFieldTypeSid[WlMemberProgressFieldTypeSid["DECIMAL"] = 2] = "DECIMAL";
    /** Value is image */
    WlMemberProgressFieldTypeSid[WlMemberProgressFieldTypeSid["IMAGE"] = 5] = "IMAGE";
    /** Value is percentage */
    WlMemberProgressFieldTypeSid[WlMemberProgressFieldTypeSid["PERCENTAGE"] = 3] = "PERCENTAGE";
    /** Value is string */
    WlMemberProgressFieldTypeSid[WlMemberProgressFieldTypeSid["STRING"] = 4] = "STRING";
    /** Value is whole number */
    WlMemberProgressFieldTypeSid[WlMemberProgressFieldTypeSid["WHOLE_NUMBER"] = 1] = "WHOLE_NUMBER";
})(WlMemberProgressFieldTypeSid || (exports.WlMemberProgressFieldTypeSid = WlMemberProgressFieldTypeSid = {}));
/** List of response statuses. */
var CoreQuizResponseResponseStatusSid;
(function (CoreQuizResponseResponseStatusSid) {
    /** Response is active */
    CoreQuizResponseResponseStatusSid[CoreQuizResponseResponseStatusSid["ACTIVE"] = 1] = "ACTIVE";
    /** Response is active and has amendments */
    CoreQuizResponseResponseStatusSid[CoreQuizResponseResponseStatusSid["ACTIVE_AMEND"] = 5] = "ACTIVE_AMEND";
    /** Response in draft mode */
    CoreQuizResponseResponseStatusSid[CoreQuizResponseResponseStatusSid["DRAFT"] = 2] = "DRAFT";
    /** Response in inactive */
    CoreQuizResponseResponseStatusSid[CoreQuizResponseResponseStatusSid["INACTIVE"] = 3] = "INACTIVE";
    /** Response in inactive and in draft mode */
    CoreQuizResponseResponseStatusSid[CoreQuizResponseResponseStatusSid["INACTIVE_DRAFT"] = 4] = "INACTIVE_DRAFT";
})(CoreQuizResponseResponseStatusSid || (exports.CoreQuizResponseResponseStatusSid = CoreQuizResponseResponseStatusSid = {}));
/** List of sensor types. */
var WlProfileSensorSensorTypesSid;
(function (WlProfileSensorSensorTypesSid) {
    /** Heart rate sensor */
    WlProfileSensorSensorTypesSid[WlProfileSensorSensorTypesSid["HEART_RATE"] = 1] = "HEART_RATE";
})(WlProfileSensorSensorTypesSid || (exports.WlProfileSensorSensorTypesSid = WlProfileSensorSensorTypesSid = {}));
/** List foreign sites that can pay for visits. */
var WlVisitPassProspectSid;
(function (WlVisitPassProspectSid) {
    /** Class Pass */
    WlVisitPassProspectSid[WlVisitPassProspectSid["CLASSPASS"] = 1] = "CLASSPASS";
    /** `FitCircle` */
    WlVisitPassProspectSid[WlVisitPassProspectSid["FITCIRCLE"] = 4] = "FITCIRCLE";
    /** `FitPassport Discovery Pass` */
    WlVisitPassProspectSid[WlVisitPassProspectSid["FITPASSPORT"] = 3] = "FITPASSPORT";
    /** Gym Pass */
    WlVisitPassProspectSid[WlVisitPassProspectSid["GYMPASS"] = 2] = "GYMPASS";
})(WlVisitPassProspectSid || (exports.WlVisitPassProspectSid = WlVisitPassProspectSid = {}));
/** List of sale categories on the store page. */
var RsSaleSid;
(function (RsSaleSid) {
    /** Single appointment reservation */
    RsSaleSid[RsSaleSid["APPOINTMENT"] = 8] = "APPOINTMENT";
    /** Single appointment deposit reservation */
    RsSaleSid[RsSaleSid["APPOINTMENT_DEPOSIT"] = 11] = "APPOINTMENT_DEPOSIT";
    /** Tips for the appointment */
    RsSaleSid[RsSaleSid["APPOINTMENT_TIP"] = 12] = "APPOINTMENT_TIP";
    /** Single class visit */
    RsSaleSid[RsSaleSid["CLASS_PERIOD"] = 6] = "CLASS_PERIOD";
    /** Gift card */
    RsSaleSid[RsSaleSid["COUPON"] = 7] = "COUPON";
    /** Enrollments. Classes where flag event is `true` */
    RsSaleSid[RsSaleSid["ENROLLMENT"] = 3] = "ENROLLMENT";
    /** Promotions with program {@link RsProgramSid} */
    RsSaleSid[RsSaleSid["PACKAGE"] = 5] = "PACKAGE";
    /** Products: water, t-shirts, etc */
    RsSaleSid[RsSaleSid["PRODUCT"] = 4] = "PRODUCT";
    /** Promotions with program category {@link RsProgramCategorySid} and {@link RsProgramCategorySid} */
    RsSaleSid[RsSaleSid["PROMOTION_CLASS"] = 1] = "PROMOTION_CLASS";
    /** Promotions with program category {@link RsProgramCategorySid} */
    RsSaleSid[RsSaleSid["PROMOTION_RESOURCE"] = 9] = "PROMOTION_RESOURCE";
    /** Promotions with program category {@link RsProgramCategorySid} and {@link RsProgramCategorySid} */
    RsSaleSid[RsSaleSid["PROMOTION_SERVICE"] = 2] = "PROMOTION_SERVICE";
    /** Promotions with program category {@link RsProgramCategorySid} */
    RsSaleSid[RsSaleSid["PROMOTION_VIDEO"] = 13] = "PROMOTION_VIDEO";
    /** Products: water, t-shirts, etc. That is available for quick buy */
    RsSaleSid[RsSaleSid["QUICK_BUY"] = 10] = "QUICK_BUY";
    /** Ticket for a ticketed event */
    RsSaleSid[RsSaleSid["TICKET"] = 16] = "TICKET";
    /** Tuition */
    RsSaleSid[RsSaleSid["TUITION"] = 14] = "TUITION";
    /** Tuition fees */
    RsSaleSid[RsSaleSid["TUITION_FEE"] = 15] = "TUITION_FEE";
})(RsSaleSid || (exports.RsSaleSid = RsSaleSid = {}));
/** Coupon date start rule. */
var WlCouponEditActivationSid;
(function (WlCouponEditActivationSid) {
    /** Number of a day of the month or of the week */
    WlCouponEditActivationSid[WlCouponEditActivationSid["DAY"] = 7] = "DAY";
    /** Custom date */
    WlCouponEditActivationSid[WlCouponEditActivationSid["FIXED"] = 3] = "FIXED";
    /** Date of the sale */
    WlCouponEditActivationSid[WlCouponEditActivationSid["SALE"] = 1] = "SALE";
})(WlCouponEditActivationSid || (exports.WlCouponEditActivationSid = WlCouponEditActivationSid = {}));
/** Class to process string identifiers for duration types */
var WlCouponEditDurationTypeSid;
(function (WlCouponEditDurationTypeSid) {
    /** Specific date. Example, 2013-12-24 */
    WlCouponEditDurationTypeSid[WlCouponEditDurationTypeSid["DATE"] = 2] = "DATE";
    /** No ending date */
    WlCouponEditDurationTypeSid[WlCouponEditDurationTypeSid["ETERNAL"] = 3] = "ETERNAL";
    /** Examples: 12 days, 2 months, 2 hours etc */
    WlCouponEditDurationTypeSid[WlCouponEditDurationTypeSid["PERIOD"] = 1] = "PERIOD";
})(WlCouponEditDurationTypeSid || (exports.WlCouponEditDurationTypeSid = WlCouponEditDurationTypeSid = {}));
/** Guest Pass reset type. */
var WlPromotionGuestPassGuestPassResetTypeSid;
(function (WlPromotionGuestPassGuestPassResetTypeSid) {
    /** Limits reset on promotion billing day */
    WlPromotionGuestPassGuestPassResetTypeSid[WlPromotionGuestPassGuestPassResetTypeSid["BILLING"] = 1] = "BILLING";
    /** Limits reset on promotion renewal day */
    WlPromotionGuestPassGuestPassResetTypeSid[WlPromotionGuestPassGuestPassResetTypeSid["RENEWAL"] = 2] = "RENEWAL";
})(WlPromotionGuestPassGuestPassResetTypeSid || (exports.WlPromotionGuestPassGuestPassResetTypeSid = WlPromotionGuestPassGuestPassResetTypeSid = {}));
/** List of image types. */
var CoreDriveDriveTypeSid;
(function (CoreDriveDriveTypeSid) {
    /** Bmp image */
    CoreDriveDriveTypeSid[CoreDriveDriveTypeSid["BMP"] = 4] = "BMP";
    /** Gif image */
    CoreDriveDriveTypeSid[CoreDriveDriveTypeSid["GIF"] = 1] = "GIF";
    /** Jpeg image */
    CoreDriveDriveTypeSid[CoreDriveDriveTypeSid["JPEG"] = 2] = "JPEG";
    /** Png image */
    CoreDriveDriveTypeSid[CoreDriveDriveTypeSid["PNG"] = 3] = "PNG";
    /** Svg image */
    CoreDriveDriveTypeSid[CoreDriveDriveTypeSid["SVG"] = 5] = "SVG";
})(CoreDriveDriveTypeSid || (exports.CoreDriveDriveTypeSid = CoreDriveDriveTypeSid = {}));
/** A list of Purchase Option view types. */
var WlCatalogPurchaseOptionViewSid;
(function (WlCatalogPurchaseOptionViewSid) {
    /** A single appointment reservation */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["APPOINTMENT"] = 1] = "APPOINTMENT";
    /** A single class reservation */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["CLASS_PERIOD"] = 2] = "CLASS_PERIOD";
    /** A gift card */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["COUPON"] = 3] = "COUPON";
    /** Enrollments. Classes where flag event is `true` */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["ENROLLMENT"] = 4] = "ENROLLMENT";
    /** Promotions with programs: */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["MEMBERSHIP"] = 8] = "MEMBERSHIP";
    /** Promotions with program {@link RsProgramSid} */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["PACKAGE"] = 5] = "PACKAGE";
    /** Products (such as water, t-shirts, etc.) */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["PRODUCT"] = 6] = "PRODUCT";
    /** Session passes */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["PROMOTION"] = 7] = "PROMOTION";
    /** Products available for quick buy */
    WlCatalogPurchaseOptionViewSid[WlCatalogPurchaseOptionViewSid["QUICK_BUY"] = 9] = "QUICK_BUY";
})(WlCatalogPurchaseOptionViewSid || (exports.WlCatalogPurchaseOptionViewSid = WlCatalogPurchaseOptionViewSid = {}));
/** List of Setup -> Store configuration -> Categories and Layout sort options. */
var WlShopCategoryShopCategorySortSid;
(function (WlShopCategoryShopCategorySortSid) {
    /** Custom sort */
    WlShopCategoryShopCategorySortSid[WlShopCategoryShopCategorySortSid["CUSTOM"] = 2] = "CUSTOM";
    /** Sort by date */
    WlShopCategoryShopCategorySortSid[WlShopCategoryShopCategorySortSid["DATE"] = 3] = "DATE";
    /** Sort by price */
    WlShopCategoryShopCategorySortSid[WlShopCategoryShopCategorySortSid["PRICE"] = 4] = "PRICE";
    /** Sort by name/title */
    WlShopCategoryShopCategorySortSid[WlShopCategoryShopCategorySortSid["NAME"] = 1] = "NAME";
})(WlShopCategoryShopCategorySortSid || (exports.WlShopCategoryShopCategorySortSid = WlShopCategoryShopCategorySortSid = {}));
/** Action that a client or staff performs with terms and conditions of cart items. */
var WlCatalogTermsTermsActionSid;
(function (WlCatalogTermsTermsActionSid) {
    /** Terms and conditions are accepted */
    WlCatalogTermsTermsActionSid[WlCatalogTermsTermsActionSid["AGREE"] = 1] = "AGREE";
    /** Terms and conditions are declined, so items are removed from the cart */
    WlCatalogTermsTermsActionSid[WlCatalogTermsTermsActionSid["DECLINE"] = 2] = "DECLINE";
    /** Terms and conditions are skipped by staff in the point of sale */
    WlCatalogTermsTermsActionSid[WlCatalogTermsTermsActionSid["SKIP"] = 3] = "SKIP";
})(WlCatalogTermsTermsActionSid || (exports.WlCatalogTermsTermsActionSid = WlCatalogTermsTermsActionSid = {}));
/** List of quick purchase item types. */
var WlCatalogQuickPurchaseTypeSid;
(function (WlCatalogQuickPurchaseTypeSid) {
    /** Classes */
    WlCatalogQuickPurchaseTypeSid[WlCatalogQuickPurchaseTypeSid["CLASSES"] = 224] = "CLASSES";
    /** Resource */
    WlCatalogQuickPurchaseTypeSid[WlCatalogQuickPurchaseTypeSid["RESOURCE"] = 681] = "RESOURCE";
    /** Service */
    WlCatalogQuickPurchaseTypeSid[WlCatalogQuickPurchaseTypeSid["SERVICE"] = 690] = "SERVICE";
})(WlCatalogQuickPurchaseTypeSid || (exports.WlCatalogQuickPurchaseTypeSid = WlCatalogQuickPurchaseTypeSid = {}));
/** Types of accounting. */
var WlReportFilterPurchaseAccrualCashSid;
(function (WlReportFilterPurchaseAccrualCashSid) {
    /** Purchases that are made with account balance or gift cards */
    WlReportFilterPurchaseAccrualCashSid[WlReportFilterPurchaseAccrualCashSid["ACCRUAL"] = 1] = "ACCRUAL";
    /** Purchases that are made with account balance, gift cards, cash and other real money payment methods */
    WlReportFilterPurchaseAccrualCashSid[WlReportFilterPurchaseAccrualCashSid["ACCRUAL_AND_CASH"] = 3] = "ACCRUAL_AND_CASH";
    /** Purchase that are made with cash and other real money payment methods */
    WlReportFilterPurchaseAccrualCashSid[WlReportFilterPurchaseAccrualCashSid["CASH"] = 2] = "CASH";
})(WlReportFilterPurchaseAccrualCashSid || (exports.WlReportFilterPurchaseAccrualCashSid = WlReportFilterPurchaseAccrualCashSid = {}));
/** A list of supported social networks. */
var ASocialSid;
(function (ASocialSid) {
    /** Facebook social network */
    ASocialSid[ASocialSid["FACEBOOK"] = 1] = "FACEBOOK";
    /** Google Plus social network */
    ASocialSid[ASocialSid["GOOGLE"] = 2] = "GOOGLE";
    /** Twitter social network */
    ASocialSid[ASocialSid["TWITTER"] = 3] = "TWITTER";
})(ASocialSid || (exports.ASocialSid = ASocialSid = {}));
/** Contains list of ways to contact with clients. */
var WlContactContactSid;
(function (WlContactContactSid) {
    /** Contact performed via email */
    WlContactContactSid[WlContactContactSid["EMAIL"] = 1] = "EMAIL";
    /** Contact performed view mail letter */
    WlContactContactSid[WlContactContactSid["MAIL"] = 2] = "MAIL";
    /** Contact directly to person */
    WlContactContactSid[WlContactContactSid["PERSON"] = 3] = "PERSON";
    /** Contact via phone call */
    WlContactContactSid[WlContactContactSid["PHONE"] = 4] = "PHONE";
    /** Contact via push notification */
    WlContactContactSid[WlContactContactSid["PUSH"] = 6] = "PUSH";
    /** Contact via SMS */
    WlContactContactSid[WlContactContactSid["SMS"] = 5] = "SMS";
})(WlContactContactSid || (exports.WlContactContactSid = WlContactContactSid = {}));
/** Class to manage statuses of history sent emails. */
var RsMailHistorySid;
(function (RsMailHistorySid) {
    /** Set this email history status when it was blacklisted by Amazon or went to spam */
    RsMailHistorySid[RsMailHistorySid["BOUNCED"] = 3] = "BOUNCED";
    /** Set this email history status when message was failed to send */
    RsMailHistorySid[RsMailHistorySid["FAIL"] = 5] = "FAIL";
    /** Set this email history status when message was scheduled on the future */
    RsMailHistorySid[RsMailHistorySid["FUTURE"] = 6] = "FUTURE";
    /** Set this email history status when user opened the letter in his mailbox */
    RsMailHistorySid[RsMailHistorySid["OPEN"] = 2] = "OPEN";
    /** Set this email history status when message created and not sent */
    RsMailHistorySid[RsMailHistorySid["SCHEDULE"] = 4] = "SCHEDULE";
    /** Set this email history status when message sent to user mailbox */
    RsMailHistorySid[RsMailHistorySid["SEND"] = 1] = "SEND";
})(RsMailHistorySid || (exports.RsMailHistorySid = RsMailHistorySid = {}));
/** List of statuses of push notification. */
var CorePushStatusSid;
(function (CorePushStatusSid) {
    /** Push-notification was not sent because of an error */
    CorePushStatusSid[CorePushStatusSid["FAIL"] = 3] = "FAIL";
    /** Push-notification is scheduled on the future */
    CorePushStatusSid[CorePushStatusSid["FUTURE"] = 4] = "FUTURE";
    /** Push-notification is pending */
    CorePushStatusSid[CorePushStatusSid["PENDING"] = 1] = "PENDING";
    /** Push-notification was sent successfully */
    CorePushStatusSid[CorePushStatusSid["SUCCESS"] = 2] = "SUCCESS";
})(CorePushStatusSid || (exports.CorePushStatusSid = CorePushStatusSid = {}));
/** A list of SMS status. */
var CoreSmsSmsStatusSid;
(function (CoreSmsSmsStatusSid) {
    /** SMS that was previously {@link CoreSmsSmsStatusSid} and then cancelled */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["CANCELLED"] = 7] = "CANCELLED";
    /** SMS has been sent, and confirmed as received by the recipient handset */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["DELIVERED"] = 8] = "DELIVERED";
    /** SMS was never sent - an error occurred at the time of sending */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["FAILED"] = 1] = "FAILED";
    /** SMS is scheduled internally to be sent at a later date */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["FUTURE"] = 4] = "FUTURE";
    /** SMS is currently pending being sent */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["PENDING"] = 2] = "PENDING";
    /** SMS is scheduled with the external SMS provider to be sent at a later date */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["SCHEDULED"] = 5] = "SCHEDULED";
    /** SMS has been sent */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["SENT"] = 3] = "SENT";
    /** SMS has been sent, but the carrier has reported that it was not delivered */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["UNDELIVERED"] = 9] = "UNDELIVERED";
    /** Unknown status */
    CoreSmsSmsStatusSid[CoreSmsSmsStatusSid["UNKNOWN"] = 6] = "UNKNOWN";
})(CoreSmsSmsStatusSid || (exports.CoreSmsSmsStatusSid = CoreSmsSmsStatusSid = {}));
/** List of mail form modes. */
var RsMailFormSid;
(function (RsMailFormSid) {
    /** Form with all mail models. Means that you can manage mail, sms, postcard on the one form */
    RsMailFormSid[RsMailFormSid["ALL"] = 1] = "ALL";
    /** Form with mail model. Only mail form will be shown */
    RsMailFormSid[RsMailFormSid["MAIL"] = 2] = "MAIL";
    /** Form with postcard model. Only postcard form will be shown */
    RsMailFormSid[RsMailFormSid["POSTCARD"] = 4] = "POSTCARD";
    /** Form with push notification model */
    RsMailFormSid[RsMailFormSid["PUSH"] = 5] = "PUSH";
    /** Form with sms  model. Only sms form will be shown */
    RsMailFormSid[RsMailFormSid["SMS"] = 3] = "SMS";
})(RsMailFormSid || (exports.RsMailFormSid = RsMailFormSid = {}));
/** Possible statuses of the mail campaigns. */
var WlMailCampaignMailCampaignStatusSid;
(function (WlMailCampaignMailCampaignStatusSid) {
    /** Email campaign is sent but has no successfully delivered emails */
    WlMailCampaignMailCampaignStatusSid[WlMailCampaignMailCampaignStatusSid["BOUNCED"] = 4] = "BOUNCED";
    /** Email campaign is sent but all emails are not delivered due to mail server errors */
    WlMailCampaignMailCampaignStatusSid[WlMailCampaignMailCampaignStatusSid["FAIL"] = 3] = "FAIL";
    /** Email campaign will be sent in the future */
    WlMailCampaignMailCampaignStatusSid[WlMailCampaignMailCampaignStatusSid["FUTURE"] = 2] = "FUTURE";
    /** Email campaign is sent */
    WlMailCampaignMailCampaignStatusSid[WlMailCampaignMailCampaignStatusSid["PAST"] = 1] = "PAST";
})(WlMailCampaignMailCampaignStatusSid || (exports.WlMailCampaignMailCampaignStatusSid = WlMailCampaignMailCampaignStatusSid = {}));
/** Types of domain tokens. */
var WlMailDomainDomainTokenTypeSid;
(function (WlMailDomainDomainTokenTypeSid) {
    /** Dkim token */
    WlMailDomainDomainTokenTypeSid[WlMailDomainDomainTokenTypeSid["CNAME"] = 1] = "CNAME";
    /** Verification token */
    WlMailDomainDomainTokenTypeSid[WlMailDomainDomainTokenTypeSid["TXT"] = 2] = "TXT";
})(WlMailDomainDomainTokenTypeSid || (exports.WlMailDomainDomainTokenTypeSid = WlMailDomainDomainTokenTypeSid = {}));
/** Program type categories. */
var RsProgramCategorySid;
(function (RsProgramCategorySid) {
    /** Purchase options to fill user's account: */
    RsProgramCategorySid[RsProgramCategorySid["ACCOUNT"] = 7] = "ACCOUNT";
    /** Purchase options to pay for classes, events and enrollments: */
    RsProgramCategorySid[RsProgramCategorySid["CLASSES"] = 1] = "CLASSES";
    /** Special "Wellness Program" purchase option */
    RsProgramCategorySid[RsProgramCategorySid["INSURANCE"] = 8] = "INSURANCE";
    /** Packages and daily deals */
    RsProgramCategorySid[RsProgramCategorySid["OTHER"] = 5] = "OTHER";
    /** Resource category */
    RsProgramCategorySid[RsProgramCategorySid["RESOURCE"] = 6] = "RESOURCE";
    /** Purchase options to pay for appointments: */
    RsProgramCategorySid[RsProgramCategorySid["SERVICE"] = 3] = "SERVICE";
    /** Purchase options to pay for videos:<ui> */
    RsProgramCategorySid[RsProgramCategorySid["VIDEO"] = 9] = "VIDEO";
    /** Purchase options to pay for gym visits: */
    RsProgramCategorySid[RsProgramCategorySid["VISIT"] = 2] = "VISIT";
})(RsProgramCategorySid || (exports.RsProgramCategorySid = RsProgramCategorySid = {}));
/** String identifiers for tax type. */
var RsCommissionTypeSid;
(function (RsCommissionTypeSid) {
    /** Fixed type */
    RsCommissionTypeSid[RsCommissionTypeSid["FLAT"] = 1] = "FLAT";
    /** Percent type */
    RsCommissionTypeSid[RsCommissionTypeSid["PERCENT"] = 2] = "PERCENT";
})(RsCommissionTypeSid || (exports.RsCommissionTypeSid = RsCommissionTypeSid = {}));
/** Brand Registration status for A2P10DLC registration. */
var CoreSmsA2pBrandRegistrationStatusSid;
(function (CoreSmsA2pBrandRegistrationStatusSid) {
    /** Brand registration was deleted */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["DELETED"] = 8] = "DELETED";
    /** Brand registration has not yet been submitted */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["NOT_SUBMITTED"] = 1] = "NOT_SUBMITTED";
    /** Brand registration has been submitted and is pending approval */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["PENDING"] = 2] = "PENDING";
    /** Brand registration is approved, but is now pending OTP verification */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["PENDING_OTP_VERIFICATION"] = 9] = "PENDING_OTP_VERIFICATION";
    /** Brand registration has been submitted and approved */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["REGISTERED"] = 4] = "REGISTERED";
    /** Brand registration has been rejected - problem with customer profile */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["REJECTED_CUSTOMER_PROFILE"] = 5] = "REJECTED_CUSTOMER_PROFILE";
    /** Brand registration has been rejected - problem with trust product */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["REJECTED_TRUST_PRODUCT"] = 7] = "REJECTED_TRUST_PRODUCT";
    /** Brand registration is under manual third-party review */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["REVIEW"] = 3] = "REVIEW";
    /** Brand is suspended */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["SUSPENDED"] = 10] = "SUSPENDED";
    /** Status is unknown */
    CoreSmsA2pBrandRegistrationStatusSid[CoreSmsA2pBrandRegistrationStatusSid["UNKNOWN"] = 6] = "UNKNOWN";
})(CoreSmsA2pBrandRegistrationStatusSid || (exports.CoreSmsA2pBrandRegistrationStatusSid = CoreSmsA2pBrandRegistrationStatusSid = {}));
/** Campaign Registration status for A2P10DLC registration. */
var CoreSmsA2pCampaignRegistrationStatusSid;
(function (CoreSmsA2pCampaignRegistrationStatusSid) {
    /** Campaign registration was deleted */
    CoreSmsA2pCampaignRegistrationStatusSid[CoreSmsA2pCampaignRegistrationStatusSid["DELETED"] = 6] = "DELETED";
    /** Campaign registration has not yet been submitted */
    CoreSmsA2pCampaignRegistrationStatusSid[CoreSmsA2pCampaignRegistrationStatusSid["NOT_SUBMITTED"] = 1] = "NOT_SUBMITTED";
    /** Campaign registration has been submitted and is pending approval */
    CoreSmsA2pCampaignRegistrationStatusSid[CoreSmsA2pCampaignRegistrationStatusSid["PENDING"] = 2] = "PENDING";
    /** Campaign registration has been submitted and approved */
    CoreSmsA2pCampaignRegistrationStatusSid[CoreSmsA2pCampaignRegistrationStatusSid["REGISTERED"] = 3] = "REGISTERED";
    /** Campaign registration has been rejected */
    CoreSmsA2pCampaignRegistrationStatusSid[CoreSmsA2pCampaignRegistrationStatusSid["REJECTED"] = 4] = "REJECTED";
    /** Campaign is suspended */
    CoreSmsA2pCampaignRegistrationStatusSid[CoreSmsA2pCampaignRegistrationStatusSid["SUSPENDED"] = 7] = "SUSPENDED";
    /** Status is unknown */
    CoreSmsA2pCampaignRegistrationStatusSid[CoreSmsA2pCampaignRegistrationStatusSid["UNKNOWN"] = 5] = "UNKNOWN";
})(CoreSmsA2pCampaignRegistrationStatusSid || (exports.CoreSmsA2pCampaignRegistrationStatusSid = CoreSmsA2pCampaignRegistrationStatusSid = {}));
/** Registration status for Twilio A2P10DLC registration. */
var WlSmsA2pRegistrationStatusSid;
(function (WlSmsA2pRegistrationStatusSid) {
    /** A2P10DLC registration is required for this business on a certain date */
    WlSmsA2pRegistrationStatusSid[WlSmsA2pRegistrationStatusSid["DATE_LOOMING"] = 3] = "DATE_LOOMING";
    /** A2P10DLC registration is required for this business on a certain date, and that date has passed */
    WlSmsA2pRegistrationStatusSid[WlSmsA2pRegistrationStatusSid["DATE_OVERDUE"] = 4] = "DATE_OVERDUE";
    /** A2P10DLC registration is not required for this business */
    WlSmsA2pRegistrationStatusSid[WlSmsA2pRegistrationStatusSid["NOT_REQUIRED"] = 1] = "NOT_REQUIRED";
    /** A2P10DLC registration has been submitted and is pending approval */
    WlSmsA2pRegistrationStatusSid[WlSmsA2pRegistrationStatusSid["PENDING"] = 5] = "PENDING";
    /** A2P10DLC registration has been submitted and approved */
    WlSmsA2pRegistrationStatusSid[WlSmsA2pRegistrationStatusSid["REGISTERED"] = 6] = "REGISTERED";
    /** A2P10DLC registration was rejected and needs to be resubmitted */
    WlSmsA2pRegistrationStatusSid[WlSmsA2pRegistrationStatusSid["REJECTED"] = 7] = "REJECTED";
    /** A2P10DLC registration is required for this business */
    WlSmsA2pRegistrationStatusSid[WlSmsA2pRegistrationStatusSid["REQUIRED"] = 2] = "REQUIRED";
    /** A2P10DLC registration was suspended and needs to be rectified with Twilio support */
    WlSmsA2pRegistrationStatusSid[WlSmsA2pRegistrationStatusSid["SUSPENDED"] = 8] = "SUSPENDED";
})(WlSmsA2pRegistrationStatusSid || (exports.WlSmsA2pRegistrationStatusSid = WlSmsA2pRegistrationStatusSid = {}));
/** Promotion or package date start rule. */
var RsActivationSid;
(function (RsActivationSid) {
    /** Number of a day of the month or of the week */
    RsActivationSid[RsActivationSid["DAY"] = 7] = "DAY";
    /** Custom date */
    RsActivationSid[RsActivationSid["FIXED"] = 3] = "FIXED";
    /** The first day of month */
    RsActivationSid[RsActivationSid["MONTH_FIRST"] = 4] = "MONTH_FIRST";
    /** The 15th day of the month */
    RsActivationSid[RsActivationSid["MONTH_HALF"] = 6] = "MONTH_HALF";
    /** The last day of the month */
    RsActivationSid[RsActivationSid["MONTH_LAST"] = 5] = "MONTH_LAST";
    /** Date of the sale */
    RsActivationSid[RsActivationSid["SALE"] = 1] = "SALE";
    /** Date of the first visit */
    RsActivationSid[RsActivationSid["VISIT"] = 2] = "VISIT";
})(RsActivationSid || (exports.RsActivationSid = RsActivationSid = {}));
/** Types of the attendance restrictions. */
var WlLoginPromotionAttendanceRestrictionCalculateSid;
(function (WlLoginPromotionAttendanceRestrictionCalculateSid) {
    /** Based on calendar. Start of the period is always start of the week, month, year */
    WlLoginPromotionAttendanceRestrictionCalculateSid[WlLoginPromotionAttendanceRestrictionCalculateSid["CALENDAR"] = 1] = "CALENDAR";
    /** Based on membership payment periods */
    WlLoginPromotionAttendanceRestrictionCalculateSid[WlLoginPromotionAttendanceRestrictionCalculateSid["PAYMENT"] = 2] = "PAYMENT";
})(WlLoginPromotionAttendanceRestrictionCalculateSid || (exports.WlLoginPromotionAttendanceRestrictionCalculateSid = WlLoginPromotionAttendanceRestrictionCalculateSid = {}));
/** Level at which a client profile field is asked at a given collection entry point. */
var WlFieldFieldLevelEnum;
(function (WlFieldFieldLevelEnum) {
    /** The field is not asked at this entry point */
    WlFieldFieldLevelEnum[WlFieldFieldLevelEnum["DONT_ASK"] = 1] = "DONT_ASK";
    /** The field is asked, but a value is not required */
    WlFieldFieldLevelEnum[WlFieldFieldLevelEnum["OPTIONAL"] = 2] = "OPTIONAL";
    /** The field is asked, and a value is required */
    WlFieldFieldLevelEnum[WlFieldFieldLevelEnum["REQUIRED"] = 3] = "REQUIRED";
})(WlFieldFieldLevelEnum || (exports.WlFieldFieldLevelEnum = WlFieldFieldLevelEnum = {}));
/** List of sources from where the user registers. */
var WlProfileRegisterSourceSid;
(function (WlProfileRegisterSourceSid) {
    /** Source when a user registers while booking a service */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["BOOKING"] = 4] = "BOOKING";
    /** Source when a user registers during purchase or booking */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["BOOKING_AND_PURCHASE"] = 1] = "BOOKING_AND_PURCHASE";
    /** Source when a guest (an unregistered visitor) books a service or makes a purchase */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["GUEST"] = 6] = "GUEST";
    /** Source when a user registers on the Self Registration Kiosk */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["KIOSK"] = 9] = "KIOSK";
    /** Source when a user registers while making a purchase */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["PURCHASE"] = 5] = "PURCHASE";
    /** Source when a client adds a family member (a relative profile) - directly, or as part of booking or purchase */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["RELATIONSHIP"] = 7] = "RELATIONSHIP";
    /** Source when a user registers on self-registration web app, self-registration web app URL, etc */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["SELF"] = 2] = "SELF";
    /** Source when staff add or edit a client profile */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["STAFF"] = 8] = "STAFF";
    /** This is a service value, which means to not choose any specific source */
    WlProfileRegisterSourceSid[WlProfileRegisterSourceSid["UNSET_VALUE"] = 3] = "UNSET_VALUE";
})(WlProfileRegisterSourceSid || (exports.WlProfileRegisterSourceSid = WlProfileRegisterSourceSid = {}));
/** Sources of system notes. */
var RsProfileNoteSid;
(function (RsProfileNoteSid) {
    /** A list of clients with not redeemed invitations */
    RsProfileNoteSid[RsProfileNoteSid["DOORACCESS_BRIVO_INVITATION_BRIVOINVITATIONPROFILE"] = 5] = "DOORACCESS_BRIVO_INVITATION_BRIVOINVITATIONPROFILE";
    /** A list of accounts with invalid progress log */
    RsProfileNoteSid[RsProfileNoteSid["MEMBER_PROGRESS_LOG_PROFILE"] = 3] = "MEMBER_PROGRESS_LOG_PROFILE";
    /** A list of accounts with not verified progress log */
    RsProfileNoteSid[RsProfileNoteSid["MEMBER_PROGRESS_LOG_VERIFICATION"] = 4] = "MEMBER_PROGRESS_LOG_VERIFICATION";
    /** A list of accounts with negative balance */
    RsProfileNoteSid[RsProfileNoteSid["PAY_ACCOUNT"] = 1] = "PAY_ACCOUNT";
    /** A list of accounts with unsigned waivers */
    RsProfileNoteSid[RsProfileNoteSid["PROFILE_PAGE_OVERVIEW_ALERT_AGREE"] = 8] = "PROFILE_PAGE_OVERVIEW_ALERT_AGREE";
    /** A list of accounts with upcoming birthdays */
    RsProfileNoteSid[RsProfileNoteSid["PROFILE_PAGE_OVERVIEW_ALERT_BIRTHDAY"] = 6] = "PROFILE_PAGE_OVERVIEW_ALERT_BIRTHDAY";
    /** A list of accounts with unsigned contracts */
    RsProfileNoteSid[RsProfileNoteSid["PROFILE_PAGE_OVERVIEW_ALERT_CONTRACT"] = 9] = "PROFILE_PAGE_OVERVIEW_ALERT_CONTRACT";
    /** A list of accounts with expired or soon expiring credit cards */
    RsProfileNoteSid[RsProfileNoteSid["PROFILE_PAGE_OVERVIEW_ALERT_CREDITCARD"] = 7] = "PROFILE_PAGE_OVERVIEW_ALERT_CREDITCARD";
    /** A list of accounts with a milestone visit */
    RsProfileNoteSid[RsProfileNoteSid["PROFILE_PAGE_OVERVIEW_ALERT_MILESTONEVISIT"] = 12] = "PROFILE_PAGE_OVERVIEW_ALERT_MILESTONEVISIT";
    /** A list of accounts with uncompleted quizzes */
    RsProfileNoteSid[RsProfileNoteSid["PROFILE_PAGE_OVERVIEW_ALERT_QUIZ"] = 10] = "PROFILE_PAGE_OVERVIEW_ALERT_QUIZ";
    /** A list of accounts at risk of churn */
    RsProfileNoteSid[RsProfileNoteSid["PROFILE_PAGE_OVERVIEW_ALERT_RISK"] = 11] = "PROFILE_PAGE_OVERVIEW_ALERT_RISK";
    /** A list of due membership payments */
    RsProfileNoteSid[RsProfileNoteSid["PROMOTION_PAY"] = 2] = "PROMOTION_PAY";
})(RsProfileNoteSid || (exports.RsProfileNoteSid = RsProfileNoteSid = {}));
/** Class for access type to login note. */
var RsLoginNoteAccessSid;
(function (RsLoginNoteAccessSid) {
    /** Login note can view all staff and client */
    RsLoginNoteAccessSid[RsLoginNoteAccessSid["CLIENT"] = 1] = "CLIENT";
    /** Login note can view only staff which create this note */
    RsLoginNoteAccessSid[RsLoginNoteAccessSid["ME"] = 2] = "ME";
    /** Login note can view only all staff */
    RsLoginNoteAccessSid[RsLoginNoteAccessSid["STAFF"] = 3] = "STAFF";
})(RsLoginNoteAccessSid || (exports.RsLoginNoteAccessSid = RsLoginNoteAccessSid = {}));
/** List of modes to change user's "flag" status within a location */
var RsLoginNoteFlagSid;
(function (RsLoginNoteFlagSid) {
    /** Add flag record */
    RsLoginNoteFlagSid[RsLoginNoteFlagSid["ADD"] = 1] = "ADD";
    /** Remove flag record */
    RsLoginNoteFlagSid[RsLoginNoteFlagSid["REMOVE"] = 2] = "REMOVE";
})(RsLoginNoteFlagSid || (exports.RsLoginNoteFlagSid = RsLoginNoteFlagSid = {}));
/** Different sources of flags, which are not set manually by the staff member. Such flags have own logic. */
var WlLocationFlagFlagSourceEnum;
(function (WlLocationFlagFlagSourceEnum) {
    /** Flag is set because user is sent to collections. This means user has debt and cannot make new purchases */
    WlLocationFlagFlagSourceEnum[WlLocationFlagFlagSourceEnum["COLLECTIONS"] = 1] = "COLLECTIONS";
})(WlLocationFlagFlagSourceEnum || (exports.WlLocationFlagFlagSourceEnum = WlLocationFlagFlagSourceEnum = {}));
/** Manages identifiers of user activity. */
var RsLoginActivityTypeSid;
(function (RsLoginActivityTypeSid) {
    /** Client books an appointment */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["APPOINTMENT_BOOK"] = 27] = "APPOINTMENT_BOOK";
    /** Client booked an appointment and shared on Facebook */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["APPOINTMENT_BOOK_FACEBOOK"] = 47] = "APPOINTMENT_BOOK_FACEBOOK";
    /** Client booked an appointment and shared on Twitter */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["APPOINTMENT_BOOK_TWITTER"] = 48] = "APPOINTMENT_BOOK_TWITTER";
    /** Client cancels an appointment */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["APPOINTMENT_CANCEL"] = 28] = "APPOINTMENT_CANCEL";
    /** The phone number of a Phone Call appointment was set or changed */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["APPOINTMENT_PHONE_CHANGE"] = 64] = "APPOINTMENT_PHONE_CHANGE";
    /** Client attends an appointment */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["APPOINTMENT_VISIT"] = 23] = "APPOINTMENT_VISIT";
    /** Client books an appointment to wait list */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["APPOINTMENT_WAIT"] = 52] = "APPOINTMENT_WAIT";
    /** Client booked an asset and shared on Facebook */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["ASSET_BOOK_FACEBOOK"] = 49] = "ASSET_BOOK_FACEBOOK";
    /** Client booked an asset and shared on Twitter */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["ASSET_BOOK_TWITTER"] = 50] = "ASSET_BOOK_TWITTER";
    /** Client's birthday */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["BIRTHDAY"] = 1] = "BIRTHDAY";
    /** Client booked a class */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["CLASS_BOOK"] = 2] = "CLASS_BOOK";
    /** Client booked a class and shared on Facebook */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["CLASS_BOOK_FACEBOOK"] = 43] = "CLASS_BOOK_FACEBOOK";
    /** Client booked a class and shared on Twitter */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["CLASS_BOOK_TWITTER"] = 44] = "CLASS_BOOK_TWITTER";
    /** Client cancelled a class */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["CLASS_CANCEL"] = 3] = "CLASS_CANCEL";
    /** Client attends a class */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["CLASS_VISIT"] = 15] = "CLASS_VISIT";
    /** Client booked a class */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["CLASS_WAIT"] = 54] = "CLASS_WAIT";
    /** Gift card transferred */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["COUPON_TRANSFER"] = 51] = "COUPON_TRANSFER";
    /** Staff approved a custom reward for a client */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["CUSTOM_REWARD"] = 31] = "CUSTOM_REWARD";
    /** Client booked an enrollment */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["ENROLLMENT_BOOK"] = 17] = "ENROLLMENT_BOOK";
    /** Client booked an enrollment and shared on Facebook */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["ENROLLMENT_BOOK_FACEBOOK"] = 45] = "ENROLLMENT_BOOK_FACEBOOK";
    /** Client booked an enrollment and shared on Twitter */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["ENROLLMENT_BOOK_TWITTER"] = 46] = "ENROLLMENT_BOOK_TWITTER";
    /** Client cancels an enrollment */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["ENROLLMENT_CANCEL"] = 18] = "ENROLLMENT_CANCEL";
    /** Client attends an enrollment */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["ENROLLMENT_VISIT"] = 16] = "ENROLLMENT_VISIT";
    /** Client booked an enrollment */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["ENROLLMENT_WAIT"] = 53] = "ENROLLMENT_WAIT";
    /** Client connected his Facebook account */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["FACEBOOK_CONNECT"] = 12] = "FACEBOOK_CONNECT";
    /** Client disconnected his Facebook account */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["FACEBOOK_DISCONNECT"] = 19] = "FACEBOOK_DISCONNECT";
    /** Client added a class to favorites */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["FAVORITE_ADD_CLASS"] = 4] = "FAVORITE_ADD_CLASS";
    /** Client added a location to favorites */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["FAVORITE_ADD_LOCATION"] = 5] = "FAVORITE_ADD_LOCATION";
    /** Client removed a class from favorites */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["FAVORITE_REMOVE_CLASS"] = 7] = "FAVORITE_REMOVE_CLASS";
    /** Client removed a location from favorites */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["FAVORITE_REMOVE_LOCATION"] = 8] = "FAVORITE_REMOVE_LOCATION";
    /** Client added a friend */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["FRIEND_ADD"] = 10] = "FRIEND_ADD";
    /** A guest pass invitation sent by the client expired: the guest did not claim it, or claimed it and did not visit */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["GUEST_PASS_EXPIRE"] = 70] = "GUEST_PASS_EXPIRE";
    /** The client redeemed a guest pass sent by another client */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["GUEST_PASS_REDEEM_GUEST"] = 69] = "GUEST_PASS_REDEEM_GUEST";
    /** The guest redeemed a guest pass sent by the client */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["GUEST_PASS_REDEEM_HOST"] = 68] = "GUEST_PASS_REDEEM_HOST";
    /** A guest pass invitation sent by the client was revoked by a person: a staff member or the client */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["GUEST_PASS_REVOKE_MANUAL"] = 66] = "GUEST_PASS_REVOKE_MANUAL";
    /** A guest pass invitation sent by the client was revoked by the system: a renewal, a hold, a transfer or another */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["GUEST_PASS_REVOKE_SYSTEM"] = 67] = "GUEST_PASS_REVOKE_SYSTEM";
    /** The client sent a guest pass invitation, or a staff member sent it on behalf of the client */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["GUEST_PASS_SEND"] = 65] = "GUEST_PASS_SEND";
    /** Client made a gym visit */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["GYM_VISIT"] = 32] = "GYM_VISIT";
    /** Client sent an invite */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["INVITE_SEND"] = 14] = "INVITE_SEND";
    /** Lead stage was changed by an automation step */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LEAD_STAGE_AUTOMATION"] = 57] = "LEAD_STAGE_AUTOMATION";
    /** Lead stage was changed when a client met an automation exit criterion */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LEAD_STAGE_AUTOMATION_EXIT"] = 58] = "LEAD_STAGE_AUTOMATION_EXIT";
    /** Lead stage was changed when a client completed an automation */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LEAD_STAGE_AUTOMATION_FINISH"] = 59] = "LEAD_STAGE_AUTOMATION_FINISH";
    /** Lead stage was set when the lead was created */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LEAD_STAGE_CREATED"] = 60] = "LEAD_STAGE_CREATED";
    /** Lead stage was changed because the previous stage was deleted */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LEAD_STAGE_DELETE"] = 61] = "LEAD_STAGE_DELETE";
    /** Lead stage was changed manually by a staff member */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LEAD_STAGE_MANUAL"] = 62] = "LEAD_STAGE_MANUAL";
    /** Lead stage was changed when the client joined a client group */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LEAD_STAGE_MEMBER_GROUP"] = 63] = "LEAD_STAGE_MEMBER_GROUP";
    /** The user shared location item into Facebook */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LOCATION_SHARE_FACEBOOK"] = 39] = "LOCATION_SHARE_FACEBOOK";
    /** The user shared location item into Twitter */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["LOCATION_SHARE_TWITTER"] = 40] = "LOCATION_SHARE_TWITTER";
    /** The user spend money */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["PAY"] = 22] = "PAY";
    /** Client has bought prize */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["PRIZE"] = 24] = "PRIZE";
    /** Promotion transferred */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["PROMOTION_TRANSFER"] = 34] = "PROMOTION_TRANSFER";
    /** Customer bought the product */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["PURCHASE_PRODUCT"] = 30] = "PURCHASE_PRODUCT";
    /** Customer bought the promotion */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["PURCHASE_PROMOTION"] = 29] = "PURCHASE_PROMOTION";
    /** The user shared purchase item into Facebook */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["PURCHASE_SHARE_FACEBOOK"] = 25] = "PURCHASE_SHARE_FACEBOOK";
    /** The user shared purchase item into Twitter */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["PURCHASE_SHARE_TWITTER"] = 26] = "PURCHASE_SHARE_TWITTER";
    /** Referral made a purchase */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REFER_PURCHASE"] = 38] = "REFER_PURCHASE";
    /** A referrer is set for the user */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REFER_REGISTER"] = 37] = "REFER_REGISTER";
    /** The user has logged in */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REGISTRATION"] = 21] = "REGISTRATION";
    /** Client wrote a review */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REVIEW"] = 11] = "REVIEW";
    /** The user shared purchase item into Facebook */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REVIEW_SHARE_FACEBOOK"] = 41] = "REVIEW_SHARE_FACEBOOK";
    /** The user shared purchase item into Twitter */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REVIEW_SHARE_TWITTER"] = 42] = "REVIEW_SHARE_TWITTER";
    /** Reward points were changed manually */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REWARD_MANUAL"] = 55] = "REWARD_MANUAL";
    /** All-time earned reward points have been reset */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REWARD_RESET"] = 36] = "REWARD_RESET";
    /** Current available reward points have been reset */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["REWARD_RESET_AVAILABLE"] = 56] = "REWARD_RESET_AVAILABLE";
    /** Client attended several visits */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["SUMMARY_VISIT"] = 35] = "SUMMARY_VISIT";
    /** Client connected his Twitter account */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["TWITTER_CONNECT"] = 13] = "TWITTER_CONNECT";
    /** Client disconnected his Twitter account */
    RsLoginActivityTypeSid[RsLoginActivityTypeSid["TWITTER_DISCONNECT"] = 20] = "TWITTER_DISCONNECT";
})(RsLoginActivityTypeSid || (exports.RsLoginActivityTypeSid = RsLoginActivityTypeSid = {}));
/** Manages identifiers of user activity filter. */
var WlProfileActivityLoginActivityFilterSid;
(function (WlProfileActivityLoginActivityFilterSid) {
    /** Filter visible bookings appointments */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["APPOINTMENT_BOOKINGS"] = 2] = "APPOINTMENT_BOOKINGS";
    /** Filter visible cancellations appointments logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["APPOINTMENT_CANCELLATIONS"] = 3] = "APPOINTMENT_CANCELLATIONS";
    /** Filter visible attended appointments */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["APPOINTMENTS_ATTENDED"] = 4] = "APPOINTMENTS_ATTENDED";
    /** Filter visible bookings classes logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["CLASS_BOOKINGS"] = 8] = "CLASS_BOOKINGS";
    /** Filter visible cancellations classes logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["CLASS_CANCELLATIONS"] = 9] = "CLASS_CANCELLATIONS";
    /** Filter visible attended classes logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["CLASSES_ATTENDED"] = 10] = "CLASSES_ATTENDED";
    /** Filter visible client referrals logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["CLIENT_REFERRALS"] = 17] = "CLIENT_REFERRALS";
    /** Filter visible bookings events logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["EVENT_BOOKINGS"] = 5] = "EVENT_BOOKINGS";
    /** Filter visible cancellations events logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["EVENT_CANCELLATIONS"] = 6] = "EVENT_CANCELLATIONS";
    /** Filter visible attended events logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["EVENTS_ATTENDED"] = 7] = "EVENTS_ATTENDED";
    /** Filter visible gift card transfers logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["GIFT_CARD_TRANSFERS"] = 13] = "GIFT_CARD_TRANSFERS";
    /** Filter visible guest pass logs: sent, revoked, redeemed and expired invitations (WL-94137) */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["GUEST_PASSES"] = 20] = "GUEST_PASSES";
    /** Filter visible gym visit attended logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["GYM_VISIT_ATTENDED"] = 11] = "GYM_VISIT_ATTENDED";
    /** Filter visible lead stage change logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["LEAD_STAGE_CHANGES"] = 19] = "LEAD_STAGE_CHANGES";
    /** Filter visible purchase options transfers logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["PURCHASE_OPTIONS_TRANSFERS"] = 14] = "PURCHASE_OPTIONS_TRANSFERS";
    /** Filter visible purchases logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["PURCHASES"] = 12] = "PURCHASES";
    /** Filter visible all registrations logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["REGISTRATION"] = 1] = "REGISTRATION";
    /** Filter visible all reviews logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["REVIEWS"] = 18] = "REVIEWS";
    /** Filter visible all rewards logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["REWARDS"] = 16] = "REWARDS";
    /** Filter visible all activity with social nets logs */
    WlProfileActivityLoginActivityFilterSid[WlProfileActivityLoginActivityFilterSid["SOCIAL_CONNECTIONS"] = 15] = "SOCIAL_CONNECTIONS";
})(WlProfileActivityLoginActivityFilterSid || (exports.WlProfileActivityLoginActivityFilterSid = WlProfileActivityLoginActivityFilterSid = {}));
/** List of available design icons. */
var WlDesignIconSid;
(function (WlDesignIconSid) {
    /** Signs that session or pass is an appointment connected */
    WlDesignIconSid[WlDesignIconSid["APPOINTMENT"] = 4] = "APPOINTMENT";
    /** Signs that session or pass is an asset connected */
    WlDesignIconSid[WlDesignIconSid["ASSET"] = 7] = "ASSET";
    /** Signs that session or pass is a class or event connected */
    WlDesignIconSid[WlDesignIconSid["CLASSES"] = 5] = "CLASSES";
    /** Cycle icon. Used, for example, to show transferred status of the promotion */
    WlDesignIconSid[WlDesignIconSid["CYCLE"] = 3] = "CYCLE";
    /** Early cancel activity list icon */
    WlDesignIconSid[WlDesignIconSid["EARLY_CANCELED"] = 8] = "EARLY_CANCELED";
    /** Signs that session or pass is a gym visit connected */
    WlDesignIconSid[WlDesignIconSid["GYM_VISIT"] = 6] = "GYM_VISIT";
    /** Late cancel activity list icon */
    WlDesignIconSid[WlDesignIconSid["LATE_CANCELED"] = 9] = "LATE_CANCELED";
    /** No show at visit activity list icon */
    WlDesignIconSid[WlDesignIconSid["NO_SHOW"] = 10] = "NO_SHOW";
    /** Piece of paper with the curved end for different text notes */
    WlDesignIconSid[WlDesignIconSid["NOTE"] = 2] = "NOTE";
    /** Paper with medical symbolic for medical notes */
    WlDesignIconSid[WlDesignIconSid["SOAP"] = 1] = "SOAP";
    /** Clock activity list icon in SPA application */
    WlDesignIconSid[WlDesignIconSid["SPA_CLOCK"] = 11] = "SPA_CLOCK";
})(WlDesignIconSid || (exports.WlDesignIconSid = WlDesignIconSid = {}));
/** List of file extensions. */
var WlProfileAttachAttachPreviewSid;
(function (WlProfileAttachAttachPreviewSid) {
    /** Image file */
    WlProfileAttachAttachPreviewSid[WlProfileAttachAttachPreviewSid["IMAGE"] = 1] = "IMAGE";
    /** Pdf file */
    WlProfileAttachAttachPreviewSid[WlProfileAttachAttachPreviewSid["PDF"] = 2] = "PDF";
})(WlProfileAttachAttachPreviewSid || (exports.WlProfileAttachAttachPreviewSid = WlProfileAttachAttachPreviewSid = {}));
/** A list of report categories. */
var RsReportCategorySid;
(function (RsReportCategorySid) {
    /** Category reports on attendance */
    RsReportCategorySid[RsReportCategorySid["ATTENDANCE"] = 2] = "ATTENDANCE";
    /** Category reports on clients */
    RsReportCategorySid[RsReportCategorySid["CLIENT"] = 1] = "CLIENT";
    /** Category on dashboards */
    RsReportCategorySid[RsReportCategorySid["DASHBOARD"] = 9] = "DASHBOARD";
    /** Corporate reports */
    RsReportCategorySid[RsReportCategorySid["FRANCHISE"] = 6] = "FRANCHISE";
    /** Insurance and reimbursements reports */
    RsReportCategorySid[RsReportCategorySid["INSURANCE"] = 7] = "INSURANCE";
    /** Category reports on mail */
    RsReportCategorySid[RsReportCategorySid["MAIL"] = 5] = "MAIL";
    /** Metrics category */
    RsReportCategorySid[RsReportCategorySid["METRIC"] = 8] = "METRIC";
    /** Category reports on sales */
    RsReportCategorySid[RsReportCategorySid["SALE"] = 4] = "SALE";
    /** Category reports on staff */
    RsReportCategorySid[RsReportCategorySid["STAFF"] = 3] = "STAFF";
})(RsReportCategorySid || (exports.RsReportCategorySid = RsReportCategorySid = {}));
/** Defines if client has "Late cancel" or "No shows" sessions. */
var WlBusinessPolicyBlameSid;
(function (WlBusinessPolicyBlameSid) {
    /** If client has "Late cancel" and "No shows" sessions */
    WlBusinessPolicyBlameSid[WlBusinessPolicyBlameSid["BOTH"] = 1] = "BOTH";
    /** If client has "Late cancel" sessions */
    WlBusinessPolicyBlameSid[WlBusinessPolicyBlameSid["LATE_CANCEL"] = 2] = "LATE_CANCEL";
    /** If client has "No shows" sessions */
    WlBusinessPolicyBlameSid[WlBusinessPolicyBlameSid["NO_SHOWS"] = 3] = "NO_SHOWS";
})(WlBusinessPolicyBlameSid || (exports.WlBusinessPolicyBlameSid = WlBusinessPolicyBlameSid = {}));
/** Client's charge if he has "Late cancel" or "No shows" sessions. */
var WlBusinessPolicyChargeSid;
(function (WlBusinessPolicyChargeSid) {
    /** The client should be to pay a penalty */
    WlBusinessPolicyChargeSid[WlBusinessPolicyChargeSid["CHARGE"] = 1] = "CHARGE";
    /** Mark account as has "Late cancel" and "No shows" sessions */
    WlBusinessPolicyChargeSid[WlBusinessPolicyChargeSid["FLAG_ACCOUNT"] = 2] = "FLAG_ACCOUNT";
})(WlBusinessPolicyChargeSid || (exports.WlBusinessPolicyChargeSid = WlBusinessPolicyChargeSid = {}));
/** Wait List promotion setting. */
var WlBusinessPolicyBusinessPolicyWaitListPromotionEnum;
(function (WlBusinessPolicyBusinessPolicyWaitListPromotionEnum) {
    /** Clients are promoted automatically in the order they joined the wait list */
    WlBusinessPolicyBusinessPolicyWaitListPromotionEnum[WlBusinessPolicyBusinessPolicyWaitListPromotionEnum["AUTOMATIC_PROMOTION"] = 1] = "AUTOMATIC_PROMOTION";
    /** All clients are notified at once. The first to confirm is promoted */
    WlBusinessPolicyBusinessPolicyWaitListPromotionEnum[WlBusinessPolicyBusinessPolicyWaitListPromotionEnum["FASTEST_RESPONSE"] = 2] = "FASTEST_RESPONSE";
    /** Clients are notified in the order they joined the wait list and must confirm */
    WlBusinessPolicyBusinessPolicyWaitListPromotionEnum[WlBusinessPolicyBusinessPolicyWaitListPromotionEnum["PRIORITY_CONFIRMATION"] = 3] = "PRIORITY_CONFIRMATION";
})(WlBusinessPolicyBusinessPolicyWaitListPromotionEnum || (exports.WlBusinessPolicyBusinessPolicyWaitListPromotionEnum = WlBusinessPolicyBusinessPolicyWaitListPromotionEnum = {}));
/** String identifiers for all left panel types. */
var RsBusinessPanelSid;
(function (RsBusinessPanelSid) {
    /** Left panel in dark style */
    RsBusinessPanelSid[RsBusinessPanelSid["DARK"] = 1] = "DARK";
    /** Left panel in light style */
    RsBusinessPanelSid[RsBusinessPanelSid["LIGHT"] = 2] = "LIGHT";
})(RsBusinessPanelSid || (exports.RsBusinessPanelSid = RsBusinessPanelSid = {}));
/** List of sizes for buttons in the top header panel of quick access. */
var WlPageBackendHeaderButtonSizeSid;
(function (WlPageBackendHeaderButtonSizeSid) {
    /** Large icons */
    WlPageBackendHeaderButtonSizeSid[WlPageBackendHeaderButtonSizeSid["LARGE"] = 1] = "LARGE";
    /** Medium icons */
    WlPageBackendHeaderButtonSizeSid[WlPageBackendHeaderButtonSizeSid["MEDIUM"] = 2] = "MEDIUM";
    /** Small icons */
    WlPageBackendHeaderButtonSizeSid[WlPageBackendHeaderButtonSizeSid["SMALL"] = 3] = "SMALL";
})(WlPageBackendHeaderButtonSizeSid || (exports.WlPageBackendHeaderButtonSizeSid = WlPageBackendHeaderButtonSizeSid = {}));
/** Types of buttons in the top header panel of quick access. */
var WlPageBackendHeaderButtonTypeSid;
(function (WlPageBackendHeaderButtonTypeSid) {
    /** Shows only icon, text label will be hidden */
    WlPageBackendHeaderButtonTypeSid[WlPageBackendHeaderButtonTypeSid["HIDE"] = 1] = "HIDE";
    /** Shows text label on the right side from the icon */
    WlPageBackendHeaderButtonTypeSid[WlPageBackendHeaderButtonTypeSid["RIGHT"] = 2] = "RIGHT";
    /** Shows text under the icon */
    WlPageBackendHeaderButtonTypeSid[WlPageBackendHeaderButtonTypeSid["UNDER"] = 3] = "UNDER";
})(WlPageBackendHeaderButtonTypeSid || (exports.WlPageBackendHeaderButtonTypeSid = WlPageBackendHeaderButtonTypeSid = {}));
/** String identifiers for left panel theme types. */
var WlPageBackendLeftPanelThemeSid;
(function (WlPageBackendLeftPanelThemeSid) {
    /** Left panel in dark style */
    WlPageBackendLeftPanelThemeSid[WlPageBackendLeftPanelThemeSid["DARK"] = 1] = "DARK";
    /** Left panel in light style */
    WlPageBackendLeftPanelThemeSid[WlPageBackendLeftPanelThemeSid["LIGHT"] = 2] = "LIGHT";
})(WlPageBackendLeftPanelThemeSid || (exports.WlPageBackendLeftPanelThemeSid = WlPageBackendLeftPanelThemeSid = {}));
/** String identifiers for navigation menu types. */
var WlPageBackendNavMenuThemeSid;
(function (WlPageBackendNavMenuThemeSid) {
    /** Navigation menu in custom style */
    WlPageBackendNavMenuThemeSid[WlPageBackendNavMenuThemeSid["CUSTOM"] = 3] = "CUSTOM";
    /** Navigation menu in dark style */
    WlPageBackendNavMenuThemeSid[WlPageBackendNavMenuThemeSid["DARK"] = 1] = "DARK";
    /** Navigation menu in light style */
    WlPageBackendNavMenuThemeSid[WlPageBackendNavMenuThemeSid["LIGHT"] = 2] = "LIGHT";
})(WlPageBackendNavMenuThemeSid || (exports.WlPageBackendNavMenuThemeSid = WlPageBackendNavMenuThemeSid = {}));
/** A business integration SID class. */
var WlBusinessIntegrationSid;
(function (WlBusinessIntegrationSid) {
    /** CENTRED integration */
    WlBusinessIntegrationSid[WlBusinessIntegrationSid["CENTRED"] = 5] = "CENTRED";
    /** Class pass integration */
    WlBusinessIntegrationSid[WlBusinessIntegrationSid["CLASS_PASS"] = 1] = "CLASS_PASS";
    /** Reserve with google */
    WlBusinessIntegrationSid[WlBusinessIntegrationSid["GOOGLE_RESERVE"] = 3] = "GOOGLE_RESERVE";
    /** Gym pass integration */
    WlBusinessIntegrationSid[WlBusinessIntegrationSid["GYM_PASS"] = 4] = "GYM_PASS";
    /** Mind Body, YFPassport and Fight2Fitness integration */
    WlBusinessIntegrationSid[WlBusinessIntegrationSid["WELLNESSLIVING"] = 2] = "WELLNESSLIVING";
})(WlBusinessIntegrationSid || (exports.WlBusinessIntegrationSid = WlBusinessIntegrationSid = {}));
/** Class to work with image repeat types. See more: */
var AImageRepeatSid;
(function (AImageRepeatSid) {
    /** The image is repeated in this direction as often as needed to cover the background painting area */
    AImageRepeatSid[AImageRepeatSid["REPEAT"] = 1] = "REPEAT";
    /** The image is placed once and not repeated in this direction */
    AImageRepeatSid[AImageRepeatSid["REPEAT_NO"] = 2] = "REPEAT_NO";
    /** Computes to `repeat no-repeat` */
    AImageRepeatSid[AImageRepeatSid["REPEAT_X"] = 3] = "REPEAT_X";
    /** Computes to `no-repeat repeat` */
    AImageRepeatSid[AImageRepeatSid["REPEAT_Y"] = 4] = "REPEAT_Y";
    /** The image is repeated as often as will fit within the background positioning area */
    AImageRepeatSid[AImageRepeatSid["ROUND"] = 5] = "ROUND";
    /** The image is repeated as often as will fit within the background positioning area without being clipped */
    AImageRepeatSid[AImageRepeatSid["SPACE"] = 6] = "SPACE";
})(AImageRepeatSid || (exports.AImageRepeatSid = AImageRepeatSid = {}));
/** List of layouts for client's header. */
var RsPageFrontendHeaderLayoutSid;
(function (RsPageFrontendHeaderLayoutSid) {
    /** Logo is under the main menu */
    RsPageFrontendHeaderLayoutSid[RsPageFrontendHeaderLayoutSid["BOTTOM"] = 4] = "BOTTOM";
    /** Logo is in the left corner */
    RsPageFrontendHeaderLayoutSid[RsPageFrontendHeaderLayoutSid["LEFT"] = 1] = "LEFT";
    /** Logo is in the right corner */
    RsPageFrontendHeaderLayoutSid[RsPageFrontendHeaderLayoutSid["RIGHT"] = 2] = "RIGHT";
    /** Logo is above the main menu */
    RsPageFrontendHeaderLayoutSid[RsPageFrontendHeaderLayoutSid["TOP"] = 3] = "TOP";
})(RsPageFrontendHeaderLayoutSid || (exports.RsPageFrontendHeaderLayoutSid = RsPageFrontendHeaderLayoutSid = {}));
/** A position of logo. */
var RsBusinessDesignLogoPositionSid;
(function (RsBusinessDesignLogoPositionSid) {
    /** Logo located in the center */
    RsBusinessDesignLogoPositionSid[RsBusinessDesignLogoPositionSid["CENTER"] = 2] = "CENTER";
    /** Logo located on the left side */
    RsBusinessDesignLogoPositionSid[RsBusinessDesignLogoPositionSid["LEFT"] = 1] = "LEFT";
    /** Logo located on the right side */
    RsBusinessDesignLogoPositionSid[RsBusinessDesignLogoPositionSid["RIGHT"] = 3] = "RIGHT";
})(RsBusinessDesignLogoPositionSid || (exports.RsBusinessDesignLogoPositionSid = RsBusinessDesignLogoPositionSid = {}));
/** A style of logo. */
var RsBusinessDesignLogoStyleSid;
(function (RsBusinessDesignLogoStyleSid) {
    /** Logo is invisible */
    RsBusinessDesignLogoStyleSid[RsBusinessDesignLogoStyleSid["HIDE"] = 1] = "HIDE";
    /** Logo is a rectangle */
    RsBusinessDesignLogoStyleSid[RsBusinessDesignLogoStyleSid["RECTANGLE"] = 4] = "RECTANGLE";
    /** Logo is a round */
    RsBusinessDesignLogoStyleSid[RsBusinessDesignLogoStyleSid["ROUND"] = 3] = "ROUND";
    /** Logo is a square */
    RsBusinessDesignLogoStyleSid[RsBusinessDesignLogoStyleSid["SQUARE"] = 2] = "SQUARE";
})(RsBusinessDesignLogoStyleSid || (exports.RsBusinessDesignLogoStyleSid = RsBusinessDesignLogoStyleSid = {}));
/** List of types to show duration. */
var WlScheduleScheduleListShowDurationSid;
(function (WlScheduleScheduleListShowDurationSid) {
    /** Duration will be showed in hours */
    WlScheduleScheduleListShowDurationSid[WlScheduleScheduleListShowDurationSid["HOURS"] = 1] = "HOURS";
    /** Duration will be showed in format hh:mm */
    WlScheduleScheduleListShowDurationSid[WlScheduleScheduleListShowDurationSid["HOURS_MINUTES"] = 2] = "HOURS_MINUTES";
    /** Duration will be showed in minutes */
    WlScheduleScheduleListShowDurationSid[WlScheduleScheduleListShowDurationSid["MINUTES"] = 3] = "MINUTES";
})(WlScheduleScheduleListShowDurationSid || (exports.WlScheduleScheduleListShowDurationSid = WlScheduleScheduleListShowDurationSid = {}));
/** Staff name display options. */
var WlScheduleDesignStaffNameSid;
(function (WlScheduleDesignStaffNameSid) {
    /** Show initial first name and full last name staff */
    WlScheduleDesignStaffNameSid[WlScheduleDesignStaffNameSid["FULL_FIRST_INITIAL_LAST_NAME"] = 3] = "FULL_FIRST_INITIAL_LAST_NAME";
    /** Show full first and last name staff */
    WlScheduleDesignStaffNameSid[WlScheduleDesignStaffNameSid["FULL_FIRST_LAST_NAME"] = 1] = "FULL_FIRST_LAST_NAME";
    /** Show initial first name and full last name staff */
    WlScheduleDesignStaffNameSid[WlScheduleDesignStaffNameSid["INITIAL_FIRST_FULL_LAST_NAME"] = 2] = "INITIAL_FIRST_FULL_LAST_NAME";
    /** Show only first name staff */
    WlScheduleDesignStaffNameSid[WlScheduleDesignStaffNameSid["ONLY_FIST_NAME"] = 4] = "ONLY_FIST_NAME";
    /** Display job title instead staff member's name */
    WlScheduleDesignStaffNameSid[WlScheduleDesignStaffNameSid["POSITION"] = 5] = "POSITION";
})(WlScheduleDesignStaffNameSid || (exports.WlScheduleDesignStaffNameSid = WlScheduleDesignStaffNameSid = {}));
/** Types of the values that a microservice writes to Edit Log. */
var WlLogServiceLogServiceTypeEnum;
(function (WlLogServiceLogServiceTypeEnum) {
    /** An amount of money, always in the currency of the business. The value is a decimal string, for example `10.00` */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["AMOUNT"] = 3] = "AMOUNT";
    /** A boolean value */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["BOOL"] = 4] = "BOOL";
    /** A value that only says that it changed, for example a hash of an image or of a style sheet. The value is any text: */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["CHANGED"] = 9] = "CHANGED";
    /** A colour. The value is six hexadecimal digits with or without `#` before them, for example `#ff0000`, or */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["COLOR"] = 8] = "COLOR";
    /** A date without a time, always local. The value is a date in the MySQL format, for example `2026-12-01` */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["DATE"] = 5] = "DATE";
    /** A date and a time, always in UTC. The value is a date and a time in the MySQL format, for example */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["DATETIME"] = 6] = "DATETIME";
    /** A number. The value is a numeric string, for example `5` */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["NUMBER"] = 2] = "NUMBER";
    /** One of the options of a choice. The value is the identifier of the option, lowercase Latin letters, digits and */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["OPTION"] = 11] = "OPTION";
    /** A percent from 0 to 100. The value is a numeric string, for example `55.5`, and the log shows it with `%` */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["PERCENT"] = 10] = "PERCENT";
    /** A text. Any other value is sent as a text */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["TEXT"] = 1] = "TEXT";
    /** A list of plain strings */
    WlLogServiceLogServiceTypeEnum[WlLogServiceLogServiceTypeEnum["TEXT_LIST"] = 7] = "TEXT_LIST";
})(WlLogServiceLogServiceTypeEnum || (exports.WlLogServiceLogServiceTypeEnum = WlLogServiceLogServiceTypeEnum = {}));
/** Results of a scan at the staff check-in kiosk. */
var WlVisitKioskScanResultSid;
(function (WlVisitKioskScanResultSid) {
    /** The scanned value is a dynamic barcode of a client that has expired */
    WlVisitKioskScanResultSid[WlVisitKioskScanResultSid["DYNAMIC_EXPIRED"] = 4] = "DYNAMIC_EXPIRED";
    /** The business uses QR codes, and the scanned value contains `|` but is not a well-formed QR code of a client */
    WlVisitKioskScanResultSid[WlVisitKioskScanResultSid["FORMAT_UNSUPPORTED"] = 5] = "FORMAT_UNSUPPORTED";
    /** The scanned value identifies an active client that the staff member may see */
    WlVisitKioskScanResultSid[WlVisitKioskScanResultSid["FOUND"] = 1] = "FOUND";
    /** The scanned value identifies a client whose member ID is inactive */
    WlVisitKioskScanResultSid[WlVisitKioskScanResultSid["MEMBER_INACTIVE"] = 3] = "MEMBER_INACTIVE";
    /** No client that the staff member may see matches the scanned value */
    WlVisitKioskScanResultSid[WlVisitKioskScanResultSid["NOT_FOUND"] = 2] = "NOT_FOUND";
})(WlVisitKioskScanResultSid || (exports.WlVisitKioskScanResultSid = WlVisitKioskScanResultSid = {}));
/** States of the requests for appointments. */
var RsAppointmentRequestSid;
(function (RsAppointmentRequestSid) {
    /** Request is approved */
    RsAppointmentRequestSid[RsAppointmentRequestSid["APPROVE"] = 1] = "APPROVE";
    /** Request is cancelled */
    RsAppointmentRequestSid[RsAppointmentRequestSid["CANCEL"] = 5] = "CANCEL";
    /** Request is denied */
    RsAppointmentRequestSid[RsAppointmentRequestSid["DENY"] = 2] = "DENY";
    /** Not requested */
    RsAppointmentRequestSid[RsAppointmentRequestSid["NONE"] = 4] = "NONE";
    /** Wait for approve or deny */
    RsAppointmentRequestSid[RsAppointmentRequestSid["WAIT"] = 3] = "WAIT";
})(RsAppointmentRequestSid || (exports.RsAppointmentRequestSid = RsAppointmentRequestSid = {}));
/** The possible payment types an appointment can have. */
var RsAppointmentPaySid;
(function (RsAppointmentPaySid) {
    /** A deposit was paid */
    RsAppointmentPaySid[RsAppointmentPaySid["DEPOSIT"] = 2] = "DEPOSIT";
    /** Appointment is free and does not require payment */
    RsAppointmentPaySid[RsAppointmentPaySid["FREE"] = 4] = "FREE";
    /** The full price was paid */
    RsAppointmentPaySid[RsAppointmentPaySid["FULL"] = 3] = "FULL";
    /** Nothing was paid */
    RsAppointmentPaySid[RsAppointmentPaySid["NONE"] = 1] = "NONE";
})(RsAppointmentPaySid || (exports.RsAppointmentPaySid = RsAppointmentPaySid = {}));
/** Different types of range to apply rescheduling. Important for recurring appointments that */
var WlAppointmentEditEditRangeSid;
(function (WlAppointmentEditEditRangeSid) {
    /** Change all appointment from current one until the end of the recurring appointments */
    WlAppointmentEditEditRangeSid[WlAppointmentEditEditRangeSid["FORWARD"] = 2] = "FORWARD";
    /** Change only one appointment */
    WlAppointmentEditEditRangeSid[WlAppointmentEditEditRangeSid["ONCE"] = 1] = "ONCE";
})(WlAppointmentEditEditRangeSid || (exports.WlAppointmentEditEditRangeSid = WlAppointmentEditEditRangeSid = {}));
/** List sources of the view video. */
var WlVideoWatchWatchSourceSid;
(function (WlVideoWatchWatchSourceSid) {
    /** Video watched from application */
    WlVideoWatchWatchSourceSid[WlVideoWatchWatchSourceSid["APP"] = 1] = "APP";
    /** Video watched from direct URL */
    WlVideoWatchWatchSourceSid[WlVideoWatchWatchSourceSid["DIRECT_URL"] = 2] = "DIRECT_URL";
    /** Video watched from frontend */
    WlVideoWatchWatchSourceSid[WlVideoWatchWatchSourceSid["FRONTEND"] = 3] = "FRONTEND";
    /** Source of watched is undefined */
    WlVideoWatchWatchSourceSid[WlVideoWatchWatchSourceSid["UNDEFINED"] = 4] = "UNDEFINED";
})(WlVideoWatchWatchSourceSid || (exports.WlVideoWatchWatchSourceSid = WlVideoWatchWatchSourceSid = {}));
/** Types of reward actions. */
var RsRewardScoreSid;
(function (RsRewardScoreSid) {
    /** Referral registration */
    RsRewardScoreSid[RsRewardScoreSid["REFER_REGISTER"] = 31] = "REFER_REGISTER";
})(RsRewardScoreSid || (exports.RsRewardScoreSid = RsRewardScoreSid = {}));
/** List of possible order for gets review. */
var WlReviewReviewListReviewOrderSid;
(function (WlReviewReviewListReviewOrderSid) {
    /** Ascending sort review by date */
    WlReviewReviewListReviewOrderSid[WlReviewReviewListReviewOrderSid["LATEST"] = 1] = "LATEST";
    /** Ascending sort review by date */
    WlReviewReviewListReviewOrderSid[WlReviewReviewListReviewOrderSid["NEGATIVE"] = 3] = "NEGATIVE";
    /** Descending sort review by date */
    WlReviewReviewListReviewOrderSid[WlReviewReviewListReviewOrderSid["OLDEST"] = 4] = "OLDEST";
    /** Descending sort review by date */
    WlReviewReviewListReviewOrderSid[WlReviewReviewListReviewOrderSid["POSITIVE"] = 2] = "POSITIVE";
})(WlReviewReviewListReviewOrderSid || (exports.WlReviewReviewListReviewOrderSid = WlReviewReviewListReviewOrderSid = {}));
/** The filter of the suppliers of a business by their status, as the list of suppliers takes it */
var WlShopSupplierSupplierStatusEnum;
(function (WlShopSupplierSupplierStatusEnum) {
    /** Only the active suppliers */
    WlShopSupplierSupplierStatusEnum[WlShopSupplierSupplierStatusEnum["ACTIVE"] = 2] = "ACTIVE";
    /** Every supplier, the active and the inactive ones. It is the value that a request which sends no status means */
    WlShopSupplierSupplierStatusEnum[WlShopSupplierSupplierStatusEnum["ALL"] = 1] = "ALL";
    /** Only the inactive suppliers */
    WlShopSupplierSupplierStatusEnum[WlShopSupplierSupplierStatusEnum["INACTIVE"] = 3] = "INACTIVE";
})(WlShopSupplierSupplierStatusEnum || (exports.WlShopSupplierSupplierStatusEnum = WlShopSupplierSupplierStatusEnum = {}));
/** Different user flows that can be tracked. */
var WlUserTrackingFlowSid;
(function (WlUserTrackingFlowSid) {
    /** Appointment booking flow */
    WlUserTrackingFlowSid[WlUserTrackingFlowSid["BOOK_APPOINTMENT"] = 1] = "BOOK_APPOINTMENT";
    /** Class booking flow */
    WlUserTrackingFlowSid[WlUserTrackingFlowSid["BOOK_CLASS"] = 2] = "BOOK_CLASS";
    /** Event booking flow */
    WlUserTrackingFlowSid[WlUserTrackingFlowSid["BOOK_EVENT"] = 3] = "BOOK_EVENT";
})(WlUserTrackingFlowSid || (exports.WlUserTrackingFlowSid = WlUserTrackingFlowSid = {}));
/** List of statuses of an Autymate enrollment notification. */
var WlIntegrationAutymateAutymateStatusSid;
(function (WlIntegrationAutymateAutymateStatusSid) {
    /** Autymation enrollment is active */
    WlIntegrationAutymateAutymateStatusSid[WlIntegrationAutymateAutymateStatusSid["ACTIVE"] = 1] = "ACTIVE";
    /** Autymation enrollment is no longer active */
    WlIntegrationAutymateAutymateStatusSid[WlIntegrationAutymateAutymateStatusSid["INACTIVE"] = 2] = "INACTIVE";
})(WlIntegrationAutymateAutymateStatusSid || (exports.WlIntegrationAutymateAutymateStatusSid = WlIntegrationAutymateAutymateStatusSid = {}));
/** List of modes used to access Autymate. */
var WlIntegrationAutymateAutymateAccessModeSid;
(function (WlIntegrationAutymateAutymateAccessModeSid) {
    /** Access Autymate to create an initial enrollment */
    WlIntegrationAutymateAutymateAccessModeSid[WlIntegrationAutymateAutymateAccessModeSid["ENROLL"] = 1] = "ENROLL";
    /** Access Autymate to view the dashboard */
    WlIntegrationAutymateAutymateAccessModeSid[WlIntegrationAutymateAutymateAccessModeSid["VIEW"] = 2] = "VIEW";
})(WlIntegrationAutymateAutymateAccessModeSid || (exports.WlIntegrationAutymateAutymateAccessModeSid = WlIntegrationAutymateAutymateAccessModeSid = {}));
/** Types of the location. */
var WlBusinessFranchiseLocationBusinessFranchiseLocationSid;
(function (WlBusinessFranchiseLocationBusinessFranchiseLocationSid) {
    /** All locations */
    WlBusinessFranchiseLocationBusinessFranchiseLocationSid[WlBusinessFranchiseLocationBusinessFranchiseLocationSid["ALL"] = 1] = "ALL";
    /** Locations without the region */
    WlBusinessFranchiseLocationBusinessFranchiseLocationSid[WlBusinessFranchiseLocationBusinessFranchiseLocationSid["REGION_NO"] = 2] = "REGION_NO";
    /** Location with the region */
    WlBusinessFranchiseLocationBusinessFranchiseLocationSid[WlBusinessFranchiseLocationBusinessFranchiseLocationSid["REGION_YES"] = 3] = "REGION_YES";
})(WlBusinessFranchiseLocationBusinessFranchiseLocationSid || (exports.WlBusinessFranchiseLocationBusinessFranchiseLocationSid = WlBusinessFranchiseLocationBusinessFranchiseLocationSid = {}));
/** Wellnessliving-wide privileges. */
var WlPrivilegePrivilegeSid;
(function (WlPrivilegePrivilegeSid) {
    /** Allows user to view, create or edit knowledge base entries, or conversational flows used by the AI Agent */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["AI_AGENT_KNOWLEDGE_BASE"] = 225] = "AI_AGENT_KNOWLEDGE_BASE";
    /** Allows user to view reporting and analytics data related to AI Agent performance or usage */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["AI_AGENT_REPORTS"] = 226] = "AI_AGENT_REPORTS";
    /** Allows user to modify configuration or conversational flows used by the AI Agents */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["AI_AGENT_SETTINGS"] = 227] = "AI_AGENT_SETTINGS";
    /** Allows user to create, update, or cancel AI Agent subscription plans */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["AI_AGENT_SUBSCRIPTIONS"] = 228] = "AI_AGENT_SUBSCRIPTIONS";
    /** View banner alert message on dashboard */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ALERT_MESSAGE"] = 142] = "ALERT_MESSAGE";
    /** Book appointments for clients with negative account balances */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["APPOINTMENT_BOOK_NEGATIVE"] = 209] = "APPOINTMENT_BOOK_NEGATIVE";
    /** Unpaid appointment booking */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["APPOINTMENT_BOOK_UNPAID"] = 167] = "APPOINTMENT_BOOK_UNPAID";
    /** Book appointments for clients with an unsigned waiver */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["APPOINTMENT_BOOK_UNSIGNED"] = 203] = "APPOINTMENT_BOOK_UNSIGNED";
    /** Edit appointment at my location */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["APPOINTMENT_EDIT"] = 50] = "APPOINTMENT_EDIT";
    /** Change/View all appointment */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["APPOINTMENT_FOREIGN"] = 49] = "APPOINTMENT_FOREIGN";
    /** Edit appointment schedule */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["APPOINTMENT_PERIOD"] = 51] = "APPOINTMENT_PERIOD";
    /** View appointment */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["APPOINTMENT_VIEW"] = 52] = "APPOINTMENT_VIEW";
    /** Ability to assign billing and diagnostic codes to appointments */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BILLING_CODE_ASSIGN"] = 252] = "BILLING_CODE_ASSIGN";
    /** Ability to add a temporary custom billing code at the appointment booking */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BILLING_CODE_TEMPORARY"] = 253] = "BILLING_CODE_TEMPORARY";
    /** Ability to book clients outside their current paid period */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BOOK_OUTSIDE_PAID_PERIOD"] = 141] = "BOOK_OUTSIDE_PAID_PERIOD";
    /** Ability to book clients over capacity during or after the services have been scheduled */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BOOK_OVER_CAPACITY"] = 154] = "BOOK_OVER_CAPACITY";
    /** Ability to book assets which are booked for another service or set as unavailable */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BOOK_UNAVAILABLE_ASSETS"] = 138] = "BOOK_UNAVAILABLE_ASSETS";
    /** Ability to schedule staff members who are booked for another service or set as unavailable */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BOOK_UNAVAILABLE_STAFF"] = 137] = "BOOK_UNAVAILABLE_STAFF";
    /** Ability to book clients into recurring services even if they do not have an applicable Purchase Option to cover all visits */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BOOK_UNPAID_RECURRING_APPOINTMENT"] = 231] = "BOOK_UNPAID_RECURRING_APPOINTMENT";
    /** Ability to book clients into recurring services even if they do not have an applicable Purchase Option to cover all visits */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BOOK_UNPAID_RECURRING_CLASS"] = 232] = "BOOK_UNPAID_RECURRING_CLASS";
    /** Unpaid asset recurring booking */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BOOK_UNPAID_RECURRING_RESOURCE"] = 233] = "BOOK_UNPAID_RECURRING_RESOURCE";
    /** Manage business */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_EDIT"] = 1] = "BUSINESS_EDIT";
    /** Change business email settings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_EMAIL"] = 117] = "BUSINESS_EMAIL";
    /** Change business policies */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_POLICY"] = 120] = "BUSINESS_POLICY";
    /** Change available services in business */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_SERVICE"] = 118] = "BUSINESS_SERVICE";
    /** Change services privileges apply */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_SERVICE_APPLY"] = 145] = "BUSINESS_SERVICE_APPLY";
    /** Change services privileges apply (third button requires second privilege) */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_SERVICE_APPLY_CUSTOM"] = 165] = "BUSINESS_SERVICE_APPLY_CUSTOM";
    /** Change Design Settings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_SKIN"] = 19] = "BUSINESS_SKIN";
    /** Change business SMS settings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_SMS"] = 169] = "BUSINESS_SMS";
    /** Change business URLs */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_URL"] = 119] = "BUSINESS_URL";
    /** Change business online waiver */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["BUSINESS_WAIVER"] = 121] = "BUSINESS_WAIVER";
    /** Perform Cash Out */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CASH_OUT"] = 82] = "CASH_OUT";
    /** Edit deposits while perform Cash Out */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CASH_OUT_DEPOSIT"] = 83] = "CASH_OUT_DEPOSIT";
    /** Perform editing of Cash Out */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CASH_OUT_EDIT"] = 84] = "CASH_OUT_EDIT";
    /** Manage clients' Credit Cards */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CC_MANAGE"] = 35] = "CC_MANAGE";
    /** Manage clients' Credit Cards manually */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CC_MANAGE_MANUAL"] = 208] = "CC_MANAGE_MANUAL";
    /** Edit class schedule */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_ATTENDANCE"] = 48] = "CLASS_ATTENDANCE";
    /** Book classes for clients with negative account balances */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_BOOK_NEGATIVE"] = 210] = "CLASS_BOOK_NEGATIVE";
    /** Add clients to the attendance list of a service, even if they do not have an applicable purchase option */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_BOOK_UNPAID"] = 79] = "CLASS_BOOK_UNPAID";
    /** Book classes for clients with an unsigned waiver */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_BOOK_UNSIGNED"] = 201] = "CLASS_BOOK_UNSIGNED";
    /** Edit classes at my location */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_EDIT"] = 3] = "CLASS_EDIT";
    /** Allows overriding certain class fields (capacity, price, etc.) when schedule is added */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_EDIT_SESSIONS"] = 238] = "CLASS_EDIT_SESSIONS";
    /** Change/View all classes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_FOREIGN"] = 17] = "CLASS_FOREIGN";
    /** Lock search bar on class attendance list */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_LOCK_SEARCH"] = 152] = "CLASS_LOCK_SEARCH";
    /** Edit class schedule */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_PERIOD"] = 5] = "CLASS_PERIOD";
    /** Allows a staff member to see other staff members' class sessions on the schedule in read-only mode */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CLASS_SCHEDULE_VIEW"] = 246] = "CLASS_SCHEDULE_VIEW";
    /** Add and view client's contact logs */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["CONTACT_LOG_MANAGE"] = 135] = "CONTACT_LOG_MANAGE";
    /** Add, remove, and edit gift cards */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["COUPON"] = 31] = "COUPON";
    /** Delete shared dashboard */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["DASHBOARD_DELETE"] = 131] = "DASHBOARD_DELETE";
    /** Edit shared dashboard */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["DASHBOARD_EDIT"] = 130] = "DASHBOARD_EDIT";
    /** Share dashboard */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["DASHBOARD_SHARE"] = 129] = "DASHBOARD_SHARE";
    /** Add, remove and edit discount codes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["DISCOUNT_CODE"] = 76] = "DISCOUNT_CODE";
    /** Configure Constant Contact settings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["EML_CONSTANT_CONTACT"] = 123] = "EML_CONSTANT_CONTACT";
    /** Configure MailChimp settings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["EML_MAILCHIMP"] = 122] = "EML_MAILCHIMP";
    /** Edit class schedule */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_ATTENDANCE"] = 55] = "ENROLLMENT_ATTENDANCE";
    /** Book events for clients with negative account balances */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_BOOK_NEGATIVE"] = 211] = "ENROLLMENT_BOOK_NEGATIVE";
    /** Add clients to the attendance list of a service, even if they do not have an applicable purchase option */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_BOOK_UNPAID"] = 80] = "ENROLLMENT_BOOK_UNPAID";
    /** Book events for clients with an unsigned waiver */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_BOOK_UNSIGNED"] = 202] = "ENROLLMENT_BOOK_UNSIGNED";
    /** Edit classes at my location */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_EDIT"] = 54] = "ENROLLMENT_EDIT";
    /** Allows overriding certain event fields (capacity, price, etc.) when schedule is added */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_EDIT_SESSIONS"] = 239] = "ENROLLMENT_EDIT_SESSIONS";
    /** Change/View all classes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_FOREIGN"] = 53] = "ENROLLMENT_FOREIGN";
    /** Lock search bar on enrollment attendance list */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_LOCK_SEARCH"] = 153] = "ENROLLMENT_LOCK_SEARCH";
    /** Allows a staff member to see other staff members' event sessions on the schedule in read-only mode */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENROLLMENT_SCHEDULE_VIEW"] = 247] = "ENROLLMENT_SCHEDULE_VIEW";
    /** Manage Enterprise Cloud Fees */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ENTERPRISE_CLOUD_FEES"] = 207] = "ENTERPRISE_CLOUD_FEES";
    /** Allows to manage leaderboard in the `FitBuilder` addon */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FITBUILDER_LEADERBOARD"] = 190] = "FITBUILDER_LEADERBOARD";
    /** Allows to subscribe to `FitBuilder` subscription addon */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FITBUILDER_SUBSCRIPTION"] = 189] = "FITBUILDER_SUBSCRIPTION";
    /** Allows to assign workouts from the `FitBuilder` addon to different services */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FITBUILDER_WORKOUT_ASSIGN"] = 188] = "FITBUILDER_WORKOUT_ASSIGN";
    /** Allows to add, edit and remove workouts in the `FitBuilder` addon */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FITBUILDER_WORKOUT_MANAGE"] = 187] = "FITBUILDER_WORKOUT_MANAGE";
    /** Allow Staff members to view/complete forms for clients from any location */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_ALL"] = 177] = "FORM_ALL";
    /** Amend apply to privilege */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_AMEND_ACCESS"] = 198] = "FORM_AMEND_ACCESS";
    /** Allow staff members to make modifications to completed forms on the client profile */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_AMEND_COMPLETED"] = 194] = "FORM_AMEND_COMPLETED";
    /** Allow staff members to make modifications to completed forms on the client profile for all clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_AMEND_COMPLETED_ALL"] = 195] = "FORM_AMEND_COMPLETED_ALL";
    /** Allow staff members to make modifications to completed forms on the client profile for clients at staff location */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_AMEND_COMPLETED_LOCATION"] = 196] = "FORM_AMEND_COMPLETED_LOCATION";
    /** Allow staff members to make modifications to completed forms on the client profile for self clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_AMEND_COMPLETED_MY_CLIENTS"] = 197] = "FORM_AMEND_COMPLETED_MY_CLIENTS";
    /** Allow staff members to fill in forms for clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_COMPLETE"] = 178] = "FORM_COMPLETE";
    /** Allow staff members to add, edit and delete forms */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_MANAGE"] = 160] = "FORM_MANAGE";
    /** Allow Staff members to view/complete forms for clients that belong to them through service offerings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_MY_CLIENTS"] = 175] = "FORM_MY_CLIENTS";
    /** Allow Staff members to view/complete forms for clients that belong to the location that they are selected to work at */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_MY_LOCATION"] = 176] = "FORM_MY_LOCATION";
    /** Allow staff members to delete forms from the client’s profile */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_RESPONSE_DELETE"] = 199] = "FORM_RESPONSE_DELETE";
    /** Allow staff members to view form responses */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["FORM_VIEW_RESPONSE"] = 161] = "FORM_VIEW_RESPONSE";
    /** Add holidays */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["HOLIDAY"] = 7] = "HOLIDAY";
    /** Allows to import clients from a CSV file */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["IMPORT_CLIENT"] = 215] = "IMPORT_CLIENT";
    /** Set up and modify Autymate integration */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INTEGRATION_AUTYMATE"] = 163] = "INTEGRATION_AUTYMATE";
    /** Access to view Bridge Athletic integration */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INTEGRATION_BRIDGE_ATHLETIC_ACCESS"] = 251] = "INTEGRATION_BRIDGE_ATHLETIC_ACCESS";
    /** Access to set up and change Bridge Athletic integration */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INTEGRATION_BRIDGE_ATHLETIC_MANAGE"] = 250] = "INTEGRATION_BRIDGE_ATHLETIC_MANAGE";
    /** Set up and modify Brivo integration */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INTEGRATION_BRIVO"] = 179] = "INTEGRATION_BRIVO";
    /** Access to set up and change quickbooks integration */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INTEGRATION_QUICKBOOKS"] = 249] = "INTEGRATION_QUICKBOOKS";
    /** Enroll into and manage the WellnessLiving Achieve App. These settings are located under Setup > Achieve Client App */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INTERFACE_ACHIEVE_APP"] = 87] = "INTERFACE_ACHIEVE_APP";
    /** Modify the look and functionality business’s widgets. These settings are located within Setup > Widgets */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INTERFACE_WIDGET_EDIT"] = 39] = "INTERFACE_WIDGET_EDIT";
    /** View the look and functionality business’s widgets. These settings are located within Setup > Widgets */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INTERFACE_WIDGET_VIEW"] = 110] = "INTERFACE_WIDGET_VIEW";
    /** Permission to Receive or Adjust quantity from the Inventory On Hand Report */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["INVENTORY_UPDATE"] = 157] = "INVENTORY_UPDATE";
    /** Add leads */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LEAD_ADD"] = 255] = "LEAD_ADD";
    /** Manage lead creation settings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LEAD_CREATION_SETTINGS_MANAGE"] = 257] = "LEAD_CREATION_SETTINGS_MANAGE";
    /** Manage lead sources and fields */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LEAD_SOURCE_MANAGE"] = 258] = "LEAD_SOURCE_MANAGE";
    /** Change lead stage */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LEAD_STAGE_CHANGE"] = 256] = "LEAD_STAGE_CHANGE";
    /** Manage lead stages */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LEAD_STAGE_MANAGE"] = 259] = "LEAD_STAGE_MANAGE";
    /** Manage my locations except General information */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LOCATION_EDIT"] = 9] = "LOCATION_EDIT";
    /** Manage tab Location -> General */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LOCATION_EDIT_GENERAL"] = 126] = "LOCATION_EDIT_GENERAL";
    /** Manage all locations */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LOCATION_FOREIGN"] = 8] = "LOCATION_FOREIGN";
    /** Manage franchise locations */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LOCATION_FRANCHISE"] = 109] = "LOCATION_FRANCHISE";
    /** Logs view */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LOG_VIEW"] = 101] = "LOG_VIEW";
    /** Add client notes and warnings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LOGIN_NOTE"] = 11] = "LOGIN_NOTE";
    /** Flag clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LOGIN_NOTE_RESTRICT"] = 12] = "LOGIN_NOTE_RESTRICT";
    /** View service add-ons */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["LOGIN_PRODUCT_VIEW"] = 206] = "LOGIN_PRODUCT_VIEW";
    /** Access to send mails and sms to clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MAIL_SEND"] = 75] = "MAIL_SEND";
    /** Manage announcements */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MANAGE_ANNOUNCEMENT"] = 200] = "MANAGE_ANNOUNCEMENT";
    /** Only the staff roles with this permission provided are able to edit/add/delete the business billing information */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MANAGE_BILLING_INFORMATION"] = 134] = "MANAGE_BILLING_INFORMATION";
    /** View, manage, and analyze CAASI-led conversations */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MANAGE_CAASI_CONVERSATION"] = 229] = "MANAGE_CAASI_CONVERSATION";
    /** Manage hardware readers */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MANAGE_READERS"] = 181] = "MANAGE_READERS";
    /** Enable, disable, and edit daily deals */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MARKETING_DD"] = 43] = "MARKETING_DD";
    /** Settings pertaining to all automated marketing to clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MARKETING_EMAIL"] = 42] = "MARKETING_EMAIL";
    /** Allows to subscribe to email marketing subscription plans and manage existing subscriptions */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MARKETING_SUBSCRIPTION"] = 237] = "MARKETING_SUBSCRIPTION";
    /** Enabling this permission for a role will enable making and receiving calls in Message Center */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MESSAGES_CALLS"] = 173] = "MESSAGES_CALLS";
    /** Enabling this permission for a role will enable the role to use the ‘Assign to’ field and assign a conversation to a staff member */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MESSAGES_CONVERSATIONS"] = 174] = "MESSAGES_CONVERSATIONS";
    /** Enabling this permission for a role will grant access to the inbox tab including viewing and sending messages in the Message Center */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MESSAGES_MANAGE"] = 170] = "MESSAGES_MANAGE";
    /** Enabling this permission for a role will grant access to the Settings tab including modifying phone number(s) for the business */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MESSAGES_SETTINGS"] = 171] = "MESSAGES_SETTINGS";
    /** Enabling this permission for a role will grant access and changes to the Subscription Plans tab */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["MESSAGES_SUBSCRIPTION"] = 172] = "MESSAGES_SUBSCRIPTION";
    /** Receive new appointment booking / request notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_APPOINTMENT_BOOK"] = 60] = "NOTIFICATION_APPOINTMENT_BOOK";
    /** Receive Appointment Booked (AI Agent) notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_APPOINTMENT_BOOKED_AI"] = 218] = "NOTIFICATION_APPOINTMENT_BOOKED_AI";
    /** Receive appointment cancellation notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_APPOINTMENT_CANCEL"] = 61] = "NOTIFICATION_APPOINTMENT_CANCEL";
    /** Receive appointment change notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_APPOINTMENT_CHANGE"] = 59] = "NOTIFICATION_APPOINTMENT_CHANGE";
    /** Receive Appointment Requested (AI Agent) notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_APPOINTMENT_REQUEST_AI"] = 220] = "NOTIFICATION_APPOINTMENT_REQUEST_AI";
    /** Receive Billing Related Query notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_BILLING_RELATED_QUERY"] = 224] = "NOTIFICATION_BILLING_RELATED_QUERY";
    /** Receive Cancellation Requested (AI Agent) notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_CANCELLATION_REQUEST_AI"] = 222] = "NOTIFICATION_CANCELLATION_REQUEST_AI";
    /** Receive class attendance list */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_CLASS_ATTENDANCE"] = 56] = "NOTIFICATION_CLASS_ATTENDANCE";
    /** Receive client class booking notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_CLASS_BOOK"] = 57] = "NOTIFICATION_CLASS_BOOK";
    /** Receive Class Booking Requested (AI Agent) notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_CLASS_BOOK_AI"] = 221] = "NOTIFICATION_CLASS_BOOK_AI";
    /** Receive Class Booked (AI Agent) notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_CLASS_BOOKED_AI"] = 219] = "NOTIFICATION_CLASS_BOOKED_AI";
    /** Receive client class cancellation notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_CLASS_CANCEL"] = 58] = "NOTIFICATION_CLASS_CANCEL";
    /** Receive event attendance list */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_EVENT_ATTENDANCE"] = 62] = "NOTIFICATION_EVENT_ATTENDANCE";
    /** Receive client event booking notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_EVENT_BOOK"] = 63] = "NOTIFICATION_EVENT_BOOK";
    /** Receive client event cancellation notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_EVENT_CANCEL"] = 64] = "NOTIFICATION_EVENT_CANCEL";
    /** Permissions apply to all appointment schedules */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_FOREIGN"] = 65] = "NOTIFICATION_FOREIGN";
    /** Receive new lead capture widget notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_LEAD_CAPTURE"] = 159] = "NOTIFICATION_LEAD_CAPTURE";
    /** Receive Lead Capture (AI Agent) notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_LEAD_CAPTURE_AI"] = 217] = "NOTIFICATION_LEAD_CAPTURE_AI";
    /** Staff with this role will receive the membership cancel mails */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_MEMBERSHIP_CANCEL"] = 214] = "NOTIFICATION_MEMBERSHIP_CANCEL";
    /** Receive Membership or Purchase Options Query notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_MEMBERSHIP_QUERY"] = 223] = "NOTIFICATION_MEMBERSHIP_QUERY";
    /** Receive CAASI Phone Call Received (AI Agent) notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_PHONE_AGENT_CALL_RECEIVED"] = 248] = "NOTIFICATION_PHONE_AGENT_CALL_RECEIVED";
    /** Staff with this role will receive emails about reward prizes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_PRIZE_REDEMPTION"] = 90] = "NOTIFICATION_PRIZE_REDEMPTION";
    /** Staff with this role will receive the inventory mails */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_PRODUCT_INVENTORY"] = 77] = "NOTIFICATION_PRODUCT_INVENTORY";
    /** Receive new quiz notification form staff */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_QUIZ"] = 162] = "NOTIFICATION_QUIZ";
    /** Staff with this role will receive belt promotion notifications */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_RANK_READY"] = 260] = "NOTIFICATION_RANK_READY";
    /** Staff with this role will receive notifications that a recurring appointment series is about to end */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_RECURRING_ENDING"] = 262] = "NOTIFICATION_RECURRING_ENDING";
    /** Staff with this role will receive notifications that some visits of a recurring appointment could not be booked */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_RECURRING_NOT_BOOKED"] = 261] = "NOTIFICATION_RECURRING_NOT_BOOKED";
    /** Staff with this role will receive customer review notifications */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_REVIEW"] = 66] = "NOTIFICATION_REVIEW";
    /** Staff with this role will receive the sale receipts mails */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_SALE_STAFF"] = 136] = "NOTIFICATION_SALE_STAFF";
    /** Receive Staff Callback Request notification */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["NOTIFICATION_STAFF_CALLBACK_REQUEST"] = 216] = "NOTIFICATION_STAFF_CALLBACK_REQUEST";
    /** Override late cancel and no show fees */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["OVERRIDE_FEE"] = 164] = "OVERRIDE_FEE";
    /** Override make-up passes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["OVERRIDE_MAKEUP_PASS"] = 254] = "OVERRIDE_MAKEUP_PASS";
    /** Manage partner program */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PARTNER_PROGRAM_MANAGE"] = 94] = "PARTNER_PROGRAM_MANAGE";
    /** Access to Payment Processing */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PAYMENT_PROCESSING"] = 166] = "PAYMENT_PROCESSING";
    /** Allows staff to select multiple clients and post a single bulk transaction for a store item */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PERFORM_BULK_BILLING"] = 245] = "PERFORM_BULK_BILLING";
    /** Permission to perform Physical Inventory Count */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PHYSICAL_INVENTORY_COUNT"] = 156] = "PHYSICAL_INVENTORY_COUNT";
    /** Staff member with this role will be able to send postcards */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["POSTCARD_SEND"] = 88] = "POSTCARD_SEND";
    /** Delete shared power searches */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["POWER_SEARCH_DELETE"] = 106] = "POWER_SEARCH_DELETE";
    /** Edit shared power searches */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["POWER_SEARCH_EDIT"] = 105] = "POWER_SEARCH_EDIT";
    /** Share power searches with other staff members */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["POWER_SEARCH_SHARE"] = 107] = "POWER_SEARCH_SHARE";
    /** Ability to request subscription plan for custom website */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PRESENCE"] = 149] = "PRESENCE";
    /** Edit products but not product name and description */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PRODUCT_DESCRIPTION_EDIT"] = 113] = "PRODUCT_DESCRIPTION_EDIT";
    /** Add, remove, and edit products in the online store */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PRODUCT_MANAGE"] = 34] = "PRODUCT_MANAGE";
    /** Manage all clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_ALL"] = 24] = "PROFILE_ALL";
    /** This permission allows users to delete client profiles */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_DELETE"] = 230] = "PROFILE_DELETE";
    /** This permission allows users to view client details throughout the interface */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_DETAIL"] = 67] = "PROFILE_DETAIL";
    /** Manage profile client groups (only create, delete and rename a group) */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_GROUP_MANAGE"] = 69] = "PROFILE_GROUP_MANAGE";
    /** Manage client group members (only members, not a group itself) */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_GROUP_MEMBER_MANAGE"] = 191] = "PROFILE_GROUP_MEMBER_MANAGE";
    /** Merge client profiles */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_MERGE"] = 213] = "PROFILE_MERGE";
    /** Manage clients from my location */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_MY_LOCATION"] = 86] = "PROFILE_MY_LOCATION";
    /** View client’s upcoming and past schedule */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_SCHEDULE"] = 205] = "PROFILE_SCHEDULE";
    /** Manage profile client type */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_TYPE_EDIT"] = 68] = "PROFILE_TYPE_EDIT";
    /** Manage all clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROFILE_VIEW"] = 13] = "PROFILE_VIEW";
    /** Manage progress log */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROGRESS_LOG_MANAGE"] = 102] = "PROGRESS_LOG_MANAGE";
    /** Edit progress log in profile */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROGRESS_LOG_PROFILE"] = 104] = "PROGRESS_LOG_PROFILE";
    /** Add, remove, and edit purchase options and packages for services */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROMOTION_MANAGE"] = 25] = "PROMOTION_MANAGE";
    /** Allows to edit only base information about purchase option */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PROMOTION_MANAGE_BASE"] = 127] = "PROMOTION_MANAGE_BASE";
    /** Access to edit client purchases (passes and memberships) */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PURCHASE_EDIT"] = 93] = "PURCHASE_EDIT";
    /** Access to view client purchases (passes and memberships) */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["PURCHASE_VIEW"] = 92] = "PURCHASE_VIEW";
    /** Allow to see alerts */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["RECEIVE_ALERT"] = 193] = "RECEIVE_ALERT";
    /** Access to view reports for all staff */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_ALL"] = 71] = "REPORT_ALL";
    /** Reports attendance */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_ATTENDANCE"] = 27] = "REPORT_ATTENDANCE";
    /** Reports client */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_CLIENT"] = 26] = "REPORT_CLIENT";
    /** Reports with cash closeout information */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_CLOSEOUT"] = 85] = "REPORT_CLOSEOUT";
    /** Export and print button in reports */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_EXPORT_PRINT"] = 186] = "REPORT_EXPORT_PRINT";
    /** Reports with franchise information */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_FRANCHISE"] = 108] = "REPORT_FRANCHISE";
    /** Wellness Programs reports */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_INSURANCE"] = 115] = "REPORT_INSURANCE";
    /** Ability to generate, export and import insurance reimbursement files */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_INSURANCE_FILE"] = 155] = "REPORT_INSURANCE_FILE";
    /** Reports emails */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_MAIL"] = 30] = "REPORT_MAIL";
    /** Reports sales */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_SALE"] = 29] = "REPORT_SALE";
    /** Ability to view purchase report for specific user */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_SALE_USER"] = 125] = "REPORT_SALE_USER";
    /** Reports staff */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REPORT_STAFF"] = 28] = "REPORT_STAFF";
    /** Manage assets */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["RESOURCE"] = 37] = "RESOURCE";
    /** Book assets for clients with negative account balances */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["RESOURCE_BOOK_NEGATIVE"] = 212] = "RESOURCE_BOOK_NEGATIVE";
    /** Unpaid asset booking */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["RESOURCE_BOOK_UNPAID"] = 168] = "RESOURCE_BOOK_UNPAID";
    /** Book assets for clients with an unsigned waiver */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["RESOURCE_BOOK_UNSIGNED"] = 204] = "RESOURCE_BOOK_UNSIGNED";
    /** Mark client reviews as inappropriate and respond to customer comments */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REVIEW_FLAG"] = 18] = "REVIEW_FLAG";
    /** Create contests on the leaderboard */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REWARD_LEADERBOARD"] = 44] = "REWARD_LEADERBOARD";
    /** Rules related to point accumulation */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REWARD_POINT_MANAGE"] = 46] = "REWARD_POINT_MANAGE";
    /** Clear the total accumulated points for all clients */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REWARD_POINT_RESET"] = 45] = "REWARD_POINT_RESET";
    /** Define prizes and the number of points that are required to redeem */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["REWARD_PRIZE"] = 47] = "REWARD_PRIZE";
    /** Enable SABA single sign on and create SABA accounts */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SABA"] = 116] = "SABA";
    /** View canceled classes from the schedule */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_CANCELED_CLASS"] = 139] = "SCHEDULE_CANCELED_CLASS";
    /** View canceled classes from the schedule */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_CANCELED_ENROLLMENT"] = 140] = "SCHEDULE_CANCELED_ENROLLMENT";
    /** Scheduling and editing future sessions of the appointments */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_FUTURE_APPOINTMENT"] = 95] = "SCHEDULE_FUTURE_APPOINTMENT";
    /** Scheduling sessions of the assets */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_FUTURE_ASSETS"] = 128] = "SCHEDULE_FUTURE_ASSETS";
    /** Scheduling and editing future sessions of the classes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_FUTURE_CLASS"] = 96] = "SCHEDULE_FUTURE_CLASS";
    /** Scheduling and editing future sessions of the events */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_FUTURE_EVENT"] = 99] = "SCHEDULE_FUTURE_EVENT";
    /** Scheduling and editing past sessions of the appointments */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_PAST_APPOINTMENT"] = 97] = "SCHEDULE_PAST_APPOINTMENT";
    /** Scheduling and editing past sessions of the classes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_PAST_CLASS"] = 98] = "SCHEDULE_PAST_CLASS";
    /** Scheduling and editing past sessions of the events */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_PAST_EVENT"] = 100] = "SCHEDULE_PAST_EVENT";
    /** View a summary of projected and earned service revenue generated from scheduled and completed sessions */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_SUMMARY_REVENUE_SERVICE"] = 234] = "SCHEDULE_SUMMARY_REVENUE_SERVICE";
    /** View a summary of projected pay from upcoming sessions and earned pay from completed sessions, based on the staff’s schedule */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SCHEDULE_SUMMARY_REVENUE_STAFF"] = 235] = "SCHEDULE_SUMMARY_REVENUE_STAFF";
    /** Allows sign service agreement */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SERVICE_AGREEMENT_SIGN"] = 133] = "SERVICE_AGREEMENT_SIGN";
    /** View, modify and delete shop categories */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SHOP_CATEGORY"] = 78] = "SHOP_CATEGORY";
    /** Modify the clock-in and clock-out times for staff members */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_CLOCK"] = 32] = "STAFF_CLOCK";
    /** Add, remove, and edit staff profiles */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_EDIT"] = 14] = "STAFF_EDIT";
    /** Edit own staff profile */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_EDIT_OWN"] = 150] = "STAFF_EDIT_OWN";
    /** Modify pay rates for products and Purchase Options */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_MODIFY_RATES_PRODUCT"] = 184] = "STAFF_MODIFY_RATES_PRODUCT";
    /** Modify pay rates for services */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_MODIFY_RATES_SERVICE"] = 183] = "STAFF_MODIFY_RATES_SERVICE";
    /** Modify the clock-in and clock-out times for your own staff profile */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_MY_CLOCK"] = 192] = "STAFF_MY_CLOCK";
    /** Add, remove, and edit staff pay rates */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_PAY_ALL"] = 20] = "STAFF_PAY_ALL";
    /** Change staff role on the staff edit page */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_ROLE_CHANGE"] = 72] = "STAFF_ROLE_CHANGE";
    /** Edit staff role on the staff role page */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_ROLE_EDIT"] = 124] = "STAFF_ROLE_EDIT";
    /** Create/Edit/Remove staff working hours */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STAFF_WORKING_HOURS"] = 144] = "STAFF_WORKING_HOURS";
    /** Allow staff to override staff commission at the point of sale */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STORE_COMMISSION_OVERRIDE"] = 185] = "STORE_COMMISSION_OVERRIDE";
    /** Temporarily modify the price of products and services at the point of sale */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STORE_PRICE"] = 41] = "STORE_PRICE";
    /** Access to the point of sale store to facilitate the sale of products and services */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STORE_SELL"] = 40] = "STORE_SELL";
    /** Access to view and edit store settings */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["STORE_SETTINGS_EDIT"] = 143] = "STORE_SETTINGS_EDIT";
    /** Add, remove, and edit supplier profiles */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["SUPPLIER_MANAGE"] = 114] = "SUPPLIER_MANAGE";
    /** Access to add tasks */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TASK_ADD"] = 111] = "TASK_ADD";
    /** Access to view all tasks for all members */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TASK_ALL"] = 70] = "TASK_ALL";
    /** Access to edit tasks */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TASK_EDIT"] = 112] = "TASK_EDIT";
    /** Access to transaction details */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TRANSACTION_DETAIL"] = 81] = "TRANSACTION_DETAIL";
    /** Access to edit transaction */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TRANSACTION_EDIT"] = 89] = "TRANSACTION_EDIT";
    /** Access to refund transaction */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TRANSACTION_REFUND"] = 91] = "TRANSACTION_REFUND";
    /** Access to enroll clients in tuition plans via the enrollment wizard */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TUITION_ENROLL"] = 242] = "TUITION_ENROLL";
    /** Add, remove, and edit tuition plans, their settings, and assigned instances */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TUITION_MANAGE"] = 243] = "TUITION_MANAGE";
    /** Cancel a client's tuition plan from the Clients tab, stopping all future installments and optionally revoking remaining session access */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TUITION_PAYMENT_CANCEL"] = 244] = "TUITION_PAYMENT_CANCEL";
    /** Access to view the tuition plan list and plan details */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["TUITION_VIEW"] = 241] = "TUITION_VIEW";
    /** Access to view and change list of video categories */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["VIDEO_CATEGORY"] = 146] = "VIDEO_CATEGORY";
    /** Access to view and change videos in the business video library */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["VIDEO_SETUP"] = 147] = "VIDEO_SETUP";
    /** View the Balance History & Statements tab and generate or email account statements on */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["VIEW_BALANCE_HISTORY_STATEMENTS"] = 240] = "VIEW_BALANCE_HISTORY_STATEMENTS";
    /** Set up and modify FitLIVE integration */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["VIRTUAL_SETUP"] = 158] = "VIRTUAL_SETUP";
    /** Access to edit, delete visit notes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["VISIT_NOTE_EDIT"] = 74] = "VISIT_NOTE_EDIT";
    /** Access to view visit notes */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["VISIT_NOTE_VIEW"] = 73] = "VISIT_NOTE_VIEW";
    /** Access to WellnessLiving Academy */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["WELLNESSLIVING_ACADEMY"] = 151] = "WELLNESSLIVING_ACADEMY";
    /** Allow access to manage integration with Zapier */
    WlPrivilegePrivilegeSid[WlPrivilegePrivilegeSid["ZAPIER"] = 180] = "ZAPIER";
})(WlPrivilegePrivilegeSid || (exports.WlPrivilegePrivilegeSid = WlPrivilegePrivilegeSid = {}));
/** A list of buttons' apply to types. */
var WlPrivilegeButtonTypeSid;
(function (WlPrivilegeButtonTypeSid) {
    /** Apply to all schedules */
    WlPrivilegeButtonTypeSid[WlPrivilegeButtonTypeSid["ALL"] = 2] = "ALL";
    /** Custom possibility to set for classes, appointments, enrollments and assets */
    WlPrivilegeButtonTypeSid[WlPrivilegeButtonTypeSid["CUSTOM"] = 3] = "CUSTOM";
    /** Apply to my schedules */
    WlPrivilegeButtonTypeSid[WlPrivilegeButtonTypeSid["MY"] = 1] = "MY";
})(WlPrivilegeButtonTypeSid || (exports.WlPrivilegeButtonTypeSid = WlPrivilegeButtonTypeSid = {}));
/** List of possible pay roles. */
var RsStaffPaySid;
(function (RsStaffPaySid) {
    /** `Pay Per Client` pay role */
    RsStaffPaySid[RsStaffPaySid["CLIENT"] = 1] = "CLIENT";
    /** `Commission` pay role */
    RsStaffPaySid[RsStaffPaySid["COMMISSION"] = 2] = "COMMISSION";
    /** `Pay Per Event` pay role */
    RsStaffPaySid[RsStaffPaySid["EVENT"] = 3] = "EVENT";
    /** `Hourly` pay role */
    RsStaffPaySid[RsStaffPaySid["HOUR"] = 4] = "HOUR";
    /** `Pay Per Client Range` pay role */
    RsStaffPaySid[RsStaffPaySid["RANGE"] = 5] = "RANGE";
    /** `Tiered Pay Per Client Range` pay role */
    RsStaffPaySid[RsStaffPaySid["TIERED_RANGE"] = 6] = "TIERED_RANGE";
})(RsStaffPaySid || (exports.RsStaffPaySid = RsStaffPaySid = {}));
/** A column of the table of the Task Manager. */
var WlTaskManagerTaskManagerColumnEnum;
(function (WlTaskManagerTaskManagerColumnEnum) {
    /** The client of the task */
    WlTaskManagerTaskManagerColumnEnum[WlTaskManagerTaskManagerColumnEnum["CLIENT"] = 2] = "CLIENT";
    /** The staff member who created the task */
    WlTaskManagerTaskManagerColumnEnum[WlTaskManagerTaskManagerColumnEnum["CREATE"] = 5] = "CREATE";
    /** The date and the time when the task was created. Hidden by default */
    WlTaskManagerTaskManagerColumnEnum[WlTaskManagerTaskManagerColumnEnum["DATE_ADD"] = 7] = "DATE_ADD";
    /** The date and the time when the task is due */
    WlTaskManagerTaskManagerColumnEnum[WlTaskManagerTaskManagerColumnEnum["DUE"] = 4] = "DUE";
    /** How the task repeats, and how the series ends. Empty for a task that does not repeat. It is not sortable */
    WlTaskManagerTaskManagerColumnEnum[WlTaskManagerTaskManagerColumnEnum["REPEAT"] = 8] = "REPEAT";
    /** The staff member the task is assigned to */
    WlTaskManagerTaskManagerColumnEnum[WlTaskManagerTaskManagerColumnEnum["STAFF"] = 3] = "STAFF";
    /** The status of the task */
    WlTaskManagerTaskManagerColumnEnum[WlTaskManagerTaskManagerColumnEnum["STATUS"] = 6] = "STATUS";
    /** The name and the description of the task. Always shown: a row without it cannot be read */
    WlTaskManagerTaskManagerColumnEnum[WlTaskManagerTaskManagerColumnEnum["TASK"] = 1] = "TASK";
})(WlTaskManagerTaskManagerColumnEnum || (exports.WlTaskManagerTaskManagerColumnEnum = WlTaskManagerTaskManagerColumnEnum = {}));
/** A list of tabs in task manager report. */
var WlTaskManagerManagerTabSid;
(function (WlTaskManagerManagerTabSid) {
    /** Show all tasks */
    WlTaskManagerManagerTabSid[WlTaskManagerManagerTabSid["ALL"] = 3] = "ALL";
    /** Show tasks in status complete, see {@link WlTaskTaskStatusSid} */
    WlTaskManagerManagerTabSid[WlTaskManagerManagerTabSid["COMPLETE"] = 4] = "COMPLETE";
    /** Show tasks in future */
    WlTaskManagerManagerTabSid[WlTaskManagerManagerTabSid["FUTURE"] = 2] = "FUTURE";
    /** Show the tasks that are overdue: not completed, with the due date and time that have passed */
    WlTaskManagerManagerTabSid[WlTaskManagerManagerTabSid["OVERDUE"] = 5] = "OVERDUE";
    /** Show tasks for today */
    WlTaskManagerManagerTabSid[WlTaskManagerManagerTabSid["TODAY"] = 1] = "TODAY";
})(WlTaskManagerManagerTabSid || (exports.WlTaskManagerManagerTabSid = WlTaskManagerManagerTabSid = {}));
/** A list of task location filters. */
var WlReportFilterTaskLocationTaskLocationSid;
(function (WlReportFilterTaskLocationTaskLocationSid) {
    /** Tasks assigned to staff members from current location only */
    WlReportFilterTaskLocationTaskLocationSid[WlReportFilterTaskLocationTaskLocationSid["HOME"] = 1] = "HOME";
    /** Tasks assigned to staff members from other locations */
    WlReportFilterTaskLocationTaskLocationSid[WlReportFilterTaskLocationTaskLocationSid["OTHER"] = 2] = "OTHER";
})(WlReportFilterTaskLocationTaskLocationSid || (exports.WlReportFilterTaskLocationTaskLocationSid = WlReportFilterTaskLocationTaskLocationSid = {}));
/** A view of the Task Manager: whose tasks the list shows. */
var WlTaskManagerTaskManagerViewEnum;
(function (WlTaskManagerTaskManagerViewEnum) {
    /** The tasks of every staff member whose tasks the user may see. The default */
    WlTaskManagerTaskManagerViewEnum[WlTaskManagerTaskManagerViewEnum["ALL"] = 1] = "ALL";
    /** The tasks of the signed-in staff member */
    WlTaskManagerTaskManagerViewEnum[WlTaskManagerTaskManagerViewEnum["MINE"] = 2] = "MINE";
    /** The tasks of the staff members who have a staff role now */
    WlTaskManagerTaskManagerViewEnum[WlTaskManagerTaskManagerViewEnum["ROLE"] = 3] = "ROLE";
})(WlTaskManagerTaskManagerViewEnum || (exports.WlTaskManagerTaskManagerViewEnum = WlTaskManagerTaskManagerViewEnum = {}));
/** Number of the weekday in a month for a repeat by months on a weekday, such as the second Tuesday. */
var WlTaskRepeatTaskRepeatOrderEnum;
(function (WlTaskRepeatTaskRepeatOrderEnum) {
    /** The first weekday of the month */
    WlTaskRepeatTaskRepeatOrderEnum[WlTaskRepeatTaskRepeatOrderEnum["FIRST"] = 1] = "FIRST";
    /** The fourth weekday of the month */
    WlTaskRepeatTaskRepeatOrderEnum[WlTaskRepeatTaskRepeatOrderEnum["FOURTH"] = 4] = "FOURTH";
    /** The last weekday of the month: the fourth or the fifth one */
    WlTaskRepeatTaskRepeatOrderEnum[WlTaskRepeatTaskRepeatOrderEnum["LAST"] = 5] = "LAST";
    /** The second weekday of the month */
    WlTaskRepeatTaskRepeatOrderEnum[WlTaskRepeatTaskRepeatOrderEnum["SECOND"] = 2] = "SECOND";
    /** The third weekday of the month */
    WlTaskRepeatTaskRepeatOrderEnum[WlTaskRepeatTaskRepeatOrderEnum["THIRD"] = 3] = "THIRD";
})(WlTaskRepeatTaskRepeatOrderEnum || (exports.WlTaskRepeatTaskRepeatOrderEnum = WlTaskRepeatTaskRepeatOrderEnum = {}));
/** When the next task of a series is made. */
var WlTaskRepeatTaskRepeatModeEnum;
(function (WlTaskRepeatTaskRepeatModeEnum) {
    /** The next task is made when the current one is completed */
    WlTaskRepeatTaskRepeatModeEnum[WlTaskRepeatTaskRepeatModeEnum["COMPLETED"] = 2] = "COMPLETED";
    /** The next task is made on the due date of the current one, whether it is done or not */
    WlTaskRepeatTaskRepeatModeEnum[WlTaskRepeatTaskRepeatModeEnum["SCHEDULE"] = 1] = "SCHEDULE";
})(WlTaskRepeatTaskRepeatModeEnum || (exports.WlTaskRepeatTaskRepeatModeEnum = WlTaskRepeatTaskRepeatModeEnum = {}));
/** How a series that repeats by months chooses the day of the month. */
var WlTaskRepeatTaskRepeatMonthEnum;
(function (WlTaskRepeatTaskRepeatMonthEnum) {
    /** A day of the month, such as the 15th */
    WlTaskRepeatTaskRepeatMonthEnum[WlTaskRepeatTaskRepeatMonthEnum["DAY"] = 1] = "DAY";
    /** A weekday of the month, such as the second Tuesday or the last Friday */
    WlTaskRepeatTaskRepeatMonthEnum[WlTaskRepeatTaskRepeatMonthEnum["WEEKDAY"] = 2] = "WEEKDAY";
})(WlTaskRepeatTaskRepeatMonthEnum || (exports.WlTaskRepeatTaskRepeatMonthEnum = WlTaskRepeatTaskRepeatMonthEnum = {}));
/** Unit of the repeat of a task. */
var WlTaskRepeatTaskRepeatUnitEnum;
(function (WlTaskRepeatTaskRepeatUnitEnum) {
    /** Days */
    WlTaskRepeatTaskRepeatUnitEnum[WlTaskRepeatTaskRepeatUnitEnum["DAY"] = 1] = "DAY";
    /** Months */
    WlTaskRepeatTaskRepeatUnitEnum[WlTaskRepeatTaskRepeatUnitEnum["MONTH"] = 3] = "MONTH";
    /** Weeks */
    WlTaskRepeatTaskRepeatUnitEnum[WlTaskRepeatTaskRepeatUnitEnum["WEEK"] = 2] = "WEEK";
    /** Years */
    WlTaskRepeatTaskRepeatUnitEnum[WlTaskRepeatTaskRepeatUnitEnum["YEAR"] = 4] = "YEAR";
})(WlTaskRepeatTaskRepeatUnitEnum || (exports.WlTaskRepeatTaskRepeatUnitEnum = WlTaskRepeatTaskRepeatUnitEnum = {}));
/** Purchase restrictions. */
var WlShopProductPurchaseRestrictionSid;
(function (WlShopProductPurchaseRestrictionSid) {
    /** Purchase option available for all clients */
    WlShopProductPurchaseRestrictionSid[WlShopProductPurchaseRestrictionSid["ALL"] = 1] = "ALL";
    /** Purchase option introductory offer, available for new clients only */
    WlShopProductPurchaseRestrictionSid[WlShopProductPurchaseRestrictionSid["INTRODUCTORY"] = 2] = "INTRODUCTORY";
    /** Purchase option available for clients with special login type or member group */
    WlShopProductPurchaseRestrictionSid[WlShopProductPurchaseRestrictionSid["TYPE"] = 3] = "TYPE";
})(WlShopProductPurchaseRestrictionSid || (exports.WlShopProductPurchaseRestrictionSid = WlShopProductPurchaseRestrictionSid = {}));
/** Purchase restrictions. */
var WlCouponPurchaseRestrictionSid;
(function (WlCouponPurchaseRestrictionSid) {
    /** Purchase option available for all clients */
    WlCouponPurchaseRestrictionSid[WlCouponPurchaseRestrictionSid["ALL"] = 1] = "ALL";
    /** Purchase option introductory offer, available for new clients only */
    WlCouponPurchaseRestrictionSid[WlCouponPurchaseRestrictionSid["INTRODUCTORY"] = 2] = "INTRODUCTORY";
    /** Purchase option available for clients with special login type or member group */
    WlCouponPurchaseRestrictionSid[WlCouponPurchaseRestrictionSid["TYPE"] = 3] = "TYPE";
})(WlCouponPurchaseRestrictionSid || (exports.WlCouponPurchaseRestrictionSid = WlCouponPurchaseRestrictionSid = {}));
/** List of sources where quiz response can be generated. */
var WlQuizResponseSourceSid;
(function (WlQuizResponseSourceSid) {
    /** Quiz response received during booking process */
    WlQuizResponseSourceSid[WlQuizResponseSourceSid["BOOKING"] = 2] = "BOOKING";
    /** Quiz response was imported */
    WlQuizResponseSourceSid[WlQuizResponseSourceSid["IMPORT"] = 6] = "IMPORT";
    /** Quiz response received by kiosk mode link */
    WlQuizResponseSourceSid[WlQuizResponseSourceSid["KIOSK"] = 7] = "KIOSK";
    /** Quiz response received by direct link */
    WlQuizResponseSourceSid[WlQuizResponseSourceSid["LINK"] = 1] = "LINK";
    /** Quiz response received by direct link */
    WlQuizResponseSourceSid[WlQuizResponseSourceSid["MANUAL"] = 5] = "MANUAL";
    /** Quiz response received during purchase process */
    WlQuizResponseSourceSid[WlQuizResponseSourceSid["PURCHASE"] = 4] = "PURCHASE";
    /** Quiz response received during registration process */
    WlQuizResponseSourceSid[WlQuizResponseSourceSid["REGISTRATION"] = 3] = "REGISTRATION";
})(WlQuizResponseSourceSid || (exports.WlQuizResponseSourceSid = WlQuizResponseSourceSid = {}));
/** Define colors of notice messages. */
var WlReceptionApplicationMemberInfoColorSid;
(function (WlReceptionApplicationMemberInfoColorSid) {
    /** Default for neutral, informative messages. Displayed in blue */
    WlReceptionApplicationMemberInfoColorSid[WlReceptionApplicationMemberInfoColorSid["BLUE"] = 1] = "BLUE";
    /** Positive messages. Displayed in green */
    WlReceptionApplicationMemberInfoColorSid[WlReceptionApplicationMemberInfoColorSid["GREEN"] = 2] = "GREEN";
    /** Mild negative messages to warn the user. Displayed in orange */
    WlReceptionApplicationMemberInfoColorSid[WlReceptionApplicationMemberInfoColorSid["ORANGE"] = 3] = "ORANGE";
    /** Negative messages with strong importance or urgency. Displayed in red */
    WlReceptionApplicationMemberInfoColorSid[WlReceptionApplicationMemberInfoColorSid["RED"] = 4] = "RED";
})(WlReceptionApplicationMemberInfoColorSid || (exports.WlReceptionApplicationMemberInfoColorSid = WlReceptionApplicationMemberInfoColorSid = {}));
/** Define types of icons for notice messages. */
var WlReceptionApplicationMemberInfoIconSid;
(function (WlReceptionApplicationMemberInfoIconSid) {
    /** Icon of an award ribbon. For celebration of an occasion (e.g. a client's first visit) */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["AWARD"] = 1] = "AWARD";
    /** Icon of a birthday cake. For birthday messages */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["CAKE"] = 2] = "CAKE";
    /** Icon of a signed contract */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["CONTRACT"] = 3] = "CONTRACT";
    /** Icon of a document with a slash. For the unsigned waiver message */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["DOCUMENT_SLASH"] = 4] = "DOCUMENT_SLASH";
    /** Icon of dollar sign. For messages relating to personal balance and amounts due */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["DOLLAR"] = 5] = "DOLLAR";
    /** Icon of a dumbbell. For messages relating to visits */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["DUMBBELL"] = 6] = "DUMBBELL";
    /** Icon of a form */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["FORM"] = 7] = "FORM";
    /** Icon of an "i". Used for general informative messages */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["INFO"] = 8] = "INFO";
    /** Icon of an "x". For messages communicating some important or urgent issue for the user */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["PROBLEM"] = 9] = "PROBLEM";
    /** Icon of an exclamation mark. For messages communicating a mild issue or cautioning the user */
    WlReceptionApplicationMemberInfoIconSid[WlReceptionApplicationMemberInfoIconSid["WARNING"] = 10] = "WARNING";
})(WlReceptionApplicationMemberInfoIconSid || (exports.WlReceptionApplicationMemberInfoIconSid = WlReceptionApplicationMemberInfoIconSid = {}));
/** List of sounds used for check ins. */
var WlReceptionDesignCheckInSoundSid;
(function (WlReceptionDesignCheckInSoundSid) {
    /** Error sound 1 to be played when self check in fails */
    WlReceptionDesignCheckInSoundSid[WlReceptionDesignCheckInSoundSid["ERROR_SOUND_1"] = 1] = "ERROR_SOUND_1";
    /** Error sound 2 to be played when self check in fails */
    WlReceptionDesignCheckInSoundSid[WlReceptionDesignCheckInSoundSid["ERROR_SOUND_2"] = 2] = "ERROR_SOUND_2";
    /** Error sound 3 to be played when self check in fails */
    WlReceptionDesignCheckInSoundSid[WlReceptionDesignCheckInSoundSid["ERROR_SOUND_3"] = 3] = "ERROR_SOUND_3";
    /** Success sound 1 to be played when self check in succeeds */
    WlReceptionDesignCheckInSoundSid[WlReceptionDesignCheckInSoundSid["SUCCESS_SOUND_1"] = 4] = "SUCCESS_SOUND_1";
    /** Success sound 2 to be played when self check in succeeds */
    WlReceptionDesignCheckInSoundSid[WlReceptionDesignCheckInSoundSid["SUCCESS_SOUND_2"] = 5] = "SUCCESS_SOUND_2";
    /** Success sound 3 to be played when self check in succeeds */
    WlReceptionDesignCheckInSoundSid[WlReceptionDesignCheckInSoundSid["SUCCESS_SOUND_3"] = 6] = "SUCCESS_SOUND_3";
})(WlReceptionDesignCheckInSoundSid || (exports.WlReceptionDesignCheckInSoundSid = WlReceptionDesignCheckInSoundSid = {}));
/** List of possible systems for promote. */
var WlBusinessPromotePromoteEnum;
(function (WlBusinessPromotePromoteEnum) {
    /** Promote to the program `FitCircle` of Explorer */
    WlBusinessPromotePromoteEnum[WlBusinessPromotePromoteEnum["FIT_CIRCLE"] = 8] = "FIT_CIRCLE";
    /** Promote to the program `FitPassport Discovery Pass` of Explorer */
    WlBusinessPromotePromoteEnum[WlBusinessPromotePromoteEnum["FIT_PASSPORT"] = 7] = "FIT_PASSPORT";
})(WlBusinessPromotePromoteEnum || (exports.WlBusinessPromotePromoteEnum = WlBusinessPromotePromoteEnum = {}));
/** A status of a seat of a pod of `FitCircle`. */
var WlExplorerCircleCircleSeatStatusEnum;
(function (WlExplorerCircleCircleSeatStatusEnum) {
    /** The member booked the class of the pod */
    WlExplorerCircleCircleSeatStatusEnum[WlExplorerCircleCircleSeatStatusEnum["BOOKED"] = 2] = "BOOKED";
    /** The member declined the seat, or used the re-roll */
    WlExplorerCircleCircleSeatStatusEnum[WlExplorerCircleCircleSeatStatusEnum["DECLINED"] = 3] = "DECLINED";
    /** The hold of the seat ran out before the member booked */
    WlExplorerCircleCircleSeatStatusEnum[WlExplorerCircleCircleSeatStatusEnum["EXPIRED"] = 4] = "EXPIRED";
    /** The booking failed: the class was full, or the member reached the cap of the classes of `FitCircle` at the */
    WlExplorerCircleCircleSeatStatusEnum[WlExplorerCircleCircleSeatStatusEnum["FAILED"] = 5] = "FAILED";
    /** The member cancelled the booking and left the pod */
    WlExplorerCircleCircleSeatStatusEnum[WlExplorerCircleCircleSeatStatusEnum["LEFT"] = 6] = "LEFT";
    /** The seat is offered to the member, who may book it while the hold lasts */
    WlExplorerCircleCircleSeatStatusEnum[WlExplorerCircleCircleSeatStatusEnum["OFFERED"] = 1] = "OFFERED";
})(WlExplorerCircleCircleSeatStatusEnum || (exports.WlExplorerCircleCircleSeatStatusEnum = WlExplorerCircleCircleSeatStatusEnum = {}));
/** A status of a pod of `FitCircle`: a small group of members for one class session */
var WlExplorerCircleCirclePodStatusEnum;
(function (WlExplorerCircleCirclePodStatusEnum) {
    /** The group runs: the least number of members for a pod  or more booked the */
    WlExplorerCircleCirclePodStatusEnum[WlExplorerCircleCirclePodStatusEnum["BOOKED"] = 2] = "BOOKED";
    /** Fewer than the least number of members for a pod  booked when the online */
    WlExplorerCircleCirclePodStatusEnum[WlExplorerCircleCirclePodStatusEnum["CANCELLED"] = 4] = "CANCELLED";
    /** The class took place */
    WlExplorerCircleCirclePodStatusEnum[WlExplorerCircleCirclePodStatusEnum["COMPLETED"] = 3] = "COMPLETED";
    /** The pod is made and its seats are offered */
    WlExplorerCircleCirclePodStatusEnum[WlExplorerCircleCirclePodStatusEnum["MATCHED"] = 1] = "MATCHED";
})(WlExplorerCircleCirclePodStatusEnum || (exports.WlExplorerCircleCirclePodStatusEnum = WlExplorerCircleCirclePodStatusEnum = {}));
/** A status of a search of `FitCircle`: a record "this member wants a pod". */
var WlExplorerCircleCircleSearchStatusEnum;
(function (WlExplorerCircleCircleSearchStatusEnum) {
    /** The search ran out: its time passed , or no fitting class is */
    WlExplorerCircleCircleSearchStatusEnum[WlExplorerCircleCircleSearchStatusEnum["EXPIRED"] = 3] = "EXPIRED";
    /** The member was put into a pod */
    WlExplorerCircleCircleSearchStatusEnum[WlExplorerCircleCircleSearchStatusEnum["MATCHED"] = 2] = "MATCHED";
    /** The search waits for a pod */
    WlExplorerCircleCircleSearchStatusEnum[WlExplorerCircleCircleSearchStatusEnum["OPEN"] = 1] = "OPEN";
    /** The member stopped the search */
    WlExplorerCircleCircleSearchStatusEnum[WlExplorerCircleCircleSearchStatusEnum["STOPPED"] = 4] = "STOPPED";
})(WlExplorerCircleCircleSearchStatusEnum || (exports.WlExplorerCircleCircleSearchStatusEnum = WlExplorerCircleCircleSearchStatusEnum = {}));
/** Source of a reservation that a client made through the application of Explorer. */
var WlExplorerReservationReservationSourceEnum;
(function (WlExplorerReservationReservationSourceEnum) {
    /** The visit is paid by the program `FitPassport Discovery Pass` */
    WlExplorerReservationReservationSourceEnum[WlExplorerReservationReservationSourceEnum["DISCOVERY_PASS"] = 1] = "DISCOVERY_PASS";
    /** The visit is paid by the program `FitCircle` */
    WlExplorerReservationReservationSourceEnum[WlExplorerReservationReservationSourceEnum["FIT_CIRCLE"] = 2] = "FIT_CIRCLE";
    /** The visit is paid in the ordinary way, as a single class */
    WlExplorerReservationReservationSourceEnum[WlExplorerReservationReservationSourceEnum["PAY_PER_CLASS"] = 3] = "PAY_PER_CLASS";
})(WlExplorerReservationReservationSourceEnum || (exports.WlExplorerReservationReservationSourceEnum = WlExplorerReservationReservationSourceEnum = {}));
/** List of user statuses for collectors. */
var WlCollectorDebtStatusSid;
(function (WlCollectorDebtStatusSid) {
    /** User is a debtor that was pending to be sent to collections but was removed from this list */
    WlCollectorDebtStatusSid[WlCollectorDebtStatusSid["FORGIVEN"] = 5] = "FORGIVEN";
    /** User has no debts */
    WlCollectorDebtStatusSid[WlCollectorDebtStatusSid["INNOCENT"] = 1] = "INNOCENT";
    /** User who are at least `i_day_due` days past due */
    WlCollectorDebtStatusSid[WlCollectorDebtStatusSid["OVERDUE"] = 6] = "OVERDUE";
    /** User is a debtor and pending to be sent to collections */
    WlCollectorDebtStatusSid[WlCollectorDebtStatusSid["PENDING"] = 2] = "PENDING";
    /** User is a debtor and already sent to collections */
    WlCollectorDebtStatusSid[WlCollectorDebtStatusSid["SENT"] = 4] = "SENT";
    /** User is a debtor but not pending to be sent to collections */
    WlCollectorDebtStatusSid[WlCollectorDebtStatusSid["SUSPECT"] = 3] = "SUSPECT";
    /** Special status of the debt to indicate that it is currently in update state */
    WlCollectorDebtStatusSid[WlCollectorDebtStatusSid["SYNC"] = 7] = "SYNC";
})(WlCollectorDebtStatusSid || (exports.WlCollectorDebtStatusSid = WlCollectorDebtStatusSid = {}));
/** List of possible plans for FitbuilderSubscription subscription. */
var WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid;
(function (WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid[WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid[WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid || (exports.WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid = WlBusinessAccountSubscriptionFitbuilderFitbuilderSubscriptionSid = {}));
/** Types of lead stages. */
var WlLeadStageLeadStageTypeSid;
(function (WlLeadStageLeadStageTypeSid) {
    /** A lead is lost - the client will not make a purchase */
    WlLeadStageLeadStageTypeSid[WlLeadStageLeadStageTypeSid["LOST"] = 3] = "LOST";
    /** A lead is still in the funnel - the business is working with the client */
    WlLeadStageLeadStageTypeSid[WlLeadStageLeadStageTypeSid["OPEN"] = 1] = "OPEN";
    /** A lead is won - the client is converted into a member */
    WlLeadStageLeadStageTypeSid[WlLeadStageLeadStageTypeSid["WON"] = 2] = "WON";
})(WlLeadStageLeadStageTypeSid || (exports.WlLeadStageLeadStageTypeSid = WlLeadStageLeadStageTypeSid = {}));
/** Shapes of lead stage icons. */
var WlLeadStageLeadStageShapeSid;
(function (WlLeadStageLeadStageShapeSid) {
    /** Circle */
    WlLeadStageLeadStageShapeSid[WlLeadStageLeadStageShapeSid["CIRCLE"] = 1] = "CIRCLE";
    /** Hexagon */
    WlLeadStageLeadStageShapeSid[WlLeadStageLeadStageShapeSid["HEXAGON"] = 2] = "HEXAGON";
    /** Oval */
    WlLeadStageLeadStageShapeSid[WlLeadStageLeadStageShapeSid["OVAL"] = 3] = "OVAL";
    /** Pentagon */
    WlLeadStageLeadStageShapeSid[WlLeadStageLeadStageShapeSid["PENTAGON"] = 4] = "PENTAGON";
    /** Rectangle */
    WlLeadStageLeadStageShapeSid[WlLeadStageLeadStageShapeSid["RECTANGLE"] = 5] = "RECTANGLE";
    /** Square */
    WlLeadStageLeadStageShapeSid[WlLeadStageLeadStageShapeSid["SQUARE"] = 6] = "SQUARE";
    /** Star */
    WlLeadStageLeadStageShapeSid[WlLeadStageLeadStageShapeSid["STAR"] = 7] = "STAR";
})(WlLeadStageLeadStageShapeSid || (exports.WlLeadStageLeadStageShapeSid = WlLeadStageLeadStageShapeSid = {}));
/** Who manages the lead stages of the locations of an Enterprise. */
var WlLeadStageLeadStageManagerSid;
(function (WlLeadStageLeadStageManagerSid) {
    /** Each location manages its own lead stages, also after the Enterprise Headquarters pushed its stages to it */
    WlLeadStageLeadStageManagerSid[WlLeadStageLeadStageManagerSid["EACH_LOCATION"] = 1] = "EACH_LOCATION";
    /** The Enterprise Headquarters manages the lead stages. A location that received a push can view its stages, but */
    WlLeadStageLeadStageManagerSid[WlLeadStageLeadStageManagerSid["HEADQUARTERS"] = 2] = "HEADQUARTERS";
})(WlLeadStageLeadStageManagerSid || (exports.WlLeadStageLeadStageManagerSid = WlLeadStageLeadStageManagerSid = {}));
/** System-defined lead stages. */
var WlLeadStageLeadStageSystemSid;
(function (WlLeadStageLeadStageSystemSid) {
    /** A lead which was contacted by a staff member */
    WlLeadStageLeadStageSystemSid[WlLeadStageLeadStageSystemSid["CONTACTED"] = 6] = "CONTACTED";
    /** A lead which is being actively worked with and is close to a purchase */
    WlLeadStageLeadStageSystemSid[WlLeadStageLeadStageSystemSid["HOT"] = 2] = "HOT";
    /** A lead which was lost */
    WlLeadStageLeadStageSystemSid[WlLeadStageLeadStageSystemSid["LOST"] = 5] = "LOST";
    /** A newly captured lead. This stage is set to a client when they are added as a lead */
    WlLeadStageLeadStageSystemSid[WlLeadStageLeadStageSystemSid["NEW"] = 1] = "NEW";
    /** A lead which has shown some interest, but is not ready to purchase yet */
    WlLeadStageLeadStageSystemSid[WlLeadStageLeadStageSystemSid["WARM"] = 3] = "WARM";
    /** A lead which was successfully converted into a client */
    WlLeadStageLeadStageSystemSid[WlLeadStageLeadStageSystemSid["WON"] = 4] = "WON";
})(WlLeadStageLeadStageSystemSid || (exports.WlLeadStageLeadStageSystemSid = WlLeadStageLeadStageSystemSid = {}));
/** List of ages, which are suitable for visiting this location. */
var RsAgeSid;
(function (RsAgeSid) {
    /** An Adaptive / Inclusive Programs */
    RsAgeSid[RsAgeSid["ADAPTIVE"] = 5] = "ADAPTIVE";
    /** An adult */
    RsAgeSid[RsAgeSid["ADULT"] = 2] = "ADULT";
    /** A kid */
    RsAgeSid[RsAgeSid["KID"] = 1] = "KID";
    /** Natal */
    RsAgeSid[RsAgeSid["NATAL"] = 4] = "NATAL";
    /** Senior */
    RsAgeSid[RsAgeSid["SENIOR"] = 3] = "SENIOR";
})(RsAgeSid || (exports.RsAgeSid = RsAgeSid = {}));
/** Type of facilities available at a location. */
var RsFacilitySid;
(function (RsFacilitySid) {
    /** The location has accessible parking */
    RsFacilitySid[RsFacilitySid["ACCESSIBLE_PARKING"] = 18] = "ACCESSIBLE_PARKING";
    /** The location allows app check-in */
    RsFacilitySid[RsFacilitySid["APP_CHECK_IN"] = 22] = "APP_CHECK_IN";
    /** The location has aquatic wheelchair access */
    RsFacilitySid[RsFacilitySid["AQUATIC_WHEELCHAIR_ACCESS"] = 24] = "AQUATIC_WHEELCHAIR_ACCESS";
    /** This location has Asian owned */
    RsFacilitySid[RsFacilitySid["ASIAN_OWNED"] = 23] = "ASIAN_OWNED";
    /** This location has barre equipment */
    RsFacilitySid[RsFacilitySid["BARRE_EQUIPMENT"] = 25] = "BARRE_EQUIPMENT";
    /** This location has basketball courts */
    RsFacilitySid[RsFacilitySid["BASKETBALL_COURTS"] = 8] = "BASKETBALL_COURTS";
    /** This location has bike racks */
    RsFacilitySid[RsFacilitySid["BIKE_RACKS"] = 26] = "BIKE_RACKS";
    /** This location is black owned */
    RsFacilitySid[RsFacilitySid["BLACK_OWNED"] = 27] = "BLACK_OWNED";
    /** This location has boxing rings or heavy bags */
    RsFacilitySid[RsFacilitySid["BOXING_RINGS_HEAVY_BAGS"] = 28] = "BOXING_RINGS_HEAVY_BAGS";
    /** This location has cardio machines */
    RsFacilitySid[RsFacilitySid["CARDIO_MACHINES"] = 29] = "CARDIO_MACHINES";
    /** This location has change rooms */
    RsFacilitySid[RsFacilitySid["CHANGE_ROOM"] = 1] = "CHANGE_ROOM";
    /** This location has childcare services */
    RsFacilitySid[RsFacilitySid["CHILDCARE"] = 14] = "CHILDCARE";
    /** This location has classrooms */
    RsFacilitySid[RsFacilitySid["CLASSROOMS"] = 30] = "CLASSROOMS";
    /** This location has climbing bouldering wall */
    RsFacilitySid[RsFacilitySid["CLIMBING_BOULDERING_WALL"] = 31] = "CLIMBING_BOULDERING_WALL";
    /** This location has climbing walls */
    RsFacilitySid[RsFacilitySid["CLIMBING_WALLS"] = 32] = "CLIMBING_WALLS";
    /** This location is close to public transit */
    RsFacilitySid[RsFacilitySid["CLOSE_PUBLIC_TRANSIT"] = 33] = "CLOSE_PUBLIC_TRANSIT";
    /** This location has cold plunge */
    RsFacilitySid[RsFacilitySid["COLD_PLUNGE"] = 34] = "COLD_PLUNGE";
    /** This location has couples treatment rooms */
    RsFacilitySid[RsFacilitySid["COUPLES_TREATMENT_ROOMS"] = 35] = "COUPLES_TREATMENT_ROOMS";
    /** This location has cryotherapy */
    RsFacilitySid[RsFacilitySid["CRYOTHERAPY"] = 36] = "CRYOTHERAPY";
    /** This location has diaper changing stations */
    RsFacilitySid[RsFacilitySid["DIAPER_CHANGING_STATIONS"] = 37] = "DIAPER_CHANGING_STATIONS";
    /** This location is disability owned */
    RsFacilitySid[RsFacilitySid["DISABILITY_OWNED"] = 38] = "DISABILITY_OWNED";
    /** This location has eco-friendly practices */
    RsFacilitySid[RsFacilitySid["ECO_FRIENDLY_PRACTICES"] = 39] = "ECO_FRIENDLY_PRACTICES";
    /** This location has elevator ramps */
    RsFacilitySid[RsFacilitySid["ELEVATOR_RAMPS"] = 40] = "ELEVATOR_RAMPS";
    /** This location has equestrian facilities */
    RsFacilitySid[RsFacilitySid["EQUESTRIAN_FACILITIES"] = 41] = "EQUESTRIAN_FACILITIES";
    /** This location has equipment rentals */
    RsFacilitySid[RsFacilitySid["EQUIPMENT_RENTALS"] = 19] = "EQUIPMENT_RENTALS";
    /** This location is ESA friendly */
    RsFacilitySid[RsFacilitySid["ESA_FRIENDLY"] = 42] = "ESA_FRIENDLY";
    /** This location has EV charging stations */
    RsFacilitySid[RsFacilitySid["EV_CHARGING_STATIONS"] = 43] = "EV_CHARGING_STATIONS";
    /** This location is family friendly */
    RsFacilitySid[RsFacilitySid["FAMILY_FRIENDLY"] = 44] = "FAMILY_FRIENDLY";
    /** This location is family owned */
    RsFacilitySid[RsFacilitySid["FAMILY_OWNED"] = 45] = "FAMILY_OWNED";
    /** This location has family restroom */
    RsFacilitySid[RsFacilitySid["FAMILY_RESTROOM"] = 46] = "FAMILY_RESTROOM";
    /** This location has food drink */
    RsFacilitySid[RsFacilitySid["FOOD_DRINK"] = 20] = "FOOD_DRINK";
    /** This location has free weights area */
    RsFacilitySid[RsFacilitySid["FREE_WEIGHTS_AREA"] = 47] = "FREE_WEIGHTS_AREA";
    /** This location has gender neutral restroom */
    RsFacilitySid[RsFacilitySid["GENDER_NEUTRAL_RESTROOM"] = 48] = "GENDER_NEUTRAL_RESTROOM";
    /** This location has group fitness studio */
    RsFacilitySid[RsFacilitySid["GROUP_FITNESS_STUDIO"] = 49] = "GROUP_FITNESS_STUDIO";
    /** This location has hair styling stations */
    RsFacilitySid[RsFacilitySid["HAIR_STYLING_STATIONS"] = 50] = "HAIR_STYLING_STATIONS";
    /** This location has hot tub */
    RsFacilitySid[RsFacilitySid["HOT_TUB"] = 51] = "HOT_TUB";
    /** This location has hydrotherapy */
    RsFacilitySid[RsFacilitySid["HYDROTHERAPY"] = 52] = "HYDROTHERAPY";
    /** This location has ice skating rinks */
    RsFacilitySid[RsFacilitySid["ICE_SKATING_RINKS"] = 53] = "ICE_SKATING_RINKS";
    /** This location is indigenous owned */
    RsFacilitySid[RsFacilitySid["INDIGENOUS_OWNED"] = 54] = "INDIGENOUS_OWNED";
    /** This location has indoor turf field */
    RsFacilitySid[RsFacilitySid["INDOOR_TURF_FIELD"] = 55] = "INDOOR_TURF_FIELD";
    /** This location has a juice bar */
    RsFacilitySid[RsFacilitySid["JUICE_BAR"] = 15] = "JUICE_BAR";
    /** This location has lactation room */
    RsFacilitySid[RsFacilitySid["LACTATION_ROOM"] = 56] = "LACTATION_ROOM";
    /** This location has laser treatments */
    RsFacilitySid[RsFacilitySid["LASER_TREATMENTS"] = 58] = "LASER_TREATMENTS";
    /** This location is Latinx owned */
    RsFacilitySid[RsFacilitySid["LATINX_OWNED"] = 57] = "LATINX_OWNED";
    /** This location is LEED certified building */
    RsFacilitySid[RsFacilitySid["LEED_CERTIFIED_BUILDING"] = 59] = "LEED_CERTIFIED_BUILDING";
    /** This location is LGBTQ friendly */
    RsFacilitySid[RsFacilitySid["LGBTQ_FRIENDLY"] = 60] = "LGBTQ_FRIENDLY";
    /** This location is LGBTQ owned */
    RsFacilitySid[RsFacilitySid["LGBTQ_OWNED"] = 61] = "LGBTQ_OWNED";
    /** This location has lockers available for clients */
    RsFacilitySid[RsFacilitySid["LOCKERS"] = 2] = "LOCKERS";
    /** This location has manicure/pedicure stations */
    RsFacilitySid[RsFacilitySid["MANICURE_PEDICURE_STATIONS"] = 62] = "MANICURE_PEDICURE_STATIONS";
    /** This location has massage tables/chairs */
    RsFacilitySid[RsFacilitySid["MASSAGE_TABLES_CHAIRS"] = 63] = "MASSAGE_TABLES_CHAIRS";
    /** This location has meditation/quiet room */
    RsFacilitySid[RsFacilitySid["MEDITATION_QUIET_ROOM"] = 64] = "MEDITATION_QUIET_ROOM";
    /** This location has music practice rooms */
    RsFacilitySid[RsFacilitySid["MUSIC_PRACTICE_ROOMS"] = 65] = "MUSIC_PRACTICE_ROOMS";
    /** This location is neurodiverse friendly */
    RsFacilitySid[RsFacilitySid["NEURODIVERSE_FRIENDLY"] = 66] = "NEURODIVERSE_FRIENDLY";
    /** This location has ninja/parkour structures */
    RsFacilitySid[RsFacilitySid["NINJA_PARKOUR_STRUCTURES"] = 67] = "NINJA_PARKOUR_STRUCTURES";
    /** This location has site parking for clients */
    RsFacilitySid[RsFacilitySid["ON_SITE_PARKING"] = 16] = "ON_SITE_PARKING";
    /** This location has outdoor sports field */
    RsFacilitySid[RsFacilitySid["OUTDOOR_SPORTS_FIELD"] = 68] = "OUTDOOR_SPORTS_FIELD";
    /** This location has outdoor training space */
    RsFacilitySid[RsFacilitySid["OUTDOOR_TRAINING_SPACE"] = 69] = "OUTDOOR_TRAINING_SPACE";
    /** This location has parking nearby for clients */
    RsFacilitySid[RsFacilitySid["PARKING_NEARBY"] = 17] = "PARKING_NEARBY";
    /** This location is pet friendly */
    RsFacilitySid[RsFacilitySid["PET_FRIENDLY"] = 70] = "PET_FRIENDLY";
    /** This location has pickleball courts */
    RsFacilitySid[RsFacilitySid["PICKLEBALL_COURTS"] = 72] = "PICKLEBALL_COURTS";
    /** This location has pilates reformers */
    RsFacilitySid[RsFacilitySid["PILATES_REFORMERS"] = 71] = "PILATES_REFORMERS";
    /** This location has pole/aerial equipment */
    RsFacilitySid[RsFacilitySid["POLE_AERIAL_EQUIPMENT"] = 73] = "POLE_AERIAL_EQUIPMENT";
    /** This location has pool lift */
    RsFacilitySid[RsFacilitySid["POOL_LIFT"] = 74] = "POOL_LIFT";
    /** This location has private treatment rooms */
    RsFacilitySid[RsFacilitySid["PRIVATE_TREATMENT_ROOMS"] = 75] = "PRIVATE_TREATMENT_ROOMS";
    /** This location has a pro-shop */
    RsFacilitySid[RsFacilitySid["PRO_SHOP"] = 12] = "PRO_SHOP";
    /** This location has racquetball courts */
    RsFacilitySid[RsFacilitySid["RACQUETBALL_COURTS"] = 7] = "RACQUETBALL_COURTS";
    /** This location has rehab equipment */
    RsFacilitySid[RsFacilitySid["REHAB_EQUIPMENT"] = 76] = "REHAB_EQUIPMENT";
    /** This location has running track */
    RsFacilitySid[RsFacilitySid["RUNNING_TRACK"] = 77] = "RUNNING_TRACK";
    /** This location is safe space certified */
    RsFacilitySid[RsFacilitySid["SAFE_SPACE_CERTIFIED"] = 78] = "SAFE_SPACE_CERTIFIED";
    /** This location has saunas */
    RsFacilitySid[RsFacilitySid["SAUNA"] = 10] = "SAUNA";
    /** This location is senior friendly */
    RsFacilitySid[RsFacilitySid["SENIOR_FRIENDLY"] = 79] = "SENIOR_FRIENDLY";
    /** This location has showers */
    RsFacilitySid[RsFacilitySid["SHOWERS"] = 4] = "SHOWERS";
    /** This location has smart fitness equipment */
    RsFacilitySid[RsFacilitySid["SMART_FITNESS_EQUIPMENT"] = 80] = "SMART_FITNESS_EQUIPMENT";
    /** This location has a spa */
    RsFacilitySid[RsFacilitySid["SPA"] = 9] = "SPA";
    /** This location has spin bikes */
    RsFacilitySid[RsFacilitySid["SPIN_BIKES"] = 81] = "SPIN_BIKES";
    /** This location has squash courts */
    RsFacilitySid[RsFacilitySid["SQUASH_COURTS"] = 6] = "SQUASH_COURTS";
    /** This location has steam room */
    RsFacilitySid[RsFacilitySid["STEAM_ROOM"] = 82] = "STEAM_ROOM";
    /** This location has strength machines */
    RsFacilitySid[RsFacilitySid["STRENGTH_MACHINES"] = 83] = "STRENGTH_MACHINES";
    /** This location has a swimming pool */
    RsFacilitySid[RsFacilitySid["SWIMMING_POOL"] = 11] = "SWIMMING_POOL";
    /** This location has tanning beds */
    RsFacilitySid[RsFacilitySid["TANNING_BEDS"] = 84] = "TANNING_BEDS";
    /** This location has tattoo equipment */
    RsFacilitySid[RsFacilitySid["TATTOO_EQUIPMENT"] = 85] = "TATTOO_EQUIPMENT";
    /** This location provides towel service */
    RsFacilitySid[RsFacilitySid["TOWEL_SERVICE"] = 5] = "TOWEL_SERVICE";
    /** This location is trauma informed */
    RsFacilitySid[RsFacilitySid["TRAUMA_INFORMED"] = 86] = "TRAUMA_INFORMED";
    /** This location has turf/functional training */
    RsFacilitySid[RsFacilitySid["TURF_FUNCTIONAL_TRAINING"] = 87] = "TURF_FUNCTIONAL_TRAINING";
    /** This location is veteran owned */
    RsFacilitySid[RsFacilitySid["VETERAN_OWNED"] = 89] = "VETERAN_OWNED";
    /** This location offers virtual/hybrid classes */
    RsFacilitySid[RsFacilitySid["VIRTUAL_HYBRID_CLASSES"] = 88] = "VIRTUAL_HYBRID_CLASSES";
    /** This location has washrooms for clients */
    RsFacilitySid[RsFacilitySid["WASHROOMS"] = 3] = "WASHROOMS";
    /** This location has wheelchair accessible entrance */
    RsFacilitySid[RsFacilitySid["WHEELCHAIR_ACCESSIBLE_ENTRANCE"] = 90] = "WHEELCHAIR_ACCESSIBLE_ENTRANCE";
    /** This location has wheelchair accessible restroom */
    RsFacilitySid[RsFacilitySid["WHEELCHAIR_ACCESSIBLE_RESTROOM"] = 91] = "WHEELCHAIR_ACCESSIBLE_RESTROOM";
    /** This location has a woman's only area */
    RsFacilitySid[RsFacilitySid["WOMAN_ONLY_AREA"] = 13] = "WOMAN_ONLY_AREA";
    /** This location is women owned */
    RsFacilitySid[RsFacilitySid["WOMEN_OWNED"] = 92] = "WOMEN_OWNED";
    /** This location has zero depth entry pool */
    RsFacilitySid[RsFacilitySid["ZERO_DEPTH_ENTRY_POOL"] = 93] = "ZERO_DEPTH_ENTRY_POOL";
})(RsFacilitySid || (exports.RsFacilitySid = RsFacilitySid = {}));
/** A list of service price types. */
var RsServicePriceSid;
(function (RsServicePriceSid) {
    /** Fixed price */
    RsServicePriceSid[RsServicePriceSid["FIXED"] = 1] = "FIXED";
    /** No need to pay */
    RsServicePriceSid[RsServicePriceSid["FREE"] = 2] = "FREE";
    /** Hide price */
    RsServicePriceSid[RsServicePriceSid["HIDE"] = 4] = "HIDE";
    /** Various price */
    RsServicePriceSid[RsServicePriceSid["VARIES"] = 3] = "VARIES";
})(RsServicePriceSid || (exports.RsServicePriceSid = RsServicePriceSid = {}));
/** Age restriction statuses. */
var WlServiceAgeRestrictionStatusSid;
(function (WlServiceAgeRestrictionStatusSid) {
    /** Client age must be between limits */
    WlServiceAgeRestrictionStatusSid[WlServiceAgeRestrictionStatusSid["AGE_BETWEEN"] = 2] = "AGE_BETWEEN";
    /** Client is available to book service */
    WlServiceAgeRestrictionStatusSid[WlServiceAgeRestrictionStatusSid["AVAILABLE"] = 1] = "AVAILABLE";
    /** Client age must be less then max age */
    WlServiceAgeRestrictionStatusSid[WlServiceAgeRestrictionStatusSid["MAX_AGE"] = 3] = "MAX_AGE";
    /** Client age must be great then min age */
    WlServiceAgeRestrictionStatusSid[WlServiceAgeRestrictionStatusSid["MIN_AGE"] = 4] = "MIN_AGE";
})(WlServiceAgeRestrictionStatusSid || (exports.WlServiceAgeRestrictionStatusSid = WlServiceAgeRestrictionStatusSid = {}));
/** Types of assets' images. */
var WlResourceImageImageSid;
(function (WlResourceImageImageSid) {
    /** Predefined icon */
    WlResourceImageImageSid[WlResourceImageImageSid["ICON"] = 2] = "ICON";
    /** Manually uploaded picture */
    WlResourceImageImageSid[WlResourceImageImageSid["PICTURE"] = 3] = "PICTURE";
    /** Geometric figure */
    WlResourceImageImageSid[WlResourceImageImageSid["SHAPE"] = 1] = "SHAPE";
})(WlResourceImageImageSid || (exports.WlResourceImageImageSid = WlResourceImageImageSid = {}));
/** Predefined icons for assets. */
var WlResourceImageImageIconSid;
(function (WlResourceImageImageIconSid) {
    /** Training bench */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["BENCH"] = 1] = "BENCH";
    /** Exercise bike */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["BIKE_1"] = 2] = "BIKE_1";
    /** Exercise bike */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["BIKE_2"] = 3] = "BIKE_2";
    /** Exercise bike */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["BIKE_3"] = 4] = "BIKE_3";
    /** Exercise bike */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["BIKE_4"] = 5] = "BIKE_4";
    /** Exercise bike */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["BIKE_5"] = 6] = "BIKE_5";
    /** Exercise bike */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["BIKE_6"] = 7] = "BIKE_6";
    /** Boot */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["BOOT"] = 8] = "BOOT";
    /** Door */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["DOOR"] = 9] = "DOOR";
    /** Fan */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["FAN_1"] = 10] = "FAN_1";
    /** Fan */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["FAN_2"] = 11] = "FAN_2";
    /** Man */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["MAN"] = 12] = "MAN";
    /** Mat */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["MAT"] = 13] = "MAT";
    /** Mirror */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["MIRROR"] = 14] = "MIRROR";
    /** Orbitrack */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["ORBITRACK_1"] = 15] = "ORBITRACK_1";
    /** Orbitrack */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["ORBITRACK_2"] = 16] = "ORBITRACK_2";
    /** Orbitrack */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["ORBITRACK_3"] = 17] = "ORBITRACK_3";
    /** Orbitrack */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["ORBITRACK_4"] = 18] = "ORBITRACK_4";
    /** Orbitrack */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["ORBITRACK_5"] = 19] = "ORBITRACK_5";
    /** Orbitrack */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["ORBITRACK_6"] = 20] = "ORBITRACK_6";
    /** Boxing punch */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["PUNCH_1"] = 21] = "PUNCH_1";
    /** Boxing punch */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["PUNCH_2"] = 22] = "PUNCH_2";
    /** Rectangle */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["RECTANGLE"] = 23] = "RECTANGLE";
    /** Loudspeaker */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["SPEAKER"] = 24] = "SPEAKER";
    /** Treadmill */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["TREADMILL_1"] = 25] = "TREADMILL_1";
    /** Treadmill */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["TREADMILL_2"] = 26] = "TREADMILL_2";
    /** TV */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["TV"] = 27] = "TV";
    /** Twines */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["TWINE"] = 28] = "TWINE";
    /** Weight */
    WlResourceImageImageIconSid[WlResourceImageImageIconSid["WEIGHT"] = 29] = "WEIGHT";
})(WlResourceImageImageIconSid || (exports.WlResourceImageImageIconSid = WlResourceImageImageIconSid = {}));
/** The kinds of shapes that can be used as an assets' images. */
var WlResourceImageImageShapeSid;
(function (WlResourceImageImageShapeSid) {
    /** Circle */
    WlResourceImageImageShapeSid[WlResourceImageImageShapeSid["CIRCLE"] = 1] = "CIRCLE";
    /** Rectangle */
    WlResourceImageImageShapeSid[WlResourceImageImageShapeSid["RECTANGLE"] = 2] = "RECTANGLE";
    /** Square */
    WlResourceImageImageShapeSid[WlResourceImageImageShapeSid["SQUARE"] = 3] = "SQUARE";
    /** Triangle */
    WlResourceImageImageShapeSid[WlResourceImageImageShapeSid["TRIANGLE"] = 4] = "TRIANGLE";
})(WlResourceImageImageShapeSid || (exports.WlResourceImageImageShapeSid = WlResourceImageImageShapeSid = {}));
/** State of displaying applicable purchase options during booking for staff and client. */
var WlServiceEditPromotionAvailableModeSid;
(function (WlServiceEditPromotionAvailableModeSid) {
    /** Display applicable purchase options during booking for clients and staff members */
    WlServiceEditPromotionAvailableModeSid[WlServiceEditPromotionAvailableModeSid["DISPLAY"] = 1] = "DISPLAY";
    /** Hide applicable purchase options from clients and staff members */
    WlServiceEditPromotionAvailableModeSid[WlServiceEditPromotionAvailableModeSid["HIDE"] = 3] = "HIDE";
    /** Hide applicable purchase options from clients */
    WlServiceEditPromotionAvailableModeSid[WlServiceEditPromotionAvailableModeSid["HIDE_FROM_CLIENTS"] = 2] = "HIDE_FROM_CLIENTS";
})(WlServiceEditPromotionAvailableModeSid || (exports.WlServiceEditPromotionAvailableModeSid = WlServiceEditPromotionAvailableModeSid = {}));
/** A list of client booking flow types. */
var RsServiceRequireSid;
(function (RsServiceRequireSid) {
    /** Some part of the price is required. Type of the deposit can be flat or percentage */
    RsServiceRequireSid[RsServiceRequireSid["ADVANCE"] = 4] = "ADVANCE";
    /** Full payment is required */
    RsServiceRequireSid[RsServiceRequireSid["FULL"] = 2] = "FULL";
    /** Nothing is required */
    RsServiceRequireSid[RsServiceRequireSid["NOTHING"] = 1] = "NOTHING";
    /** Clients can book, but online purchase is not available */
    RsServiceRequireSid[RsServiceRequireSid["OFFLINE"] = 6] = "OFFLINE";
    /** Credit card authorisation without payment is required */
    RsServiceRequireSid[RsServiceRequireSid["ZERO"] = 5] = "ZERO";
})(RsServiceRequireSid || (exports.RsServiceRequireSid = RsServiceRequireSid = {}));
/** Manages types of users action. */
var RsVisitActionSid;
(function (RsVisitActionSid) {
    /** User action undefined and must be set manually */
    RsVisitActionSid[RsVisitActionSid["PENDING"] = 3] = "PENDING";
    /** User no show on visit */
    RsVisitActionSid[RsVisitActionSid["TRUANCY"] = 2] = "TRUANCY";
    /** User made visit */
    RsVisitActionSid[RsVisitActionSid["VISIT"] = 1] = "VISIT";
})(RsVisitActionSid || (exports.RsVisitActionSid = RsVisitActionSid = {}));
/** Types of the shapes. */
var WlResourceLayoutShapeLayoutShapeSid;
(function (WlResourceLayoutShapeLayoutShapeSid) {
    /** Circles */
    WlResourceLayoutShapeLayoutShapeSid[WlResourceLayoutShapeLayoutShapeSid["CIRCLE"] = 2] = "CIRCLE";
    /** Pies */
    WlResourceLayoutShapeLayoutShapeSid[WlResourceLayoutShapeLayoutShapeSid["PIE"] = 3] = "PIE";
    /** Rectangles and squares */
    WlResourceLayoutShapeLayoutShapeSid[WlResourceLayoutShapeLayoutShapeSid["RECTANGLE"] = 1] = "RECTANGLE";
})(WlResourceLayoutShapeLayoutShapeSid || (exports.WlResourceLayoutShapeLayoutShapeSid = WlResourceLayoutShapeLayoutShapeSid = {}));
/** Available sizes of the elements on the layout. */
var WlResourceLayoutLayoutItemSizeSid;
(function (WlResourceLayoutLayoutItemSizeSid) {
    /** Big elements */
    WlResourceLayoutLayoutItemSizeSid[WlResourceLayoutLayoutItemSizeSid["LARGE"] = 1] = "LARGE";
    /** Medium elements */
    WlResourceLayoutLayoutItemSizeSid[WlResourceLayoutLayoutItemSizeSid["MEDIUM"] = 2] = "MEDIUM";
    /** Small elements */
    WlResourceLayoutLayoutItemSizeSid[WlResourceLayoutLayoutItemSizeSid["SMALL"] = 3] = "SMALL";
})(WlResourceLayoutLayoutItemSizeSid || (exports.WlResourceLayoutLayoutItemSizeSid = WlResourceLayoutLayoutItemSizeSid = {}));
/** List of rewards prize types. */
var RsRewardPrizeSid;
(function (RsRewardPrizeSid) {
    /** Award Custom Prize */
    RsRewardPrizeSid[RsRewardPrizeSid["CUSTOM"] = 6] = "CUSTOM";
    /** Award Percentage or Flat Discounts on Items for Sale */
    RsRewardPrizeSid[RsRewardPrizeSid["DISCOUNT"] = 2] = "DISCOUNT";
    /** Award Free Classes/Appointments/Workshops/Enrollments/Events */
    RsRewardPrizeSid[RsRewardPrizeSid["FREE_ITEM"] = 1] = "FREE_ITEM";
    /** Award Membership */
    RsRewardPrizeSid[RsRewardPrizeSid["MEMBERSHIP"] = 7] = "MEMBERSHIP";
})(RsRewardPrizeSid || (exports.RsRewardPrizeSid = RsRewardPrizeSid = {}));
/** List of default categories of the rewards. */
var RsRewardActionCategorySid;
(function (RsRewardActionCategorySid) {
    /** Booking and visiting rewards */
    RsRewardActionCategorySid[RsRewardActionCategorySid["ATTENDANCE"] = 1] = "ATTENDANCE";
    /** Rewards for spending money */
    RsRewardActionCategorySid[RsRewardActionCategorySid["PURCHASE"] = 2] = "PURCHASE";
    /** Rewards for referrals */
    RsRewardActionCategorySid[RsRewardActionCategorySid["REFER"] = 7] = "REFER";
    /** Rewards for reviewing a business */
    RsRewardActionCategorySid[RsRewardActionCategorySid["REVIEW"] = 3] = "REVIEW";
    /** Social networks rewards */
    RsRewardActionCategorySid[RsRewardActionCategorySid["SOCIAL"] = 4] = "SOCIAL";
    /** Rewards for significant user events */
    RsRewardActionCategorySid[RsRewardActionCategorySid["USER"] = 5] = "USER";
})(RsRewardActionCategorySid || (exports.RsRewardActionCategorySid = RsRewardActionCategorySid = {}));
/** A list of types object for share post to social network. */
var WlSocialShareShareObjectSid;
(function (WlSocialShareShareObjectSid) {
    /** Book */
    WlSocialShareShareObjectSid[WlSocialShareShareObjectSid["BOOK"] = 4] = "BOOK";
    /** Location */
    WlSocialShareShareObjectSid[WlSocialShareShareObjectSid["LOCATION"] = 3] = "LOCATION";
    /** Purchase */
    WlSocialShareShareObjectSid[WlSocialShareShareObjectSid["PURCHASE"] = 1] = "PURCHASE";
    /** Review */
    WlSocialShareShareObjectSid[WlSocialShareShareObjectSid["REVIEW"] = 2] = "REVIEW";
})(WlSocialShareShareObjectSid || (exports.WlSocialShareShareObjectSid = WlSocialShareShareObjectSid = {}));
/** Widget analytics checkout types. */
var WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid;
(function (WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid) {
    /** Booking checkout type */
    WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid[WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid["BOOKING"] = 3] = "BOOKING";
    /** Store purchase checkout type */
    WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid[WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid["STORE_PURCHASE"] = 2] = "STORE_PURCHASE";
})(WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid || (exports.WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid = WlWidgetAnalyticsWidgetAnalyticsCheckoutTypeSid = {}));
/** Widget analytics event types. */
var WlWidgetAnalyticsWidgetAnalyticsEventSid;
(function (WlWidgetAnalyticsWidgetAnalyticsEventSid) {
    /** Checkout abandonment event */
    WlWidgetAnalyticsWidgetAnalyticsEventSid[WlWidgetAnalyticsWidgetAnalyticsEventSid["ABANDONED_CHECKOUT"] = 1] = "ABANDONED_CHECKOUT";
    /** Begin checkout event */
    WlWidgetAnalyticsWidgetAnalyticsEventSid[WlWidgetAnalyticsWidgetAnalyticsEventSid["BEGIN_CHECKOUT"] = 2] = "BEGIN_CHECKOUT";
    /** Purchase event */
    WlWidgetAnalyticsWidgetAnalyticsEventSid[WlWidgetAnalyticsWidgetAnalyticsEventSid["PURCHASE"] = 3] = "PURCHASE";
})(WlWidgetAnalyticsWidgetAnalyticsEventSid || (exports.WlWidgetAnalyticsWidgetAnalyticsEventSid = WlWidgetAnalyticsWidgetAnalyticsEventSid = {}));
/** Widget analytics event schema versions. */
var WlWidgetAnalyticsWidgetAnalyticsEventVersionSid;
(function (WlWidgetAnalyticsWidgetAnalyticsEventVersionSid) {
    /** Initial event schema */
    WlWidgetAnalyticsWidgetAnalyticsEventVersionSid[WlWidgetAnalyticsWidgetAnalyticsEventVersionSid["V1"] = 1] = "V1";
})(WlWidgetAnalyticsWidgetAnalyticsEventVersionSid || (exports.WlWidgetAnalyticsWidgetAnalyticsEventVersionSid = WlWidgetAnalyticsWidgetAnalyticsEventVersionSid = {}));
/** `WebAuthn` `credentialDeviceType` values, per the `WebAuthn` specification. */
var CorePassportPasskeyPasskeyDeviceTypeEnum;
(function (CorePassportPasskeyPasskeyDeviceTypeEnum) {
    /** The credential is bound to a single physical authenticator and cannot be backed up or */
    CorePassportPasskeyPasskeyDeviceTypeEnum[CorePassportPasskeyPasskeyDeviceTypeEnum["SINGLE_DEVICE"] = 1] = "SINGLE_DEVICE";
    /** The credential can be backed up and synced across multiple devices, for example through */
    CorePassportPasskeyPasskeyDeviceTypeEnum[CorePassportPasskeyPasskeyDeviceTypeEnum["MULTI_DEVICE"] = 2] = "MULTI_DEVICE";
})(CorePassportPasskeyPasskeyDeviceTypeEnum || (exports.CorePassportPasskeyPasskeyDeviceTypeEnum = CorePassportPasskeyPasskeyDeviceTypeEnum = {}));
/** Statuses of a registered passkey credential. */
var CorePassportPasskeyPasskeyCredentialStatusEnum;
(function (CorePassportPasskeyPasskeyCredentialStatusEnum) {
    /** The credential is active and may be used to sign in */
    CorePassportPasskeyPasskeyCredentialStatusEnum[CorePassportPasskeyPasskeyCredentialStatusEnum["ACTIVE"] = 1] = "ACTIVE";
    /** The credential was revoked and may no longer be used to sign in */
    CorePassportPasskeyPasskeyCredentialStatusEnum[CorePassportPasskeyPasskeyCredentialStatusEnum["REVOKED"] = 2] = "REVOKED";
})(CorePassportPasskeyPasskeyCredentialStatusEnum || (exports.CorePassportPasskeyPasskeyCredentialStatusEnum = CorePassportPasskeyPasskeyCredentialStatusEnum = {}));
/** List of responses for Google Captcha token. */
var CoreGoogleCaptchaCaptchaResponseSid;
(function (CoreGoogleCaptchaCaptchaResponseSid) {
    /** Token can be verified due to error from Google Captcha */
    CoreGoogleCaptchaCaptchaResponseSid[CoreGoogleCaptchaCaptchaResponseSid["ERROR"] = 5] = "ERROR";
    /** Token is invalid or expired */
    CoreGoogleCaptchaCaptchaResponseSid[CoreGoogleCaptchaCaptchaResponseSid["INVALID"] = 1] = "INVALID";
    /** Token is valid, but v2 captcha require */
    CoreGoogleCaptchaCaptchaResponseSid[CoreGoogleCaptchaCaptchaResponseSid["REQUIRE_V2"] = 2] = "REQUIRE_V2";
    /** Token is valid */
    CoreGoogleCaptchaCaptchaResponseSid[CoreGoogleCaptchaCaptchaResponseSid["VALID"] = 3] = "VALID";
    /** Token is valid but score is risky */
    CoreGoogleCaptchaCaptchaResponseSid[CoreGoogleCaptchaCaptchaResponseSid["VALID_BLOCK"] = 4] = "VALID_BLOCK";
})(CoreGoogleCaptchaCaptchaResponseSid || (exports.CoreGoogleCaptchaCaptchaResponseSid = CoreGoogleCaptchaCaptchaResponseSid = {}));
/** List of page transaction type. */
var RsPayAccountChargeSid;
(function (RsPayAccountChargeSid) {
    /** Account charging using payment form */
    RsPayAccountChargeSid[RsPayAccountChargeSid["AUTO"] = 1] = "AUTO";
    /** Manual account charge by admin */
    RsPayAccountChargeSid[RsPayAccountChargeSid["CREDIT"] = 3] = "CREDIT";
    /** Manual account withdrawal by admin */
    RsPayAccountChargeSid[RsPayAccountChargeSid["DEBIT"] = 2] = "DEBIT";
})(RsPayAccountChargeSid || (exports.RsPayAccountChargeSid = RsPayAccountChargeSid = {}));
/** Transaction statuses. */
var RsPayTransactionStatusSid;
(function (RsPayTransactionStatusSid) {
    /** The authorization or store transaction is being performed now */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["AUTHORIZE_ACTIVE"] = 8] = "AUTHORIZE_ACTIVE";
    /** Authorization or store transaction is completed with errors */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["AUTHORIZE_ERROR"] = 10] = "AUTHORIZE_ERROR";
    /** Authorization or store transaction is completed successfully */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["AUTHORIZE_OK"] = 9] = "AUTHORIZE_OK";
    /** The transaction is being performed now */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["PURCHASE_ACTIVE"] = 1] = "PURCHASE_ACTIVE";
    /** Transaction is completed with errors */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["PURCHASE_ERROR"] = 3] = "PURCHASE_ERROR";
    /** Transaction is completed successfully, but the purchase wasn't finished (failed by a temporary error) */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["PURCHASE_FAILED"] = 15] = "PURCHASE_FAILED";
    /** Transaction is completed successfully */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["PURCHASE_OK"] = 2] = "PURCHASE_OK";
    /** Transaction is completed successfully, but should be hidden from reports */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["PURCHASE_OK_HIDDEN"] = 14] = "PURCHASE_OK_HIDDEN";
    /** We are waiting when financial institution (e.g. bank) will process our transaction. For example, cheques or bank */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["PURCHASE_WAIT"] = 11] = "PURCHASE_WAIT";
    /** Transaction is being refunded now, and previous status was successful payment */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["REFUND_ACTIVE"] = 5] = "REFUND_ACTIVE";
    /** Transaction is being refunded now */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["REFUND_ACTIVE_WAIT"] = 13] = "REFUND_ACTIVE_WAIT";
    /** Refund operation has failed */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["REFUND_ERROR"] = 6] = "REFUND_ERROR";
    /** Transaction was refunded fully */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["REFUND_FULL"] = 4] = "REFUND_FULL";
    /** Transaction was refunded partially */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["REFUND_PARTIAL"] = 7] = "REFUND_PARTIAL";
    /** Transaction was refunded fully and purchase has been cancelled */
    RsPayTransactionStatusSid[RsPayTransactionStatusSid["VOID"] = 12] = "VOID";
})(RsPayTransactionStatusSid || (exports.RsPayTransactionStatusSid = RsPayTransactionStatusSid = {}));
/** A list of refund destinations. */
var RsPayRefundMethodSid;
(function (RsPayRefundMethodSid) {
    /** Money should be returned to user's account */
    RsPayRefundMethodSid[RsPayRefundMethodSid["ACCOUNT"] = 2] = "ACCOUNT";
    /** Money should be returned as cash */
    RsPayRefundMethodSid[RsPayRefundMethodSid["CASH"] = 3] = "CASH";
    /** Payment source should be used as refund destination */
    RsPayRefundMethodSid[RsPayRefundMethodSid["SELF"] = 1] = "SELF";
    /** Same as {@link RsPayRefundMethodSid}, but for payment methods that does not support automatic refund */
    RsPayRefundMethodSid[RsPayRefundMethodSid["VOID"] = 4] = "VOID";
})(RsPayRefundMethodSid || (exports.RsPayRefundMethodSid = RsPayRefundMethodSid = {}));
/** Transactions types that payment gateways can perform. */
var RsPayTransactionProcessSid;
(function (RsPayTransactionProcessSid) {
    /** Payer authentication - checking of authentication enrollment */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["AUTH_ENROLLMENT"] = 11] = "AUTH_ENROLLMENT";
    /** Payer authentication - setup of authentication process */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["AUTH_SETUP"] = 10] = "AUTH_SETUP";
    /** Payer authentication - validate of authentication results */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["AUTH_VALIDATE"] = 12] = "AUTH_VALIDATE";
    /** Money authorization */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["AUTHORIZE"] = 6] = "AUTHORIZE";
    /** This transaction process is used whenever we need add any transaction information, but this should not affect transaction state/status */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["INFO"] = 13] = "INFO";
    /** Purchase using full Credit Card data */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["PURCHASE"] = 2] = "PURCHASE";
    /** Purchase using magnet stripe data */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["PURCHASE_POS"] = 5] = "PURCHASE_POS";
    /** Purchase repeating using reference to previous transaction or card */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["PURCHASE_REPEAT"] = 4] = "PURCHASE_REPEAT";
    /** Money refund */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["REFUND"] = 3] = "REFUND";
    /** Transaction became settled */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["SETTLE"] = 7] = "SETTLE";
    /** Credit card or bank account data is stored to merchant vault */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["STORE"] = 8] = "STORE";
    /** Card data (including address) verification */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["VERIFY"] = 1] = "VERIFY";
    /** VOID operation was applied */
    RsPayTransactionProcessSid[RsPayTransactionProcessSid["VOID"] = 9] = "VOID";
})(RsPayTransactionProcessSid || (exports.RsPayTransactionProcessSid = RsPayTransactionProcessSid = {}));
/** A list of account holder types which can be chosen. */
var RsPayBankAchHolderSid;
(function (RsPayBankAchHolderSid) {
    /** Account holder is a business */
    RsPayBankAchHolderSid[RsPayBankAchHolderSid["BUSINESS"] = 2] = "BUSINESS";
    /** Account holder is a person */
    RsPayBankAchHolderSid[RsPayBankAchHolderSid["PERSONAL"] = 1] = "PERSONAL";
})(RsPayBankAchHolderSid || (exports.RsPayBankAchHolderSid = RsPayBankAchHolderSid = {}));
/** A list of account types which can be chosen. */
var RsPayBankAchTypeSid;
(function (RsPayBankAchTypeSid) {
    /** Checking account */
    RsPayBankAchTypeSid[RsPayBankAchTypeSid["CHECKING"] = 1] = "CHECKING";
    /** Savings account */
    RsPayBankAchTypeSid[RsPayBankAchTypeSid["SAVINGS"] = 2] = "SAVINGS";
})(RsPayBankAchTypeSid || (exports.RsPayBankAchTypeSid = RsPayBankAchTypeSid = {}));
/** Discount types. */
var WlDiscountDiscountRuleSid;
(function (WlDiscountDiscountRuleSid) {
    /** Discount of the service bundle a service is booked as a part of */
    WlDiscountDiscountRuleSid[WlDiscountDiscountRuleSid["BUNDLE"] = 7] = "BUNDLE";
    /** Discount for catalog cart */
    WlDiscountDiscountRuleSid[WlDiscountDiscountRuleSid["CART"] = 5] = "CART";
    /** Discount by discount code */
    WlDiscountDiscountRuleSid[WlDiscountDiscountRuleSid["CODE"] = 4] = "CODE";
    /** Group of custom discounts applied individually to a purchase item */
    WlDiscountDiscountRuleSid[WlDiscountDiscountRuleSid["CUSTOM"] = 6] = "CUSTOM";
    /** Discount by login type */
    WlDiscountDiscountRuleSid[WlDiscountDiscountRuleSid["LOGIN_TYPE"] = 1] = "LOGIN_TYPE";
    /** Manual discount for element of purchase */
    WlDiscountDiscountRuleSid[WlDiscountDiscountRuleSid["MANUAL"] = 3] = "MANUAL";
    /** Discount by reward prize */
    WlDiscountDiscountRuleSid[WlDiscountDiscountRuleSid["PRIZE"] = 2] = "PRIZE";
})(WlDiscountDiscountRuleSid || (exports.WlDiscountDiscountRuleSid = WlDiscountDiscountRuleSid = {}));
/** List of checks that are performed before session book. */
var WlBookProcessProcessCheckSid;
(function (WlBookProcessProcessCheckSid) {
    /** Check that a client has a credit card */
    WlBookProcessProcessCheckSid[WlBookProcessProcessCheckSid["CARD"] = 1] = "CARD";
    /** Check a client has no unsigned waiver */
    WlBookProcessProcessCheckSid[WlBookProcessProcessCheckSid["WAIVER"] = 2] = "WAIVER";
})(WlBookProcessProcessCheckSid || (exports.WlBookProcessProcessCheckSid = WlBookProcessProcessCheckSid = {}));
/** The list of possible actions for class modify wizard. */
var RsClassModifyActionSid;
(function (RsClassModifyActionSid) {
    /** Cancel class schedule */
    RsClassModifyActionSid[RsClassModifyActionSid["CANCEL"] = 2] = "CANCEL";
    /** Change class schedule */
    RsClassModifyActionSid[RsClassModifyActionSid["EDIT"] = 1] = "EDIT";
    /** Restore cancelled schedule */
    RsClassModifyActionSid[RsClassModifyActionSid["RESTORE"] = 3] = "RESTORE";
})(RsClassModifyActionSid || (exports.RsClassModifyActionSid = RsClassModifyActionSid = {}));
/** The list of possible modify mode for class modify wizard. */
var RsClassModifyModeSid;
(function (RsClassModifyModeSid) {
    /** Edit class schedule */
    RsClassModifyModeSid[RsClassModifyModeSid["FULL"] = 1] = "FULL";
    /** Edit instructor in class schedule */
    RsClassModifyModeSid[RsClassModifyModeSid["INSTRUCTOR"] = 2] = "INSTRUCTOR";
    /** Asset working hours */
    RsClassModifyModeSid[RsClassModifyModeSid["RESOURCE_PERIOD"] = 4] = "RESOURCE_PERIOD";
    /** Staff working hours */
    RsClassModifyModeSid[RsClassModifyModeSid["STAFF_PERIOD"] = 3] = "STAFF_PERIOD";
})(RsClassModifyModeSid || (exports.RsClassModifyModeSid = RsClassModifyModeSid = {}));
/** Categories of purchases for which may be applied discounts via client/member types. */
var WlLoginTypeDiscountDiscountSid;
(function (WlLoginTypeDiscountDiscountSid) {
    /** Appointment Purchase Options */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["APPOINTMENT"] = 1] = "APPOINTMENT";
    /** Class/Event Purchase Options */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["CLASSES"] = 2] = "CLASSES";
    /** One visit of class */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["ONE_CLASS"] = 6] = "ONE_CLASS";
    /** One visit of event */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["ONE_EVENT"] = 7] = "ONE_EVENT";
    /** One bookable asset */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["ONE_RESOURCE"] = 10] = "ONE_RESOURCE";
    /** One appointment of service */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["ONE_SERVICE"] = 8] = "ONE_SERVICE";
    /** Packages */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["PACKAGE"] = 3] = "PACKAGE";
    /** Products */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["PRODUCT"] = 4] = "PRODUCT";
    /** Asset Purchase Options */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["RESOURCE"] = 9] = "RESOURCE";
    /** Gym visits */
    WlLoginTypeDiscountDiscountSid[WlLoginTypeDiscountDiscountSid["VISIT"] = 5] = "VISIT";
})(WlLoginTypeDiscountDiscountSid || (exports.WlLoginTypeDiscountDiscountSid = WlLoginTypeDiscountDiscountSid = {}));
/** Shapes of type icons. */
var WlLoginTypeShapeSid;
(function (WlLoginTypeShapeSid) {
    /** Round */
    WlLoginTypeShapeSid[WlLoginTypeShapeSid["CIRCLE"] = 2] = "CIRCLE";
    /** Sector */
    WlLoginTypeShapeSid[WlLoginTypeShapeSid["HEXAGON"] = 3] = "HEXAGON";
    /** Rectangle */
    WlLoginTypeShapeSid[WlLoginTypeShapeSid["STAR"] = 1] = "STAR";
})(WlLoginTypeShapeSid || (exports.WlLoginTypeShapeSid = WlLoginTypeShapeSid = {}));
/** Different types of conversion behavior: when and how it should be converted. */
var WlLoginPromotionConvertConvertWhenSid;
(function (WlLoginPromotionConvertConvertWhenSid) {
    /** Purchase Option converts one day after the scheduled expiration date and the client is charged for the new purchase option */
    WlLoginPromotionConvertConvertWhenSid[WlLoginPromotionConvertConvertWhenSid["EXPIRATION_PAID"] = 1] = "EXPIRATION_PAID";
    /** Purchase Option converts now and the client is not charged for the new Purchase Option */
    WlLoginPromotionConvertConvertWhenSid[WlLoginPromotionConvertConvertWhenSid["NOW_FREE"] = 2] = "NOW_FREE";
    /** Purchase Option converts now and the client is changed for the new Purchase Option */
    WlLoginPromotionConvertConvertWhenSid[WlLoginPromotionConvertConvertWhenSid["NOW_PAID"] = 3] = "NOW_PAID";
    /** Purchase Option converts on the specified date and the client is charged for the new Purchase Option */
    WlLoginPromotionConvertConvertWhenSid[WlLoginPromotionConvertConvertWhenSid["SCHEDULE_PAID"] = 4] = "SCHEDULE_PAID";
})(WlLoginPromotionConvertConvertWhenSid || (exports.WlLoginPromotionConvertConvertWhenSid = WlLoginPromotionConvertConvertWhenSid = {}));
/** List of options to add client to attendance list. */
var WlLoginAttendanceAddOptionSid;
(function (WlLoginAttendanceAddOptionSid) {
    /** Add client to attendance list and charge his account */
    WlLoginAttendanceAddOptionSid[WlLoginAttendanceAddOptionSid["DEBIT"] = 2] = "DEBIT";
    /** Add client to attendance list and pay now */
    WlLoginAttendanceAddOptionSid[WlLoginAttendanceAddOptionSid["PAY"] = 3] = "PAY";
    /** Add client to attendance list without payment */
    WlLoginAttendanceAddOptionSid[WlLoginAttendanceAddOptionSid["UNPAID"] = 1] = "UNPAID";
})(WlLoginAttendanceAddOptionSid || (exports.WlLoginAttendanceAddOptionSid = WlLoginAttendanceAddOptionSid = {}));
/** List of render modes. */
var CoreQuizRenderModeSid;
(function (CoreQuizRenderModeSid) {
    /** Mode for displaying the error message about access restriction to private quiz */
    CoreQuizRenderModeSid[CoreQuizRenderModeSid["ACCESS_DENIED_PRIVATE"] = 8] = "ACCESS_DENIED_PRIVATE";
    /** Mode to provide ability to perform question amendment */
    CoreQuizRenderModeSid[CoreQuizRenderModeSid["AMEND"] = 5] = "AMEND";
    /** Mode to display only part of the question with answer element */
    CoreQuizRenderModeSid[CoreQuizRenderModeSid["AMEND_ADD"] = 7] = "AMEND_ADD";
    /** Mode to display only answer of the question without actual question information */
    CoreQuizRenderModeSid[CoreQuizRenderModeSid["ANSWER"] = 6] = "ANSWER";
    /** Edit mode on quiz edit form */
    CoreQuizRenderModeSid[CoreQuizRenderModeSid["EDIT"] = 2] = "EDIT";
    /** Preview mode on quiz edit form */
    CoreQuizRenderModeSid[CoreQuizRenderModeSid["PREVIEW"] = 1] = "PREVIEW";
    /** Mode to display element with response */
    CoreQuizRenderModeSid[CoreQuizRenderModeSid["REPORT"] = 4] = "REPORT";
    /** Response mode on the form where response expected */
    CoreQuizRenderModeSid[CoreQuizRenderModeSid["RESPONSE"] = 3] = "RESPONSE";
})(CoreQuizRenderModeSid || (exports.CoreQuizRenderModeSid = CoreQuizRenderModeSid = {}));
/** Manages mails groups. */
var RsMailGroupSid;
(function (RsMailGroupSid) {
    /** Abandoned checkout automation mails */
    RsMailGroupSid[RsMailGroupSid["ABANDONED_CHECKOUT"] = 45] = "ABANDONED_CHECKOUT";
    /** Notification mails for administrator */
    RsMailGroupSid[RsMailGroupSid["ADMIN"] = 1] = "ADMIN";
    /** AI Agent–triggered notifications */
    RsMailGroupSid[RsMailGroupSid["AI_AGENT"] = 41] = "AI_AGENT";
    /** Appointment notification mails for client */
    RsMailGroupSid[RsMailGroupSid["APPOINTMENT_CLIENT"] = 2] = "APPOINTMENT_CLIENT";
    /** Appointment notification mails for staff */
    RsMailGroupSid[RsMailGroupSid["APPOINTMENT_STAFF"] = 3] = "APPOINTMENT_STAFF";
    /** Attendance list notification mail */
    RsMailGroupSid[RsMailGroupSid["ATTENDANCE"] = 4] = "ATTENDANCE";
    /** Automation mails */
    RsMailGroupSid[RsMailGroupSid["AUTOMATION"] = 5] = "AUTOMATION";
    /** Belt notification mails for staff */
    RsMailGroupSid[RsMailGroupSid["BELT_STAFF"] = 50] = "BELT_STAFF";
    /** Billing mails fo client */
    RsMailGroupSid[RsMailGroupSid["BILLING_CLIENT"] = 7] = "BILLING_CLIENT";
    /** Billing memberships mails for staff */
    RsMailGroupSid[RsMailGroupSid["BILLING_MEMBERSHIP"] = 40] = "BILLING_MEMBERSHIP";
    /** Billing mails for staff */
    RsMailGroupSid[RsMailGroupSid["BILLING_STAFF"] = 8] = "BILLING_STAFF";
    /** Notification mails for business */
    RsMailGroupSid[RsMailGroupSid["BUSINESS"] = 6] = "BUSINESS";
    /** Business message chat notifications */
    RsMailGroupSid[RsMailGroupSid["BUSINESS_SMS_CHAT"] = 30] = "BUSINESS_SMS_CHAT";
    /** Class notification mails for client */
    RsMailGroupSid[RsMailGroupSid["CLASS_CLIENT"] = 9] = "CLASS_CLIENT";
    /** Group of emails with a type {@link RsMailSid} */
    RsMailGroupSid[RsMailGroupSid["CLASS_PROMOTE"] = 25] = "CLASS_PROMOTE";
    /** Class notification mails for staff */
    RsMailGroupSid[RsMailGroupSid["CLASS_STAFF"] = 10] = "CLASS_STAFF";
    /** Client Birthday automation mails */
    RsMailGroupSid[RsMailGroupSid["CLIENT_BIRTHDAY"] = 46] = "CLIENT_BIRTHDAY";
    /** Custom templates */
    RsMailGroupSid[RsMailGroupSid["CUSTOM"] = 21] = "CUSTOM";
    /** Review notification for client */
    RsMailGroupSid[RsMailGroupSid["CUSTOMER_REVIEW_CLIENT"] = 11] = "CUSTOMER_REVIEW_CLIENT";
    /** Review notification for staff */
    RsMailGroupSid[RsMailGroupSid["CUSTOMER_REVIEW_STAFF"] = 12] = "CUSTOMER_REVIEW_STAFF";
    /** Deprecated emails */
    RsMailGroupSid[RsMailGroupSid["DEPRECATED"] = 37] = "DEPRECATED";
    /** Enrollment notification mails for client */
    RsMailGroupSid[RsMailGroupSid["ENROLLMENT_CLIENT"] = 13] = "ENROLLMENT_CLIENT";
    /** Enrollment notification mails for staff */
    RsMailGroupSid[RsMailGroupSid["ENROLLMENT_STAFF"] = 14] = "ENROLLMENT_STAFF";
    /** Group of emails with a type {@link RsMailSid} */
    RsMailGroupSid[RsMailGroupSid["EVENT_PROMOTE"] = 31] = "EVENT_PROMOTE";
    /** Fitbuilder */
    RsMailGroupSid[RsMailGroupSid["FITBUILDER"] = 38] = "FITBUILDER";
    /** Forms group for clients */
    RsMailGroupSid[RsMailGroupSid["FORM_CLIENT"] = 34] = "FORM_CLIENT";
    /** Forms group for staff */
    RsMailGroupSid[RsMailGroupSid["FORM_STAFF"] = 33] = "FORM_STAFF";
    /** The mails of the automations started by the trigger "Form submitted" */
    RsMailGroupSid[RsMailGroupSid["FORM_SUBMITTED"] = 48] = "FORM_SUBMITTED";
    /** Guest Pass notifications group for clients */
    RsMailGroupSid[RsMailGroupSid["GUEST_PASS_NOTIFICATIONS"] = 44] = "GUEST_PASS_NOTIFICATIONS";
    /** Isaac AI Assistant */
    RsMailGroupSid[RsMailGroupSid["ISAAC"] = 39] = "ISAAC";
    /** Lead capture group */
    RsMailGroupSid[RsMailGroupSid["LEAD_CAPTURE"] = 20] = "LEAD_CAPTURE";
    /** Lead capture group staff */
    RsMailGroupSid[RsMailGroupSid["LEAD_CAPTURE_STAFF"] = 32] = "LEAD_CAPTURE_STAFF";
    /** Members groups for clients */
    RsMailGroupSid[RsMailGroupSid["MEMBER_GROUP_CLIENT"] = 42] = "MEMBER_GROUP_CLIENT";
    /** Notify staff automation action group */
    RsMailGroupSid[RsMailGroupSid["NOTIFY_STAFF"] = 47] = "NOTIFY_STAFF";
    /** Online Store Group */
    RsMailGroupSid[RsMailGroupSid["ONLINE_STORE"] = 23] = "ONLINE_STORE";
    /** Other notifications for client */
    RsMailGroupSid[RsMailGroupSid["PROFILE_NOTIFICATION"] = 15] = "PROFILE_NOTIFICATION";
    /** Purchase campaign group */
    RsMailGroupSid[RsMailGroupSid["PURCHASE_CAMPAIGN"] = 19] = "PURCHASE_CAMPAIGN";
    /** Purchases for staff */
    RsMailGroupSid[RsMailGroupSid["PURCHASES_STAFF"] = 29] = "PURCHASES_STAFF";
    /** The mails of the automations started by the triggers "Client was referred" and "Client made a referral" */
    RsMailGroupSid[RsMailGroupSid["REFERRAL"] = 49] = "REFERRAL";
    /** Group of mails that been used in registration */
    RsMailGroupSid[RsMailGroupSid["REGISTRATION"] = 16] = "REGISTRATION";
    /** Retention mails */
    RsMailGroupSid[RsMailGroupSid["RETENTION"] = 17] = "RETENTION";
    /** Client review group */
    RsMailGroupSid[RsMailGroupSid["REVIEW_CLIENT"] = 43] = "REVIEW_CLIENT";
    /** Client reward points group */
    RsMailGroupSid[RsMailGroupSid["REWARD_POINTS_CLIENT"] = 27] = "REWARD_POINTS_CLIENT";
    /** Staff reward points group */
    RsMailGroupSid[RsMailGroupSid["REWARD_POINTS_STAFF"] = 28] = "REWARD_POINTS_STAFF";
    /** Staff tasks */
    RsMailGroupSid[RsMailGroupSid["STAFF_TASK"] = 24] = "STAFF_TASK";
    /** For emails from Wellnessliving to businesses on the issues of conducting their business with the help of our software */
    RsMailGroupSid[RsMailGroupSid["SUPPORT"] = 36] = "SUPPORT";
    /** System emails about businesses and subscriptions */
    RsMailGroupSid[RsMailGroupSid["SYSTEM_NOTIFICATION"] = 35] = "SYSTEM_NOTIFICATION";
    /** Group for {@link RsMailSid} emails */
    RsMailGroupSid[RsMailGroupSid["USER_CAMPAIGN"] = 26] = "USER_CAMPAIGN";
    /** Visit campaign group */
    RsMailGroupSid[RsMailGroupSid["VISIT_CAMPAIGN"] = 22] = "VISIT_CAMPAIGN";
    /** Win bach group of mails */
    RsMailGroupSid[RsMailGroupSid["WIN_BACK"] = 18] = "WIN_BACK";
})(RsMailGroupSid || (exports.RsMailGroupSid = RsMailGroupSid = {}));
/** Manages mail pages. */
var RsMailPageSid;
(function (RsMailPageSid) {
    /** Page with business mails */
    RsMailPageSid[RsMailPageSid["ADMIN_BUSINESS"] = 4] = "ADMIN_BUSINESS";
    /** Page with client notification mails */
    RsMailPageSid[RsMailPageSid["CLIENT_NOTIFICATION"] = 1] = "CLIENT_NOTIFICATION";
    /** Page with staff notification mails */
    RsMailPageSid[RsMailPageSid["STAFF_NOTIFICATION"] = 2] = "STAFF_NOTIFICATION";
})(RsMailPageSid || (exports.RsMailPageSid = RsMailPageSid = {}));
/** The types of Purchase Options that the dialog "Create a Purchase Option" of the list offers (WL-97153). */
var WlPromotionEditorListListCreateTypeEnum;
(function (WlPromotionEditorListListCreateTypeEnum) {
    /** A guest pass: a pass that lets a client bring a guest */
    WlPromotionEditorListListCreateTypeEnum[WlPromotionEditorListListCreateTypeEnum["GUEST_PASS"] = 4] = "GUEST_PASS";
    /** A membership: recurring access, billed on a set schedule, such as monthly */
    WlPromotionEditorListListCreateTypeEnum[WlPromotionEditorListListCreateTypeEnum["MEMBERSHIP"] = 1] = "MEMBERSHIP";
    /** A package: Purchase Options and products sold together. It has no service category */
    WlPromotionEditorListListCreateTypeEnum[WlPromotionEditorListListCreateTypeEnum["PACKAGE"] = 2] = "PACKAGE";
    /** A session pass: a set number of visits */
    WlPromotionEditorListListCreateTypeEnum[WlPromotionEditorListListCreateTypeEnum["SESSION_PASS"] = 3] = "SESSION_PASS";
})(WlPromotionEditorListListCreateTypeEnum || (exports.WlPromotionEditorListListCreateTypeEnum = WlPromotionEditorListListCreateTypeEnum = {}));
/** The optional columns of the list of Purchase Options, whose data is read only when it is asked. */
var WlPromotionEditorListListColumnEnum;
(function (WlPromotionEditorListListColumnEnum) {
    /** The limit of the purchases of one client */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["BUY_LIMIT"] = 1] = "BUY_LIMIT";
    /** The client groups that the Purchase Option is only for */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["CLIENT_GROUP"] = 8] = "CLIENT_GROUP";
    /** The client types that the Purchase Option is only for */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["CLIENT_TYPE"] = 9] = "CLIENT_TYPE";
    /** Who created the Purchase Option and when */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["CREATE"] = 6] = "CREATE";
    /** Who changed the Purchase Option last and when */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["EDIT"] = 7] = "EDIT";
    /** The locations where the Purchase Option is sold */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["LOCATION"] = 10] = "LOCATION";
    /** The date when the Purchase Option is published */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["PUBLISH"] = 2] = "PUBLISH";
    /** Whether the Purchase Option renews itself */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["RENEW"] = 3] = "RENEW";
    /** The store categories of the Purchase Option */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["SHOP_CATEGORY"] = 11] = "SHOP_CATEGORY";
    /** The planned date when the Purchase Option is switched off */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["STATUS"] = 4] = "STATUS";
    /** The date when the Purchase Option is unpublished */
    WlPromotionEditorListListColumnEnum[WlPromotionEditorListListColumnEnum["UNPUBLISH"] = 5] = "UNPUBLISH";
})(WlPromotionEditorListListColumnEnum || (exports.WlPromotionEditorListListColumnEnum = WlPromotionEditorListListColumnEnum = {}));
/** The sorts of the list of Purchase Options. */
var WlPromotionEditorListListSortEnum;
(function (WlPromotionEditorListListSortEnum) {
    /** By the length of the Purchase Option: the unit of the duration, then its number */
    WlPromotionEditorListListSortEnum[WlPromotionEditorListListSortEnum["LENGTH"] = 3] = "LENGTH";
    /** By the title of the Purchase Option */
    WlPromotionEditorListListSortEnum[WlPromotionEditorListListSortEnum["NAME"] = 1] = "NAME";
    /** By the order in which clients see the Purchase Options in the store */
    WlPromotionEditorListListSortEnum[WlPromotionEditorListListSortEnum["ORDER"] = 5] = "ORDER";
    /** By the price of the Purchase Option */
    WlPromotionEditorListListSortEnum[WlPromotionEditorListListSortEnum["PRICE"] = 2] = "PRICE";
    /** By the number of the visits that the Purchase Option includes */
    WlPromotionEditorListListSortEnum[WlPromotionEditorListListSortEnum["VISIT"] = 4] = "VISIT";
})(WlPromotionEditorListListSortEnum || (exports.WlPromotionEditorListListSortEnum = WlPromotionEditorListListSortEnum = {}));
/** The statuses by which the list of Purchase Options is filtered. */
var WlPromotionEditorListListStatusEnum;
(function (WlPromotionEditorListListStatusEnum) {
    /** Active Purchase Options: switched on and not expired */
    WlPromotionEditorListListStatusEnum[WlPromotionEditorListListStatusEnum["ACTIVE"] = 1] = "ACTIVE";
    /** Purchase Options of every status */
    WlPromotionEditorListListStatusEnum[WlPromotionEditorListListStatusEnum["ALL"] = 3] = "ALL";
    /** Inactive Purchase Options: switched off or expired */
    WlPromotionEditorListListStatusEnum[WlPromotionEditorListListStatusEnum["INACTIVE"] = 2] = "INACTIVE";
})(WlPromotionEditorListListStatusEnum || (exports.WlPromotionEditorListListStatusEnum = WlPromotionEditorListListStatusEnum = {}));
/** List of possible plans for CollectionsSubscription subscription. */
var WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid;
(function (WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid[WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid["FREE"] = 1] = "FREE";
    /** Integration Requested */
    WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid[WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid["INTEGRATION_REQUESTED"] = 3] = "INTEGRATION_REQUESTED";
    /** Professional */
    WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid[WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid || (exports.WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid = WlBusinessAccountSubscriptionCollectionsCollectionsSubscriptionSid = {}));
/** List of possible plans for AiAgentSubscription subscription. */
var WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid;
(function (WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid) {
    /** Chat Agent (Bundle) */
    WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid[WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid["CHAT_AGENT_BUNDLE"] = 8] = "CHAT_AGENT_BUNDLE";
    /** Chat Agent (Bundle) Trial */
    WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid[WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid["CHAT_AGENT_BUNDLE_TRIAL"] = 9] = "CHAT_AGENT_BUNDLE_TRIAL";
    /** Dental Phone Agent */
    WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid[WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid["DENTAL_PHONE_AGENT"] = 5] = "DENTAL_PHONE_AGENT";
    /** None */
    WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid[WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid[WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
    /** Professional subscription, which will be automatically converted to {@link WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid} after the 5th lead */
    WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid[WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid["PROFESSIONAL_TRIAL"] = 6] = "PROFESSIONAL_TRIAL";
    /** Assistant */
    WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid[WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid["STANDARD"] = 3] = "STANDARD";
    /** Standard subscription, which will be automatically converted to {@link WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid} after the 5th lead */
    WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid[WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid["STANDARD_TRIAL"] = 7] = "STANDARD_TRIAL";
})(WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid || (exports.WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid = WlBusinessAccountSubscriptionAiAgentAiAgentSubscriptionSid = {}));
/** List of possible plans for PostcardSubscription subscription. */
var WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid;
(function (WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid) {
    /** Basic */
    WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid[WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid["BASIC"] = 3] = "BASIC";
    /** None */
    WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid[WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid[WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid || (exports.WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid = WlBusinessAccountSubscriptionPostcardPostcardSubscriptionSid = {}));
/** List of possible plans for SmsSubscription subscription. */
var WlBusinessAccountSubscriptionSmsSmsSubscriptionSid;
(function (WlBusinessAccountSubscriptionSmsSmsSubscriptionSid) {
    /** 1000 Messages */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["CENTER_1000"] = 5] = "CENTER_1000";
    /** 10000 Messages */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["CENTER_10000"] = 8] = "CENTER_10000";
    /** 2500 Messages */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["CENTER_2500"] = 6] = "CENTER_2500";
    /** 25000 Messages */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["CENTER_25000"] = 9] = "CENTER_25000";
    /** 500 Messages */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["CENTER_500"] = 4] = "CENTER_500";
    /** 5000 Messages */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["CENTER_5000"] = 7] = "CENTER_5000";
    /** Message Center Custom */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["CENTER_CUSTOM"] = 10] = "CENTER_CUSTOM";
    /** Enterprise */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["ENTERPRISE"] = 11] = "ENTERPRISE";
    /** None */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["FREE"] = 1] = "FREE";
    /** Message Center Professional */
    WlBusinessAccountSubscriptionSmsSmsSubscriptionSid[WlBusinessAccountSubscriptionSmsSmsSubscriptionSid["PREMIUM"] = 3] = "PREMIUM";
})(WlBusinessAccountSubscriptionSmsSmsSubscriptionSid || (exports.WlBusinessAccountSubscriptionSmsSmsSubscriptionSid = WlBusinessAccountSubscriptionSmsSmsSubscriptionSid = {}));
/** List of possible plans for BusinessCoachSubscription subscription. */
var WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid;
(function (WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid) {
    /** Business Success Coaching */
    WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid[WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid["BUSINESS_SUCCESS_COACHING"] = 2] = "BUSINESS_SUCCESS_COACHING";
    /** No subscription */
    WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid[WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid["FREE"] = 1] = "FREE";
})(WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid || (exports.WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid = WlBusinessAccountSubscriptionBusinessCoachBusinessCoachSubscriptionSid = {}));
/** List of possible plans for DoorSubscription subscription. */
var WlBusinessAccountSubscriptionDoorDoorSubscriptionSid;
(function (WlBusinessAccountSubscriptionDoorDoorSubscriptionSid) {
    /** Brivo */
    WlBusinessAccountSubscriptionDoorDoorSubscriptionSid[WlBusinessAccountSubscriptionDoorDoorSubscriptionSid["BASE"] = 2] = "BASE";
    /** None */
    WlBusinessAccountSubscriptionDoorDoorSubscriptionSid[WlBusinessAccountSubscriptionDoorDoorSubscriptionSid["FREE"] = 1] = "FREE";
    /** Passport */
    WlBusinessAccountSubscriptionDoorDoorSubscriptionSid[WlBusinessAccountSubscriptionDoorDoorSubscriptionSid["PASSPORT"] = 3] = "PASSPORT";
})(WlBusinessAccountSubscriptionDoorDoorSubscriptionSid || (exports.WlBusinessAccountSubscriptionDoorDoorSubscriptionSid = WlBusinessAccountSubscriptionDoorDoorSubscriptionSid = {}));
/** List of possible plans for EmailSubscription subscription. */
var WlBusinessAccountSubscriptionEmailEmailSubscriptionSid;
(function (WlBusinessAccountSubscriptionEmailEmailSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionEmailEmailSubscriptionSid[WlBusinessAccountSubscriptionEmailEmailSubscriptionSid["FREE"] = 1] = "FREE";
    /** Standard */
    WlBusinessAccountSubscriptionEmailEmailSubscriptionSid[WlBusinessAccountSubscriptionEmailEmailSubscriptionSid["STANDARD"] = 2] = "STANDARD";
})(WlBusinessAccountSubscriptionEmailEmailSubscriptionSid || (exports.WlBusinessAccountSubscriptionEmailEmailSubscriptionSid = WlBusinessAccountSubscriptionEmailEmailSubscriptionSid = {}));
/** List of possible plans for ConstantContactSubscription subscription. */
var WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid;
(function (WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid[WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid["FREE"] = 1] = "FREE";
    /** Standard */
    WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid[WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid["STANDARD"] = 2] = "STANDARD";
})(WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid || (exports.WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid = WlBusinessAccountSubscriptionEmlConstantContactSubscriptionSid = {}));
/** List of possible plans for MailchimpSubscription subscription. */
var WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid;
(function (WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid[WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid["FREE"] = 1] = "FREE";
    /** Standard */
    WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid[WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid["STANDARD"] = 2] = "STANDARD";
})(WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid || (exports.WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid = WlBusinessAccountSubscriptionEmlMailchimpSubscriptionSid = {}));
/** List of possible plans for FinanceSubscription subscription. */
var WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid;
(function (WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid[WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid[WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid || (exports.WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid = WlBusinessAccountSubscriptionFinanceFinanceSubscriptionSid = {}));
/** List of possible plans for FitliveSubscription subscription. */
var WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid;
(function (WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid) {
    /** Advanced */
    WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid[WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid["ADVANCED"] = 5] = "ADVANCED";
    /** Basic */
    WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid[WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid["BASIC"] = 4] = "BASIC";
    /** None */
    WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid[WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid[WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid["LICENCED"] = 2] = "LICENCED";
    /** Suspended */
    WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid[WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid["SUSPENDED"] = 3] = "SUSPENDED";
})(WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid || (exports.WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid = WlBusinessAccountSubscriptionFitliveFitliveSubscriptionSid = {}));
/** List of possible plans for QuickBooksSubscription subscription. */
var WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid;
(function (WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid) {
    /** Standard */
    WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid[WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid["BASIC"] = 2] = "BASIC";
    /** Free */
    WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid[WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid["FREE"] = 1] = "FREE";
})(WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid || (exports.WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid = WlBusinessAccountSubscriptionQuickBooksQuickBooksSubscriptionSid = {}));
/** List of possible plans for QuizSubscription subscription. */
var WlBusinessAccountSubscriptionQuizQuizSubscriptionSid;
(function (WlBusinessAccountSubscriptionQuizQuizSubscriptionSid) {
    /** Business */
    WlBusinessAccountSubscriptionQuizQuizSubscriptionSid[WlBusinessAccountSubscriptionQuizQuizSubscriptionSid["BUSINESS"] = 3] = "BUSINESS";
    /** None */
    WlBusinessAccountSubscriptionQuizQuizSubscriptionSid[WlBusinessAccountSubscriptionQuizQuizSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionQuizQuizSubscriptionSid[WlBusinessAccountSubscriptionQuizQuizSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
    /** Starter */
    WlBusinessAccountSubscriptionQuizQuizSubscriptionSid[WlBusinessAccountSubscriptionQuizQuizSubscriptionSid["STARTER"] = 4] = "STARTER";
})(WlBusinessAccountSubscriptionQuizQuizSubscriptionSid || (exports.WlBusinessAccountSubscriptionQuizQuizSubscriptionSid = WlBusinessAccountSubscriptionQuizQuizSubscriptionSid = {}));
/** List of possible plans for WebsiteSubscription subscription. */
var WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid;
(function (WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid) {
    /** Basic */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["BASIC"] = 2] = "BASIC";
    /** Basic */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["BASIC_LARGE"] = 6] = "BASIC_LARGE";
    /** Presence (Bundle add-on) */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["BUNDLE_ADDON"] = 9] = "BUNDLE_ADDON";
    /** Presence (Bundle add-on) Trial */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["BUNDLE_ADDON_TRIAL"] = 10] = "BUNDLE_ADDON_TRIAL";
    /** Presence (Bundle) */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["BUNDLE_FULL"] = 8] = "BUNDLE_FULL";
    /** Presence (Bundle) Trial */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["BUNDLE_FULL_TRIAL"] = 11] = "BUNDLE_FULL_TRIAL";
    /** Enterprise */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["ENTERPRISE"] = 4] = "ENTERPRISE";
    /** None */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["FREE"] = 1] = "FREE";
    /** Premium */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["PREMIUM"] = 3] = "PREMIUM";
    /** Premium (Business Max) */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["PREMIUM_MAX"] = 7] = "PREMIUM_MAX";
    /** Presence Trial */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["PRESENCE_TRIAL"] = 12] = "PRESENCE_TRIAL";
    /** Professional */
    WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid[WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid["PROFESSIONAL"] = 5] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid || (exports.WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid = WlBusinessAccountSubscriptionWebsiteWebsiteSubscriptionSid = {}));
/** List of possible plans for ZapierSubscription subscription. */
var WlBusinessAccountSubscriptionZapierZapierSubscriptionSid;
(function (WlBusinessAccountSubscriptionZapierZapierSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionZapierZapierSubscriptionSid[WlBusinessAccountSubscriptionZapierZapierSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionZapierZapierSubscriptionSid[WlBusinessAccountSubscriptionZapierZapierSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionZapierZapierSubscriptionSid || (exports.WlBusinessAccountSubscriptionZapierZapierSubscriptionSid = WlBusinessAccountSubscriptionZapierZapierSubscriptionSid = {}));
/** List of possible plans for ZoomSubscription subscription. */
var WlBusinessAccountSubscriptionZoomZoomSubscriptionSid;
(function (WlBusinessAccountSubscriptionZoomZoomSubscriptionSid) {
    /** Basic */
    WlBusinessAccountSubscriptionZoomZoomSubscriptionSid[WlBusinessAccountSubscriptionZoomZoomSubscriptionSid["BASIC"] = 2] = "BASIC";
    /** None */
    WlBusinessAccountSubscriptionZoomZoomSubscriptionSid[WlBusinessAccountSubscriptionZoomZoomSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionZoomZoomSubscriptionSid[WlBusinessAccountSubscriptionZoomZoomSubscriptionSid["PROFESSIONAL"] = 3] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionZoomZoomSubscriptionSid || (exports.WlBusinessAccountSubscriptionZoomZoomSubscriptionSid = WlBusinessAccountSubscriptionZoomZoomSubscriptionSid = {}));
/** List of possible plans for BridgeAthleticSubscription subscription. */
var WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid;
(function (WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid) {
    /** Free */
    WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid[WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid["FREE"] = 2] = "FREE";
    /** None */
    WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid[WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid["NONE"] = 1] = "NONE";
})(WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid || (exports.WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid = WlBusinessAccountSubscriptionBridgeAthleticBridgeAthleticSubscriptionSid = {}));
/** List of possible plans for AssetSubscription subscription. */
var WlBusinessAccountSubscriptionAssetAssetSubscriptionSid;
(function (WlBusinessAccountSubscriptionAssetAssetSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionAssetAssetSubscriptionSid[WlBusinessAccountSubscriptionAssetAssetSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionAssetAssetSubscriptionSid[WlBusinessAccountSubscriptionAssetAssetSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionAssetAssetSubscriptionSid || (exports.WlBusinessAccountSubscriptionAssetAssetSubscriptionSid = WlBusinessAccountSubscriptionAssetAssetSubscriptionSid = {}));
/** List of possible plans for GoHighLevelSubscription subscription. */
var WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid;
(function (WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid) {
    /** Standard */
    WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid[WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid["BASIC"] = 2] = "BASIC";
    /** Free */
    WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid[WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid["FREE"] = 1] = "FREE";
})(WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid || (exports.WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid = WlBusinessAccountSubscriptionGoHighLevelGoHighLevelSubscriptionSid = {}));
/** List of possible plans for RewardSubscription subscription. */
var WlBusinessAccountSubscriptionRewardRewardSubscriptionSid;
(function (WlBusinessAccountSubscriptionRewardRewardSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionRewardRewardSubscriptionSid[WlBusinessAccountSubscriptionRewardRewardSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionRewardRewardSubscriptionSid[WlBusinessAccountSubscriptionRewardRewardSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionRewardRewardSubscriptionSid || (exports.WlBusinessAccountSubscriptionRewardRewardSubscriptionSid = WlBusinessAccountSubscriptionRewardRewardSubscriptionSid = {}));
/** List of possible plans for ApiSubscription subscription. */
var WlBusinessAccountSubscriptionApiApiSubscriptionSid;
(function (WlBusinessAccountSubscriptionApiApiSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionApiApiSubscriptionSid[WlBusinessAccountSubscriptionApiApiSubscriptionSid["FREE"] = 1] = "FREE";
    /** Premium */
    WlBusinessAccountSubscriptionApiApiSubscriptionSid[WlBusinessAccountSubscriptionApiApiSubscriptionSid["PREMIUM"] = 2] = "PREMIUM";
})(WlBusinessAccountSubscriptionApiApiSubscriptionSid || (exports.WlBusinessAccountSubscriptionApiApiSubscriptionSid = WlBusinessAccountSubscriptionApiApiSubscriptionSid = {}));
/** List of possible plans for FitzoneSubscription subscription. */
var WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid;
(function (WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid[WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid[WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid || (exports.WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid = WlBusinessAccountSubscriptionFitzoneFitzoneSubscriptionSid = {}));
/** List of possible plans for ReviewSubscription subscription. */
var WlBusinessAccountSubscriptionReviewReviewSubscriptionSid;
(function (WlBusinessAccountSubscriptionReviewReviewSubscriptionSid) {
    /** None */
    WlBusinessAccountSubscriptionReviewReviewSubscriptionSid[WlBusinessAccountSubscriptionReviewReviewSubscriptionSid["FREE"] = 1] = "FREE";
    /** Professional */
    WlBusinessAccountSubscriptionReviewReviewSubscriptionSid[WlBusinessAccountSubscriptionReviewReviewSubscriptionSid["PROFESSIONAL"] = 2] = "PROFESSIONAL";
})(WlBusinessAccountSubscriptionReviewReviewSubscriptionSid || (exports.WlBusinessAccountSubscriptionReviewReviewSubscriptionSid = WlBusinessAccountSubscriptionReviewReviewSubscriptionSid = {}));
/** Term slots available on the Custom Terms settings page. */
var WlBusinessCustomTermsCustomTermSid;
(function (WlBusinessCustomTermsCustomTermSid) {
    /** Appointment */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["APPOINTMENT"] = 2] = "APPOINTMENT";
    /** Business */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["BUSINESS"] = 5] = "BUSINESS";
    /** Class */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["CLASS_TERM"] = 3] = "CLASS_TERM";
    /** Client */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["CLIENT"] = 4] = "CLIENT";
    /** Drop-in */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["DROP_IN"] = 6] = "DROP_IN";
    /** The button that books or enrolls in an event: "Enroll now" in the words of WellnessLiving */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["ENROLL_BUTTON"] = 10] = "ENROLL_BUTTON";
    /** Event */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["EVENT"] = 9] = "EVENT";
    /** Gym visit */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["GYM_VISIT"] = 11] = "GYM_VISIT";
    /** The staff member who leads a class or an event */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["INSTRUCTOR"] = 8] = "INSTRUCTOR";
    /** Level: the step of a rank system, such as a belt */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["LEVEL"] = 12] = "LEVEL";
    /** Purchase Option */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["PURCHASE_OPTION"] = 7] = "PURCHASE_OPTION";
    /** Session pass */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["SESSION_PASS"] = 13] = "SESSION_PASS";
    /** Staff */
    WlBusinessCustomTermsCustomTermSid[WlBusinessCustomTermsCustomTermSid["STAFF"] = 1] = "STAFF";
})(WlBusinessCustomTermsCustomTermSid || (exports.WlBusinessCustomTermsCustomTermSid = WlBusinessCustomTermsCustomTermSid = {}));
/** Preset options for the {@link WlBusinessCustomTermsCustomTermSid} custom term. */
var WlBusinessCustomTermsClientTermOptionSid;
(function (WlBusinessCustomTermsClientTermOptionSid) {
    /** Athlete */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["ATHLETE"] = 1] = "ATHLETE";
    /** Cadet */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["CADET"] = 2] = "CADET";
    /** Camper */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["CAMPER"] = 3] = "CAMPER";
    /** Child */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["CHILD"] = 5] = "CHILD";
    /** Client */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["CLIENT"] = 6] = "CLIENT";
    /** Customer */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["CUSTOMER"] = 7] = "CUSTOMER";
    /** Dancer */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["DANCER"] = 8] = "DANCER";
    /** Family */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["FAMILY"] = 9] = "FAMILY";
    /** Guest */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["GUEST"] = 10] = "GUEST";
    /** Member */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["MEMBER"] = 11] = "MEMBER";
    /** Ninja */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["NINJA"] = 12] = "NINJA";
    /** Participant */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["PARTICIPANT"] = 13] = "PARTICIPANT";
    /** Patient */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["PATIENT"] = 14] = "PATIENT";
    /** Patron */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["PATRON"] = 15] = "PATRON";
    /** Resident */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["RESIDENT"] = 16] = "RESIDENT";
    /** Student */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["STUDENT"] = 17] = "STUDENT";
    /** Swimmer */
    WlBusinessCustomTermsClientTermOptionSid[WlBusinessCustomTermsClientTermOptionSid["SWIMMER"] = 18] = "SWIMMER";
})(WlBusinessCustomTermsClientTermOptionSid || (exports.WlBusinessCustomTermsClientTermOptionSid = WlBusinessCustomTermsClientTermOptionSid = {}));
/** List of possible ways to solve a conflict. */
var RsAppointmentEditConflictSid;
(function (RsAppointmentEditConflictSid) {
    /** Create an event with other staff, date or time */
    RsAppointmentEditConflictSid[RsAppointmentEditConflictSid["EDIT"] = 3] = "EDIT";
    /** Ignore this conflict and create event as it is */
    RsAppointmentEditConflictSid[RsAppointmentEditConflictSid["IGNORE"] = 1] = "IGNORE";
    /** Do not create conflicted event */
    RsAppointmentEditConflictSid[RsAppointmentEditConflictSid["SKIP"] = 2] = "SKIP";
})(RsAppointmentEditConflictSid || (exports.RsAppointmentEditConflictSid = RsAppointmentEditConflictSid = {}));
/** List of user roles in a system. */
var WlLoginLoginRoleSid;
(function (WlLoginLoginRoleSid) {
    /** Admin role */
    WlLoginLoginRoleSid[WlLoginLoginRoleSid["ADMIN"] = 1] = "ADMIN";
    /** Client role */
    WlLoginLoginRoleSid[WlLoginLoginRoleSid["CLIENT"] = 2] = "CLIENT";
    /** Guest role. User that is not logged in */
    WlLoginLoginRoleSid[WlLoginLoginRoleSid["GUEST"] = 3] = "GUEST";
    /** Staff member role */
    WlLoginLoginRoleSid[WlLoginLoginRoleSid["STAFF"] = 4] = "STAFF";
})(WlLoginLoginRoleSid || (exports.WlLoginLoginRoleSid = WlLoginLoginRoleSid = {}));
/** A list of client booking flow types. */
var WlServiceServiceBookFlowSid;
(function (WlServiceServiceBookFlowSid) {
    /** Client selects the date and time and then the staff member */
    WlServiceServiceBookFlowSid[WlServiceServiceBookFlowSid["DATE_STAFF_ORDER"] = 2] = "DATE_STAFF_ORDER";
    /** Client selects their preferred booking order should be staff member / calendar */
    WlServiceServiceBookFlowSid[WlServiceServiceBookFlowSid["PREFER_ORDER"] = 3] = "PREFER_ORDER";
    /** Client selects the staff member and then the date and time */
    WlServiceServiceBookFlowSid[WlServiceServiceBookFlowSid["STAFF_DATE_ORDER"] = 1] = "STAFF_DATE_ORDER";
})(WlServiceServiceBookFlowSid || (exports.WlServiceServiceBookFlowSid = WlServiceServiceBookFlowSid = {}));
/** A list of weight units. */
var RsShopProductUnitSid;
(function (RsShopProductUnitSid) {
    /** Kilogram */
    RsShopProductUnitSid[RsShopProductUnitSid["KG"] = 2] = "KG";
    /** Pound */
    RsShopProductUnitSid[RsShopProductUnitSid["LB"] = 1] = "LB";
})(RsShopProductUnitSid || (exports.RsShopProductUnitSid = RsShopProductUnitSid = {}));
/** List of available features in the system that can be shown in owner's header. */
var WlPageBackendFeatureFeatureSid;
(function (WlPageBackendFeatureFeatureSid) {
    /** Ai Agent */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["AI_AGENT"] = 34] = "AI_AGENT";
    /** Alerts */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["ALERT"] = 32] = "ALERT";
    /** List of all features */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["ALL"] = 28] = "ALL";
    /** WellnessLiving Android Check-In App */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["ANDROID_CHECK_IN_APP"] = 36] = "ANDROID_CHECK_IN_APP";
    /** Popup window where clients can select classes and add themselves to the attendance list */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["ATTENDANCE"] = 17] = "ATTENDANCE";
    /** Business settings basic page */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["BACKEND_DASHBOARD"] = 9] = "BACKEND_DASHBOARD";
    /** Business settings for synchronization with third-party booking services */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["BUSINESS_PROMOTE"] = 20] = "BUSINESS_PROMOTE";
    /** Business subscription landing page */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["BUSINESS_SUBSCRIPTION"] = 37] = "BUSINESS_SUBSCRIPTION";
    /** Online store */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["CATALOG_LIST"] = 1] = "CATALOG_LIST";
    /** Report with list of all clients */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["CLIENT_ALL"] = 2] = "CLIENT_ALL";
    /** List of the collections overdue payments */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["COLLECTION"] = 31] = "COLLECTION";
    /** Client campaigns and area mails */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["DIRECT_MAIL"] = 18] = "DIRECT_MAIL";
    /** Finance options and Quickbooks integration */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["FINANCE"] = 30] = "FINANCE";
    /** Fit Builder setup page */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["FITBUILDER"] = 33] = "FITBUILDER";
    /** Frontend part of the business */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["FRONTEND"] = 14] = "FRONTEND";
    /** WellnessLiving iOS Check-In App */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["IOS_CHECK_IN_APP"] = 35] = "IOS_CHECK_IN_APP";
    /** Add New Lead */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["LEAD_ADD"] = 22] = "LEAD_ADD";
    /** Log report of staff activity */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["LOG_REPORT"] = 21] = "LOG_REPORT";
    /** List of email patterns that are connected to the online marketing */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["MARKETING"] = 12] = "MARKETING";
    /** Page with information about partner program */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["PARTNER"] = 19] = "PARTNER";
    /** Passkeys of the staff members */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["PASSKEY"] = 38] = "PASSKEY";
    /** Presence landing page, where staff can get their custom website */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["PRESENCE"] = 23] = "PRESENCE";
    /** Quiz form creator */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["QUIZ"] = 29] = "QUIZ";
    /** Popup window where client can check-in to the upcoming classes */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["RECEPTION"] = 16] = "RECEPTION";
    /** Customizable business dashboard */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["REPORT_DASHBOARD"] = 4] = "REPORT_DASHBOARD";
    /** Favorites reports */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["REPORT_FAVORITE"] = 3] = "REPORT_FAVORITE";
    /** List of review */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["REVIEW_LIST"] = 5] = "REVIEW_LIST";
    /** Rewards program */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["REWARD"] = 11] = "REWARD";
    /** Business schedule */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["SCHEDULE"] = 6] = "SCHEDULE";
    /** Popup window where new clients can sign up themselves to the classes */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["SELF_SIGNUP"] = 15] = "SELF_SIGNUP";
    /** Page to config custom client's app */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["SKIN_APP"] = 13] = "SKIN_APP";
    /** Staff check-in kiosk of gym visits: the staff member stays signed in */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["STAFF_RECEPTION"] = 39] = "STAFF_RECEPTION";
    /** Link to the page of the support page */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["SUPPORT"] = 10] = "SUPPORT";
    /** Creation of the user */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["TASK_MANAGEMENT"] = 8] = "TASK_MANAGEMENT";
    /** Toast notifications */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["TOAST_MESSAGE"] = 24] = "TOAST_MESSAGE";
    /** Landing page for 2-way SMS feature */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["TWO_WAY_SMS"] = 25] = "TWO_WAY_SMS";
    /** Creation of the user */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["USER_CREATE"] = 7] = "USER_CREATE";
    /** On-Demand videos with FitVID */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["VIDEO"] = 26] = "VIDEO";
    /** Virtual sessions with FitLIVE */
    WlPageBackendFeatureFeatureSid[WlPageBackendFeatureFeatureSid["VIRTUAL"] = 27] = "VIRTUAL";
})(WlPageBackendFeatureFeatureSid || (exports.WlPageBackendFeatureFeatureSid = WlPageBackendFeatureFeatureSid = {}));
/** Available options for the day of the month when the frequency period starts. */
var WlMemberProgressConfigMonthDateSid;
(function (WlMemberProgressConfigMonthDateSid) {
    /** Starts on the last day of the month */
    WlMemberProgressConfigMonthDateSid[WlMemberProgressConfigMonthDateSid["END"] = 4] = "END";
    /** Starts on initial progress log */
    WlMemberProgressConfigMonthDateSid[WlMemberProgressConfigMonthDateSid["INITIAL"] = 1] = "INITIAL";
    /** Starts on the middle of the month */
    WlMemberProgressConfigMonthDateSid[WlMemberProgressConfigMonthDateSid["MIDDLE"] = 3] = "MIDDLE";
    /** Starts on specific day of the month */
    WlMemberProgressConfigMonthDateSid[WlMemberProgressConfigMonthDateSid["SPECIFIC"] = 5] = "SPECIFIC";
    /** Starts on the first day of the month */
    WlMemberProgressConfigMonthDateSid[WlMemberProgressConfigMonthDateSid["START"] = 2] = "START";
})(WlMemberProgressConfigMonthDateSid || (exports.WlMemberProgressConfigMonthDateSid = WlMemberProgressConfigMonthDateSid = {}));
/** Lead conversion type. */
var WlLeadConversionLeadConversionTypeSid;
(function (WlLeadConversionLeadConversionTypeSid) {
    /** Consider leads as 'Lost' or no longer interested */
    WlLeadConversionLeadConversionTypeSid[WlLeadConversionLeadConversionTypeSid["LOST"] = 1] = "LOST";
    /** Consider leads as successfully 'Won' */
    WlLeadConversionLeadConversionTypeSid[WlLeadConversionLeadConversionTypeSid["WON"] = 2] = "WON";
})(WlLeadConversionLeadConversionTypeSid || (exports.WlLeadConversionLeadConversionTypeSid = WlLeadConversionLeadConversionTypeSid = {}));
/** Shapes of client group icons. */
var WlMemberGroupShapeSid;
(function (WlMemberGroupShapeSid) {
    /** Circle */
    WlMemberGroupShapeSid[WlMemberGroupShapeSid["CIRCLE"] = 1] = "CIRCLE";
    /** Hexagon */
    WlMemberGroupShapeSid[WlMemberGroupShapeSid["HEXAGON"] = 2] = "HEXAGON";
    /** Oval */
    WlMemberGroupShapeSid[WlMemberGroupShapeSid["OVAL"] = 3] = "OVAL";
    /** Pentagon */
    WlMemberGroupShapeSid[WlMemberGroupShapeSid["PENTAGON"] = 4] = "PENTAGON";
    /** Rectangle */
    WlMemberGroupShapeSid[WlMemberGroupShapeSid["RECTANGLE"] = 5] = "RECTANGLE";
    /** Square */
    WlMemberGroupShapeSid[WlMemberGroupShapeSid["SQUARE"] = 6] = "SQUARE";
    /** Star */
    WlMemberGroupShapeSid[WlMemberGroupShapeSid["STAR"] = 7] = "STAR";
})(WlMemberGroupShapeSid || (exports.WlMemberGroupShapeSid = WlMemberGroupShapeSid = {}));
/** Search operation constants. */
var WlSearchSearchOperationSid;
(function (WlSearchSearchOperationSid) {
    /** Contains */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["CONTAIN"] = 1] = "CONTAIN";
    /** Custom */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["CUSTOM"] = 27] = "CUSTOM";
    /** On */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["DATE"] = 2] = "DATE";
    /** After */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["DATE_AFTER"] = 3] = "DATE_AFTER";
    /** Before */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["DATE_BEFORE"] = 4] = "DATE_BEFORE";
    /** In specific range */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["DATE_RANGE"] = 5] = "DATE_RANGE";
    /** Ends with */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["END_WITH"] = 6] = "END_WITH";
    /** = */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["EQUAL"] = 13] = "EQUAL";
    /** > */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["GREATER_THAN"] = 17] = "GREATER_THAN";
    /** >= */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["GREATER_THAN_OR_EQUAL"] = 18] = "GREATER_THAN_OR_EQUAL";
    /** In the last */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["IN_LAST"] = 23] = "IN_LAST";
    /** In a specific range */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["IN_SPECIFIC_RANGE"] = 24] = "IN_SPECIFIC_RANGE";
    /** Is */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["IS"] = 7] = "IS";
    /** Is checked */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["IS_CHECKED"] = 30] = "IS_CHECKED";
    /** Is empty */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["IS_EMPTY"] = 11] = "IS_EMPTY";
    /** Isn`t */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["IS_NOT"] = 8] = "IS_NOT";
    /** Is unchecked */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["IS_UNCHECKED"] = 31] = "IS_UNCHECKED";
    /** Last month */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["LAST_MONTH"] = 29] = "LAST_MONTH";
    /** Last week */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["LAST_WEEK"] = 28] = "LAST_WEEK";
    /** < */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["LESS_THAN"] = 15] = "LESS_THAN";
    /** <= */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["LESS_THAN_OR_EQUAL"] = 16] = "LESS_THAN_OR_EQUAL";
    /** No */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["NO"] = 19] = "NO";
    /** Doesn`t contain */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["NOT_CONTAIN"] = 9] = "NOT_CONTAIN";
    /** Is not empty */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["NOT_EMPTY"] = 12] = "NOT_EMPTY";
    /** =/= */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["NOT_EQUAL"] = 14] = "NOT_EQUAL";
    /** Starts with */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["START_WITH"] = 10] = "START_WITH";
    /** This month */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["THIS_MONTH"] = 26] = "THIS_MONTH";
    /** This week */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["THIS_WEEK"] = 25] = "THIS_WEEK";
    /** Today */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["TODAY"] = 21] = "TODAY";
    /** Yes */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["YES"] = 20] = "YES";
    /** Yesterday */
    WlSearchSearchOperationSid[WlSearchSearchOperationSid["YESTERDAY"] = 22] = "YESTERDAY";
})(WlSearchSearchOperationSid || (exports.WlSearchSearchOperationSid = WlSearchSearchOperationSid = {}));
/** A list of share options. */
var WlShareShareSid;
(function (WlShareShareSid) {
    /** Item is available for all staffs in a business */
    WlShareShareSid[WlShareShareSid["EVERYONE"] = 2] = "EVERYONE";
    /** Item is available for current user */
    WlShareShareSid[WlShareShareSid["ONLY_ME"] = 1] = "ONLY_ME";
    /** Item is available for selected staff roles */
    WlShareShareSid[WlShareShareSid["SELECTED_STAFF_ROLE"] = 3] = "SELECTED_STAFF_ROLE";
})(WlShareShareSid || (exports.WlShareShareSid = WlShareShareSid = {}));
/** The reason a health-offer eligibility check returned not eligible (WL-95593). */
var WlAchieveEligibilityEligibilityReasonEnum;
(function (WlAchieveEligibilityEligibilityReasonEnum) {
    /** The account holder is below the offer policy's minimum age for their state */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["AGE_UNDER"] = 1] = "AGE_UNDER";
    /** The account holder has no usable date of birth, so their age cannot be evaluated */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["AGE_UNKNOWN"] = 2] = "AGE_UNKNOWN";
    /** An in-app request named no business the client is currently viewing */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["BUSINESS_NOT_PROVIDED"] = 3] = "BUSINESS_NOT_PROVIDED";
    /** The viewed business has not been a paying customer long enough for the offer policy */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["BUSINESS_TOO_NEW"] = 4] = "BUSINESS_TOO_NEW";
    /** The viewed business has no classified category, so it cannot be on the allowlist */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["CATEGORY_UNCLASSIFIED"] = 5] = "CATEGORY_UNCLASSIFIED";
    /** No client record could be found for the request */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["CLIENT_NOT_FOUND"] = 6] = "CLIENT_NOT_FOUND";
    /** The client has already converted on the offer and is in the program */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["CONVERTED"] = 7] = "CONVERTED";
    /** A dependency the check needs was unavailable, so the answer is fail-closed */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["DEPENDENCY_UNAVAILABLE"] = 8] = "DEPENDENCY_UNAVAILABLE";
    /** The offer policy excludes enterprise businesses and the viewed business is one */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["ENTERPRISE_BUSINESS"] = 9] = "ENTERPRISE_BUSINESS";
    /** The client has been shown the offer as many times as the offer policy allows */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["EXPOSURE_LIMIT"] = 10] = "EXPOSURE_LIMIT";
    /** The request acts on behalf of a profile linked beneath the account holder, never eligible */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["LINKED_PROFILE"] = 11] = "LINKED_PROFILE";
    /** The offer policy requires named-business scope and the viewed business is not in scope */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["NOT_IN_NAMED_SCOPE"] = 12] = "NOT_IN_NAMED_SCOPE";
    /** The offer policy has a category allowlist and the viewed business is not on it */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["NOT_ON_ALLOWLIST"] = 13] = "NOT_ON_ALLOWLIST";
    /** A promotional send requires promotional-push consent and the client has not given it */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["NO_CONSENT"] = 14] = "NO_CONSENT";
    /** The client is a member of no business */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["NO_MEMBERSHIP"] = 15] = "NO_MEMBERSHIP";
    /** The account holder has not accepted the current Achieve terms of use */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["NO_TERMS"] = 16] = "NO_TERMS";
    /** The offer is switched off: its policy's kill switch is off, so no client is eligible (AH-9). Its value is 22, */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["OFFER_DISABLED"] = 22] = "OFFER_DISABLED";
    /** The client's state is recorded but is outside the United States */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["OUTSIDE_US"] = 17] = "OUTSIDE_US";
    /** The client closed the slide-out for this offer within the offer policy's hidden period */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["SLIDEOUT_CLOSED"] = 18] = "SLIDEOUT_CLOSED";
    /** The client's state is not on the offer policy's list of operating states */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["STATE_NOT_OPERATING"] = 19] = "STATE_NOT_OPERATING";
    /** The client's state could not be determined from their record */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["STATE_UNKNOWN"] = 20] = "STATE_UNKNOWN";
    /** The viewed business is of a type on the offer policy's exclusion list */
    WlAchieveEligibilityEligibilityReasonEnum[WlAchieveEligibilityEligibilityReasonEnum["TYPE_EXCLUDED"] = 21] = "TYPE_EXCLUDED";
})(WlAchieveEligibilityEligibilityReasonEnum || (exports.WlAchieveEligibilityEligibilityReasonEnum = WlAchieveEligibilityEligibilityReasonEnum = {}));
/** Where a health-offer eligibility answer will be used (WL-95593). */
var WlAchieveEligibilityEligibilityPlacementEnum;
(function (WlAchieveEligibilityEligibilityPlacementEnum) {
    /** The persistent card under the client's bookings on the Achieve home page */
    WlAchieveEligibilityEligibilityPlacementEnum[WlAchieveEligibilityEligibilityPlacementEnum["HOME_CARD"] = 1] = "HOME_CARD";
    /** A promotional send (a push notification), with no business the client is currently viewing */
    WlAchieveEligibilityEligibilityPlacementEnum[WlAchieveEligibilityEligibilityPlacementEnum["PROMOTIONAL_SEND"] = 2] = "PROMOTIONAL_SEND";
    /** The slide-out shown over the booking confirmation after a booking */
    WlAchieveEligibilityEligibilityPlacementEnum[WlAchieveEligibilityEligibilityPlacementEnum["SLIDE_OUT"] = 3] = "SLIDE_OUT";
})(WlAchieveEligibilityEligibilityPlacementEnum || (exports.WlAchieveEligibilityEligibilityPlacementEnum = WlAchieveEligibilityEligibilityPlacementEnum = {}));
/** What the Achieve widget reports about a health offer, for the exposure-recording API (WL-95593, D9). */
var WlAchieveEligibilityExposureExposureActionEnum;
(function (WlAchieveEligibilityExposureExposureActionEnum) {
    /** The offer was shown to the client. Raises the exposure count */
    WlAchieveEligibilityExposureExposureActionEnum[WlAchieveEligibilityExposureExposureActionEnum["SHOWN"] = 1] = "SHOWN";
    /** The client closed the slide-out. Starts the slide-out hide window */
    WlAchieveEligibilityExposureExposureActionEnum[WlAchieveEligibilityExposureExposureActionEnum["SLIDEOUT_CLOSE"] = 2] = "SLIDEOUT_CLOSE";
})(WlAchieveEligibilityExposureExposureActionEnum || (exports.WlAchieveEligibilityExposureExposureActionEnum = WlAchieveEligibilityExposureExposureActionEnum = {}));
/** Mobile applications categories which will be displayed in select tag. */
var WlSkinApplicationResourceApplicationCategorySid;
(function (WlSkinApplicationResourceApplicationCategorySid) {
    /** Mobile applications with content related to the sphere of cosmetology and appearance */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["BEAUTY"] = 1] = "BEAUTY";
    /** Mobile applications with content related to the sphere of Business and finance */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["BUSINESS"] = 2] = "BUSINESS";
    /** Mobile applications with content related to the sphere education */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["EDUCATION"] = 3] = "EDUCATION";
    /** Mobile applications with content related to the sphere entertainment */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["ENTERTAINMENT"] = 4] = "ENTERTAINMENT";
    /** Mobile applications with content related with various events */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["EVENTS"] = 5] = "EVENTS";
    /** Mobile applications with content related to the sphere health, sport and fitness */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["HEALTH_AND_FITNESS"] = 6] = "HEALTH_AND_FITNESS";
    /** Mobile applications with content related to the life style */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["LIFESTYLE"] = 7] = "LIFESTYLE";
    /** Mobile applications with content related to the sphere health, and medical services */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["MEDICAL"] = 8] = "MEDICAL";
    /** Mobile applications with content related with various social events */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["SOCIAL"] = 9] = "SOCIAL";
    /** Mobile applications with content related with various sports events */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["SPORTS"] = 10] = "SPORTS";
    /** Mobile applications with content for performing certain tasks */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["TOOLS"] = 11] = "TOOLS";
    /** Mobile applications with content related to the sphere of travel and geography */
    WlSkinApplicationResourceApplicationCategorySid[WlSkinApplicationResourceApplicationCategorySid["TRAVEL_AND_LOCAL"] = 12] = "TRAVEL_AND_LOCAL";
})(WlSkinApplicationResourceApplicationCategorySid || (exports.WlSkinApplicationResourceApplicationCategorySid = WlSkinApplicationResourceApplicationCategorySid = {}));
/** Enum for application update types used in Google Play and Apple Store releases. */
var WlSkinApplicationUpgradeAppUpdateTypeEnum;
(function (WlSkinApplicationUpgradeAppUpdateTypeEnum) {
    /** Patch update (1) - for small bug fixes or improvements */
    WlSkinApplicationUpgradeAppUpdateTypeEnum[WlSkinApplicationUpgradeAppUpdateTypeEnum["PATCH"] = 1] = "PATCH";
    /** Minor update (2) - for backward-compatible feature additions */
    WlSkinApplicationUpgradeAppUpdateTypeEnum[WlSkinApplicationUpgradeAppUpdateTypeEnum["MINOR"] = 2] = "MINOR";
    /** Major update (3) - for incompatible API changes or major new features */
    WlSkinApplicationUpgradeAppUpdateTypeEnum[WlSkinApplicationUpgradeAppUpdateTypeEnum["MAJOR"] = 3] = "MAJOR";
})(WlSkinApplicationUpgradeAppUpdateTypeEnum || (exports.WlSkinApplicationUpgradeAppUpdateTypeEnum = WlSkinApplicationUpgradeAppUpdateTypeEnum = {}));
/** List of places to redirect user from attendance list after inactivity. */
var WlReceptionRosterDirectSid;
(function (WlReceptionRosterDirectSid) {
    /** Redirect user to recently viewed class */
    WlReceptionRosterDirectSid[WlReceptionRosterDirectSid["RECENT"] = 1] = "RECENT";
    /** Redirect user to upcoming schedule */
    WlReceptionRosterDirectSid[WlReceptionRosterDirectSid["SCHEDULE"] = 2] = "SCHEDULE";
})(WlReceptionRosterDirectSid || (exports.WlReceptionRosterDirectSid = WlReceptionRosterDirectSid = {}));
/** List of different OTP code delivery strategies. */
var WlPassportLoginEnterOtpDeliveryStrategyEnum;
(function (WlPassportLoginEnterOtpDeliveryStrategyEnum) {
    /** OTP code is sent to all given communication channels (sms, emails, etc.) */
    WlPassportLoginEnterOtpDeliveryStrategyEnum[WlPassportLoginEnterOtpDeliveryStrategyEnum["BROADCAST"] = 1] = "BROADCAST";
    /** OTP code is sent to the first communication channel that is available, according to the given list of priorities */
    WlPassportLoginEnterOtpDeliveryStrategyEnum[WlPassportLoginEnterOtpDeliveryStrategyEnum["PRIORITY"] = 2] = "PRIORITY";
})(WlPassportLoginEnterOtpDeliveryStrategyEnum || (exports.WlPassportLoginEnterOtpDeliveryStrategyEnum = WlPassportLoginEnterOtpDeliveryStrategyEnum = {}));
/** A list of card types. */
var WlCardCardSystemSid;
(function (WlCardCardSystemSid) {
    /** American Express */
    WlCardCardSystemSid[WlCardCardSystemSid["AMERICAN_EXPRESS"] = 1] = "AMERICAN_EXPRESS";
    /** Bank of Montreal (BMO) */
    WlCardCardSystemSid[WlCardCardSystemSid["BMO"] = 2] = "BMO";
    /** Canadian Imperial Bank of Commerce (CIBC) */
    WlCardCardSystemSid[WlCardCardSystemSid["CIBC"] = 3] = "CIBC";
    /** Diners Club International */
    WlCardCardSystemSid[WlCardCardSystemSid["DINNER_CLUB"] = 4] = "DINNER_CLUB";
    /** Discover */
    WlCardCardSystemSid[WlCardCardSystemSid["DISCOVER"] = 5] = "DISCOVER";
    /** HSBC Bank Canada */
    WlCardCardSystemSid[WlCardCardSystemSid["HSBC_CANADA"] = 6] = "HSBC_CANADA";
    /** Japan Credit Bureau (JCB) */
    WlCardCardSystemSid[WlCardCardSystemSid["JCB"] = 7] = "JCB";
    /** Mastercard */
    WlCardCardSystemSid[WlCardCardSystemSid["MASTERCARD"] = 8] = "MASTERCARD";
    /** Royal Bank of Canada */
    WlCardCardSystemSid[WlCardCardSystemSid["ROYAL_BANK"] = 9] = "ROYAL_BANK";
    /** Scotiabank */
    WlCardCardSystemSid[WlCardCardSystemSid["SCOTIBANK"] = 10] = "SCOTIBANK";
    /** TD Canada Trust */
    WlCardCardSystemSid[WlCardCardSystemSid["TD_CANADA"] = 11] = "TD_CANADA";
    /** The card system can't be determined */
    WlCardCardSystemSid[WlCardCardSystemSid["UNDEFINED"] = 13] = "UNDEFINED";
    /** Union Pay */
    WlCardCardSystemSid[WlCardCardSystemSid["UNION_PAY"] = 14] = "UNION_PAY";
    /** Visa */
    WlCardCardSystemSid[WlCardCardSystemSid["VISA"] = 12] = "VISA";
})(WlCardCardSystemSid || (exports.WlCardCardSystemSid = WlCardCardSystemSid = {}));
/** A list of modes in which payment form can be shown. */
var RsPayModeSid;
(function (RsPayModeSid) {
    /** The form is show in the mobile device */
    RsPayModeSid[RsPayModeSid["MOBILE"] = 2] = "MOBILE";
    /** A form is shown in a simple mode */
    RsPayModeSid[RsPayModeSid["SIMPLE"] = 3] = "SIMPLE";
    /** A form is shown in the web browser */
    RsPayModeSid[RsPayModeSid["WEB"] = 1] = "WEB";
})(RsPayModeSid || (exports.RsPayModeSid = RsPayModeSid = {}));
/** A list of bank account types. */
var RsPayBankSid;
(function (RsPayBankSid) {
    /** Bank account for ACH direct bank transactions. USA-specific system */
    RsPayBankSid[RsPayBankSid["ACH"] = 2] = "ACH";
    /** A credit card */
    RsPayBankSid[RsPayBankSid["CARD"] = 1] = "CARD";
    /** Bank account for Direct Entry direct bank transactions.  Australian-specific system */
    RsPayBankSid[RsPayBankSid["DIRECT_ENTRY"] = 3] = "DIRECT_ENTRY";
})(RsPayBankSid || (exports.RsPayBankSid = RsPayBankSid = {}));
/** A list of SEC codes which can be chosen. */
var RsPayBankAchSecSid;
(function (RsPayBankAchSecSid) {
    /** Corporate bank account */
    RsPayBankAchSecSid[RsPayBankAchSecSid["CCD"] = 4] = "CCD";
    /** Prearranged Payment & Deposit */
    RsPayBankAchSecSid[RsPayBankAchSecSid["PPD"] = 2] = "PPD";
    /** Telephone Initiated Entry */
    RsPayBankAchSecSid[RsPayBankAchSecSid["TEL"] = 3] = "TEL";
    /** Web Initiated Entry */
    RsPayBankAchSecSid[RsPayBankAchSecSid["WEB"] = 1] = "WEB";
})(RsPayBankAchSecSid || (exports.RsPayBankAchSecSid = RsPayBankAchSecSid = {}));
/** Lifecycle state of a guest pass invitation. */
var WlLoginPromotionGuestPassInviteInviteStatusEnum;
(function (WlLoginPromotionGuestPassInviteInviteStatusEnum) {
    /** Guest attended the visit booked with the guest pass */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["ATTEND"] = 9] = "ATTEND";
    /** Guest booked the visit booked with the guest pass */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["BOOK"] = 8] = "BOOK";
    /** Guest cancelled the visit early (without penalty). Pass is returned to the host's */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["EARLY_CANCELLED"] = 10] = "EARLY_CANCELLED";
    /** Guest attended the visit booked with the guest pass */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["CHECKED_IN"] = 3] = "CHECKED_IN";
    /** Guest accepted the invitation but did not attend within the pass expiration */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["GUEST_PASS_EXPIRED"] = 6] = "GUEST_PASS_EXPIRED";
    /** Guest claimed the invitation but the linked visit (if any) has not been */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["INVITE_ACCEPTED"] = 2] = "INVITE_ACCEPTED";
    /** Invitation expired before the guest claimed it. Pass returns to the host's */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["INVITE_EXPIRED"] = 7] = "INVITE_EXPIRED";
    /** Invitation has been sent but the guest has not claimed it yet. Pass is held */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["INVITE_SENT"] = 1] = "INVITE_SENT";
    /** Guest cancelled the visit too late and was penalised. Pass is consumed and */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["LATE_CANCELLED"] = 5] = "LATE_CANCELLED";
    /** Guest accepted the invitation but did not show up for the visit. Pass is */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["NO_SHOW"] = 4] = "NO_SHOW";
    /** Guest has a visit linked to the guest pass, but its outcome (attended, no-show, */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["PENDING"] = 12] = "PENDING";
    /** Guest is on the waitlist for the class session booked with the guest pass */
    WlLoginPromotionGuestPassInviteInviteStatusEnum[WlLoginPromotionGuestPassInviteInviteStatusEnum["WAITLISTED"] = 11] = "WAITLISTED";
})(WlLoginPromotionGuestPassInviteInviteStatusEnum || (exports.WlLoginPromotionGuestPassInviteInviteStatusEnum = WlLoginPromotionGuestPassInviteInviteStatusEnum = {}));
/** Actual only for staff's account view when staff members must select a location at checkout */
var WlBusinessConfigLocationDefaultSid;
(function (WlBusinessConfigLocationDefaultSid) {
    /** No location is selected by default */
    WlBusinessConfigLocationDefaultSid[WlBusinessConfigLocationDefaultSid["BLANK"] = 1] = "BLANK";
    /** The client's home location is selected by default */
    WlBusinessConfigLocationDefaultSid[WlBusinessConfigLocationDefaultSid["CLIENT"] = 3] = "CLIENT";
    /** The staff's home location is selected by default */
    WlBusinessConfigLocationDefaultSid[WlBusinessConfigLocationDefaultSid["STAFF"] = 2] = "STAFF";
})(WlBusinessConfigLocationDefaultSid || (exports.WlBusinessConfigLocationDefaultSid = WlBusinessConfigLocationDefaultSid = {}));
// --- Namespace classes ---
class SocialMicrosoftNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes the association between a website client and a Microsoft account. */
    loginDelete(params) {
        return this._client._request('/Social/Microsoft/Login.json', params, 'DELETE');
    }
    /** Collects data for the Microsoft login button. */
    loginGet(params) {
        return this._client._request('/Social/Microsoft/Login.json', params, 'GET');
    }
    /** Signs a user in with Microsoft. */
    loginPost(params) {
        return this._client._request('/Social/Microsoft/Login.json', params, 'POST');
    }
}
exports.SocialMicrosoftNamespace = SocialMicrosoftNamespace;
class SocialAppleLoginNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes the association between a website client and the Apple account. Invalidates the tokens and associated client authorizations. */
    appleLoginDelete(params) {
        return this._client._request('/Social/Apple/Login/AppleLogin.json', params, 'DELETE');
    }
    /** Signs user in with Apple. */
    appleLoginPost(params) {
        return this._client._request('/Social/Apple/Login/AppleLogin.json', params, 'POST');
    }
}
exports.SocialAppleLoginNamespace = SocialAppleLoginNamespace;
class SocialAppleNamespace {
    constructor(_client) {
        this._client = _client;
        this.login = new SocialAppleLoginNamespace(this._client);
    }
}
exports.SocialAppleNamespace = SocialAppleNamespace;
class SocialGooglePlusNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Authorizes user with Google. */
    login(params) {
        return this._client._request('/Social/Google/Plus/Login.json', params, 'POST');
    }
}
exports.SocialGooglePlusNamespace = SocialGooglePlusNamespace;
class SocialGoogleNamespace {
    constructor(_client) {
        this._client = _client;
        this.plus = new SocialGooglePlusNamespace(this._client);
    }
}
exports.SocialGoogleNamespace = SocialGoogleNamespace;
class SocialFacebookLoginNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Authorizes user with facebook. */
    login(params) {
        return this._client._request('/Social/Facebook/Login/Login.json', params, 'POST');
    }
}
exports.SocialFacebookLoginNamespace = SocialFacebookLoginNamespace;
class SocialFacebookNamespace {
    constructor(_client) {
        this._client = _client;
        this.login = new SocialFacebookLoginNamespace(this._client);
    }
}
exports.SocialFacebookNamespace = SocialFacebookNamespace;
class SocialNamespace {
    constructor(_client) {
        this._client = _client;
        this.microsoft = new SocialMicrosoftNamespace(this._client);
        this.apple = new SocialAppleNamespace(this._client);
        this.google = new SocialGoogleNamespace(this._client);
        this.facebook = new SocialFacebookNamespace(this._client);
    }
}
exports.SocialNamespace = SocialNamespace;
class WlClassesTabNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sets the order of the Book Now tabs of a business. */
    tabOrder(params) {
        return this._client._request('/Wl/Classes/Tab/TabOrder.json', params, 'POST');
    }
    /** Hides the tab. */
    classTabDelete(params) {
        return this._client._request('/Wl/Classes/Tab/ClassTab.json', params, 'DELETE');
    }
    /** Edits or creates new tab. */
    classTabPost(params) {
        return this._client._request('/Wl/Classes/Tab/ClassTab.json', params, 'POST');
    }
}
exports.WlClassesTabNamespace = WlClassesTabNamespace;
class WlClassesClassViewNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns class information including schedules, images, and booking settings for the specified business. */
    element(params) {
        return this._client._request('/Wl/Classes/ClassView/Element.json', params, 'GET');
    }
}
exports.WlClassesClassViewNamespace = WlClassesClassViewNamespace;
class WlClassesStaffNoteNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Drops the note of a session. */
    staffNoteDelete(params) {
        return this._client._request('/Wl/Classes/StaffNote/StaffNote.json', params, 'DELETE');
    }
    /** Returns the note a session shows. */
    staffNoteGet(params) {
        return this._client._request('/Wl/Classes/StaffNote/StaffNote.json', params, 'GET');
    }
    /** Saves the note of a session. */
    staffNotePost(params) {
        return this._client._request('/Wl/Classes/StaffNote/StaffNote.json', params, 'POST');
    }
}
exports.WlClassesStaffNoteNamespace = WlClassesStaffNoteNamespace;
class WlClassesClassListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of classes and events in the business. */
    list(params) {
        return this._client._request('/Wl/Classes/ClassList/List.json', params, 'GET');
    }
    /** Gets a list of classes which take place in the specified location. */
    bookList(params) {
        return this._client._request('/Wl/Classes/ClassList/BookList.json', params, 'GET');
    }
}
exports.WlClassesClassListNamespace = WlClassesClassListNamespace;
class WlClassesPromotionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of promotions that can be used to pay for the class / event. */
    classPromotion(params) {
        return this._client._request('/Wl/Classes/Promotion/ClassPromotion.json', params, 'GET');
    }
}
exports.WlClassesPromotionNamespace = WlClassesPromotionNamespace;
class WlClassesCategoryNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the categories of classes and of events of a business. */
    categoryList(params) {
        return this._client._request('/Wl/Classes/Category/CategoryList.json', params, 'GET');
    }
}
exports.WlClassesCategoryNamespace = WlClassesCategoryNamespace;
class WlClassesInfoNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about class. */
    info(params) {
        return this._client._request('/Wl/Classes/Info/Info.json', params, 'GET');
    }
}
exports.WlClassesInfoNamespace = WlClassesInfoNamespace;
class WlClassesPeriodModifyNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets data for step in wizard. */
    modifyGet(params) {
        return this._client._request('/Wl/Classes/Period/Modify/Modify.json', params, 'GET');
    }
    /** Makes step in wizard. */
    modifyPost(params) {
        return this._client._request('/Wl/Classes/Period/Modify/Modify.json', params, 'POST');
    }
}
exports.WlClassesPeriodModifyNamespace = WlClassesPeriodModifyNamespace;
class WlClassesPeriodEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes an instance of an event with all its sessions. */
    periodEditDelete(params) {
        return this._client._request('/Wl/Classes/Period/Edit/PeriodEdit.json', params, 'DELETE');
    }
    /** Adds schedules of a class or of an event, with their sessions. */
    periodEditPost(params) {
        return this._client._request('/Wl/Classes/Period/Edit/PeriodEdit.json', params, 'POST');
    }
}
exports.WlClassesPeriodEditNamespace = WlClassesPeriodEditNamespace;
class WlClassesPeriodStaffNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Replaces the instructors of one session of a class or an event. */
    substitute(params) {
        return this._client._request('/Wl/Classes/Period/Staff/Substitute.json', params, 'POST');
    }
}
exports.WlClassesPeriodStaffNamespace = WlClassesPeriodStaffNamespace;
class WlClassesPeriodAddNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of events in which the current user can schedule a new instance. */
    eventList(params) {
        return this._client._request('/Wl/Classes/Period/Add/EventList.json', params, 'GET');
    }
}
exports.WlClassesPeriodAddNamespace = WlClassesPeriodAddNamespace;
class WlClassesPeriodNamespace {
    constructor(_client) {
        this._client = _client;
        this.modify = new WlClassesPeriodModifyNamespace(this._client);
        this.edit = new WlClassesPeriodEditNamespace(this._client);
        this.staff = new WlClassesPeriodStaffNamespace(this._client);
        this.add = new WlClassesPeriodAddNamespace(this._client);
    }
}
exports.WlClassesPeriodNamespace = WlClassesPeriodNamespace;
class WlClassesNamespace {
    constructor(_client) {
        this._client = _client;
        this.tab = new WlClassesTabNamespace(this._client);
        this.classView = new WlClassesClassViewNamespace(this._client);
        this.staffNote = new WlClassesStaffNoteNamespace(this._client);
        this.classList = new WlClassesClassListNamespace(this._client);
        this.promotion = new WlClassesPromotionNamespace(this._client);
        this.category = new WlClassesCategoryNamespace(this._client);
        this.info = new WlClassesInfoNamespace(this._client);
        this.period = new WlClassesPeriodNamespace(this._client);
    }
    /** Deletes a class or an event. */
    classDelete(params) {
        return this._client._request('/Wl/Classes/ClassDelete.json', params, 'DELETE');
    }
}
exports.WlClassesNamespace = WlClassesNamespace;
class WlScheduleClassViewNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about class. */
    classViewGet(params) {
        return this._client._request('/Wl/Schedule/ClassView/ClassView.json', params, 'GET');
    }
    /** Retrieves information about classes. */
    classViewPost(params) {
        return this._client._request('/Wl/Schedule/ClassView/ClassView.json', params, 'POST');
    }
}
exports.WlScheduleClassViewNamespace = WlScheduleClassViewNamespace;
class WlSchedulePageNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about one element of schedule. */
    pageElement(params) {
        return this._client._request('/Wl/Schedule/Page/PageElement.json', params, 'GET');
    }
    /** Retrieves items of schedule for the client. */
    pageList(params) {
        return this._client._request('/Wl/Schedule/Page/PageList.json', params, 'GET');
    }
}
exports.WlSchedulePageNamespace = WlSchedulePageNamespace;
class WlScheduleClassListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** This method is a modified Get method `get()`. The difference is as follows: */
    classList68(params) {
        return this._client._request('/Wl/Schedule/ClassList/ClassList68.json', params, 'POST');
    }
    /** Retrieves a list of classes and class information for the given business and date range. */
    /** @deprecated */
    classList(params) {
        return this._client._request('/Wl/Schedule/ClassList/ClassList.json', params, 'GET');
    }
}
exports.WlScheduleClassListNamespace = WlScheduleClassListNamespace;
class WlScheduleWorkingTimeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets working hours for some staff. */
    staffWorking(params) {
        return this._client._request('/Wl/Schedule/WorkingTime/StaffWorking.json', params, 'GET');
    }
}
exports.WlScheduleWorkingTimeNamespace = WlScheduleWorkingTimeNamespace;
class WlScheduleScheduleDesignNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** This method is called to process GET query. */
    scheduleDesignGet(params) {
        return this._client._request('/Wl/Schedule/ScheduleDesign/ScheduleDesign.json', params, 'GET');
    }
    /** Saves schedule design settings including schedule config settings. */
    scheduleDesignPost(params) {
        return this._client._request('/Wl/Schedule/ScheduleDesign/ScheduleDesign.json', params, 'POST');
    }
}
exports.WlScheduleScheduleDesignNamespace = WlScheduleScheduleDesignNamespace;
class WlScheduleTabNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about tabs for page "Book now". */
    tab(params) {
        return this._client._request('/Wl/Schedule/Tab/Tab.json', params, 'GET');
    }
}
exports.WlScheduleTabNamespace = WlScheduleTabNamespace;
class WlScheduleScheduleListStaffAppFilterEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes schedule filter. */
    scheduleListFilterEditDelete(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/Filter/Edit/ScheduleListFilterEdit.json', params, 'DELETE');
    }
    /** Saves new configurations for schedule filter. */
    scheduleListFilterEditPost(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/Filter/Edit/ScheduleListFilterEdit.json', params, 'POST');
    }
}
exports.WlScheduleScheduleListStaffAppFilterEditNamespace = WlScheduleScheduleListStaffAppFilterEditNamespace;
class WlScheduleScheduleListStaffAppFilterNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlScheduleScheduleListStaffAppFilterEditNamespace(this._client);
    }
    /** Gets list of schedule filters available for given user. */
    scheduleListFilter(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/Filter/ScheduleListFilter.json', params, 'GET');
    }
}
exports.WlScheduleScheduleListStaffAppFilterNamespace = WlScheduleScheduleListStaffAppFilterNamespace;
class WlScheduleScheduleListStaffAppStaffNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about staff members of business. */
    scheduleListStaff(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/Staff/ScheduleListStaff.json', params, 'GET');
    }
}
exports.WlScheduleScheduleListStaffAppStaffNamespace = WlScheduleScheduleListStaffAppStaffNamespace;
class WlScheduleScheduleListStaffAppClassesNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets a list of classes/events which must be represented on schedule. */
    scheduleListClasses(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/Classes/ScheduleListClasses.json', params, 'GET');
    }
}
exports.WlScheduleScheduleListStaffAppClassesNamespace = WlScheduleScheduleListStaffAppClassesNamespace;
class WlScheduleScheduleListStaffAppResourceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets list of assets in business `k_business`. */
    scheduleListResource(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/Resource/ScheduleListResource.json', params, 'GET');
    }
}
exports.WlScheduleScheduleListStaffAppResourceNamespace = WlScheduleScheduleListStaffAppResourceNamespace;
class WlScheduleScheduleListStaffAppLocationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets a list of locations which must be represented on schedule to current user. */
    scheduleListLocation(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/Location/ScheduleListLocation.json', params, 'GET');
    }
}
exports.WlScheduleScheduleListStaffAppLocationNamespace = WlScheduleScheduleListStaffAppLocationNamespace;
class WlScheduleScheduleListStaffAppServiceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets a list of appointment services which must be represented on schedule. */
    scheduleListService(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/Service/ScheduleListService.json', params, 'GET');
    }
}
exports.WlScheduleScheduleListStaffAppServiceNamespace = WlScheduleScheduleListStaffAppServiceNamespace;
class WlScheduleScheduleListStaffAppNamespace {
    constructor(_client) {
        this._client = _client;
        this.filter = new WlScheduleScheduleListStaffAppFilterNamespace(this._client);
        this.staff = new WlScheduleScheduleListStaffAppStaffNamespace(this._client);
        this.classes = new WlScheduleScheduleListStaffAppClassesNamespace(this._client);
        this.resource = new WlScheduleScheduleListStaffAppResourceNamespace(this._client);
        this.location = new WlScheduleScheduleListStaffAppLocationNamespace(this._client);
        this.service = new WlScheduleScheduleListStaffAppServiceNamespace(this._client);
    }
    /** Gets schedule of business {@link WlScheduleScheduleListStaffAppNamespace#scheduleList} for day {@link WlScheduleScheduleListStaffAppNamespace#scheduleList}. */
    scheduleList(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/ScheduleList.json', params, 'GET');
    }
    /** Gets schedule of business {@link WlScheduleScheduleListStaffAppNamespace#scheduleList} for day {@link WlScheduleScheduleListStaffAppNamespace#scheduleList}. */
    scheduleListByToken(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffApp/ScheduleListByToken.json', params, 'GET');
    }
}
exports.WlScheduleScheduleListStaffAppNamespace = WlScheduleScheduleListStaffAppNamespace;
class WlScheduleScheduleListStaffPeriodNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns working hours list for business staff members in given day. */
    staffPeriod(params) {
        return this._client._request('/Wl/Schedule/ScheduleList/StaffPeriod/StaffPeriod.json', params, 'GET');
    }
}
exports.WlScheduleScheduleListStaffPeriodNamespace = WlScheduleScheduleListStaffPeriodNamespace;
class WlScheduleScheduleListNamespace {
    constructor(_client) {
        this._client = _client;
        this.staffApp = new WlScheduleScheduleListStaffAppNamespace(this._client);
        this.staffPeriod = new WlScheduleScheduleListStaffPeriodNamespace(this._client);
    }
}
exports.WlScheduleScheduleListNamespace = WlScheduleScheduleListNamespace;
class WlScheduleNamespace {
    constructor(_client) {
        this._client = _client;
        this.classView = new WlScheduleClassViewNamespace(this._client);
        this.page = new WlSchedulePageNamespace(this._client);
        this.classList = new WlScheduleClassListNamespace(this._client);
        this.workingTime = new WlScheduleWorkingTimeNamespace(this._client);
        this.scheduleDesign = new WlScheduleScheduleDesignNamespace(this._client);
        this.tab = new WlScheduleTabNamespace(this._client);
        this.scheduleList = new WlScheduleScheduleListNamespace(this._client);
    }
    /** Cancels session for the client. */
    cancelGet(params) {
        return this._client._request('/Wl/Schedule/Cancel.json', params, 'GET');
    }
    /** Cancels session for the client. This method is an alias for partners using the API or SDK. */
    cancelPost(params) {
        return this._client._request('/Wl/Schedule/Cancel.json', params, 'POST');
    }
    /** Finds the nearest class session that can be booked by the current user. */
    scheduleAvailableDate(params) {
        return this._client._request('/Wl/Schedule/ScheduleAvailableDate.json', params, 'GET');
    }
}
exports.WlScheduleNamespace = WlScheduleNamespace;
class WlLoginTypeEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes a client type with its discounts. */
    loginTypeEditDelete(params) {
        return this._client._request('/Wl/Login/Type/Edit/LoginTypeEdit.json', params, 'DELETE');
    }
    /** Gets a client type. */
    loginTypeEditGet(params) {
        return this._client._request('/Wl/Login/Type/Edit/LoginTypeEdit.json', params, 'GET');
    }
    /** Creates a client type. */
    loginTypeEditPost(params) {
        return this._client._request('/Wl/Login/Type/Edit/LoginTypeEdit.json', params, 'POST');
    }
    /** Changes a client type. */
    loginTypeEditPut(params) {
        return this._client._request('/Wl/Login/Type/Edit/LoginTypeEdit.json', params, 'PUT');
    }
}
exports.WlLoginTypeEditNamespace = WlLoginTypeEditNamespace;
class WlLoginTypeNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlLoginTypeEditNamespace(this._client);
    }
    /** Gets a login types list of a business. */
    loginType(params) {
        return this._client._request('/Wl/Login/Type/LoginType.json', params, 'GET');
    }
    /** Sets the order of the client types of one kind. */
    loginTypeOrderPost(params) {
        return this._client._request('/Wl/Login/Type/LoginTypeOrder.json', params, 'POST');
    }
    /** Moves a client type one step up or down. */
    loginTypeOrderPut(params) {
        return this._client._request('/Wl/Login/Type/LoginTypeOrder.json', params, 'PUT');
    }
}
exports.WlLoginTypeNamespace = WlLoginTypeNamespace;
class WlLoginPermissionAccessNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks whether the current user is allowed to reserve the specified class, service, or appointment. */
    access(params) {
        return this._client._request('/Wl/Login/Permission/Access/Access.json', params, 'GET');
    }
}
exports.WlLoginPermissionAccessNamespace = WlLoginPermissionAccessNamespace;
class WlLoginPermissionNamespace {
    constructor(_client) {
        this._client = _client;
        this.access = new WlLoginPermissionAccessNamespace(this._client);
    }
    /** Saves the auto-renew setting for a purchased promotion. */
    permission(params) {
        return this._client._request('/Wl/Login/Permission/Permission.json', params, 'POST');
    }
}
exports.WlLoginPermissionNamespace = WlLoginPermissionNamespace;
class WlLoginPromotionGuestPassClaimNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Claims the guest pass invitation for the current user and accepts it. */
    claim(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/Claim/Claim.json', params, 'POST');
    }
}
exports.WlLoginPromotionGuestPassClaimNamespace = WlLoginPromotionGuestPassClaimNamespace;
class WlLoginPromotionGuestPassInviteNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns a list of guest pass invitations for the given membership or user. */
    inviteListGet(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/Invite/InviteList.json', params, 'GET');
    }
    /** Sends a guest pass invitation to a user. */
    inviteListPost(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/Invite/InviteList.json', params, 'POST');
    }
    /** Revokes a guest pass invitation. */
    inviteDelete(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/Invite/Invite.json', params, 'DELETE');
    }
    /** Sends a reminder notification for a guest pass invitation. */
    invitePut(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/Invite/Invite.json', params, 'PUT');
    }
}
exports.WlLoginPromotionGuestPassInviteNamespace = WlLoginPromotionGuestPassInviteNamespace;
class WlLoginPromotionGuestPassApplyNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns a list of login promotions with available guest passes for a visit. */
    applyGet(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/Apply/Apply.json', params, 'GET');
    }
    /** Applies the guest pass of the specified login promotion to the attendee's visit. */
    applyPost(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/Apply/Apply.json', params, 'POST');
    }
}
exports.WlLoginPromotionGuestPassApplyNamespace = WlLoginPromotionGuestPassApplyNamespace;
class WlLoginPromotionGuestPassNamespace {
    constructor(_client) {
        this._client = _client;
        this.claim = new WlLoginPromotionGuestPassClaimNamespace(this._client);
        this.invite = new WlLoginPromotionGuestPassInviteNamespace(this._client);
        this.apply = new WlLoginPromotionGuestPassApplyNamespace(this._client);
    }
    /** Retrieves guest pass information for a client's membership or session pass. */
    guestPassGet(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/GuestPass.json', params, 'GET');
    }
    /** Updates the guest pass remaining usages for a client's membership or session pass. */
    guestPassPut(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/GuestPass.json', params, 'PUT');
    }
    /** Retrieves guest passes for a specific client. */
    guestPassList(params) {
        return this._client._request('/Wl/Login/Promotion/GuestPass/GuestPassList.json', params, 'GET');
    }
}
exports.WlLoginPromotionGuestPassNamespace = WlLoginPromotionGuestPassNamespace;
class WlLoginPromotionConvertNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes conversion and reset the after expiration setting to previous state. */
    convertDelete(params) {
        return this._client._request('/Wl/Login/Promotion/Convert/Convert.json', params, 'DELETE');
    }
    /** Returns the current conversion configuration and the list of promotions available to convert to. */
    convertGet(params) {
        return this._client._request('/Wl/Login/Promotion/Convert/Convert.json', params, 'GET');
    }
    /** Creates or updates conversion form data for the login promotion. Performs all necessary checks and apply changes. */
    convertPost(params) {
        return this._client._request('/Wl/Login/Promotion/Convert/Convert.json', params, 'POST');
    }
}
exports.WlLoginPromotionConvertNamespace = WlLoginPromotionConvertNamespace;
class WlLoginPromotionNamespace {
    constructor(_client) {
        this._client = _client;
        this.guestPass = new WlLoginPromotionGuestPassNamespace(this._client);
        this.convert = new WlLoginPromotionConvertNamespace(this._client);
    }
    /** Deletes specified promotion payment pause. */
    promotionPayPauseDelete(params) {
        return this._client._request('/Wl/Login/Promotion/PromotionPayPause.json', params, 'DELETE');
    }
    /** Returns promotion payment pause data: all hold periods when {@link WlLoginPromotionNamespace#promotionPayPauseGet} is `true`, the specified hold period when {@link WlLoginPromotionPromotionPayPauseGetResponse.k_promotion_pay_pause} is provided, or the currently active hold period otherwise. */
    promotionPayPauseGet(params) {
        return this._client._request('/Wl/Login/Promotion/PromotionPayPause.json', params, 'GET');
    }
    /** Adds or updates a payment pause period for promotion. */
    promotionPayPausePost(params) {
        return this._client._request('/Wl/Login/Promotion/PromotionPayPause.json', params, 'POST');
    }
    /** Updates a promotion payment pause period. */
    promotionPayPausePut(params) {
        return this._client._request('/Wl/Login/Promotion/PromotionPayPause.json', params, 'PUT');
    }
}
exports.WlLoginPromotionNamespace = WlLoginPromotionNamespace;
class WlLoginMemberDynamicIdNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the member's barcode and its expiry time for the specified business and user. */
    dynamicId(params) {
        return this._client._request('/Wl/Login/Member/DynamicId/DynamicId.json', params, 'GET');
    }
}
exports.WlLoginMemberDynamicIdNamespace = WlLoginMemberDynamicIdNamespace;
class WlLoginMemberNamespace {
    constructor(_client) {
        this._client = _client;
        this.dynamicId = new WlLoginMemberDynamicIdNamespace(this._client);
    }
    /** Returns the list of businesses where the specified user is an active member. */
    memberGet(params) {
        return this._client._request('/Wl/Login/Member/Member.json', params, 'GET');
    }
    /** Adds a user into a business. */
    memberPost(params) {
        return this._client._request('/Wl/Login/Member/Member.json', params, 'POST');
    }
    /** Gets client ID for a specific client in a business. */
    loginMemberGet(params) {
        return this._client._request('/Wl/Login/Member/LoginMember.json', params, 'GET');
    }
    /** Updates client ID for a specific client in a business. */
    loginMemberPost(params) {
        return this._client._request('/Wl/Login/Member/LoginMember.json', params, 'POST');
    }
    /** Returns a paginated list of active member user keys for the specified business. */
    loginMemberListAll(params) {
        return this._client._request('/Wl/Login/Member/LoginMemberListAll.json', params, 'GET');
    }
    /** Checks whether anything prevents the user from using the business and returns any blocking conditions found. */
    /** @deprecated */
    memberValidate(params) {
        return this._client._request('/Wl/Login/Member/MemberValidate.json', params, 'GET');
    }
    /** Checks whether anything prevents the user from using the business and returns details about missing required fields. */
    memberValidate63(params) {
        return this._client._request('/Wl/Login/Member/MemberValidate63.json', params, 'GET');
    }
}
exports.WlLoginMemberNamespace = WlLoginMemberNamespace;
class WlLoginCouponNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves the information about a sold gift card of the business. */
    couponInfo(params) {
        return this._client._request('/Wl/Login/Coupon/CouponInfo.json', params, 'GET');
    }
    /** Retrieves the key and balance of a gift card by its code for the specified business. */
    coupon(params) {
        return this._client._request('/Wl/Login/Coupon/Coupon.json', params, 'GET');
    }
}
exports.WlLoginCouponNamespace = WlLoginCouponNamespace;
class WlLoginAttendanceAddNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about ability of user to pay for given session in any ways. */
    addGet(params) {
        return this._client._request('/Wl/Login/Attendance/Add/Add.json', params, 'GET');
    }
    /** Adds client to attendance list. */
    addPost(params) {
        return this._client._request('/Wl/Login/Attendance/Add/Add.json', params, 'POST');
    }
}
exports.WlLoginAttendanceAddNamespace = WlLoginAttendanceAddNamespace;
class WlLoginAttendanceRowNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns data for a single attendance list row. */
    row(params) {
        return this._client._request('/Wl/Login/Attendance/Row/Row.json', params, 'GET');
    }
}
exports.WlLoginAttendanceRowNamespace = WlLoginAttendanceRowNamespace;
class WlLoginAttendanceStaffAppVirtualNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about the virtual service the client is joining. */
    join(params) {
        return this._client._request('/Wl/Login/Attendance/StaffApp/Virtual/Join.json', params, 'GET');
    }
}
exports.WlLoginAttendanceStaffAppVirtualNamespace = WlLoginAttendanceStaffAppVirtualNamespace;
class WlLoginAttendanceStaffAppNamespace {
    constructor(_client) {
        this._client = _client;
        this.virtual = new WlLoginAttendanceStaffAppVirtualNamespace(this._client);
    }
}
exports.WlLoginAttendanceStaffAppNamespace = WlLoginAttendanceStaffAppNamespace;
class WlLoginAttendanceNamespace {
    constructor(_client) {
        this._client = _client;
        this.add = new WlLoginAttendanceAddNamespace(this._client);
        this.row = new WlLoginAttendanceRowNamespace(this._client);
        this.staffApp = new WlLoginAttendanceStaffAppNamespace(this._client);
    }
    /** Returns the attendance list for a class period or appointment session. */
    attendanceList(params) {
        return this._client._request('/Wl/Login/Attendance/AttendanceList.json', params, 'GET');
    }
    /** Returns detailed information about a single class period, appointment, or asset session. */
    attendanceInfo(params) {
        return this._client._request('/Wl/Login/Attendance/AttendanceInfo.json', params, 'GET');
    }
    /** Returns detailed information about a single class period, appointment, or asset session. */
    attendanceInfoByToken(params) {
        return this._client._request('/Wl/Login/Attendance/AttendanceInfoByToken.json', params, 'GET');
    }
    /** Returns the attendance list for a class period or appointment session. */
    attendanceListByToken(params) {
        return this._client._request('/Wl/Login/Attendance/AttendanceListByToken.json', params, 'GET');
    }
}
exports.WlLoginAttendanceNamespace = WlLoginAttendanceNamespace;
class WlLoginSearchCreditCardSavedNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Lists the clients of the business without a saved credit card, or with one. */
    list(params) {
        return this._client._request('/Wl/Login/Search/CreditCardSaved/List.json', params, 'GET');
    }
}
exports.WlLoginSearchCreditCardSavedNamespace = WlLoginSearchCreditCardSavedNamespace;
class WlLoginSearchStaffAppNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Performs access checks and returns a list of users, depending on the search query. */
    list(params) {
        return this._client._request('/Wl/Login/Search/StaffApp/List.json', params, 'GET');
    }
}
exports.WlLoginSearchStaffAppNamespace = WlLoginSearchStaffAppNamespace;
class WlLoginSearchNamespace {
    constructor(_client) {
        this._client = _client;
        this.creditCardSaved = new WlLoginSearchCreditCardSavedNamespace(this._client);
        this.staffApp = new WlLoginSearchStaffAppNamespace(this._client);
    }
    /** Finds a user by their email or phone within the specified business. */
    concerto(params) {
        return this._client._request('/Wl/Login/Search/Concerto.json', params, 'GET');
    }
}
exports.WlLoginSearchNamespace = WlLoginSearchNamespace;
class WlLoginRankNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of ranks for specified users or login ranks. */
    loginRankListGet(params) {
        return this._client._request('/Wl/Login/Rank/LoginRankList.json', params, 'GET');
    }
    /** Saves ranks for specified users in the business. */
    loginRankListPost(params) {
        return this._client._request('/Wl/Login/Rank/LoginRankList.json', params, 'POST');
    }
    /** Deletes a rank record for a user. */
    loginRankElement(params) {
        return this._client._request('/Wl/Login/Rank/LoginRankElement.json', params, 'DELETE');
    }
}
exports.WlLoginRankNamespace = WlLoginRankNamespace;
class WlLoginAddNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks required profile fields and, if complete, registers the existing user in the specified business. */
    mailUseOk(params) {
        return this._client._request('/Wl/Login/Add/MailUseOk.json', params, 'POST');
    }
    /** Retrieves information about users by email. */
    profilePurchaseOption(params) {
        return this._client._request('/Wl/Login/Add/ProfilePurchaseOption.json', params, 'GET');
    }
}
exports.WlLoginAddNamespace = WlLoginAddNamespace;
class WlLoginMailNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if specified user exists in specified business. */
    mailUse(params) {
        return this._client._request('/Wl/Login/Mail/MailUse.json', params, 'GET');
    }
}
exports.WlLoginMailNamespace = WlLoginMailNamespace;
class WlLoginAgreeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns text of business liability release if business has liability release and if user did not agree to this liability release. */
    agreeGet(params) {
        return this._client._request('/Wl/Login/Agree/Agree.json', params, 'GET');
    }
    /** Saves the user's agreement to the online waiver. */
    agreePost(params) {
        return this._client._request('/Wl/Login/Agree/Agree.json', params, 'POST');
    }
}
exports.WlLoginAgreeNamespace = WlLoginAgreeNamespace;
class WlLoginCodeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Applies login code. */
    code(params) {
        return this._client._request('/Wl/Login/Code/Code.json', params, 'POST');
    }
}
exports.WlLoginCodeNamespace = WlLoginCodeNamespace;
class WlLoginProductNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns information about products purchased by client. */
    product(params) {
        return this._client._request('/Wl/Login/Product/Product.json', params, 'GET');
    }
}
exports.WlLoginProductNamespace = WlLoginProductNamespace;
class WlLoginNamespace {
    constructor(_client) {
        this._client = _client;
        this.type = new WlLoginTypeNamespace(this._client);
        this.permission = new WlLoginPermissionNamespace(this._client);
        this.promotion = new WlLoginPromotionNamespace(this._client);
        this.member = new WlLoginMemberNamespace(this._client);
        this.coupon = new WlLoginCouponNamespace(this._client);
        this.attendance = new WlLoginAttendanceNamespace(this._client);
        this.search = new WlLoginSearchNamespace(this._client);
        this.rank = new WlLoginRankNamespace(this._client);
        this.add = new WlLoginAddNamespace(this._client);
        this.mail = new WlLoginMailNamespace(this._client);
        this.agree = new WlLoginAgreeNamespace(this._client);
        this.code = new WlLoginCodeNamespace(this._client);
        this.product = new WlLoginProductNamespace(this._client);
    }
    /** Retrieves information about user. */
    loginGet(params) {
        return this._client._request('/Wl/Login/Login.json', params, 'GET');
    }
    /** Retrieves information about a list of users. This is done via "post" method because only "post" allows large requests. */
    loginPost(params) {
        return this._client._request('/Wl/Login/Login.json', params, 'POST');
    }
}
exports.WlLoginNamespace = WlLoginNamespace;
class WlTicketPurchaseNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends the confirmation of the purchase with the tickets. */
    ticketPurchaseMail(params) {
        return this._client._request('/Wl/Ticket/Purchase/TicketPurchaseMail.json', params, 'POST');
    }
}
exports.WlTicketPurchaseNamespace = WlTicketPurchaseNamespace;
class WlTicketNamespace {
    constructor(_client) {
        this._client = _client;
        this.purchase = new WlTicketPurchaseNamespace(this._client);
    }
    /** Returns tickets and orders of the session. */
    ticketList(params) {
        return this._client._request('/Wl/Ticket/TicketList.json', params, 'GET');
    }
    /** Returns the contract of an order of the check-in list. */
    ticketContract(params) {
        return this._client._request('/Wl/Ticket/TicketContract.json', params, 'GET');
    }
    /** Checks in the ticket. */
    ticketScan(params) {
        return this._client._request('/Wl/Ticket/TicketScan.json', params, 'POST');
    }
    /** Checks in the tickets. */
    ticketScanList(params) {
        return this._client._request('/Wl/Ticket/TicketScanList.json', params, 'POST');
    }
    /** Undoes the check-in of the ticket. */
    ticketUndo(params) {
        return this._client._request('/Wl/Ticket/TicketUndo.json', params, 'POST');
    }
    /** Sends the tickets of the purchase. */
    ticketMail(params) {
        return this._client._request('/Wl/Ticket/TicketMail.json', params, 'POST');
    }
}
exports.WlTicketNamespace = WlTicketNamespace;
class WlTuitionEnrollmentNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of enrollments for the tuition. */
    tuitionEnrollmentList(params) {
        return this._client._request('/Wl/Tuition/Enrollment/TuitionEnrollmentList.json', params, 'GET');
    }
    /** Returns summary of clients and events enrolled for the given tuitions. */
    tuitionClientsSummary(params) {
        return this._client._request('/Wl/Tuition/Enrollment/TuitionClientsSummary.json', params, 'GET');
    }
    /** Allows canceling certain event enrollments within tuition. */
    tuitionEnrollmentCancel(params) {
        return this._client._request('/Wl/Tuition/Enrollment/TuitionEnrollmentCancel.json', params, 'PUT');
    }
}
exports.WlTuitionEnrollmentNamespace = WlTuitionEnrollmentNamespace;
class WlTuitionNamespace {
    constructor(_client) {
        this._client = _client;
        this.enrollment = new WlTuitionEnrollmentNamespace(this._client);
    }
    /** Gets the settings of one tuition plan of the business. */
    tuitionPlan(params) {
        return this._client._request('/Wl/Tuition/TuitionPlan.json', params, 'GET');
    }
}
exports.WlTuitionNamespace = WlTuitionNamespace;
class WlMailCampaignNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Lists the messages that the campaign sent and the delivery status of each one. */
    campaignRecipientList(params) {
        return this._client._request('/Wl/Mail/Campaign/CampaignRecipientList.json', params, 'GET');
    }
    /** Lists the campaigns of the business created in the range of the dates. */
    campaignList(params) {
        return this._client._request('/Wl/Mail/Campaign/CampaignList.json', params, 'GET');
    }
}
exports.WlMailCampaignNamespace = WlMailCampaignNamespace;
class WlMailDomainNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves the email domain of the business and returns the DNS records that verify it. */
    domainVerify(params) {
        return this._client._request('/Wl/Mail/Domain/DomainVerify.json', params, 'POST');
    }
    /** Returns the domain verification status for the business. */
    mailDomainStatus(params) {
        return this._client._request('/Wl/Mail/Domain/MailDomainStatus.json', params, 'GET');
    }
}
exports.WlMailDomainNamespace = WlMailDomainNamespace;
class WlMailPatternEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Reads the template of one notification of a business. */
    mailPatternEditorGet(params) {
        return this._client._request('/Wl/Mail/Pattern/Edit/MailPatternEditor.json', params, 'GET');
    }
    /** Changes the template of one notification of a business. */
    mailPatternEditorPost(params) {
        return this._client._request('/Wl/Mail/Pattern/Edit/MailPatternEditor.json', params, 'POST');
    }
    /** Turns a default notification of a business, or one of its channels, on or off. */
    mailPatternChannel(params) {
        return this._client._request('/Wl/Mail/Pattern/Edit/MailPatternChannel.json', params, 'POST');
    }
    /** Lists the default notifications of a business on one page. */
    mailPatternChannelList(params) {
        return this._client._request('/Wl/Mail/Pattern/Edit/MailPatternChannelList.json', params, 'GET');
    }
}
exports.WlMailPatternEditNamespace = WlMailPatternEditNamespace;
class WlMailPatternAutomatedMarketingCustomTemplateNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets custom pattern data. */
    patternGet(params) {
        return this._client._request('/Wl/Mail/Pattern/AutomatedMarketing/CustomTemplate/Pattern.json', params, 'GET');
    }
    /** Saves custom pattern. */
    patternPost(params) {
        return this._client._request('/Wl/Mail/Pattern/AutomatedMarketing/CustomTemplate/Pattern.json', params, 'POST');
    }
}
exports.WlMailPatternAutomatedMarketingCustomTemplateNamespace = WlMailPatternAutomatedMarketingCustomTemplateNamespace;
class WlMailPatternAutomatedMarketingNamespace {
    constructor(_client) {
        this._client = _client;
        this.customTemplate = new WlMailPatternAutomatedMarketingCustomTemplateNamespace(this._client);
    }
}
exports.WlMailPatternAutomatedMarketingNamespace = WlMailPatternAutomatedMarketingNamespace;
class WlMailPatternNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlMailPatternEditNamespace(this._client);
        this.automatedMarketing = new WlMailPatternAutomatedMarketingNamespace(this._client);
    }
}
exports.WlMailPatternNamespace = WlMailPatternNamespace;
class WlMailNamespace {
    constructor(_client) {
        this._client = _client;
        this.campaign = new WlMailCampaignNamespace(this._client);
        this.domain = new WlMailDomainNamespace(this._client);
        this.pattern = new WlMailPatternNamespace(this._client);
    }
    /** Sends email. */
    sendMail(params) {
        return this._client._request('/Wl/Mail/SendMail.json', params, 'POST');
    }
}
exports.WlMailNamespace = WlMailNamespace;
class WlPromotionIndexNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets a list of packages/passes/memberships. */
    promotionIndex(params) {
        return this._client._request('/Wl/Promotion/Index/PromotionIndex.json', params, 'GET');
    }
}
exports.WlPromotionIndexNamespace = WlPromotionIndexNamespace;
class WlPromotionStaffNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the automatic commissions that the Purchase Option gives the staff members. */
    promotionStaffList(params) {
        return this._client._request('/Wl/Promotion/Staff/PromotionStaffList.json', params, 'GET');
    }
}
exports.WlPromotionStaffNamespace = WlPromotionStaffNamespace;
class WlPromotionEditorListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets the page of the list of Purchase Options of the business. */
    list(params) {
        return this._client._request('/Wl/Promotion/Editor/List/List.json', params, 'GET');
    }
}
exports.WlPromotionEditorListNamespace = WlPromotionEditorListNamespace;
class WlPromotionEditorNamespace {
    constructor(_client) {
        this._client = _client;
        this.list = new WlPromotionEditorListNamespace(this._client);
    }
}
exports.WlPromotionEditorNamespace = WlPromotionEditorNamespace;
class WlPromotionNamespace {
    constructor(_client) {
        this._client = _client;
        this.index = new WlPromotionIndexNamespace(this._client);
        this.staff = new WlPromotionStaffNamespace(this._client);
        this.editor = new WlPromotionEditorNamespace(this._client);
    }
    /** Soft-deletes the specified promotion if it has no associated sales. */
    promotionDelete(params) {
        return this._client._request('/Wl/Promotion/Promotion.json', params, 'DELETE');
    }
    /** Returns promotion by the specified business and promotion keys. */
    promotionGet(params) {
        return this._client._request('/Wl/Promotion/Promotion.json', params, 'GET');
    }
    /** Saves promotion data. */
    promotionPost(params) {
        return this._client._request('/Wl/Promotion/Promotion.json', params, 'POST');
    }
    /** Returns promotion list of the specified business. */
    promotionList(params) {
        return this._client._request('/Wl/Promotion/PromotionList.json', params, 'GET');
    }
}
exports.WlPromotionNamespace = WlPromotionNamespace;
class WlSmsA2pNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the status of the A2P 10DLC registration of the business. */
    a2pRegistrationStatus(params) {
        return this._client._request('/Wl/Sms/A2p/A2pRegistrationStatus.json', params, 'GET');
    }
}
exports.WlSmsA2pNamespace = WlSmsA2pNamespace;
class WlSmsPhoneNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets the phone number associated with a specific business. */
    businessPhone(params) {
        return this._client._request('/Wl/Sms/Phone/BusinessPhone.json', params, 'GET');
    }
}
exports.WlSmsPhoneNamespace = WlSmsPhoneNamespace;
class WlSmsNamespace {
    constructor(_client) {
        this._client = _client;
        this.a2p = new WlSmsA2pNamespace(this._client);
        this.phone = new WlSmsPhoneNamespace(this._client);
    }
    /** Returns information about SMS settings. */
    smsStatus(params) {
        return this._client._request('/Wl/Sms/SmsStatus.json', params, 'GET');
    }
}
exports.WlSmsNamespace = WlSmsNamespace;
class WlProfileAttendanceScheduleFrontendNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves lifetime visit totals. */
    lifetimeTotals(params) {
        return this._client._request('/Wl/Profile/Attendance/Schedule/Frontend/LifetimeTotals.json', params, 'GET');
    }
}
exports.WlProfileAttendanceScheduleFrontendNamespace = WlProfileAttendanceScheduleFrontendNamespace;
class WlProfileAttendanceScheduleNamespace {
    constructor(_client) {
        this._client = _client;
        this.frontend = new WlProfileAttendanceScheduleFrontendNamespace(this._client);
    }
    /** Loads unpaid appointments data for the multiple payment panel. */
    paymentMultipleGet(params) {
        return this._client._request('/Wl/Profile/Attendance/Schedule/PaymentMultiple.json', params, 'GET');
    }
    /** Applies existing purchase options for appointments pay and generates a link for payment in the store. */
    paymentMultiplePost(params) {
        return this._client._request('/Wl/Profile/Attendance/Schedule/PaymentMultiple.json', params, 'POST');
    }
}
exports.WlProfileAttendanceScheduleNamespace = WlProfileAttendanceScheduleNamespace;
class WlProfileAttendanceNamespace {
    constructor(_client) {
        this._client = _client;
        this.schedule = new WlProfileAttendanceScheduleNamespace(this._client);
    }
    /** Checks whether the specified user has any existing bookings that overlap with a given time range or service. */
    attendanceOverlapList(params) {
        return this._client._request('/Wl/Profile/Attendance/AttendanceOverlapList.json', params, 'POST');
    }
    /** Returns a list of visits that overlap with the specified service, class, resource, or time data. */
    attendanceOverlap(params) {
        return this._client._request('/Wl/Profile/Attendance/AttendanceOverlap.json', params, 'GET');
    }
}
exports.WlProfileAttendanceNamespace = WlProfileAttendanceNamespace;
class WlProfilePurchaseNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about 1 purchase item. */
    /** @deprecated */
    purchaseElement(params) {
        return this._client._request('/Wl/Profile/Purchase/PurchaseElement.json', params, 'GET');
    }
    /** Retrieves a list of user's purchase items to show in user profile. */
    /** @deprecated */
    purchaseList(params) {
        return this._client._request('/Wl/Profile/Purchase/PurchaseList.json', params, 'GET');
    }
}
exports.WlProfilePurchaseNamespace = WlProfilePurchaseNamespace;
class WlProfilePurchaseListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about 1 purchase item. */
    purchaseListElement(params) {
        return this._client._request('/Wl/Profile/PurchaseList/PurchaseListElement.json', params, 'GET');
    }
    /** Retrieves a list of user's purchase items to show in user profile. */
    purchaseList(params) {
        return this._client._request('/Wl/Profile/PurchaseList/PurchaseList.json', params, 'GET');
    }
}
exports.WlProfilePurchaseListNamespace = WlProfilePurchaseListNamespace;
class WlProfileEditEmailNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if specified email address is busy. */
    /** @deprecated */
    editEmailGet(params) {
        return this._client._request('/Wl/Profile/Edit/Email/EditEmail.json', params, 'GET');
    }
    /** Adds user to business. */
    /** @deprecated */
    editEmailPost(params) {
        return this._client._request('/Wl/Profile/Edit/Email/EditEmail.json', params, 'POST');
    }
    /** Checks if specified email address is busy. */
    editEmail67Get(params) {
        return this._client._request('/Wl/Profile/Edit/Email/EditEmail67.json', params, 'GET');
    }
    /** Adds user to business. */
    editEmail67Post(params) {
        return this._client._request('/Wl/Profile/Edit/Email/EditEmail67.json', params, 'POST');
    }
}
exports.WlProfileEditEmailNamespace = WlProfileEditEmailNamespace;
class WlProfileEditNamespace {
    constructor(_client) {
        this._client = _client;
        this.email = new WlProfileEditEmailNamespace(this._client);
    }
    /** Returns current user profile information. */
    editGet(params) {
        return this._client._request('/Wl/Profile/Edit/Edit.json', params, 'GET');
    }
    /** Creates a new user. */
    editPost(params) {
        return this._client._request('/Wl/Profile/Edit/Edit.json', params, 'POST');
    }
    /** Updates values of profile fields. */
    editPut(params) {
        return this._client._request('/Wl/Profile/Edit/Edit.json', params, 'PUT');
    }
    /** Saves new password for user. */
    editPassword(params) {
        return this._client._request('/Wl/Profile/Edit/EditPassword.json', params, 'POST');
    }
    /** Creates a new user. */
    create(params) {
        return this._client._request('/Wl/Profile/Edit/Create.json', params, 'POST');
    }
    /** Returns current user profile information. */
    editByTokenGet(params) {
        return this._client._request('/Wl/Profile/Edit/EditByToken.json', params, 'GET');
    }
    /** Creates a new user. */
    editByTokenPost(params) {
        return this._client._request('/Wl/Profile/Edit/EditByToken.json', params, 'POST');
    }
    /** Updates values of profile fields. */
    editByTokenPut(params) {
        return this._client._request('/Wl/Profile/Edit/EditByToken.json', params, 'PUT');
    }
}
exports.WlProfileEditNamespace = WlProfileEditNamespace;
class WlProfileOverviewQuickContactNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns notification availability flags for the specified client. */
    quickContactOption(params) {
        return this._client._request('/Wl/Profile/Overview/QuickContact/QuickContactOption.json', params, 'GET');
    }
}
exports.WlProfileOverviewQuickContactNamespace = WlProfileOverviewQuickContactNamespace;
class WlProfileOverviewNamespace {
    constructor(_client) {
        this._client = _client;
        this.quickContact = new WlProfileOverviewQuickContactNamespace(this._client);
    }
    /** This method is called to process POST query. */
    sendMail(params) {
        return this._client._request('/Wl/Profile/Overview/SendMail.json', params, 'POST');
    }
}
exports.WlProfileOverviewNamespace = WlProfileOverviewNamespace;
class WlProfileAlertNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves a list of notices to show in user's profile. */
    alert(params) {
        return this._client._request('/Wl/Profile/Alert/Alert.json', params, 'GET');
    }
    /** Deletes existing note. */
    alertEditDelete(params) {
        return this._client._request('/Wl/Profile/Alert/AlertEdit.json', params, 'DELETE');
    }
    /** Retrieves login note data. */
    alertEditGet(params) {
        return this._client._request('/Wl/Profile/Alert/AlertEdit.json', params, 'GET');
    }
    /** Creates new text note or updates the existing one. */
    alertEditPost(params) {
        return this._client._request('/Wl/Profile/Alert/AlertEdit.json', params, 'POST');
    }
}
exports.WlProfileAlertNamespace = WlProfileAlertNamespace;
class WlProfileRankNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets full list of ranks owned by the client. */
    addonGet(params) {
        return this._client._request('/Wl/Profile/Rank/Addon.json', params, 'GET');
    }
    /** Sets addon ranks in Belt. */
    addonPost(params) {
        return this._client._request('/Wl/Profile/Rank/Addon.json', params, 'POST');
    }
}
exports.WlProfileRankNamespace = WlProfileRankNamespace;
class WlProfileSettingDeleteNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks whether the users can be deleted from the businesses. */
    deleteGet(params) {
        return this._client._request('/Wl/Profile/Setting/Delete/Delete.json', params, 'GET');
    }
    /** Deletes the account of the users from the businesses. */
    deletePost(params) {
        return this._client._request('/Wl/Profile/Setting/Delete/Delete.json', params, 'POST');
    }
}
exports.WlProfileSettingDeleteNamespace = WlProfileSettingDeleteNamespace;
class WlProfileSettingNamespace {
    constructor(_client) {
        this._client = _client;
        this.delete = new WlProfileSettingDeleteNamespace(this._client);
    }
    /** Retrieves a list of user settings and other additional information for the settings page. */
    settingGet(params) {
        return this._client._request('/Wl/Profile/Setting/Setting.json', params, 'GET');
    }
    /** Saves the user's notification settings for the specified business. */
    settingPost(params) {
        return this._client._request('/Wl/Profile/Setting/Setting.json', params, 'POST');
    }
}
exports.WlProfileSettingNamespace = WlProfileSettingNamespace;
class WlProfileActivityNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves a list of activity items to show in user profile, optionally of one group of types and with details. */
    list(params) {
        return this._client._request('/Wl/Profile/Activity/List.json', params, 'GET');
    }
    /** Retrieves information about activity item. */
    element(params) {
        return this._client._request('/Wl/Profile/Activity/Element.json', params, 'GET');
    }
}
exports.WlProfileActivityNamespace = WlProfileActivityNamespace;
class WlProfileAttachNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes the attachment. */
    attachElementDelete(params) {
        return this._client._request('/Wl/Profile/Attach/AttachElement.json', params, 'DELETE');
    }
    /** Gets the data for the attachment editing form. */
    attachElementGet(params) {
        return this._client._request('/Wl/Profile/Attach/AttachElement.json', params, 'GET');
    }
    /** In case the attachment key is not specified, it adds a new attachment. In case the attachment key is specified, edits the attachment. */
    attachElementPost(params) {
        return this._client._request('/Wl/Profile/Attach/AttachElement.json', params, 'POST');
    }
    /** Returns the list of file attachments for the specified client in the given business. */
    attachList(params) {
        return this._client._request('/Wl/Profile/Attach/AttachList.json', params, 'GET');
    }
}
exports.WlProfileAttachNamespace = WlProfileAttachNamespace;
class WlProfileContractContractAllNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets list of contracts. */
    contractAll(params) {
        return this._client._request('/Wl/Profile/Contract/ContractAll/ContractAll.json', params, 'GET');
    }
}
exports.WlProfileContractContractAllNamespace = WlProfileContractContractAllNamespace;
class WlProfileContractNamespace {
    constructor(_client) {
        this._client = _client;
        this.contractAll = new WlProfileContractContractAllNamespace(this._client);
    }
    /** Returns contract information for the specified purchase option. */
    contractGet(params) {
        return this._client._request('/Wl/Profile/Contract/Contract.json', params, 'GET');
    }
    /** Completes a sale of a Purchase Option requiring a contract by submitting the signed contract. */
    contractPost(params) {
        return this._client._request('/Wl/Profile/Contract/Contract.json', params, 'POST');
    }
}
exports.WlProfileContractNamespace = WlProfileContractNamespace;
class WlProfileTermNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns online waiver information for the specified user and business. */
    term(params) {
        return this._client._request('/Wl/Profile/Term/Term.json', params, 'GET');
    }
}
exports.WlProfileTermNamespace = WlProfileTermNamespace;
class WlProfileWaiverNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets list of subscribed waivers. */
    waiver(params) {
        return this._client._request('/Wl/Profile/Waiver/Waiver.json', params, 'GET');
    }
}
exports.WlProfileWaiverNamespace = WlProfileWaiverNamespace;
class WlProfileTimezoneNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets a list of timezones with currently selected user's timezone and the business policy adjustment whether  clients are allowed to adjust timezone. */
    profileTimezoneGet(params) {
        return this._client._request('/Wl/Profile/Timezone/ProfileTimezone.json', params, 'GET');
    }
    /** Updates selected timezone for the site visitor in the given business. */
    profileTimezonePut(params) {
        return this._client._request('/Wl/Profile/Timezone/ProfileTimezone.json', params, 'PUT');
    }
}
exports.WlProfileTimezoneNamespace = WlProfileTimezoneNamespace;
class WlProfileVisitNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Registers a visit to user profile by current user. */
    visit(params) {
        return this._client._request('/Wl/Profile/Visit/Visit.json', params, 'POST');
    }
}
exports.WlProfileVisitNamespace = WlProfileVisitNamespace;
class WlProfileFormResponseNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the lists of completed and pending quiz responses for the specified user and business. */
    responseList(params) {
        return this._client._request('/Wl/Profile/Form/Response/ResponseList.json', params, 'GET');
    }
}
exports.WlProfileFormResponseNamespace = WlProfileFormResponseNamespace;
class WlProfileFormNamespace {
    constructor(_client) {
        this._client = _client;
        this.response = new WlProfileFormResponseNamespace(this._client);
    }
}
exports.WlProfileFormNamespace = WlProfileFormNamespace;
class WlProfileAccountSelectNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about user specified in {@link WlProfileAccountSelectNamespace#selectGet} and his relationship with sub accounts. */
    selectGet(params) {
        return this._client._request('/Wl/Profile/Account/Select/Select.json', params, 'GET');
    }
    /** Signs in user specified in {@link WlProfileAccountSelectNamespace#selectGet}. */
    selectPost(params) {
        return this._client._request('/Wl/Profile/Account/Select/Select.json', params, 'POST');
    }
}
exports.WlProfileAccountSelectNamespace = WlProfileAccountSelectNamespace;
class WlProfileAccountNamespace {
    constructor(_client) {
        this._client = _client;
        this.select = new WlProfileAccountSelectNamespace(this._client);
    }
}
exports.WlProfileAccountNamespace = WlProfileAccountNamespace;
class WlProfileNamespace {
    constructor(_client) {
        this._client = _client;
        this.attendance = new WlProfileAttendanceNamespace(this._client);
        this.purchase = new WlProfilePurchaseNamespace(this._client);
        this.purchaseList = new WlProfilePurchaseListNamespace(this._client);
        this.edit = new WlProfileEditNamespace(this._client);
        this.overview = new WlProfileOverviewNamespace(this._client);
        this.alert = new WlProfileAlertNamespace(this._client);
        this.rank = new WlProfileRankNamespace(this._client);
        this.setting = new WlProfileSettingNamespace(this._client);
        this.activity = new WlProfileActivityNamespace(this._client);
        this.attach = new WlProfileAttachNamespace(this._client);
        this.contract = new WlProfileContractNamespace(this._client);
        this.term = new WlProfileTermNamespace(this._client);
        this.waiver = new WlProfileWaiverNamespace(this._client);
        this.timezone = new WlProfileTimezoneNamespace(this._client);
        this.visit = new WlProfileVisitNamespace(this._client);
        this.form = new WlProfileFormNamespace(this._client);
        this.account = new WlProfileAccountNamespace(this._client);
    }
    /** Creates a new client profile with the provided personal details in the specified business. */
    profileCreate(params) {
        return this._client._request('/Wl/Profile/ProfileCreate.json', params, 'POST');
    }
}
exports.WlProfileNamespace = WlProfileNamespace;
class WlReportGeneratorNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns contents of a report as a table. */
    query(params) {
        return this._client._request('/Wl/Report/Generator/Query.json', params, 'POST');
    }
}
exports.WlReportGeneratorNamespace = WlReportGeneratorNamespace;
class WlReportSaveNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns information about saved report. */
    reportSaveGet(params) {
        return this._client._request('/Wl/Report/Save/ReportSave.json', params, 'GET');
    }
    /** Saves new saved report. */
    reportSavePost(params) {
        return this._client._request('/Wl/Report/Save/ReportSave.json', params, 'POST');
    }
    /** Updates existing saved report. */
    reportSavePut(params) {
        return this._client._request('/Wl/Report/Save/ReportSave.json', params, 'PUT');
    }
}
exports.WlReportSaveNamespace = WlReportSaveNamespace;
class WlReportDashboardNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Adds new report to a dashboard. */
    reportDashboardPost(params) {
        return this._client._request('/Wl/Report/Dashboard/ReportDashboard.json', params, 'POST');
    }
    /** Updates added report to a dashboard. */
    reportDashboardPut(params) {
        return this._client._request('/Wl/Report/Dashboard/ReportDashboard.json', params, 'PUT');
    }
}
exports.WlReportDashboardNamespace = WlReportDashboardNamespace;
class WlReportCustomizationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Loads customization data of the customization form that corresponds to specified report / report page. */
    customizationFormGet(params) {
        return this._client._request('/Wl/Report/Customization/CustomizationForm.json', params, 'GET');
    }
    /** Saves given data of a customization form into database. */
    customizationFormPost(params) {
        return this._client._request('/Wl/Report/Customization/CustomizationForm.json', params, 'POST');
    }
}
exports.WlReportCustomizationNamespace = WlReportCustomizationNamespace;
class WlReportFavoriteNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes report controller from favorites. */
    reportFavoriteDelete(params) {
        return this._client._request('/Wl/Report/Favorite/ReportFavorite.json', params, 'DELETE');
    }
    /** Returns information whether passed report controller (saved report controller) is favorite for the specified user   within specified business. */
    reportFavoriteGet(params) {
        return this._client._request('/Wl/Report/Favorite/ReportFavorite.json', params, 'GET');
    }
    /** Adds report controller to favorites. */
    reportFavoritePost(params) {
        return this._client._request('/Wl/Report/Favorite/ReportFavorite.json', params, 'POST');
    }
}
exports.WlReportFavoriteNamespace = WlReportFavoriteNamespace;
class WlReportNamespace {
    constructor(_client) {
        this._client = _client;
        this.generator = new WlReportGeneratorNamespace(this._client);
        this.save = new WlReportSaveNamespace(this._client);
        this.dashboard = new WlReportDashboardNamespace(this._client);
        this.customization = new WlReportCustomizationNamespace(this._client);
        this.favorite = new WlReportFavoriteNamespace(this._client);
    }
    /** Gets data of required report. */
    data(params) {
        return this._client._request('/Wl/Report/Data.json', params, 'GET');
    }
    /** Checks access to given report. */
    access(params) {
        return this._client._request('/Wl/Report/Access.json', params, 'GET');
    }
    /** Gets data of required report collection. */
    pageData(params) {
        return this._client._request('/Wl/Report/PageData.json', params, 'GET');
    }
}
exports.WlReportNamespace = WlReportNamespace;
class WlBusinessAccountSubscriptionAchieveNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the Achieve subscription plan flags (free and white-label) for the given business. */
    achieveSubscription(params) {
        return this._client._request('/Wl/Business/Account/Subscription/Achieve/AchieveSubscription.json', params, 'GET');
    }
}
exports.WlBusinessAccountSubscriptionAchieveNamespace = WlBusinessAccountSubscriptionAchieveNamespace;
class WlBusinessAccountSubscriptionCollectionsNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information does "Collections" subscription plan is active or not. */
    collectionsSubscription(params) {
        return this._client._request('/Wl/Business/Account/Subscription/Collections/CollectionsSubscription.json', params, 'GET');
    }
}
exports.WlBusinessAccountSubscriptionCollectionsNamespace = WlBusinessAccountSubscriptionCollectionsNamespace;
class WlBusinessAccountSubscriptionNamespace {
    constructor(_client) {
        this._client = _client;
        this.achieve = new WlBusinessAccountSubscriptionAchieveNamespace(this._client);
        this.collections = new WlBusinessAccountSubscriptionCollectionsNamespace(this._client);
    }
    /** Gets information about subscription. */
    subscriptionInfo(params) {
        return this._client._request('/Wl/Business/Account/Subscription/SubscriptionInfo.json', params, 'GET');
    }
}
exports.WlBusinessAccountSubscriptionNamespace = WlBusinessAccountSubscriptionNamespace;
class WlBusinessAccountNamespace {
    constructor(_client) {
        this._client = _client;
        this.subscription = new WlBusinessAccountSubscriptionNamespace(this._client);
    }
    /** Generates list of active business keys for the same region as the requesting user (proper permissions required). */
    businessAccount(params) {
        return this._client._request('/Wl/Business/Account/BusinessAccount.json', params, 'GET');
    }
}
exports.WlBusinessAccountNamespace = WlBusinessAccountNamespace;
class WlBusinessConfigOptionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns config option values for specified business. */
    businessConfigOption(params) {
        return this._client._request('/Wl/Business/Config/Option/BusinessConfigOption.json', params, 'GET');
    }
}
exports.WlBusinessConfigOptionNamespace = WlBusinessConfigOptionNamespace;
class WlBusinessConfigEditStoreSettingNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the payment settings of the store of a business. */
    storeSettingGet(params) {
        return this._client._request('/Wl/Business/Config/Edit/StoreSetting/StoreSetting.json', params, 'GET');
    }
    /** Saves the payment settings of the store of a business. */
    storeSettingPost(params) {
        return this._client._request('/Wl/Business/Config/Edit/StoreSetting/StoreSetting.json', params, 'POST');
    }
}
exports.WlBusinessConfigEditStoreSettingNamespace = WlBusinessConfigEditStoreSettingNamespace;
class WlBusinessConfigEditNamespace {
    constructor(_client) {
        this._client = _client;
        this.storeSetting = new WlBusinessConfigEditStoreSettingNamespace(this._client);
    }
}
exports.WlBusinessConfigEditNamespace = WlBusinessConfigEditNamespace;
class WlBusinessConfigNamespace {
    constructor(_client) {
        this._client = _client;
        this.option = new WlBusinessConfigOptionNamespace(this._client);
        this.edit = new WlBusinessConfigEditNamespace(this._client);
    }
    /** Gets information about a business config. */
    businessConfig(params) {
        return this._client._request('/Wl/Business/Config/BusinessConfig.json', params, 'GET');
    }
    /** Gets the booking, cancellation and wait list policies of a business, and its penalties. */
    businessPolicyGet(params) {
        return this._client._request('/Wl/Business/Config/BusinessPolicy.json', params, 'GET');
    }
    /** Saves the booking, cancellation and wait list policies of a business, and its penalties. */
    businessPolicyPost(params) {
        return this._client._request('/Wl/Business/Config/BusinessPolicy.json', params, 'POST');
    }
}
exports.WlBusinessConfigNamespace = WlBusinessConfigNamespace;
class WlBusinessSkinNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the look of the staff back office of the business. */
    businessSkinEditGet(params) {
        return this._client._request('/Wl/Business/Skin/BusinessSkinEdit.json', params, 'GET');
    }
    /** Saves the look of the staff back office of the business. */
    businessSkinEditPost(params) {
        return this._client._request('/Wl/Business/Skin/BusinessSkinEdit.json', params, 'POST');
    }
}
exports.WlBusinessSkinNamespace = WlBusinessSkinNamespace;
class WlBusinessSmsUnreadNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Marks all messages in the dialog in the given business with a given user as read. */
    smsUnreadDelete(params) {
        return this._client._request('/Wl/Business/Sms/Unread/SmsUnread.json', params, 'DELETE');
    }
    /** Marks the last messages in the dialog in the given business with a given user as unread. */
    smsUnreadPost(params) {
        return this._client._request('/Wl/Business/Sms/Unread/SmsUnread.json', params, 'POST');
    }
}
exports.WlBusinessSmsUnreadNamespace = WlBusinessSmsUnreadNamespace;
class WlBusinessSmsPinNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Marks all messages in the dialog in the given business with a given user as unpinned. */
    smsPinDelete(params) {
        return this._client._request('/Wl/Business/Sms/Pin/SmsPin.json', params, 'DELETE');
    }
    /** Marks the last messages in the dialog in the given business with a given user as pinned. */
    smsPinPost(params) {
        return this._client._request('/Wl/Business/Sms/Pin/SmsPin.json', params, 'POST');
    }
}
exports.WlBusinessSmsPinNamespace = WlBusinessSmsPinNamespace;
class WlBusinessSmsReadsNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Adds SMS reads for individual reads. */
    smsReads(params) {
        return this._client._request('/Wl/Business/Sms/Reads/SmsReads.json', params, 'POST');
    }
}
exports.WlBusinessSmsReadsNamespace = WlBusinessSmsReadsNamespace;
class WlBusinessSmsChatDialogNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about sms chat with give user in the given business. */
    dialogGet(params) {
        return this._client._request('/Wl/Business/Sms/Chat/Dialog/Dialog.json', params, 'GET');
    }
    /** Retrieves information about sms chat with give user in the given business. */
    dialogPost(params) {
        return this._client._request('/Wl/Business/Sms/Chat/Dialog/Dialog.json', params, 'POST');
    }
    /** Retrieves the list of SMS chat dialogs for a business. */
    dialogList(params) {
        return this._client._request('/Wl/Business/Sms/Chat/Dialog/DialogList.json', params, 'GET');
    }
    /** Retrieves SMS message history with a specific client. */
    messageHistory(params) {
        return this._client._request('/Wl/Business/Sms/Chat/Dialog/MessageHistory.json', params, 'GET');
    }
}
exports.WlBusinessSmsChatDialogNamespace = WlBusinessSmsChatDialogNamespace;
class WlBusinessSmsChatNamespace {
    constructor(_client) {
        this._client = _client;
        this.dialog = new WlBusinessSmsChatDialogNamespace(this._client);
    }
}
exports.WlBusinessSmsChatNamespace = WlBusinessSmsChatNamespace;
class WlBusinessSmsNamespace {
    constructor(_client) {
        this._client = _client;
        this.unread = new WlBusinessSmsUnreadNamespace(this._client);
        this.pin = new WlBusinessSmsPinNamespace(this._client);
        this.reads = new WlBusinessSmsReadsNamespace(this._client);
        this.chat = new WlBusinessSmsChatNamespace(this._client);
    }
    /** Checks to possible to send SMS to a client. */
    smsSendCheck(params) {
        return this._client._request('/Wl/Business/Sms/SmsSendCheck.json', params, 'POST');
    }
    /** Sends an SMS message from the business virtual phone number to a client. */
    smsSend(params) {
        return this._client._request('/Wl/Business/Sms/SmsSend.json', params, 'POST');
    }
}
exports.WlBusinessSmsNamespace = WlBusinessSmsNamespace;
class WlBusinessLeadNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves a new business lead referral record submitted through the Partner Program. */
    businessLead(params) {
        return this._client._request('/Wl/Business/Lead/BusinessLead.json', params, 'POST');
    }
}
exports.WlBusinessLeadNamespace = WlBusinessLeadNamespace;
class WlBusinessIntegrationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the state of the `ClassPass` and Wellhub integrations of a business and of each of its locations. */
    integration(params) {
        return this._client._request('/Wl/Business/Integration/Integration.json', params, 'GET');
    }
}
exports.WlBusinessIntegrationNamespace = WlBusinessIntegrationNamespace;
class WlBusinessDesignNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves the design of the Client Web App of the business. */
    businessDesignEdit(params) {
        return this._client._request('/Wl/Business/Design/BusinessDesignEdit.json', params, 'POST');
    }
    /** API method to get business design data. */
    businessDesign(params) {
        return this._client._request('/Wl/Business/Design/BusinessDesign.json', params, 'GET');
    }
}
exports.WlBusinessDesignNamespace = WlBusinessDesignNamespace;
class WlBusinessAuthorizeSupportRequestNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Cancels request of access to location. */
    requestDelete(params) {
        return this._client._request('/Wl/Business/AuthorizeSupport/Request/Request.json', params, 'DELETE');
    }
    /** Requests authorization of support employee to business location. Makes authorization if it is possible without special permission. */
    requestGet(params) {
        return this._client._request('/Wl/Business/AuthorizeSupport/Request/Request.json', params, 'GET');
    }
}
exports.WlBusinessAuthorizeSupportRequestNamespace = WlBusinessAuthorizeSupportRequestNamespace;
class WlBusinessAuthorizeSupportResponseNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Grants or denies access to business location for staff member. */
    response(params) {
        return this._client._request('/Wl/Business/AuthorizeSupport/Response/Response.json', params, 'GET');
    }
}
exports.WlBusinessAuthorizeSupportResponseNamespace = WlBusinessAuthorizeSupportResponseNamespace;
class WlBusinessAuthorizeSupportNamespace {
    constructor(_client) {
        this._client = _client;
        this.request = new WlBusinessAuthorizeSupportRequestNamespace(this._client);
        this.response = new WlBusinessAuthorizeSupportResponseNamespace(this._client);
    }
    /** Logs current user into business backend. */
    authorizeSupportEnter(params) {
        return this._client._request('/Wl/Business/AuthorizeSupport/AuthorizeSupportEnter.json', params, 'GET');
    }
}
exports.WlBusinessAuthorizeSupportNamespace = WlBusinessAuthorizeSupportNamespace;
class WlBusinessPartnerNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the partner URL for the specified business. */
    partnerCodeGet(params) {
        return this._client._request('/Wl/Business/Partner/PartnerCode.json', params, 'GET');
    }
    /** Updates partner url for a business that takes part in the partner program. */
    partnerCodePost(params) {
        return this._client._request('/Wl/Business/Partner/PartnerCode.json', params, 'POST');
    }
    /** Returns partner settings for the business identified by the given partner code. */
    partnerSettings(params) {
        return this._client._request('/Wl/Business/Partner/PartnerSettings.json', params, 'GET');
    }
}
exports.WlBusinessPartnerNamespace = WlBusinessPartnerNamespace;
class WlBusinessWaiverNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the online waiver of a business. */
    waiverSettingGet(params) {
        return this._client._request('/Wl/Business/Waiver/WaiverSetting.json', params, 'GET');
    }
    /** Saves the online waiver of a business. */
    waiverSettingPost(params) {
        return this._client._request('/Wl/Business/Waiver/WaiverSetting.json', params, 'POST');
    }
    /** Returns the business waiver text rendered as HTML with user-specific variables substituted. */
    waiver(params) {
        return this._client._request('/Wl/Business/Waiver/Waiver.json', params, 'GET');
    }
}
exports.WlBusinessWaiverNamespace = WlBusinessWaiverNamespace;
class WlBusinessPhoneNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes business phone number from the system. */
    phoneDelete(params) {
        return this._client._request('/Wl/Business/Phone/Phone.json', params, 'DELETE');
    }
    /** Returns phone number(in locale format) of the business, if phone number does not exist returns empty line. */
    phoneGet(params) {
        return this._client._request('/Wl/Business/Phone/Phone.json', params, 'GET');
    }
    /** Registers business phone number in system. */
    phonePost(params) {
        return this._client._request('/Wl/Business/Phone/Phone.json', params, 'POST');
    }
}
exports.WlBusinessPhoneNamespace = WlBusinessPhoneNamespace;
class WlBusinessClaimNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if the email or phone number has already been used for a trial account or not. */
    businessClaimGet(params) {
        return this._client._request('/Wl/Business/Claim/BusinessClaim.json', params, 'GET');
    }
    /** Completes the verification process of the trial business. */
    businessClaimPost(params) {
        return this._client._request('/Wl/Business/Claim/BusinessClaim.json', params, 'POST');
    }
    /** Saves the Self-Setup wizard form data in the business claim log. */
    businessClaimPut(params) {
        return this._client._request('/Wl/Business/Claim/BusinessClaim.json', params, 'PUT');
    }
}
exports.WlBusinessClaimNamespace = WlBusinessClaimNamespace;
class WlBusinessSearchNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Searches for businesses by name and returns matching business keys. */
    businessSearch(params) {
        return this._client._request('/Wl/Business/Search/BusinessSearch.json', params, 'GET');
    }
    /** Searches for businesses by name and email address and returns matching business keys. */
    businessSearchUser(params) {
        return this._client._request('/Wl/Business/Search/BusinessSearchUser.json', params, 'GET');
    }
}
exports.WlBusinessSearchNamespace = WlBusinessSearchNamespace;
class WlBusinessSelectNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Performs checks and generates a list of businesses according to a given configuration. */
    businessSelect(params) {
        return this._client._request('/Wl/Business/Select/BusinessSelect.json', params, 'GET');
    }
}
exports.WlBusinessSelectNamespace = WlBusinessSelectNamespace;
class WlBusinessServiceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns which services are available for the business. */
    service(params) {
        return this._client._request('/Wl/Business/Service/Service.json', params, 'GET');
    }
}
exports.WlBusinessServiceNamespace = WlBusinessServiceNamespace;
class WlBusinessTypeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the list of available business types with their categories and images. */
    businessTypeList(params) {
        return this._client._request('/Wl/Business/Type/BusinessTypeList.json', params, 'GET');
    }
}
exports.WlBusinessTypeNamespace = WlBusinessTypeNamespace;
class WlBusinessAmazonRegionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the Amazon region ID for each of the requested business keys. */
    amazonRegion(params) {
        return this._client._request('/Wl/Business/AmazonRegion/AmazonRegion.json', params, 'GET');
    }
}
exports.WlBusinessAmazonRegionNamespace = WlBusinessAmazonRegionNamespace;
class WlBusinessAuthorizePartnerNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Grants or denies access to business location for a partner. */
    authorizePartner(params) {
        return this._client._request('/Wl/Business/AuthorizePartner/AuthorizePartner.json', params, 'GET');
    }
}
exports.WlBusinessAuthorizePartnerNamespace = WlBusinessAuthorizePartnerNamespace;
class WlBusinessCustomTermsNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the current words of every term slot of {@link WlBusinessCustomTermsNamespace#customTermsGet}. */
    customTermsGet(params) {
        return this._client._request('/Wl/Business/Custom/Terms/CustomTerms.json', params, 'GET');
    }
    /** Saves {@link WlBusinessCustomTermsCustomTermsGetResponse.a_term_option} and {@link WlBusinessCustomTermsCustomTermsGetResponse.a_term_word} as the custom terms of {@link WlBusinessCustomTermsNamespace#customTermsGet}, and puts the words in use. */
    customTermsPost(params) {
        return this._client._request('/Wl/Business/Custom/Terms/CustomTerms.json', params, 'POST');
    }
}
exports.WlBusinessCustomTermsNamespace = WlBusinessCustomTermsNamespace;
class WlBusinessCustomNamespace {
    constructor(_client) {
        this._client = _client;
        this.terms = new WlBusinessCustomTermsNamespace(this._client);
    }
}
exports.WlBusinessCustomNamespace = WlBusinessCustomNamespace;
class WlBusinessFranchiseLocationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns country, region, state, city and location lists of the franchisor. */
    businessFranchiseLocation(params) {
        return this._client._request('/Wl/Business/Franchise/Location/BusinessFranchiseLocation.json', params, 'GET');
    }
}
exports.WlBusinessFranchiseLocationNamespace = WlBusinessFranchiseLocationNamespace;
class WlBusinessFranchiseNamespace {
    constructor(_client) {
        this._client = _client;
        this.location = new WlBusinessFranchiseLocationNamespace(this._client);
    }
}
exports.WlBusinessFranchiseNamespace = WlBusinessFranchiseNamespace;
class WlBusinessEditMailNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the email settings of a business. */
    mailSettingGet(params) {
        return this._client._request('/Wl/Business/Edit/Mail/MailSetting.json', params, 'GET');
    }
    /** Saves the email settings of a business. */
    mailSettingPost(params) {
        return this._client._request('/Wl/Business/Edit/Mail/MailSetting.json', params, 'POST');
    }
}
exports.WlBusinessEditMailNamespace = WlBusinessEditMailNamespace;
class WlBusinessEditGeneralNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the general information of a business. */
    generalGet(params) {
        return this._client._request('/Wl/Business/Edit/General/General.json', params, 'GET');
    }
    /** Saves the general information of a business. */
    generalPost(params) {
        return this._client._request('/Wl/Business/Edit/General/General.json', params, 'POST');
    }
}
exports.WlBusinessEditGeneralNamespace = WlBusinessEditGeneralNamespace;
class WlBusinessEditUrlNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the URLs of a business. */
    businessUrlGet(params) {
        return this._client._request('/Wl/Business/Edit/Url/BusinessUrl.json', params, 'GET');
    }
    /** Saves the URLs of a business. */
    businessUrlPost(params) {
        return this._client._request('/Wl/Business/Edit/Url/BusinessUrl.json', params, 'POST');
    }
}
exports.WlBusinessEditUrlNamespace = WlBusinessEditUrlNamespace;
class WlBusinessEditNamespace {
    constructor(_client) {
        this._client = _client;
        this.mail = new WlBusinessEditMailNamespace(this._client);
        this.general = new WlBusinessEditGeneralNamespace(this._client);
        this.url = new WlBusinessEditUrlNamespace(this._client);
    }
}
exports.WlBusinessEditNamespace = WlBusinessEditNamespace;
class WlBusinessRewardConfigNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the reward program configuration for the specified business. */
    rewardConfigGet(params) {
        return this._client._request('/Wl/Business/Reward/Config/RewardConfig.json', params, 'GET');
    }
    /** Updates the reward program enabled or disabled state for the specified business. */
    rewardConfigPost(params) {
        return this._client._request('/Wl/Business/Reward/Config/RewardConfig.json', params, 'POST');
    }
}
exports.WlBusinessRewardConfigNamespace = WlBusinessRewardConfigNamespace;
class WlBusinessRewardNamespace {
    constructor(_client) {
        this._client = _client;
        this.config = new WlBusinessRewardConfigNamespace(this._client);
    }
}
exports.WlBusinessRewardNamespace = WlBusinessRewardNamespace;
class WlBusinessUserSubscribeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about if user is subscribed on specified business or not. */
    subscribeGet(params) {
        return this._client._request('/Wl/Business/User/Subscribe/Subscribe.json', params, 'GET');
    }
    /** Subscribes or unsubscribes user on specified business. */
    subscribePut(params) {
        return this._client._request('/Wl/Business/User/Subscribe/Subscribe.json', params, 'PUT');
    }
}
exports.WlBusinessUserSubscribeNamespace = WlBusinessUserSubscribeNamespace;
class WlBusinessUserNamespace {
    constructor(_client) {
        this._client = _client;
        this.subscribe = new WlBusinessUserSubscribeNamespace(this._client);
    }
}
exports.WlBusinessUserNamespace = WlBusinessUserNamespace;
class WlBusinessNamespace {
    constructor(_client) {
        this._client = _client;
        this.account = new WlBusinessAccountNamespace(this._client);
        this.config = new WlBusinessConfigNamespace(this._client);
        this.skin = new WlBusinessSkinNamespace(this._client);
        this.sms = new WlBusinessSmsNamespace(this._client);
        this.lead = new WlBusinessLeadNamespace(this._client);
        this.integration = new WlBusinessIntegrationNamespace(this._client);
        this.design = new WlBusinessDesignNamespace(this._client);
        this.authorizeSupport = new WlBusinessAuthorizeSupportNamespace(this._client);
        this.partner = new WlBusinessPartnerNamespace(this._client);
        this.waiver = new WlBusinessWaiverNamespace(this._client);
        this.phone = new WlBusinessPhoneNamespace(this._client);
        this.claim = new WlBusinessClaimNamespace(this._client);
        this.search = new WlBusinessSearchNamespace(this._client);
        this.select = new WlBusinessSelectNamespace(this._client);
        this.service = new WlBusinessServiceNamespace(this._client);
        this.type = new WlBusinessTypeNamespace(this._client);
        this.amazonRegion = new WlBusinessAmazonRegionNamespace(this._client);
        this.authorizePartner = new WlBusinessAuthorizePartnerNamespace(this._client);
        this.custom = new WlBusinessCustomNamespace(this._client);
        this.franchise = new WlBusinessFranchiseNamespace(this._client);
        this.edit = new WlBusinessEditNamespace(this._client);
        this.reward = new WlBusinessRewardNamespace(this._client);
        this.user = new WlBusinessUserNamespace(this._client);
    }
    /** Creates new business. */
    businessPost(params) {
        return this._client._request('/Wl/Business/Business.json', params, 'POST');
    }
    /** Claims business. */
    businessPut(params) {
        return this._client._request('/Wl/Business/Business.json', params, 'PUT');
    }
    /** Gets information about businesses where given user is a staff member. */
    businessAccess(params) {
        return this._client._request('/Wl/Business/BusinessAccess.json', params, 'GET');
    }
    /** Returns detailed information about the specified business, including locale, franchise status, services, tips, social URLs, and logo. */
    data(params) {
        return this._client._request('/Wl/Business/Data.json', params, 'GET');
    }
}
exports.WlBusinessNamespace = WlBusinessNamespace;
class WlVisitReceiptNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends the Visit Receipt email of a visit to its client. */
    receiptMail(params) {
        return this._client._request('/Wl/Visit/Receipt/ReceiptMail.json', params, 'POST');
    }
    /** Gives the links to the receipt of a visit. */
    receiptUrl(params) {
        return this._client._request('/Wl/Visit/Receipt/ReceiptUrl.json', params, 'GET');
    }
}
exports.WlVisitReceiptNamespace = WlVisitReceiptNamespace;
class WlVisitBlameNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets visit status. */
    check(params) {
        return this._client._request('/Wl/Visit/Blame/Check.json', params, 'GET');
    }
}
exports.WlVisitBlameNamespace = WlVisitBlameNamespace;
class WlVisitKioskNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Evaluates a gym check-in of the client. */
    evaluate(params) {
        return this._client._request('/Wl/Visit/Kiosk/Evaluate.json', params, 'GET');
    }
    /** Returns the gym check-ins and the failed gym check-in attempts of a local day at the location. */
    attemptList(params) {
        return this._client._request('/Wl/Visit/Kiosk/AttemptList.json', params, 'GET');
    }
    /** Checks the client in for a gym visit at the staff check-in kiosk. */
    attend(params) {
        return this._client._request('/Wl/Visit/Kiosk/Attend.json', params, 'POST');
    }
    /** Sends the client an email with the waiver or the contract that the client has not signed. */
    signSend(params) {
        return this._client._request('/Wl/Visit/Kiosk/SignSend.json', params, 'POST');
    }
    /** Finds the client by a scanned value. */
    scan(params) {
        return this._client._request('/Wl/Visit/Kiosk/Scan.json', params, 'POST');
    }
}
exports.WlVisitKioskNamespace = WlVisitKioskNamespace;
class WlVisitPayNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns data to change visit pay option. */
    payChangeGet(params) {
        return this._client._request('/Wl/Visit/Pay/PayChange.json', params, 'GET');
    }
    /** Saves user's promotion for certain attendance. */
    payChangePost(params) {
        return this._client._request('/Wl/Visit/Pay/PayChange.json', params, 'POST');
    }
}
exports.WlVisitPayNamespace = WlVisitPayNamespace;
class WlVisitBillingCodeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the billing codes applied to a visit and the history of their changes. */
    visitBillingCodeAssignGet(params) {
        return this._client._request('/Wl/Visit/Billing/Code/VisitBillingCodeAssign.json', params, 'GET');
    }
    /** Applies billing codes to a visit. */
    visitBillingCodeAssignPost(params) {
        return this._client._request('/Wl/Visit/Billing/Code/VisitBillingCodeAssign.json', params, 'POST');
    }
    /** Returns the codes suggested for a visit. */
    visitBillingCodeDefault(params) {
        return this._client._request('/Wl/Visit/Billing/Code/VisitBillingCodeDefault.json', params, 'GET');
    }
}
exports.WlVisitBillingCodeNamespace = WlVisitBillingCodeNamespace;
class WlVisitBillingNamespace {
    constructor(_client) {
        this._client = _client;
        this.code = new WlVisitBillingCodeNamespace(this._client);
    }
}
exports.WlVisitBillingNamespace = WlVisitBillingNamespace;
class WlVisitNoteEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes note. */
    editDelete(params) {
        return this._client._request('/Wl/Visit/Note/Edit/Edit.json', params, 'DELETE');
    }
    /** Gets notes data. */
    editGet(params) {
        return this._client._request('/Wl/Visit/Note/Edit/Edit.json', params, 'GET');
    }
    /** Saves notes data. */
    editPost(params) {
        return this._client._request('/Wl/Visit/Note/Edit/Edit.json', params, 'POST');
    }
}
exports.WlVisitNoteEditNamespace = WlVisitNoteEditNamespace;
class WlVisitNoteNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlVisitNoteEditNamespace(this._client);
    }
}
exports.WlVisitNoteNamespace = WlVisitNoteNamespace;
class WlVisitNamespace {
    constructor(_client) {
        this._client = _client;
        this.receipt = new WlVisitReceiptNamespace(this._client);
        this.blame = new WlVisitBlameNamespace(this._client);
        this.kiosk = new WlVisitKioskNamespace(this._client);
        this.pay = new WlVisitPayNamespace(this._client);
        this.billing = new WlVisitBillingNamespace(this._client);
        this.note = new WlVisitNoteNamespace(this._client);
    }
    /** Gets visit status. */
    visitStatusGet(params) {
        return this._client._request('/Wl/Visit/VisitStatus.json', params, 'GET');
    }
    /** Changes visit status. */
    visitStatusPost(params) {
        return this._client._request('/Wl/Visit/VisitStatus.json', params, 'POST');
    }
    /** Returns recent visit statistics for the user at the business. */
    visitRecent(params) {
        return this._client._request('/Wl/Visit/VisitRecent.json', params, 'GET');
    }
    /** Returns the total visit count for the user at the business. */
    visitTotalCount(params) {
        return this._client._request('/Wl/Visit/VisitTotalCount.json', params, 'GET');
    }
}
exports.WlVisitNamespace = WlVisitNamespace;
class WlVideoCategoryNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the list of video categories for the business. */
    categoryListGet(params) {
        return this._client._request('/Wl/Video/Category/CategoryList.json', params, 'GET');
    }
    /** Updates the order of video categories. */
    categoryListPut(params) {
        return this._client._request('/Wl/Video/Category/CategoryList.json', params, 'PUT');
    }
    /** Deletes the specified video category. */
    categoryElementDelete(params) {
        return this._client._request('/Wl/Video/Category/CategoryElement.json', params, 'DELETE');
    }
    /** Returns the data for the specified video category. */
    categoryElementGet(params) {
        return this._client._request('/Wl/Video/Category/CategoryElement.json', params, 'GET');
    }
    /** Creates or updates a video category. */
    categoryElementPut(params) {
        return this._client._request('/Wl/Video/Category/CategoryElement.json', params, 'PUT');
    }
}
exports.WlVideoCategoryNamespace = WlVideoCategoryNamespace;
class WlVideoLevelNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes the specified video level. */
    levelDelete(params) {
        return this._client._request('/Wl/Video/Level/Level.json', params, 'DELETE');
    }
    /** Creates a new video level. */
    levelPost(params) {
        return this._client._request('/Wl/Video/Level/Level.json', params, 'POST');
    }
    /** Updates the specified video level. */
    levelPut(params) {
        return this._client._request('/Wl/Video/Level/Level.json', params, 'PUT');
    }
    /** Returns the list of video levels for the business. */
    levelListGet(params) {
        return this._client._request('/Wl/Video/Level/LevelList.json', params, 'GET');
    }
    /** Updates the order of video levels. */
    levelListPut(params) {
        return this._client._request('/Wl/Video/Level/LevelList.json', params, 'PUT');
    }
}
exports.WlVideoLevelNamespace = WlVideoLevelNamespace;
class WlVideoTagNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes the specified video tag. */
    tagDelete(params) {
        return this._client._request('/Wl/Video/Tag/Tag.json', params, 'DELETE');
    }
    /** Creates a new video tag. */
    tagPost(params) {
        return this._client._request('/Wl/Video/Tag/Tag.json', params, 'POST');
    }
    /** Updates the specified video tag. */
    tagPut(params) {
        return this._client._request('/Wl/Video/Tag/Tag.json', params, 'PUT');
    }
    /** Returns the list of video tags for the business. */
    tagList(params) {
        return this._client._request('/Wl/Video/Tag/TagList.json', params, 'GET');
    }
}
exports.WlVideoTagNamespace = WlVideoTagNamespace;
class WlVideoWatchNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Records the start of a video watch session for the current user. */
    watchPost(params) {
        return this._client._request('/Wl/Video/Watch/Watch.json', params, 'POST');
    }
    /** Updates the watch progress (current position and total watched time) for an existing watch record. */
    watchPut(params) {
        return this._client._request('/Wl/Video/Watch/Watch.json', params, 'PUT');
    }
}
exports.WlVideoWatchNamespace = WlVideoWatchNamespace;
class WlVideoNamespace {
    constructor(_client) {
        this._client = _client;
        this.category = new WlVideoCategoryNamespace(this._client);
        this.level = new WlVideoLevelNamespace(this._client);
        this.tag = new WlVideoTagNamespace(this._client);
        this.watch = new WlVideoWatchNamespace(this._client);
    }
    /** Returns the list of videos for the specified business. */
    videoListGet(params) {
        return this._client._request('/Wl/Video/VideoList.json', params, 'GET');
    }
    /** Updates the custom sort order of videos for the specified business. */
    videoListPut(params) {
        return this._client._request('/Wl/Video/VideoList.json', params, 'PUT');
    }
    /** Deletes the specified video. */
    videoElementDelete(params) {
        return this._client._request('/Wl/Video/VideoElement.json', params, 'DELETE');
    }
    /** Returns the data for the specified video. */
    videoElementGet(params) {
        return this._client._request('/Wl/Video/VideoElement.json', params, 'GET');
    }
    /** Creates or updates a video for the specified business. */
    videoElementPost(params) {
        return this._client._request('/Wl/Video/VideoElement.json', params, 'POST');
    }
    /** Validates video embed code. */
    videoElementPut(params) {
        return this._client._request('/Wl/Video/VideoElement.json', params, 'PUT');
    }
}
exports.WlVideoNamespace = WlVideoNamespace;
class WlReviewReviewListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes a review. */
    reviewElementDelete(params) {
        return this._client._request('/Wl/Review/ReviewList/ReviewElement.json', params, 'DELETE');
    }
    /** Retrieves information about review item. */
    reviewElementGet(params) {
        return this._client._request('/Wl/Review/ReviewList/ReviewElement.json', params, 'GET');
    }
    /** Retrieves a list of reviews. */
    reviewList(params) {
        return this._client._request('/Wl/Review/ReviewList/ReviewList.json', params, 'GET');
    }
}
exports.WlReviewReviewListNamespace = WlReviewReviewListNamespace;
class WlReviewNamespace {
    constructor(_client) {
        this._client = _client;
        this.reviewList = new WlReviewReviewListNamespace(this._client);
    }
    /** Updates the featured status of the given review for the business. */
    reviewFeature(params) {
        return this._client._request('/Wl/Review/ReviewFeature.json', params, 'POST');
    }
    /** Submits user's review. */
    review(params) {
        return this._client._request('/Wl/Review/Review.json', params, 'POST');
    }
    /** Flags the review or removes its flag. */
    reviewFlag(params) {
        return this._client._request('/Wl/Review/ReviewFlag.json', params, 'POST');
    }
    /** Saves the reply text and optional status update for the given review. */
    reviewReply(params) {
        return this._client._request('/Wl/Review/ReviewReply.json', params, 'POST');
    }
}
exports.WlReviewNamespace = WlReviewNamespace;
class WlStaffPrivilegeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the list of privileges and the staff role of the user in the given business. */
    privilegeList(params) {
        return this._client._request('/Wl/Staff/Privilege/PrivilegeList.json', params, 'GET');
    }
}
exports.WlStaffPrivilegeNamespace = WlStaffPrivilegeNamespace;
class WlStaffRoleNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns a staff role of a business. */
    staffRoleElementGet(params) {
        return this._client._request('/Wl/Staff/Role/StaffRoleElement.json', params, 'GET');
    }
    /** Creates or changes a staff role of a business. */
    staffRoleElementPost(params) {
        return this._client._request('/Wl/Staff/Role/StaffRoleElement.json', params, 'POST');
    }
}
exports.WlStaffRoleNamespace = WlStaffRoleNamespace;
class WlStaffPayRateNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Loads the list of staff pay rates for the business. */
    list(params) {
        return this._client._request('/Wl/Staff/PayRate/List.json', params, 'GET');
    }
}
exports.WlStaffPayRateNamespace = WlStaffPayRateNamespace;
class WlStaffPasskeyNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Lists the passkeys of the active staff members of the business. */
    passkeyList(params) {
        return this._client._request('/Wl/Staff/Passkey/PasskeyList.json', params, 'GET');
    }
    /** Lists the additions and the removals of the passkeys of the business. */
    passkeyActivity(params) {
        return this._client._request('/Wl/Staff/Passkey/PasskeyActivity.json', params, 'GET');
    }
}
exports.WlStaffPasskeyNamespace = WlStaffPasskeyNamespace;
class WlStaffStaffListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the list of staff members for the given business. */
    staffList(params) {
        return this._client._request('/Wl/Staff/StaffList/StaffList.json', params, 'GET');
    }
}
exports.WlStaffStaffListNamespace = WlStaffStaffListNamespace;
class WlStaffLoadNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if staff member is clocked in. */
    /** @deprecated */
    loadGet(params) {
        return this._client._request('/Wl/Staff/Load/Load.json', params, 'GET');
    }
    /** Clocks staff member in (if he is clocked out) or out (if he is clocked in). */
    /** @deprecated */
    loadPut(params) {
        return this._client._request('/Wl/Staff/Load/Load.json', params, 'PUT');
    }
}
exports.WlStaffLoadNamespace = WlStaffLoadNamespace;
class WlStaffStaffViewNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about staff. */
    staffView74(params) {
        return this._client._request('/Wl/Staff/StaffView/StaffView74.json', params, 'GET');
    }
    /** Retrieves information about staff. */
    /** @deprecated */
    staffView(params) {
        return this._client._request('/Wl/Staff/StaffView/StaffView.json', params, 'GET');
    }
}
exports.WlStaffStaffViewNamespace = WlStaffStaffViewNamespace;
class WlStaffLocationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gathers a list of business staffs and locations that are available to them. */
    list(params) {
        return this._client._request('/Wl/Staff/Location/List.json', params, 'GET');
    }
}
exports.WlStaffLocationNamespace = WlStaffLocationNamespace;
class WlStaffScheduleAddNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves new time interval. */
    add(params) {
        return this._client._request('/Wl/Staff/Schedule/Add/Add.json', params, 'POST');
    }
}
exports.WlStaffScheduleAddNamespace = WlStaffScheduleAddNamespace;
class WlStaffScheduleEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes the working hours for a range of dates. */
    editDelete(params) {
        return this._client._request('/Wl/Staff/Schedule/Edit/Edit.json', params, 'DELETE');
    }
    /** Changes the working hours for a range of dates. */
    editPut(params) {
        return this._client._request('/Wl/Staff/Schedule/Edit/Edit.json', params, 'PUT');
    }
}
exports.WlStaffScheduleEditNamespace = WlStaffScheduleEditNamespace;
class WlStaffScheduleNamespace {
    constructor(_client) {
        this._client = _client;
        this.add = new WlStaffScheduleAddNamespace(this._client);
        this.edit = new WlStaffScheduleEditNamespace(this._client);
    }
}
exports.WlStaffScheduleNamespace = WlStaffScheduleNamespace;
class WlStaffNamespace {
    constructor(_client) {
        this._client = _client;
        this.privilege = new WlStaffPrivilegeNamespace(this._client);
        this.role = new WlStaffRoleNamespace(this._client);
        this.payRate = new WlStaffPayRateNamespace(this._client);
        this.passkey = new WlStaffPasskeyNamespace(this._client);
        this.staffList = new WlStaffStaffListNamespace(this._client);
        this.load = new WlStaffLoadNamespace(this._client);
        this.staffView = new WlStaffStaffViewNamespace(this._client);
        this.location = new WlStaffLocationNamespace(this._client);
        this.schedule = new WlStaffScheduleNamespace(this._client);
    }
    /** Update or create staff. */
    staffElement(params) {
        return this._client._request('/Wl/Staff/StaffElement.json', params, 'POST');
    }
    /** Gets the information of a staff member in a business. */
    staffElementInfo(params) {
        return this._client._request('/Wl/Staff/StaffElementInfo.json', params, 'GET');
    }
    /** Update or create staff. */
    staffElement79(params) {
        return this._client._request('/Wl/Staff/StaffElement79.json', params, 'POST');
    }
}
exports.WlStaffNamespace = WlStaffNamespace;
class WlVirtualMeetingZoomNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Ends a virtual meeting. */
    zoomMeetingEnd(params) {
        return this._client._request('/Wl/Virtual/Meeting/Zoom/ZoomMeetingEnd.json', params, 'POST');
    }
}
exports.WlVirtualMeetingZoomNamespace = WlVirtualMeetingZoomNamespace;
class WlVirtualMeetingNamespace {
    constructor(_client) {
        this._client = _client;
        this.zoom = new WlVirtualMeetingZoomNamespace(this._client);
    }
}
exports.WlVirtualMeetingNamespace = WlVirtualMeetingNamespace;
class WlVirtualNamespace {
    constructor(_client) {
        this._client = _client;
        this.meeting = new WlVirtualMeetingNamespace(this._client);
    }
    /** Returns the list of currently active virtual meetings. */
    meetingList(params) {
        return this._client._request('/Wl/Virtual/MeetingList.json', params, 'GET');
    }
    /** Schedules or joins a virtual meeting for an appointment or a class session. */
    virtualSchedule(params) {
        return this._client._request('/Wl/Virtual/VirtualSchedule.json', params, 'POST');
    }
}
exports.WlVirtualNamespace = WlVirtualNamespace;
class WlHolidayEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the clients whose visits a closed day would cancel. */
    holidayAffect(params) {
        return this._client._request('/Wl/Holiday/Edit/HolidayAffect.json', params, 'GET');
    }
    /** Removes a closed day. */
    holidayEditDelete(params) {
        return this._client._request('/Wl/Holiday/Edit/HolidayEdit.json', params, 'DELETE');
    }
    /** Returns a closed day. */
    holidayEditGet(params) {
        return this._client._request('/Wl/Holiday/Edit/HolidayEdit.json', params, 'GET');
    }
    /** Creates or edits a closed day. */
    holidayEditPost(params) {
        return this._client._request('/Wl/Holiday/Edit/HolidayEdit.json', params, 'POST');
    }
}
exports.WlHolidayEditNamespace = WlHolidayEditNamespace;
class WlHolidayNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlHolidayEditNamespace(this._client);
    }
    /** Returns information about holiday day of business/locations. */
    holiday(params) {
        return this._client._request('/Wl/Holiday/Holiday.json', params, 'GET');
    }
    /** Lists the closed days of the business. */
    holidayList(params) {
        return this._client._request('/Wl/Holiday/HolidayList.json', params, 'GET');
    }
    /** Returns all holiday records for all locations of the specified business. */
    bulkBusinessHoliday(params) {
        return this._client._request('/Wl/Holiday/BulkBusinessHoliday.json', params, 'GET');
    }
}
exports.WlHolidayNamespace = WlHolidayNamespace;
class WlSessionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns current session environment. */
    environmentGet(params) {
        return this._client._request('/Wl/Session/Environment.json', params, 'GET');
    }
    /** Saves current location of business for current user. */
    environmentPut(params) {
        return this._client._request('/Wl/Session/Environment.json', params, 'PUT');
    }
}
exports.WlSessionNamespace = WlSessionNamespace;
class WlQuizResponseNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes the specified quiz response or list of responses for the given business. */
    /** @deprecated */
    responseDelete(params) {
        return this._client._request('/Wl/Quiz/Response/Response.json', params, 'DELETE');
    }
    /** Returns quiz response data including element answers, dates, and access information. */
    /** @deprecated */
    responseGet(params) {
        return this._client._request('/Wl/Quiz/Response/Response.json', params, 'GET');
    }
    /** Saves a quiz response with the given element answers. */
    /** @deprecated */
    responsePost(params) {
        return this._client._request('/Wl/Quiz/Response/Response.json', params, 'POST');
    }
    /** Validates, updates and reindex response information for associated user. */
    /** @deprecated */
    responsePut(params) {
        return this._client._request('/Wl/Quiz/Response/Response.json', params, 'PUT');
    }
    /** Deletes the specified quiz response or list of responses for the given business. */
    response65Delete(params) {
        return this._client._request('/Wl/Quiz/Response/Response65.json', params, 'DELETE');
    }
    /** Returns quiz response data including element answers, dates, and access information. */
    response65Get(params) {
        return this._client._request('/Wl/Quiz/Response/Response65.json', params, 'GET');
    }
    /** Saves a quiz response with the given element answers. */
    response65Post(params) {
        return this._client._request('/Wl/Quiz/Response/Response65.json', params, 'POST');
    }
    /** Validates, updates and reindex response information for associated user. */
    response65Put(params) {
        return this._client._request('/Wl/Quiz/Response/Response65.json', params, 'PUT');
    }
}
exports.WlQuizResponseNamespace = WlQuizResponseNamespace;
class WlQuizLoginNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes from the client profile. */
    quizLoginDelete(params) {
        return this._client._request('/Wl/Quiz/Login/QuizLogin.json', params, 'DELETE');
    }
    /** Adds quiz for client profile. */
    quizLoginPost(params) {
        return this._client._request('/Wl/Quiz/Login/QuizLogin.json', params, 'POST');
    }
    /** Updates the required flag of a quiz login. */
    quizLoginPut(params) {
        return this._client._request('/Wl/Quiz/Login/QuizLogin.json', params, 'PUT');
    }
    /** Sends a reminder notification for an incomplete quiz. */
    quizRemind(params) {
        return this._client._request('/Wl/Quiz/Login/QuizRemind.json', params, 'POST');
    }
}
exports.WlQuizLoginNamespace = WlQuizLoginNamespace;
class WlQuizNamespace {
    constructor(_client) {
        this._client = _client;
        this.response = new WlQuizResponseNamespace(this._client);
        this.login = new WlQuizLoginNamespace(this._client);
    }
    /** Deletes the quiz with the given key. */
    /** @deprecated */
    quizElementDelete(params) {
        return this._client._request('/Wl/Quiz/QuizElement.json', params, 'DELETE');
    }
    /** Returns quiz element data including settings, elements, and access information for the given quiz. */
    /** @deprecated */
    quizElementGet(params) {
        return this._client._request('/Wl/Quiz/QuizElement.json', params, 'GET');
    }
    /** Creates or updates a quiz with the given elements and settings. */
    /** @deprecated */
    quizElementPost(params) {
        return this._client._request('/Wl/Quiz/QuizElement.json', params, 'POST');
    }
    /** Updates the active status of the given quiz. */
    /** @deprecated */
    quizElementPut(params) {
        return this._client._request('/Wl/Quiz/QuizElement.json', params, 'PUT');
    }
    /** Deletes the quiz with the given key. */
    quizElement72Delete(params) {
        return this._client._request('/Wl/Quiz/QuizElement72.json', params, 'DELETE');
    }
    /** Returns quiz element data including settings, elements, and access information for the given quiz. */
    quizElement72Get(params) {
        return this._client._request('/Wl/Quiz/QuizElement72.json', params, 'GET');
    }
    /** Creates or updates a quiz with the given elements and settings. */
    quizElement72Post(params) {
        return this._client._request('/Wl/Quiz/QuizElement72.json', params, 'POST');
    }
    /** Updates the active status of the given quiz. */
    quizElement72Put(params) {
        return this._client._request('/Wl/Quiz/QuizElement72.json', params, 'PUT');
    }
    /** Returns the list of business quizzes together with client registration and import status. */
    quizList(params) {
        return this._client._request('/Wl/Quiz/QuizList.json', params, 'GET');
    }
    /** Returns the list of business quizzes together with client registration and import status. */
    quizList79(params) {
        return this._client._request('/Wl/Quiz/QuizList79.json', params, 'GET');
    }
}
exports.WlQuizNamespace = WlQuizNamespace;
class WlAlertNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns all alerts for the user. */
    alertListGet(params) {
        return this._client._request('/Wl/Alert/AlertList.json', params, 'GET');
    }
    /** Sets alerts as already read. */
    alertListPost(params) {
        return this._client._request('/Wl/Alert/AlertList.json', params, 'POST');
    }
}
exports.WlAlertNamespace = WlAlertNamespace;
class WlAnnouncementNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns a list of announcements for the given business and location. */
    announcementList(params) {
        return this._client._request('/Wl/Announcement/AnnouncementList.json', params, 'GET');
    }
}
exports.WlAnnouncementNamespace = WlAnnouncementNamespace;
class WlSkinApplicationResourceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets application resources. */
    applicationResource(params) {
        return this._client._request('/Wl/Skin/Application/Resource/ApplicationResource.json', params, 'GET');
    }
    /** Saves text metadata for the given business application. */
    applicationResourceMaterial(params) {
        return this._client._request('/Wl/Skin/Application/Resource/ApplicationResourceMaterial.json', params, 'POST');
    }
    /** Uploads image and file assets for the given business application. */
    applicationResourceUpload(params) {
        return this._client._request('/Wl/Skin/Application/Resource/ApplicationResourceUpload.json', params, 'POST');
    }
}
exports.WlSkinApplicationResourceNamespace = WlSkinApplicationResourceNamespace;
class WlSkinApplicationConnectNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Creates or updates the integration credentials for the given business application. */
    applicationConnect(params) {
        return this._client._request('/Wl/Skin/Application/Connect/ApplicationConnect.json', params, 'POST');
    }
}
exports.WlSkinApplicationConnectNamespace = WlSkinApplicationConnectNamespace;
class WlSkinApplicationNamespace {
    constructor(_client) {
        this._client = _client;
        this.resource = new WlSkinApplicationResourceNamespace(this._client);
        this.connect = new WlSkinApplicationConnectNamespace(this._client);
    }
    /** Reset customisation form of client application. */
    skinDelete(params) {
        return this._client._request('/Wl/Skin/Application/Skin.json', params, 'DELETE');
    }
    /** Returns the application customisation skin data for the given business. */
    skinGet(params) {
        return this._client._request('/Wl/Skin/Application/Skin.json', params, 'GET');
    }
    /** Saves the given values of the client application skin of the business. */
    skinPost(params) {
        return this._client._request('/Wl/Skin/Application/Skin.json', params, 'POST');
    }
}
exports.WlSkinApplicationNamespace = WlSkinApplicationNamespace;
class WlSkinEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets the editable values of a widget skin of the business. */
    skinEditGet(params) {
        return this._client._request('/Wl/Skin/Edit/SkinEdit.json', params, 'GET');
    }
    /** Saves a widget skin of the business. */
    skinEditPost(params) {
        return this._client._request('/Wl/Skin/Edit/SkinEdit.json', params, 'POST');
    }
}
exports.WlSkinEditNamespace = WlSkinEditNamespace;
class WlSkinWidgetNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns widget skins grouped by widget type for the given business. */
    skinWidgetList(params) {
        return this._client._request('/Wl/Skin/Widget/SkinWidgetList.json', params, 'GET');
    }
}
exports.WlSkinWidgetNamespace = WlSkinWidgetNamespace;
class WlSkinNamespace {
    constructor(_client) {
        this._client = _client;
        this.application = new WlSkinApplicationNamespace(this._client);
        this.edit = new WlSkinEditNamespace(this._client);
        this.widget = new WlSkinWidgetNamespace(this._client);
    }
    /** Gets skin data. */
    skinGet(params) {
        return this._client._request('/Wl/Skin/Skin.json', params, 'GET');
    }
    /** Saves the specified skin fields. */
    skinPost(params) {
        return this._client._request('/Wl/Skin/Skin.json', params, 'POST');
    }
    /** Deletes the existing widget. */
    skinForeignDelete(params) {
        return this._client._request('/Wl/Skin/SkinForeign.json', params, 'DELETE');
    }
    /** Creates a new widget. */
    skinForeignPost(params) {
        return this._client._request('/Wl/Skin/SkinForeign.json', params, 'POST');
    }
    /** Updates the existing widget. */
    skinForeignPut(params) {
        return this._client._request('/Wl/Skin/SkinForeign.json', params, 'PUT');
    }
}
exports.WlSkinNamespace = WlSkinNamespace;
class WlCollectorDebtStatusNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves the debt status of the specified user within the business. */
    debtStatus(params) {
        return this._client._request('/Wl/Collector/DebtStatus/DebtStatus.json', params, 'GET');
    }
}
exports.WlCollectorDebtStatusNamespace = WlCollectorDebtStatusNamespace;
class WlCollectorNamespace {
    constructor(_client) {
        this._client = _client;
        this.debtStatus = new WlCollectorDebtStatusNamespace(this._client);
    }
    /** Returns a list of client debts for the specified business within the given date range. */
    debtList(params) {
        return this._client._request('/Wl/Collector/DebtList.json', params, 'GET');
    }
    /** Returns a list of debt payment transactions for the specified business within the given date range. */
    debtTransaction(params) {
        return this._client._request('/Wl/Collector/DebtTransaction.json', params, 'GET');
    }
    /** Registers a debt payment made outside WellnessLiving and applies a credit to the client's account balance. */
    debtPay(params) {
        return this._client._request('/Wl/Collector/DebtPay.json', params, 'POST');
    }
}
exports.WlCollectorNamespace = WlCollectorNamespace;
class WlCurrencyNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about currencies. */
    currency(params) {
        return this._client._request('/Wl/Currency/Currency.json', params, 'GET');
    }
}
exports.WlCurrencyNamespace = WlCurrencyNamespace;
class WlDriveNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns information about the image. */
    productImageUploadGet(params) {
        return this._client._request('/Wl/Drive/ProductImageUpload.json', params, 'GET');
    }
    /** Loads image information for a list of IDs. The POST method is used instead of the GET method because the maximum permitted URI length is restricted. */
    productImageUploadPost(params) {
        return this._client._request('/Wl/Drive/ProductImageUpload.json', params, 'POST');
    }
    /** Updates the image. */
    productImageUploadPut(params) {
        return this._client._request('/Wl/Drive/ProductImageUpload.json', params, 'PUT');
    }
}
exports.WlDriveNamespace = WlDriveNamespace;
class WlEventBookEventViewNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about event item. */
    element(params) {
        return this._client._request('/Wl/Event/Book/EventView/Element.json', params, 'GET');
    }
}
exports.WlEventBookEventViewNamespace = WlEventBookEventViewNamespace;
class WlEventBookEventListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves a list of events. */
    list(params) {
        return this._client._request('/Wl/Event/Book/EventList/List.json', params, 'GET');
    }
}
exports.WlEventBookEventListNamespace = WlEventBookEventListNamespace;
class WlEventBookNamespace {
    constructor(_client) {
        this._client = _client;
        this.eventView = new WlEventBookEventViewNamespace(this._client);
        this.eventList = new WlEventBookEventListNamespace(this._client);
    }
}
exports.WlEventBookNamespace = WlEventBookNamespace;
class WlEventNamespace {
    constructor(_client) {
        this._client = _client;
        this.book = new WlEventBookNamespace(this._client);
    }
    /** Returns the list of events matching the specified filter parameters. */
    eventListGet(params) {
        return this._client._request('/Wl/Event/EventList.json', params, 'GET');
    }
    /** Resets the event list cache for the specified business and user. */
    eventListPut(params) {
        return this._client._request('/Wl/Event/EventList.json', params, 'PUT');
    }
    /** Cancels book of session {@link WlEventNamespace#eventCancel}. */
    eventCancel(params) {
        return this._client._request('/Wl/Event/EventCancel.json', params, 'POST');
    }
    /** Returns a list of clients enrolled in the specified event classes. */
    eventEnrollment(params) {
        return this._client._request('/Wl/Event/EventEnrollment.json', params, 'GET');
    }
    /** Cancels book of event {@link WlEventNamespace#eventCancelWhole}. */
    eventCancelWhole(params) {
        return this._client._request('/Wl/Event/EventCancelWhole.json', params, 'POST');
    }
}
exports.WlEventNamespace = WlEventNamespace;
class WlFeedbackNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Logs feedback from the mobile application. */
    feedbackLog(params) {
        return this._client._request('/Wl/Feedback/FeedbackLog.json', params, 'POST');
    }
}
exports.WlFeedbackNamespace = WlFeedbackNamespace;
class WlFitbuilderSubscriptionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information does Fitbuilder subscription plan is free or not. */
    fitbuilderSubscriptionGet(params) {
        return this._client._request('/Wl/Fitbuilder/Subscription/FitbuilderSubscription.json', params, 'GET');
    }
    /** Upgrades the business Fitbuilder subscription plan. */
    fitbuilderSubscriptionPost(params) {
        return this._client._request('/Wl/Fitbuilder/Subscription/FitbuilderSubscription.json', params, 'POST');
    }
}
exports.WlFitbuilderSubscriptionNamespace = WlFitbuilderSubscriptionNamespace;
class WlFitbuilderNamespace {
    constructor(_client) {
        this._client = _client;
        this.subscription = new WlFitbuilderSubscriptionNamespace(this._client);
    }
    /** Notifies messengers with new information. */
    message(params) {
        return this._client._request('/Wl/Fitbuilder/Message.json', params, 'POST');
    }
}
exports.WlFitbuilderNamespace = WlFitbuilderNamespace;
class WlLeadSourceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes custom source lead. */
    leadSourceElementDelete(params) {
        return this._client._request('/Wl/Lead/Source/LeadSourceElement.json', params, 'DELETE');
    }
    /** Creates or edits a custom source lead. */
    /** @deprecated */
    leadSourceElementPost(params) {
        return this._client._request('/Wl/Lead/Source/LeadSourceElement.json', params, 'POST');
    }
    /** Adds one lead source. */
    leadSourceElementPut(params) {
        return this._client._request('/Wl/Lead/Source/LeadSourceElement.json', params, 'PUT');
    }
    /** Gets list of Lead Sources. */
    leadSourceList(params) {
        return this._client._request('/Wl/Lead/Source/LeadSourceList.json', params, 'GET');
    }
}
exports.WlLeadSourceNamespace = WlLeadSourceNamespace;
class WlLeadStageNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Finds out what moving the client into the lead stage is going to do. */
    leadStageImpact(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageImpact.json', params, 'GET');
    }
    /** Gets the lead stage of the client. */
    leadStageUserGet(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageUser.json', params, 'GET');
    }
    /** Sets the lead stage of the client. */
    leadStageUserPost(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageUser.json', params, 'POST');
    }
    /** Deletes a lead stage. */
    leadStageElementDelete(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageElement.json', params, 'DELETE');
    }
    /** Returns information about a lead stage. */
    leadStageElementGet(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageElement.json', params, 'GET');
    }
    /** Edits name and icon of a lead stage. */
    leadStageElementPost(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageElement.json', params, 'POST');
    }
    /** Creates a new custom lead stage. */
    leadStageElementPut(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageElement.json', params, 'PUT');
    }
    /** Returns the setting "Lead stages are managed by". */
    leadStageManagerGet(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageManager.json', params, 'GET');
    }
    /** Saves the setting "Lead stages are managed by". */
    leadStageManagerPost(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageManager.json', params, 'POST');
    }
    /** Gets a list of lead stages of the business. */
    leadStageList(params) {
        return this._client._request('/Wl/Lead/Stage/LeadStageList.json', params, 'GET');
    }
}
exports.WlLeadStageNamespace = WlLeadStageNamespace;
class WlLeadNamespace {
    constructor(_client) {
        this._client = _client;
        this.source = new WlLeadSourceNamespace(this._client);
        this.stage = new WlLeadStageNamespace(this._client);
    }
    /** Gets the lead creation settings and the lead fields of a business. */
    leadPageGet(params) {
        return this._client._request('/Wl/Lead/LeadPage.json', params, 'GET');
    }
    /** Saves the lead creation settings, the lead fields and the lead sources of a business. */
    leadPagePost(params) {
        return this._client._request('/Wl/Lead/LeadPage.json', params, 'POST');
    }
    /** Gets information necessary to display "Lead capture" widget. */
    leadGet(params) {
        return this._client._request('/Wl/Lead/Lead.json', params, 'GET');
    }
    /** Saves new user via "Lead capture". */
    leadPost(params) {
        return this._client._request('/Wl/Lead/Lead.json', params, 'POST');
    }
    /** Checks if user with specified email already registered for specified business. */
    leadCheck(params) {
        return this._client._request('/Wl/Lead/LeadCheck.json', params, 'POST');
    }
}
exports.WlLeadNamespace = WlLeadNamespace;
class WlLocationViewNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns detailed information about the specified location. */
    view(params) {
        return this._client._request('/Wl/Location/View/View.json', params, 'GET');
    }
}
exports.WlLocationViewNamespace = WlLocationViewNamespace;
class WlLocationFlagNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if user {@link WlLocationFlagNamespace#flag} is flagged in location {@link WlLocationFlagNamespace#flag} or each of users {@link WlLocationFlagNamespace#flag} is flagged in location {@link WlLocationFlagNamespace#flag}. */
    flag(params) {
        return this._client._request('/Wl/Location/Flag/Flag.json', params, 'GET');
    }
}
exports.WlLocationFlagNamespace = WlLocationFlagNamespace;
class WlLocationWorkTimeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves working hours of the location. */
    locationWorkTime(params) {
        return this._client._request('/Wl/Location/WorkTime/LocationWorkTime.json', params, 'POST');
    }
}
exports.WlLocationWorkTimeNamespace = WlLocationWorkTimeNamespace;
class WlLocationLocationRateNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about location rate. */
    locationRate(params) {
        return this._client._request('/Wl/Location/LocationRate/LocationRate.json', params, 'GET');
    }
}
exports.WlLocationLocationRateNamespace = WlLocationLocationRateNamespace;
class WlLocationFacilityNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the list of all items for the given Sid class. */
    facilitySid(params) {
        return this._client._request('/Wl/Location/Facility/FacilitySid.json', params, 'GET');
    }
}
exports.WlLocationFacilityNamespace = WlLocationFacilityNamespace;
class WlLocationNamespace {
    constructor(_client) {
        this._client = _client;
        this.view = new WlLocationViewNamespace(this._client);
        this.flag = new WlLocationFlagNamespace(this._client);
        this.workTime = new WlLocationWorkTimeNamespace(this._client);
        this.locationRate = new WlLocationLocationRateNamespace(this._client);
        this.facility = new WlLocationFacilityNamespace(this._client);
    }
    /** Returns the fields of a location that a POST request takes. */
    locationGet(params) {
        return this._client._request('/Wl/Location/Location.json', params, 'GET');
    }
    /** Creates new location or edits the existing location. */
    locationPost(params) {
        return this._client._request('/Wl/Location/Location.json', params, 'POST');
    }
    /** Retrieves a list of locations for the given business. */
    list(params) {
        return this._client._request('/Wl/Location/List.json', params, 'GET');
    }
    /** Gets location lists for a bulk of businesses. */
    listBulk(params) {
        return this._client._request('/Wl/Location/ListBulk.json', params, 'GET');
    }
}
exports.WlLocationNamespace = WlLocationNamespace;
class WlRankCategoryNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes a belt category. */
    rankCategoryDelete(params) {
        return this._client._request('/Wl/Rank/Category/RankCategory.json', params, 'DELETE');
    }
    /** Gets belts categories list of a business. */
    rankCategoryGet(params) {
        return this._client._request('/Wl/Rank/Category/RankCategory.json', params, 'GET');
    }
    /** Creates or renames a belt category. */
    rankCategoryPost(params) {
        return this._client._request('/Wl/Rank/Category/RankCategory.json', params, 'POST');
    }
}
exports.WlRankCategoryNamespace = WlRankCategoryNamespace;
class WlRankNamespace {
    constructor(_client) {
        this._client = _client;
        this.category = new WlRankCategoryNamespace(this._client);
    }
    /** Creates or edits a belt. */
    rankElement(params) {
        return this._client._request('/Wl/Rank/RankElement.json', params, 'POST');
    }
    /** Saves the new order of the active belts of a category. */
    rankOrder(params) {
        return this._client._request('/Wl/Rank/RankOrder.json', params, 'POST');
    }
    /** Gets belts list of a business. */
    rank(params) {
        return this._client._request('/Wl/Rank/Rank.json', params, 'GET');
    }
}
exports.WlRankNamespace = WlRankNamespace;
class WlTagNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes the tag. */
    tagDelete(params) {
        return this._client._request('/Wl/Tag/Tag.json', params, 'DELETE');
    }
    /** Returns revenue categories (tags) of the business. */
    tagGet(params) {
        return this._client._request('/Wl/Tag/Tag.json', params, 'GET');
    }
    /** Returns tags of the specified business. */
    tagListGet(params) {
        return this._client._request('/Wl/Tag/TagList.json', params, 'GET');
    }
    /** Saves the list of tags. Can be used to create new tags or update existing ones. */
    tagListPost(params) {
        return this._client._request('/Wl/Tag/TagList.json', params, 'POST');
    }
}
exports.WlTagNamespace = WlTagNamespace;
class WlTaxNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes a sales tax of a business. */
    taxDelete(params) {
        return this._client._request('/Wl/Tax/Tax.json', params, 'DELETE');
    }
    /** Returns the title for the specified tax. */
    taxGet(params) {
        return this._client._request('/Wl/Tax/Tax.json', params, 'GET');
    }
    /** Creates or changes a sales tax of a business. */
    taxPost(params) {
        return this._client._request('/Wl/Tax/Tax.json', params, 'POST');
    }
    /** Returns taxes of the specified business. */
    taxList(params) {
        return this._client._request('/Wl/Tax/TaxList.json', params, 'GET');
    }
}
exports.WlTaxNamespace = WlTaxNamespace;
class WlZoomNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Releases a Zoom license used by a business. */
    zoomUserRelease(params) {
        return this._client._request('/Wl/Zoom/ZoomUserRelease.json', params, 'PUT');
    }
}
exports.WlZoomNamespace = WlZoomNamespace;
class WlPayAccountChargeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Refills the user account balance by the specified payment amount or adjusts it manually. */
    charge(params) {
        return this._client._request('/Wl/Pay/Account/Charge/Charge.json', params, 'POST');
    }
}
exports.WlPayAccountChargeNamespace = WlPayAccountChargeNamespace;
class WlPayAccountNamespace {
    constructor(_client) {
        this._client = _client;
        this.charge = new WlPayAccountChargeNamespace(this._client);
    }
    /** Retrieves information about accounts of given user in given business. */
    account(params) {
        return this._client._request('/Wl/Pay/Account/Account.json', params, 'GET');
    }
}
exports.WlPayAccountNamespace = WlPayAccountNamespace;
class WlPayOwnerNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns information about payment owner. */
    owner(params) {
        return this._client._request('/Wl/Pay/Owner/Owner.json', params, 'GET');
    }
}
exports.WlPayOwnerNamespace = WlPayOwnerNamespace;
class WlPayFormSurchargeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Previews whether a surcharge is allowed for a card. */
    surchargeTender(params) {
        return this._client._request('/Wl/Pay/Form/Surcharge/SurchargeTender.json', params, 'GET');
    }
}
exports.WlPayFormSurchargeNamespace = WlPayFormSurchargeNamespace;
class WlPayFormNamespace {
    constructor(_client) {
        this._client = _client;
        this.surcharge = new WlPayFormSurchargeNamespace(this._client);
    }
    /** Returns information about payment environment. */
    /** @deprecated */
    environment(params) {
        return this._client._request('/Wl/Pay/Form/Environment.json', params, 'GET');
    }
    /** Returns information about payment environment. */
    environmentUser(params) {
        return this._client._request('/Wl/Pay/Form/EnvironmentUser.json', params, 'GET');
    }
}
exports.WlPayFormNamespace = WlPayFormNamespace;
class WlPayBankCardWidgetNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets a list of saved bank cards. */
    widgetSelect(params) {
        return this._client._request('/Wl/Pay/Bank/Card/Widget/WidgetSelect.json', params, 'GET');
    }
}
exports.WlPayBankCardWidgetNamespace = WlPayBankCardWidgetNamespace;
class WlPayBankCardAddNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes saved card. */
    addDelete(params) {
        return this._client._request('/Wl/Pay/Bank/Card/Add/Add.json', params, 'DELETE');
    }
    /** Gets code of bank card widget. */
    /** @deprecated */
    addGet(params) {
        return this._client._request('/Wl/Pay/Bank/Card/Add/Add.json', params, 'GET');
    }
    /** Saves new bank card. */
    addPost(params) {
        return this._client._request('/Wl/Pay/Bank/Card/Add/Add.json', params, 'POST');
    }
}
exports.WlPayBankCardAddNamespace = WlPayBankCardAddNamespace;
class WlPayBankCardNamespace {
    constructor(_client) {
        this._client = _client;
        this.widget = new WlPayBankCardWidgetNamespace(this._client);
        this.add = new WlPayBankCardAddNamespace(this._client);
    }
    /** Retrieves information about user's bank cards. */
    list(params) {
        return this._client._request('/Wl/Pay/Bank/Card/List.json', params, 'GET');
    }
}
exports.WlPayBankCardNamespace = WlPayBankCardNamespace;
class WlPayBankAchAddNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes saved ACH. */
    addDelete(params) {
        return this._client._request('/Wl/Pay/Bank/Ach/Add/Add.json', params, 'DELETE');
    }
    /** Gets widget for ACH account add. */
    addGet(params) {
        return this._client._request('/Wl/Pay/Bank/Ach/Add/Add.json', params, 'GET');
    }
    /** Saves new ACH pay method. */
    addPost(params) {
        return this._client._request('/Wl/Pay/Bank/Ach/Add/Add.json', params, 'POST');
    }
}
exports.WlPayBankAchAddNamespace = WlPayBankAchAddNamespace;
class WlPayBankAchWidgetNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets a list of saved bank account. */
    widgetSelect(params) {
        return this._client._request('/Wl/Pay/Bank/Ach/Widget/WidgetSelect.json', params, 'GET');
    }
}
exports.WlPayBankAchWidgetNamespace = WlPayBankAchWidgetNamespace;
class WlPayBankAchNamespace {
    constructor(_client) {
        this._client = _client;
        this.add = new WlPayBankAchAddNamespace(this._client);
        this.widget = new WlPayBankAchWidgetNamespace(this._client);
    }
    /** Retrieves information about user's ACH accounts. */
    list(params) {
        return this._client._request('/Wl/Pay/Bank/Ach/List.json', params, 'GET');
    }
}
exports.WlPayBankAchNamespace = WlPayBankAchNamespace;
class WlPayBankNamespace {
    constructor(_client) {
        this._client = _client;
        this.card = new WlPayBankCardNamespace(this._client);
        this.ach = new WlPayBankAchNamespace(this._client);
    }
    /** Sets a specified payment method as default. */
    primary(params) {
        return this._client._request('/Wl/Pay/Bank/Primary.json', params, 'PUT');
    }
}
exports.WlPayBankNamespace = WlPayBankNamespace;
class WlPayMethodNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of active payment methods data. */
    list(params) {
        return this._client._request('/Wl/Pay/Method/List.json', params, 'GET');
    }
}
exports.WlPayMethodNamespace = WlPayMethodNamespace;
class WlPayAddressWidgetNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets data for "edit payment address" widget. */
    widgetEdit(params) {
        return this._client._request('/Wl/Pay/Address/Widget/WidgetEdit.json', params, 'GET');
    }
}
exports.WlPayAddressWidgetNamespace = WlPayAddressWidgetNamespace;
class WlPayAddressNamespace {
    constructor(_client) {
        this._client = _client;
        this.widget = new WlPayAddressWidgetNamespace(this._client);
    }
    /** Gets user's payment addresses information. */
    address(params) {
        return this._client._request('/Wl/Pay/Address/Address.json', params, 'GET');
    }
    /** Returns default payment address data that is retrieved from user profile. */
    profile(params) {
        return this._client._request('/Wl/Pay/Address/Profile.json', params, 'GET');
    }
}
exports.WlPayAddressNamespace = WlPayAddressNamespace;
class WlPayProcessorNuveiNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Starts a `Nuvei` card authorization transaction for a purchase or a card verification. */
    /** @deprecated */
    nuveiTransactionStart(params) {
        return this._client._request('/Wl/Pay/Processor/Nuvei/NuveiTransactionStart.json', params, 'POST');
    }
}
exports.WlPayProcessorNuveiNamespace = WlPayProcessorNuveiNamespace;
class WlPayProcessorStripeComNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Initializes a `Stripe` payment. */
    stripeComPayInit(params) {
        return this._client._request('/Wl/Pay/Processor/StripeCom/StripeComPayInit.json', params, 'POST');
    }
    /** Updates a `Stripe` Payment Intent. */
    paymentIntentUpdate(params) {
        return this._client._request('/Wl/Pay/Processor/StripeCom/PaymentIntentUpdate.json', params, 'POST');
    }
    /** Gets Stripe charge information. */
    stripeComCharge(params) {
        return this._client._request('/Wl/Pay/Processor/StripeCom/StripeComCharge.json', params, 'GET');
    }
    /** Gets a secret from a connection token for the Stripe Terminal SDK. */
    stripeComConnectionToken(params) {
        return this._client._request('/Wl/Pay/Processor/StripeCom/StripeComConnectionToken.json', params, 'POST');
    }
    /** Gets the `Stripe` public key for a merchant. */
    stripeComKey(params) {
        return this._client._request('/Wl/Pay/Processor/StripeCom/StripeComKey.json', params, 'POST');
    }
    /** Cancels a `Stripe` Payment Intent. */
    stripeComPaymentIntentCancel(params) {
        return this._client._request('/Wl/Pay/Processor/StripeCom/StripeComPaymentIntentCancel.json', params, 'POST');
    }
}
exports.WlPayProcessorStripeComNamespace = WlPayProcessorStripeComNamespace;
class WlPayProcessorCyberSourceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Starts `CyberSource` Payer Authentication setup. */
    csPaSetup(params) {
        return this._client._request('/Wl/Pay/Processor/CyberSource/CsPaSetup.json', params, 'POST');
    }
    /** Generates a capture context for `CyberSource` Flex Microform. */
    csCaptureContext(params) {
        return this._client._request('/Wl/Pay/Processor/CyberSource/CsCaptureContext.json', params, 'POST');
    }
    /** Checks `CyberSource` Payer Authentication enrollment. */
    csPaEnrollment(params) {
        return this._client._request('/Wl/Pay/Processor/CyberSource/CsPaEnrollment.json', params, 'POST');
    }
    /** Validates the `CyberSource` Payer Authentication result. */
    csPaValidate(params) {
        return this._client._request('/Wl/Pay/Processor/CyberSource/CsPaValidate.json', params, 'POST');
    }
}
exports.WlPayProcessorCyberSourceNamespace = WlPayProcessorCyberSourceNamespace;
class WlPayProcessorNamespace {
    constructor(_client) {
        this._client = _client;
        this.nuvei = new WlPayProcessorNuveiNamespace(this._client);
        this.stripeCom = new WlPayProcessorStripeComNamespace(this._client);
        this.cyberSource = new WlPayProcessorCyberSourceNamespace(this._client);
    }
}
exports.WlPayProcessorNamespace = WlPayProcessorNamespace;
class WlPayTransactionReportNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns All Transactions Report data for the specified date range. */
    transactionAllPayment(params) {
        return this._client._request('/Wl/Pay/Transaction/Report/TransactionAllPayment.json', params, 'GET');
    }
}
exports.WlPayTransactionReportNamespace = WlPayTransactionReportNamespace;
class WlPayTransactionNamespace {
    constructor(_client) {
        this._client = _client;
        this.report = new WlPayTransactionReportNamespace(this._client);
    }
    /** Returns the details of a payment transaction. */
    detail(params) {
        return this._client._request('/Wl/Pay/Transaction/Detail.json', params, 'GET');
    }
}
exports.WlPayTransactionNamespace = WlPayTransactionNamespace;
class WlPayNamespace {
    constructor(_client) {
        this._client = _client;
        this.account = new WlPayAccountNamespace(this._client);
        this.owner = new WlPayOwnerNamespace(this._client);
        this.form = new WlPayFormNamespace(this._client);
        this.bank = new WlPayBankNamespace(this._client);
        this.method = new WlPayMethodNamespace(this._client);
        this.address = new WlPayAddressNamespace(this._client);
        this.processor = new WlPayProcessorNamespace(this._client);
        this.transaction = new WlPayTransactionNamespace(this._client);
    }
}
exports.WlPayNamespace = WlPayNamespace;
class WlHardwareStripeComNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes terminal. */
    stripeComHardwareElementDelete(params) {
        return this._client._request('/Wl/Hardware/StripeCom/StripeComHardwareElement.json', params, 'DELETE');
    }
    /** Fetch terminal information. */
    stripeComHardwareElementGet(params) {
        return this._client._request('/Wl/Hardware/StripeCom/StripeComHardwareElement.json', params, 'GET');
    }
    /** Creates terminal. */
    stripeComHardwareElementPost(params) {
        return this._client._request('/Wl/Hardware/StripeCom/StripeComHardwareElement.json', params, 'POST');
    }
}
exports.WlHardwareStripeComNamespace = WlHardwareStripeComNamespace;
class WlHardwareNamespace {
    constructor(_client) {
        this._client = _client;
        this.stripeCom = new WlHardwareStripeComNamespace(this._client);
    }
}
exports.WlHardwareNamespace = WlHardwareNamespace;
class WlBookProcessFrequencyNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the list of visits to be created for the given recurring booking settings. */
    repeat(params) {
        return this._client._request('/Wl/Book/Process/Frequency/Repeat.json', params, 'GET');
    }
    /** Returns the list of visits to be created for the given recurring booking settings. */
    repeatParallel(params) {
        return this._client._request('/Wl/Book/Process/Frequency/RepeatParallel.json', params, 'GET');
    }
}
exports.WlBookProcessFrequencyNamespace = WlBookProcessFrequencyNamespace;
class WlBookProcessPurchaseNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns available purchase options, existing client promotions, session passes, and prizes for the specified session. */
    /** @deprecated */
    purchase(params) {
        return this._client._request('/Wl/Book/Process/Purchase/Purchase.json', params, 'GET');
    }
    /** Returns the pricing breakdown (totals, taxes, and discounts) for the given list of purchase items. */
    purchaseElementGroup(params) {
        return this._client._request('/Wl/Book/Process/Purchase/PurchaseElementGroup.json', params, 'GET');
    }
    /** Returns the pricing breakdown for a list of purchase items, applying applicable discounts and taxes. */
    purchaseElementList(params) {
        return this._client._request('/Wl/Book/Process/Purchase/PurchaseElementList.json', params, 'GET');
    }
    /** Builds a single-item purchase list from the scalar input fields and delegates to the parent for price calculation. */
    purchaseElement(params) {
        return this._client._request('/Wl/Book/Process/Purchase/PurchaseElement.json', params, 'GET');
    }
    /** Returns available purchase options for the specified session, decoding JSON-encoded group promotion and session inputs. */
    purchase56(params) {
        return this._client._request('/Wl/Book/Process/Purchase/Purchase56.json', params, 'GET');
    }
}
exports.WlBookProcessPurchaseNamespace = WlBookProcessPurchaseNamespace;
class WlBookProcessPaymentNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Processes purchases and books sessions on the "Pay/Billing info" step of the booking wizard. */
    payment(params) {
        return this._client._request('/Wl/Book/Process/Payment/Payment.json', params, 'POST');
    }
}
exports.WlBookProcessPaymentNamespace = WlBookProcessPaymentNamespace;
class WlBookProcessStoreNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Processes the "Purchase Options" step of the booking wizard, validates selections, and books the session when possible. */
    store(params) {
        return this._client._request('/Wl/Book/Process/Store/Store.json', params, 'POST');
    }
    /** Validates and distributes selected purchase options across all clients in the booking group. */
    storeGroup(params) {
        return this._client._request('/Wl/Book/Process/Store/StoreGroup.json', params, 'POST');
    }
}
exports.WlBookProcessStoreNamespace = WlBookProcessStoreNamespace;
class WlBookProcessRelationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if user can book specified session. */
    relationGet(params) {
        return this._client._request('/Wl/Book/Process/Relation/Relation.json', params, 'GET');
    }
    /** Added new relative. */
    relationPost(params) {
        return this._client._request('/Wl/Book/Process/Relation/Relation.json', params, 'POST');
    }
}
exports.WlBookProcessRelationNamespace = WlBookProcessRelationNamespace;
class WlBookProcessInfoNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns class and location booking information, enriched with localized date and time for each session. */
    info54Get(params) {
        return this._client._request('/Wl/Book/Process/Info/Info54.json', params, 'GET');
    }
    /** Processes the "Class and Location" step of the booking wizard, optionally recording the waiver agreement and booking the session. */
    info54Post(params) {
        return this._client._request('/Wl/Book/Process/Info/Info54.json', params, 'POST');
    }
    /** Returns class session details and booking information for the "Class and Location" step of the booking wizard. */
    /** @deprecated */
    infoGet(params) {
        return this._client._request('/Wl/Book/Process/Info/Info.json', params, 'GET');
    }
    /** Processes the "Class and Location" step of the booking wizard, optionally recording the waiver agreement and booking the session. */
    /** @deprecated */
    infoPost(params) {
        return this._client._request('/Wl/Book/Process/Info/Info.json', params, 'POST');
    }
    /** Checks whether the user can complete booking wizard without additional steps. */
    /** @deprecated */
    infoCanCompleteGet(params) {
        return this._client._request('/Wl/Book/Process/Info/InfoCanComplete.json', params, 'GET');
    }
    /** Checks whether the user can complete booking wizard without additional steps. */
    infoCanCompletePost(params) {
        return this._client._request('/Wl/Book/Process/Info/InfoCanComplete.json', params, 'POST');
    }
}
exports.WlBookProcessInfoNamespace = WlBookProcessInfoNamespace;
class WlBookProcessQuizNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Defines list of required quizzes. */
    quizGet(params) {
        return this._client._request('/Wl/Book/Process/Quiz/Quiz.json', params, 'GET');
    }
    /** Finished booking process and save quiz responses (if quiz step is the last in booking wizard). */
    quizPost(params) {
        return this._client._request('/Wl/Book/Process/Quiz/Quiz.json', params, 'POST');
    }
}
exports.WlBookProcessQuizNamespace = WlBookProcessQuizNamespace;
class WlBookProcessResourceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns available assets for the booking, decoding the JSON-encoded session input before delegating to the parent. */
    resource54Get(params) {
        return this._client._request('/Wl/Book/Process/Resource/Resource54.json', params, 'GET');
    }
    /** Processes the asset selection step of the booking wizard, decoding the JSON-encoded session input before delegating to the parent. */
    resource54Post(params) {
        return this._client._request('/Wl/Book/Process/Resource/Resource54.json', params, 'POST');
    }
    /** Returns the list of available assets for the booking session, grouped by asset category. */
    /** @deprecated */
    resourceGet(params) {
        return this._client._request('/Wl/Book/Process/Resource/Resource.json', params, 'GET');
    }
    /** Saves the asset selection for the booking and attempts to book the session if no further steps are required. */
    /** @deprecated */
    resourcePost(params) {
        return this._client._request('/Wl/Book/Process/Resource/Resource.json', params, 'POST');
    }
}
exports.WlBookProcessResourceNamespace = WlBookProcessResourceNamespace;
class WlBookProcessGuestNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Check if user exists. */
    guestProfileGet(params) {
        return this._client._request('/Wl/Book/Process/Guest/GuestProfile.json', params, 'GET');
    }
    /** Creates new user. */
    guestProfilePost(params) {
        return this._client._request('/Wl/Book/Process/Guest/GuestProfile.json', params, 'POST');
    }
}
exports.WlBookProcessGuestNamespace = WlBookProcessGuestNamespace;
class WlBookProcessNamespace {
    constructor(_client) {
        this._client = _client;
        this.frequency = new WlBookProcessFrequencyNamespace(this._client);
        this.purchase = new WlBookProcessPurchaseNamespace(this._client);
        this.payment = new WlBookProcessPaymentNamespace(this._client);
        this.store = new WlBookProcessStoreNamespace(this._client);
        this.relation = new WlBookProcessRelationNamespace(this._client);
        this.info = new WlBookProcessInfoNamespace(this._client);
        this.quiz = new WlBookProcessQuizNamespace(this._client);
        this.resource = new WlBookProcessResourceNamespace(this._client);
        this.guest = new WlBookProcessGuestNamespace(this._client);
    }
    /** Processes the group booking: validates input, collects payment, books sessions, and sends confirmation emails. */
    processGroup(params) {
        return this._client._request('/Wl/Book/Process/ProcessGroup.json', params, 'POST');
    }
    /** Returns the ordered list of booking wizard steps for the given session and client. */
    /** @deprecated */
    process(params) {
        return this._client._request('/Wl/Book/Process/Process.json', params, 'GET');
    }
    /** Returns the booking wizard steps, adjusting the path when the service is already booked for a family member. */
    process59(params) {
        return this._client._request('/Wl/Book/Process/Process59.json', params, 'GET');
    }
    /** Returns the ordered list of booking wizard steps, including the quiz step when required. */
    /** @deprecated */
    process54(params) {
        return this._client._request('/Wl/Book/Process/Process54.json', params, 'GET');
    }
}
exports.WlBookProcessNamespace = WlBookProcessNamespace;
class WlBookPromoteNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Promotes a visit. */
    promote(params) {
        return this._client._request('/Wl/Book/Promote/Promote.json', params, 'POST');
    }
}
exports.WlBookPromoteNamespace = WlBookPromoteNamespace;
class WlBookCancelNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns information about whether the given user can cancel the booking and the expected consequences. */
    cancelCan(params) {
        return this._client._request('/Wl/Book/Cancel/CancelCan.json', params, 'GET');
    }
}
exports.WlBookCancelNamespace = WlBookCancelNamespace;
class WlBookNamespace {
    constructor(_client) {
        this._client = _client;
        this.process = new WlBookProcessNamespace(this._client);
        this.promote = new WlBookPromoteNamespace(this._client);
        this.cancel = new WlBookCancelNamespace(this._client);
    }
}
exports.WlBookNamespace = WlBookNamespace;
class WlServiceEditorNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes an appointment type. */
    appointmentDelete(params) {
        return this._client._request('/Wl/Service/Editor/AppointmentDelete.json', params, 'DELETE');
    }
    /** Moves an appointment type to another category, and sets the order of the appointment types of a category. */
    appointmentMove(params) {
        return this._client._request('/Wl/Service/Editor/AppointmentMove.json', params, 'POST');
    }
}
exports.WlServiceEditorNamespace = WlServiceEditorNamespace;
class WlServiceServiceListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of appointment type in the business. */
    list75(params) {
        return this._client._request('/Wl/Service/ServiceList/List75.json', params, 'GET');
    }
    /** Returns list of appointment type in the business. */
    list(params) {
        return this._client._request('/Wl/Service/ServiceList/List.json', params, 'GET');
    }
}
exports.WlServiceServiceListNamespace = WlServiceServiceListNamespace;
class WlServiceAgeRestrictionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if client can book class with age restrictions. */
    ageRestrictionStatus(params) {
        return this._client._request('/Wl/Service/AgeRestriction/AgeRestrictionStatus.json', params, 'GET');
    }
}
exports.WlServiceAgeRestrictionNamespace = WlServiceAgeRestrictionNamespace;
class WlServiceNamespace {
    constructor(_client) {
        this._client = _client;
        this.editor = new WlServiceEditorNamespace(this._client);
        this.serviceList = new WlServiceServiceListNamespace(this._client);
        this.ageRestriction = new WlServiceAgeRestrictionNamespace(this._client);
    }
}
exports.WlServiceNamespace = WlServiceNamespace;
class WlCatalogCartNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets purchase cost data. */
    cart(params) {
        return this._client._request('/Wl/Catalog/Cart/Cart.json', params, 'GET');
    }
    /** Checks limit quantity and whether a promotion can be added to the cart. */
    limitQuantity(params) {
        return this._client._request('/Wl/Catalog/Cart/LimitQuantity.json', params, 'GET');
    }
}
exports.WlCatalogCartNamespace = WlCatalogCartNamespace;
class WlCatalogCatalogListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves an information about current sale item. */
    elementGet(params) {
        return this._client._request('/Wl/Catalog/CatalogList/Element.json', params, 'GET');
    }
    /** Displays information about a certain item in the store. */
    elementPost(params) {
        return this._client._request('/Wl/Catalog/CatalogList/Element.json', params, 'POST');
    }
    /** Retrieves a list of all sale items. */
    listGet(params) {
        return this._client._request('/Wl/Catalog/CatalogList/List.json', params, 'GET');
    }
    /** Retrieves a list of all sale items, with the filter and the items to look up sent in the body of the request. */
    listPost(params) {
        return this._client._request('/Wl/Catalog/CatalogList/List.json', params, 'POST');
    }
    /** Gets store products by shop category. */
    catalogProduct(params) {
        return this._client._request('/Wl/Catalog/CatalogList/CatalogProduct.json', params, 'GET');
    }
}
exports.WlCatalogCatalogListNamespace = WlCatalogCatalogListNamespace;
class WlCatalogPaymentNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Allows to pay items for the client. */
    payment(params) {
        return this._client._request('/Wl/Catalog/Payment/Payment.json', params, 'POST');
    }
}
exports.WlCatalogPaymentNamespace = WlCatalogPaymentNamespace;
class WlCatalogTermsNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Performs {@link WlCatalogTermsNamespace#terms} for every item of {@link WlCatalogTermsNamespace#terms}. */
    terms(params) {
        return this._client._request('/Wl/Catalog/Terms/Terms.json', params, 'POST');
    }
}
exports.WlCatalogTermsNamespace = WlCatalogTermsNamespace;
class WlCatalogQuizNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets quizzes for the selected purchase options. */
    quiz(params) {
        return this._client._request('/Wl/Catalog/Quiz/Quiz.json', params, 'GET');
    }
}
exports.WlCatalogQuizNamespace = WlCatalogQuizNamespace;
class WlCatalogStaffAppCatalogListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns all sale items available in the business for staff, optionally filtered by location and visit. */
    catalogList(params) {
        return this._client._request('/Wl/Catalog/StaffApp/CatalogList/CatalogList.json', params, 'GET');
    }
}
exports.WlCatalogStaffAppCatalogListNamespace = WlCatalogStaffAppCatalogListNamespace;
class WlCatalogStaffAppCatalogCartNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Calculates amount of cart. */
    catalogCart(params) {
        return this._client._request('/Wl/Catalog/StaffApp/CatalogCart/CatalogCart.json', params, 'GET');
    }
}
exports.WlCatalogStaffAppCatalogCartNamespace = WlCatalogStaffAppCatalogCartNamespace;
class WlCatalogStaffAppCatalogCartEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Calculates price information about sale item. */
    editView(params) {
        return this._client._request('/Wl/Catalog/StaffApp/CatalogCartEdit/EditView.json', params, 'GET');
    }
}
exports.WlCatalogStaffAppCatalogCartEditNamespace = WlCatalogStaffAppCatalogCartEditNamespace;
class WlCatalogStaffAppCatalogCommissionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves the list of staff members eligible for commission along with the default staff commission for the current client. */
    catalogCommission(params) {
        return this._client._request('/Wl/Catalog/StaffApp/CatalogCommission/CatalogCommission.json', params, 'GET');
    }
}
exports.WlCatalogStaffAppCatalogCommissionNamespace = WlCatalogStaffAppCatalogCommissionNamespace;
class WlCatalogStaffAppCatalogViewNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Calculates price information about sale item. */
    catalogView(params) {
        return this._client._request('/Wl/Catalog/StaffApp/CatalogView/CatalogView.json', params, 'GET');
    }
}
exports.WlCatalogStaffAppCatalogViewNamespace = WlCatalogStaffAppCatalogViewNamespace;
class WlCatalogStaffAppCatalogCouponNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Performs validation of the coupon added to the cart. */
    catalogCoupon(params) {
        return this._client._request('/Wl/Catalog/StaffApp/CatalogCoupon/CatalogCoupon.json', params, 'GET');
    }
}
exports.WlCatalogStaffAppCatalogCouponNamespace = WlCatalogStaffAppCatalogCouponNamespace;
class WlCatalogStaffAppNamespace {
    constructor(_client) {
        this._client = _client;
        this.catalogList = new WlCatalogStaffAppCatalogListNamespace(this._client);
        this.catalogCart = new WlCatalogStaffAppCatalogCartNamespace(this._client);
        this.catalogCartEdit = new WlCatalogStaffAppCatalogCartEditNamespace(this._client);
        this.catalogCommission = new WlCatalogStaffAppCatalogCommissionNamespace(this._client);
        this.catalogView = new WlCatalogStaffAppCatalogViewNamespace(this._client);
        this.catalogCoupon = new WlCatalogStaffAppCatalogCouponNamespace(this._client);
    }
}
exports.WlCatalogStaffAppNamespace = WlCatalogStaffAppNamespace;
class WlCatalogViewImageNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves an information about product images. */
    image(params) {
        return this._client._request('/Wl/Catalog/View/Image/Image.json', params, 'GET');
    }
}
exports.WlCatalogViewImageNamespace = WlCatalogViewImageNamespace;
class WlCatalogViewNamespace {
    constructor(_client) {
        this._client = _client;
        this.image = new WlCatalogViewImageNamespace(this._client);
    }
}
exports.WlCatalogViewNamespace = WlCatalogViewNamespace;
class WlCatalogNamespace {
    constructor(_client) {
        this._client = _client;
        this.cart = new WlCatalogCartNamespace(this._client);
        this.catalogList = new WlCatalogCatalogListNamespace(this._client);
        this.payment = new WlCatalogPaymentNamespace(this._client);
        this.terms = new WlCatalogTermsNamespace(this._client);
        this.quiz = new WlCatalogQuizNamespace(this._client);
        this.staffApp = new WlCatalogStaffAppNamespace(this._client);
        this.view = new WlCatalogViewNamespace(this._client);
    }
}
exports.WlCatalogNamespace = WlCatalogNamespace;
class WlPurchaseItemNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about purchase and it's items. */
    purchaseItemList(params) {
        return this._client._request('/Wl/Purchase/Item/PurchaseItemList.json', params, 'GET');
    }
}
exports.WlPurchaseItemNamespace = WlPurchaseItemNamespace;
class WlPurchaseReceiptNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets purchase information. */
    purchaseReceipt(params) {
        return this._client._request('/Wl/Purchase/Receipt/PurchaseReceipt.json', params, 'GET');
    }
}
exports.WlPurchaseReceiptNamespace = WlPurchaseReceiptNamespace;
class WlPurchaseMailNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends mail message with list of purchased items for specified purchase. */
    purchaseMail(params) {
        return this._client._request('/Wl/Purchase/Mail/PurchaseMail.json', params, 'POST');
    }
}
exports.WlPurchaseMailNamespace = WlPurchaseMailNamespace;
class WlPurchaseShareNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Records the purchase share action and returns the social network sharing URL. */
    purchaseShare(params) {
        return this._client._request('/Wl/Purchase/Share/PurchaseShare.json', params, 'POST');
    }
}
exports.WlPurchaseShareNamespace = WlPurchaseShareNamespace;
class WlPurchaseNamespace {
    constructor(_client) {
        this._client = _client;
        this.item = new WlPurchaseItemNamespace(this._client);
        this.receipt = new WlPurchaseReceiptNamespace(this._client);
        this.mail = new WlPurchaseMailNamespace(this._client);
        this.share = new WlPurchaseShareNamespace(this._client);
    }
}
exports.WlPurchaseNamespace = WlPurchaseNamespace;
class WlNotificationSendNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Schedules or immediately sends a notification to clients of the specified business or location, or to its staff members when the notification is meant for them and {@link WlNotificationSendNamespace#notificationSend} is empty. */
    notificationSend(params) {
        return this._client._request('/Wl/Notification/Send/NotificationSend.json', params, 'POST');
    }
    /** Returns configuration information about the specified notification for the given business. */
    notificationInfo(params) {
        return this._client._request('/Wl/Notification/Send/NotificationInfo.json', params, 'GET');
    }
}
exports.WlNotificationSendNamespace = WlNotificationSendNamespace;
class WlNotificationOtpNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends an OTP code to the specified phone number for verification. */
    phoneOtpGet(params) {
        return this._client._request('/Wl/Notification/Otp/PhoneOtp.json', params, 'GET');
    }
    /** Verifies the OTP code submitted by the user for the specified phone number. */
    phoneOtpPost(params) {
        return this._client._request('/Wl/Notification/Otp/PhoneOtp.json', params, 'POST');
    }
}
exports.WlNotificationOtpNamespace = WlNotificationOtpNamespace;
class WlNotificationNamespace {
    constructor(_client) {
        this._client = _client;
        this.send = new WlNotificationSendNamespace(this._client);
        this.otp = new WlNotificationOtpNamespace(this._client);
    }
}
exports.WlNotificationNamespace = WlNotificationNamespace;
class WlGoogleLoginNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Performs Google authorization within the context of the specified business. */
    googleLogin(params) {
        return this._client._request('/Wl/Google/Login/GoogleLogin.json', params, 'POST');
    }
}
exports.WlGoogleLoginNamespace = WlGoogleLoginNamespace;
class WlGoogleNamespace {
    constructor(_client) {
        this._client = _client;
        this.login = new WlGoogleLoginNamespace(this._client);
    }
}
exports.WlGoogleNamespace = WlGoogleNamespace;
class WlLogServiceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Adds an entry to Edit Log. */
    logServiceElement(params) {
        return this._client._request('/Wl/Log/Service/LogServiceElement.json', params, 'POST');
    }
}
exports.WlLogServiceNamespace = WlLogServiceNamespace;
class WlLogNamespace {
    constructor(_client) {
        this._client = _client;
        this.service = new WlLogServiceNamespace(this._client);
    }
}
exports.WlLogNamespace = WlLogNamespace;
class WlAppointmentRepeatNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Change recurring appointment booking settings. */
    repeat(params) {
        return this._client._request('/Wl/Appointment/Repeat/Repeat.json', params, 'POST');
    }
}
exports.WlAppointmentRepeatNamespace = WlAppointmentRepeatNamespace;
class WlAppointmentInfoNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about appointment. */
    info(params) {
        return this._client._request('/Wl/Appointment/Info/Info.json', params, 'GET');
    }
}
exports.WlAppointmentInfoNamespace = WlAppointmentInfoNamespace;
class WlAppointmentViewNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Loads information about amounts that must be paid for an appointment. */
    viewStore(params) {
        return this._client._request('/Wl/Appointment/View/ViewStore.json', params, 'GET');
    }
    /** Returns the join link of a non-integrated virtual appointment. */
    linkJoinInfo(params) {
        return this._client._request('/Wl/Appointment/View/LinkJoinInfo.json', params, 'GET');
    }
}
exports.WlAppointmentViewNamespace = WlAppointmentViewNamespace;
class WlAppointmentPhoneNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks a phone number for a Phone Call booking and returns it in the form that the booking stores. */
    phoneValidate(params) {
        return this._client._request('/Wl/Appointment/Phone/PhoneValidate.json', params, 'GET');
    }
    /** Returns the number of the visit or the default number for a future booking. */
    phoneGet(params) {
        return this._client._request('/Wl/Appointment/Phone/Phone.json', params, 'GET');
    }
    /** Changes the number of the visit. */
    phonePut(params) {
        return this._client._request('/Wl/Appointment/Phone/Phone.json', params, 'PUT');
    }
}
exports.WlAppointmentPhoneNamespace = WlAppointmentPhoneNamespace;
class WlAppointmentRequestNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Confirms or denies the appointment. */
    appointmentRequest(params) {
        return this._client._request('/Wl/Appointment/Request/AppointmentRequest.json', params, 'POST');
    }
}
exports.WlAppointmentRequestNamespace = WlAppointmentRequestNamespace;
class WlAppointmentEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Return data about appointment's add-ons. */
    addonUpdateGet(params) {
        return this._client._request('/Wl/Appointment/Edit/AddonUpdate.json', params, 'GET');
    }
    /** Replaces the add-ons for the appointment with the provided list, optionally updating the appointment duration. */
    addonUpdatePut(params) {
        return this._client._request('/Wl/Appointment/Edit/AddonUpdate.json', params, 'PUT');
    }
}
exports.WlAppointmentEditNamespace = WlAppointmentEditNamespace;
class WlAppointmentCancelNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns data for appointment cancellation confirm. */
    confirmGet(params) {
        return this._client._request('/Wl/Appointment/Cancel/Confirm.json', params, 'GET');
    }
    /** Cancels appointment. */
    confirmPost(params) {
        return this._client._request('/Wl/Appointment/Cancel/Confirm.json', params, 'POST');
    }
}
exports.WlAppointmentCancelNamespace = WlAppointmentCancelNamespace;
class WlAppointmentWaitListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about the appointment and wait list. */
    appointmentWaitList(params) {
        return this._client._request('/Wl/Appointment/WaitList/AppointmentWaitList.json', params, 'GET');
    }
}
exports.WlAppointmentWaitListNamespace = WlAppointmentWaitListNamespace;
class WlAppointmentMarkNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Changes the attendance status of an appointment. */
    mark(params) {
        return this._client._request('/Wl/Appointment/Mark/Mark.json', params, 'POST');
    }
}
exports.WlAppointmentMarkNamespace = WlAppointmentMarkNamespace;
class WlAppointmentRecentNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets list of client's last booked services. */
    recentService(params) {
        return this._client._request('/Wl/Appointment/Recent/RecentService.json', params, 'GET');
    }
}
exports.WlAppointmentRecentNamespace = WlAppointmentRecentNamespace;
class WlAppointmentBookPaymentNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Calculates pricing information for a batch of appointment bookings, including taxes, discounts, surcharges, and per-provider totals. */
    paymentMultipleGet(params) {
        return this._client._request('/Wl/Appointment/Book/Payment/PaymentMultiple.json', params, 'GET');
    }
    /** Allows to pay an appointment or appointment purchase option for the client. */
    paymentMultiplePost(params) {
        return this._client._request('/Wl/Appointment/Book/Payment/PaymentMultiple.json', params, 'POST');
    }
    /** Calculates pricing information for an appointment booking, including taxes, discounts, surcharges, and totals. */
    /** @deprecated */
    paymentGet(params) {
        return this._client._request('/Wl/Appointment/Book/Payment/Payment.json', params, 'GET');
    }
    /** Allows to pay an appointment or appointment purchase option for the client. */
    /** @deprecated */
    paymentPost(params) {
        return this._client._request('/Wl/Appointment/Book/Payment/Payment.json', params, 'POST');
    }
    /** Calculates pricing information for an appointment booking, including taxes, discounts, surcharges, and totals. */
    paymentPostGet(params) {
        return this._client._request('/Wl/Appointment/Book/Payment/PaymentPost.json', params, 'GET');
    }
    /** Allows to pay an appointment or appointment purchase option for the client. */
    paymentPostPost(params) {
        return this._client._request('/Wl/Appointment/Book/Payment/PaymentPost.json', params, 'POST');
    }
}
exports.WlAppointmentBookPaymentNamespace = WlAppointmentBookPaymentNamespace;
class WlAppointmentBookScheduleNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves a list of available appointment booking schedule. */
    /** @deprecated */
    dayTime(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/DayTime.json', params, 'GET');
    }
    /** Finds and returns the next available date for appointment booking starting from the given date. */
    nextAvailableDay(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/NextAvailableDay.json', params, 'GET');
    }
    /** Retrieves a list with all calendar days in specified period with available and unavailable appointment booking schedule. */
    calendar78(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/Calendar78.json', params, 'GET');
    }
    /** Retrieves a list of available appointment booking schedule. */
    dayTime78(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/DayTime78.json', params, 'GET');
    }
    /** Retrieves a list with all calendar days in specified period with available and unavailable appointment booking schedule. */
    calendar79(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/Calendar79.json', params, 'GET');
    }
    /** Retrieves a list of available appointment booking schedule. */
    dayTime79(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/DayTime79.json', params, 'GET');
    }
    /** Finds and returns the next available date for appointment booking starting from the given date. */
    nextAvailableDay79(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/NextAvailableDay79.json', params, 'GET');
    }
    /** Retrieves a list with all calendar days in specified period with available and unavailable appointment booking schedule. */
    /** @deprecated */
    calendar(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/Calendar.json', params, 'GET');
    }
    /** Retrieves a list with all calendar days in specified period with available and unavailable appointment booking schedule. */
    calendar73(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/Calendar73.json', params, 'GET');
    }
    /** Retrieves a list of available appointment booking schedule. */
    dayTime73(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/DayTime73.json', params, 'GET');
    }
    /** Finds and returns the next available date for appointment booking starting from the given date. */
    nextAvailableDay78(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/NextAvailableDay78.json', params, 'GET');
    }
    /** Retrieves a list of available appointment booking schedule. */
    serviceAvailability(params) {
        return this._client._request('/Wl/Appointment/Book/Schedule/ServiceAvailability.json', params, 'GET');
    }
}
exports.WlAppointmentBookScheduleNamespace = WlAppointmentBookScheduleNamespace;
class WlAppointmentBookFinishNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Completes the appointment booking for one or more providers, optionally creating a new client. */
    finishMultiple(params) {
        return this._client._request('/Wl/Appointment/Book/Finish/FinishMultiple.json', params, 'POST');
    }
    /** Changes the client of an appointment in one atomic transaction. */
    clientChange(params) {
        return this._client._request('/Wl/Appointment/Book/Finish/ClientChange.json', params, 'POST');
    }
    /** Loads data to prepare client side to complete booking. */
    /** @deprecated */
    finishGet(params) {
        return this._client._request('/Wl/Appointment/Book/Finish/Finish.json', params, 'GET');
    }
    /** Completes the appointment booking and processes payment for the client. */
    /** @deprecated */
    finishPost(params) {
        return this._client._request('/Wl/Appointment/Book/Finish/Finish.json', params, 'POST');
    }
    /** Loads data to prepare client side to complete booking. */
    finish47Get(params) {
        return this._client._request('/Wl/Appointment/Book/Finish/Finish47.json', params, 'GET');
    }
    /** Completes the appointment booking and logs variable counts for diagnostic purposes. */
    finish47Post(params) {
        return this._client._request('/Wl/Appointment/Book/Finish/Finish47.json', params, 'POST');
    }
}
exports.WlAppointmentBookFinishNamespace = WlAppointmentBookFinishNamespace;
class WlAppointmentBookConflictNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets booking conflicts. */
    conflict56(params) {
        return this._client._request('/Wl/Appointment/Book/Conflict/Conflict56.json', params, 'GET');
    }
    /** Gets booking conflicts. */
    conflict78(params) {
        return this._client._request('/Wl/Appointment/Book/Conflict/Conflict78.json', params, 'GET');
    }
    /** Gets booking conflicts. */
    /** @deprecated */
    conflict(params) {
        return this._client._request('/Wl/Appointment/Book/Conflict/Conflict.json', params, 'GET');
    }
}
exports.WlAppointmentBookConflictNamespace = WlAppointmentBookConflictNamespace;
class WlAppointmentBookStaffNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves an information about staff members for the current service. */
    /** @deprecated */
    list(params) {
        return this._client._request('/Wl/Appointment/Book/Staff/List.json', params, 'GET');
    }
    /** Retrieves an information about staff members for the current service. */
    staffList78(params) {
        return this._client._request('/Wl/Appointment/Book/Staff/StaffList78.json', params, 'GET');
    }
    /** Retrieves an information about staff members for the current service. */
    staffList(params) {
        return this._client._request('/Wl/Appointment/Book/Staff/StaffList.json', params, 'GET');
    }
}
exports.WlAppointmentBookStaffNamespace = WlAppointmentBookStaffNamespace;
class WlAppointmentBookServiceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks whether a service can be booked by the given client at the given date, throwing an exception if booking is restricted. */
    serviceCheck(params) {
        return this._client._request('/Wl/Appointment/Book/Service/ServiceCheck.json', params, 'GET');
    }
    /** Retrieves information about services in the current service category. */
    serviceList52(params) {
        return this._client._request('/Wl/Appointment/Book/Service/ServiceList52.json', params, 'GET');
    }
    /** Retrieves a list of information about service categories on the appointment booking page. */
    category(params) {
        return this._client._request('/Wl/Appointment/Book/Service/Category.json', params, 'GET');
    }
    /** Retrieves the full list of appointment services and categories for a business. */
    serviceListBusiness(params) {
        return this._client._request('/Wl/Appointment/Book/Service/ServiceListBusiness.json', params, 'GET');
    }
    /** Retrieves information about services in the current service category. */
    /** @deprecated */
    serviceList(params) {
        return this._client._request('/Wl/Appointment/Book/Service/ServiceList.json', params, 'GET');
    }
}
exports.WlAppointmentBookServiceNamespace = WlAppointmentBookServiceNamespace;
class WlAppointmentBookPurchaseNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves a list of information about available purchase options. */
    /** @deprecated */
    purchase(params) {
        return this._client._request('/Wl/Appointment/Book/Purchase/Purchase.json', params, 'GET');
    }
    /** Retrieves a list of information about available purchase options. */
    purchase72(params) {
        return this._client._request('/Wl/Appointment/Book/Purchase/Purchase72.json', params, 'GET');
    }
    /** Retrieves a list of information about available purchase options. */
    purchase78(params) {
        return this._client._request('/Wl/Appointment/Book/Purchase/Purchase78.json', params, 'GET');
    }
}
exports.WlAppointmentBookPurchaseNamespace = WlAppointmentBookPurchaseNamespace;
class WlAppointmentBookQuizNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets a list of required quizzes. */
    quiz(params) {
        return this._client._request('/Wl/Appointment/Book/Quiz/Quiz.json', params, 'GET');
    }
}
exports.WlAppointmentBookQuizNamespace = WlAppointmentBookQuizNamespace;
class WlAppointmentBookBlockNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Lists the add-ons that can be chosen for an appointment. */
    addonList(params) {
        return this._client._request('/Wl/Appointment/Book/Block/AddonList.json', params, 'GET');
    }
    /** Finds the selected add-ons that the client is not eligible for. */
    eligible(params) {
        return this._client._request('/Wl/Appointment/Book/Block/Eligible.json', params, 'GET');
    }
}
exports.WlAppointmentBookBlockNamespace = WlAppointmentBookBlockNamespace;
class WlAppointmentBookPromoteNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Promotes a waitlisted visit to an active list for an appointment or asset. */
    appointmentBookPromote(params) {
        return this._client._request('/Wl/Appointment/Book/Promote/AppointmentBookPromote.json', params, 'POST');
    }
}
exports.WlAppointmentBookPromoteNamespace = WlAppointmentBookPromoteNamespace;
class WlAppointmentBookQuestionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves questions for the current service. */
    questionGet(params) {
        return this._client._request('/Wl/Appointment/Book/Question/Question.json', params, 'GET');
    }
    /** Saves answers for an existing appointment. */
    questionPost(params) {
        return this._client._request('/Wl/Appointment/Book/Question/Question.json', params, 'POST');
    }
}
exports.WlAppointmentBookQuestionNamespace = WlAppointmentBookQuestionNamespace;
class WlAppointmentBookAssetServiceNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves assets required for a service booking at the given date and time, including availability and busy status. */
    service(params) {
        return this._client._request('/Wl/Appointment/Book/Asset/Service/Service.json', params, 'GET');
    }
}
exports.WlAppointmentBookAssetServiceNamespace = WlAppointmentBookAssetServiceNamespace;
class WlAppointmentBookAssetNamespace {
    constructor(_client) {
        this._client = _client;
        this.service = new WlAppointmentBookAssetServiceNamespace(this._client);
    }
    /** Retrieves information about assets in the current asset category. */
    assetList(params) {
        return this._client._request('/Wl/Appointment/Book/Asset/AssetList.json', params, 'GET');
    }
    /** Retrieves a list of information about asset categories for the appointment booking page. */
    category(params) {
        return this._client._request('/Wl/Appointment/Book/Asset/Category.json', params, 'GET');
    }
}
exports.WlAppointmentBookAssetNamespace = WlAppointmentBookAssetNamespace;
class WlAppointmentBookLocationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves a list of information about locations on the appointment booking page. */
    location(params) {
        return this._client._request('/Wl/Appointment/Book/Location/Location.json', params, 'GET');
    }
}
exports.WlAppointmentBookLocationNamespace = WlAppointmentBookLocationNamespace;
class WlAppointmentBookProductNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves list of available service add-ons. */
    product62(params) {
        return this._client._request('/Wl/Appointment/Book/Product/Product62.json', params, 'GET');
    }
    /** Retrieves list of available service add-ons. */
    product(params) {
        return this._client._request('/Wl/Appointment/Book/Product/Product.json', params, 'GET');
    }
}
exports.WlAppointmentBookProductNamespace = WlAppointmentBookProductNamespace;
class WlAppointmentBookNamespace {
    constructor(_client) {
        this._client = _client;
        this.payment = new WlAppointmentBookPaymentNamespace(this._client);
        this.schedule = new WlAppointmentBookScheduleNamespace(this._client);
        this.finish = new WlAppointmentBookFinishNamespace(this._client);
        this.conflict = new WlAppointmentBookConflictNamespace(this._client);
        this.staff = new WlAppointmentBookStaffNamespace(this._client);
        this.service = new WlAppointmentBookServiceNamespace(this._client);
        this.purchase = new WlAppointmentBookPurchaseNamespace(this._client);
        this.quiz = new WlAppointmentBookQuizNamespace(this._client);
        this.block = new WlAppointmentBookBlockNamespace(this._client);
        this.promote = new WlAppointmentBookPromoteNamespace(this._client);
        this.question = new WlAppointmentBookQuestionNamespace(this._client);
        this.asset = new WlAppointmentBookAssetNamespace(this._client);
        this.location = new WlAppointmentBookLocationNamespace(this._client);
        this.product = new WlAppointmentBookProductNamespace(this._client);
    }
}
exports.WlAppointmentBookNamespace = WlAppointmentBookNamespace;
class WlAppointmentNamespace {
    constructor(_client) {
        this._client = _client;
        this.repeat = new WlAppointmentRepeatNamespace(this._client);
        this.info = new WlAppointmentInfoNamespace(this._client);
        this.view = new WlAppointmentViewNamespace(this._client);
        this.phone = new WlAppointmentPhoneNamespace(this._client);
        this.request = new WlAppointmentRequestNamespace(this._client);
        this.edit = new WlAppointmentEditNamespace(this._client);
        this.cancel = new WlAppointmentCancelNamespace(this._client);
        this.waitList = new WlAppointmentWaitListNamespace(this._client);
        this.mark = new WlAppointmentMarkNamespace(this._client);
        this.recent = new WlAppointmentRecentNamespace(this._client);
        this.book = new WlAppointmentBookNamespace(this._client);
    }
}
exports.WlAppointmentNamespace = WlAppointmentNamespace;
class WlUserInfoNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about user. */
    userInfo(params) {
        return this._client._request('/Wl/User/Info/UserInfo.json', params, 'GET');
    }
    /** Retrieves information about the user belongs to certain integrations. */
    userIntegration(params) {
        return this._client._request('/Wl/User/Info/UserIntegration.json', params, 'GET');
    }
    /** Retrieves information about users by email. */
    userListInfo(params) {
        return this._client._request('/Wl/User/Info/UserListInfo.json', params, 'GET');
    }
}
exports.WlUserInfoNamespace = WlUserInfoNamespace;
class WlUserReferrerNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns referral count, total referral points, and shareable referral link for the given user. */
    referralInfo(params) {
        return this._client._request('/Wl/User/Referrer/ReferralInfo.json', params, 'GET');
    }
    /** Searches for a referrer by the given search string and returns their profile information. */
    referrer(params) {
        return this._client._request('/Wl/User/Referrer/Referrer.json', params, 'GET');
    }
}
exports.WlUserReferrerNamespace = WlUserReferrerNamespace;
class WlUserNamespace {
    constructor(_client) {
        this._client = _client;
        this.info = new WlUserInfoNamespace(this._client);
        this.referrer = new WlUserReferrerNamespace(this._client);
    }
}
exports.WlUserNamespace = WlUserNamespace;
class WlCalendarProviderNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the state of the calendar connections of the signed-in staff member. */
    providerState(params) {
        return this._client._request('/Wl/Calendar/Provider/ProviderState.json', params, 'GET');
    }
}
exports.WlCalendarProviderNamespace = WlCalendarProviderNamespace;
class WlCalendarCordovaNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets schedule for calendar synchronisation. */
    cordovaCalendarStaff(params) {
        return this._client._request('/Wl/Calendar/Cordova/CordovaCalendarStaff.json', params, 'POST');
    }
}
exports.WlCalendarCordovaNamespace = WlCalendarCordovaNamespace;
class WlCalendarNamespace {
    constructor(_client) {
        this._client = _client;
        this.provider = new WlCalendarProviderNamespace(this._client);
        this.cordova = new WlCalendarCordovaNamespace(this._client);
    }
}
exports.WlCalendarNamespace = WlCalendarNamespace;
class WlShopSupplierEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes a supplier. */
    supplierEditDelete(params) {
        return this._client._request('/Wl/Shop/Supplier/Edit/SupplierEdit.json', params, 'DELETE');
    }
    /** Returns a supplier. */
    supplierEditGet(params) {
        return this._client._request('/Wl/Shop/Supplier/Edit/SupplierEdit.json', params, 'GET');
    }
    /** Creates or edits a supplier. */
    supplierEditPost(params) {
        return this._client._request('/Wl/Shop/Supplier/Edit/SupplierEdit.json', params, 'POST');
    }
}
exports.WlShopSupplierEditNamespace = WlShopSupplierEditNamespace;
class WlShopSupplierNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlShopSupplierEditNamespace(this._client);
    }
    /** Returns the suppliers of the business. */
    supplierList(params) {
        return this._client._request('/Wl/Shop/Supplier/SupplierList.json', params, 'GET');
    }
    /** Saves the order of the suppliers that the person sees. */
    supplierOrder(params) {
        return this._client._request('/Wl/Shop/Supplier/SupplierOrder.json', params, 'POST');
    }
}
exports.WlShopSupplierNamespace = WlShopSupplierNamespace;
class WlShopCategoryStaffAppNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Loads the list of online store categories for the business. */
    category(params) {
        return this._client._request('/Wl/Shop/Category/StaffApp/Category.json', params, 'GET');
    }
}
exports.WlShopCategoryStaffAppNamespace = WlShopCategoryStaffAppNamespace;
class WlShopCategoryNamespace {
    constructor(_client) {
        this._client = _client;
        this.staffApp = new WlShopCategoryStaffAppNamespace(this._client);
    }
    /** Removes a store category. */
    categoryElementDelete(params) {
        return this._client._request('/Wl/Shop/Category/CategoryElement.json', params, 'DELETE');
    }
    /** Edits a store category. */
    categoryElementPost(params) {
        return this._client._request('/Wl/Shop/Category/CategoryElement.json', params, 'POST');
    }
    /** Sets the order of the store categories. */
    categoryOrder(params) {
        return this._client._request('/Wl/Shop/Category/CategoryOrder.json', params, 'POST');
    }
    /** Returns the list of shop categories available for the given business. */
    categoryGet(params) {
        return this._client._request('/Wl/Shop/Category/Category.json', params, 'GET');
    }
    /** Creates new shop category. */
    categoryPost(params) {
        return this._client._request('/Wl/Shop/Category/Category.json', params, 'POST');
    }
}
exports.WlShopCategoryNamespace = WlShopCategoryNamespace;
class WlShopProductEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes a product. */
    productEditDelete(params) {
        return this._client._request('/Wl/Shop/Product/Edit/ProductEdit.json', params, 'DELETE');
    }
    /** Returns a product. */
    productEditGet(params) {
        return this._client._request('/Wl/Shop/Product/Edit/ProductEdit.json', params, 'GET');
    }
    /** Creates or edits a product. */
    productEditPost(params) {
        return this._client._request('/Wl/Shop/Product/Edit/ProductEdit.json', params, 'POST');
    }
}
exports.WlShopProductEditNamespace = WlShopProductEditNamespace;
class WlShopProductOptionInventoryCountNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns information about product options. Works in two modes: review and search. In review mode, the method returns products with changed inventory quantities and notes. In search mode, the method returns one product and its options (the result of searching by product barcode). */
    inventoryCountGet(params) {
        return this._client._request('/Wl/Shop/Product/Option/Inventory/Count/InventoryCount.json', params, 'GET');
    }
    /** Saves changes of product inventory quantities and notes. */
    inventoryCountPost(params) {
        return this._client._request('/Wl/Shop/Product/Option/Inventory/Count/InventoryCount.json', params, 'POST');
    }
}
exports.WlShopProductOptionInventoryCountNamespace = WlShopProductOptionInventoryCountNamespace;
class WlShopProductOptionInventoryNamespace {
    constructor(_client) {
        this._client = _client;
        this.count = new WlShopProductOptionInventoryCountNamespace(this._client);
    }
}
exports.WlShopProductOptionInventoryNamespace = WlShopProductOptionInventoryNamespace;
class WlShopProductOptionNamespace {
    constructor(_client) {
        this._client = _client;
        this.inventory = new WlShopProductOptionInventoryNamespace(this._client);
    }
}
exports.WlShopProductOptionNamespace = WlShopProductOptionNamespace;
class WlShopProductNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlShopProductEditNamespace(this._client);
        this.option = new WlShopProductOptionNamespace(this._client);
    }
}
exports.WlShopProductNamespace = WlShopProductNamespace;
class WlShopNamespace {
    constructor(_client) {
        this._client = _client;
        this.supplier = new WlShopSupplierNamespace(this._client);
        this.category = new WlShopCategoryNamespace(this._client);
        this.product = new WlShopProductNamespace(this._client);
    }
}
exports.WlShopNamespace = WlShopNamespace;
class WlFamilyPayNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets data about who pays for a given user. */
    payGet(params) {
        return this._client._request('/Wl/Family/Pay/Pay.json', params, 'GET');
    }
    /** Sets that user {@link WlFamilyPayPayGetResponse.uid_payer} pays for user {@link WlFamilyPayNamespace#payGet}. */
    payPost(params) {
        return this._client._request('/Wl/Family/Pay/Pay.json', params, 'POST');
    }
}
exports.WlFamilyPayNamespace = WlFamilyPayNamespace;
class WlFamilyRelationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes family relation between 2 users. */
    relationDelete(params) {
        return this._client._request('/Wl/Family/Relation/Relation.json', params, 'DELETE');
    }
    /** Gets relative list. */
    relationGet(params) {
        return this._client._request('/Wl/Family/Relation/Relation.json', params, 'GET');
    }
    /** Adds to user {@link WlFamilyRelationNamespace#relationGet} relative {@link WlFamilyRelationNamespace#relationGet}. */
    relationPost(params) {
        return this._client._request('/Wl/Family/Relation/Relation.json', params, 'POST');
    }
    /** Deletes family relation between 2 users. */
    relation72Delete(params) {
        return this._client._request('/Wl/Family/Relation/Relation72.json', params, 'DELETE');
    }
    /** Gets relative list. */
    relation72Get(params) {
        return this._client._request('/Wl/Family/Relation/Relation72.json', params, 'GET');
    }
    /** Adds to user {@link WlFamilyRelationNamespace#relationGet} relative {@link WlFamilyRelationNamespace#relationGet}. */
    relation72Post(params) {
        return this._client._request('/Wl/Family/Relation/Relation72.json', params, 'POST');
    }
    /** Gets relationships list. */
    familyRelation(params) {
        return this._client._request('/Wl/Family/Relation/FamilyRelation.json', params, 'GET');
    }
}
exports.WlFamilyRelationNamespace = WlFamilyRelationNamespace;
class WlFamilyNamespace {
    constructor(_client) {
        this._client = _client;
        this.pay = new WlFamilyPayNamespace(this._client);
        this.relation = new WlFamilyRelationNamespace(this._client);
    }
}
exports.WlFamilyNamespace = WlFamilyNamespace;
class WlIntegrationSamlNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets status of the user in business for given list of identifiers. */
    samlUserDeactivation(params) {
        return this._client._request('/Wl/Integration/Saml/SamlUserDeactivation.json', params, 'POST');
    }
}
exports.WlIntegrationSamlNamespace = WlIntegrationSamlNamespace;
class WlIntegrationAutymateNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets the daily transaction data. */
    report(params) {
        return this._client._request('/Wl/Integration/Autymate/Report.json', params, 'GET');
    }
    /** Returns or changes the Autymate enrollment status for the specified business. Autymate specifically requested this method be a get. */
    autymateActivate(params) {
        return this._client._request('/Wl/Integration/Autymate/AutymateActivate.json', params, 'GET');
    }
}
exports.WlIntegrationAutymateNamespace = WlIntegrationAutymateNamespace;
class WlIntegrationCurvesNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns country, region, state, city and location lists of the franchisor. This method returns all the information from the parent `get()` and the Curves territory ID. */
    curvesFranchiseLocation(params) {
        return this._client._request('/Wl/Integration/Curves/CurvesFranchiseLocation.json', params, 'GET');
    }
}
exports.WlIntegrationCurvesNamespace = WlIntegrationCurvesNamespace;
class WlIntegrationDragonFlyNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if the user can physically access the location. */
    access(params) {
        return this._client._request('/Wl/Integration/DragonFly/Access.json', params, 'GET');
    }
}
exports.WlIntegrationDragonFlyNamespace = WlIntegrationDragonFlyNamespace;
class WlIntegrationGoHighLevelLocationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets the `GoHighLevel` connection of every location of the business. */
    locationList(params) {
        return this._client._request('/Wl/Integration/GoHighLevel/Location/LocationList.json', params, 'GET');
    }
}
exports.WlIntegrationGoHighLevelLocationNamespace = WlIntegrationGoHighLevelLocationNamespace;
class WlIntegrationGoHighLevelNamespace {
    constructor(_client) {
        this._client = _client;
        this.location = new WlIntegrationGoHighLevelLocationNamespace(this._client);
    }
}
exports.WlIntegrationGoHighLevelNamespace = WlIntegrationGoHighLevelNamespace;
class WlIntegrationNamespace {
    constructor(_client) {
        this._client = _client;
        this.saml = new WlIntegrationSamlNamespace(this._client);
        this.autymate = new WlIntegrationAutymateNamespace(this._client);
        this.curves = new WlIntegrationCurvesNamespace(this._client);
        this.dragonFly = new WlIntegrationDragonFlyNamespace(this._client);
        this.goHighLevel = new WlIntegrationGoHighLevelNamespace(this._client);
    }
}
exports.WlIntegrationNamespace = WlIntegrationNamespace;
class WlTaskManagerNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the settings of the table of the Task Manager of the signed-in staff member. */
    taskManagerOptionGet(params) {
        return this._client._request('/Wl/Task/Manager/TaskManagerOption.json', params, 'GET');
    }
    /** Saves the settings of the table of the Task Manager of the signed-in staff member. */
    taskManagerOptionPut(params) {
        return this._client._request('/Wl/Task/Manager/TaskManagerOption.json', params, 'PUT');
    }
    /** Returns one page of the tasks of the Task Manager. */
    taskManagerList(params) {
        return this._client._request('/Wl/Task/Manager/TaskManagerList.json', params, 'GET');
    }
    /** Removes the tasks that the staff member selected. */
    taskBulkDelete(params) {
        return this._client._request('/Wl/Task/Manager/TaskBulk.json', params, 'DELETE');
    }
    /** Sends the notification Task reminder to the staff of the selected tasks, now. */
    taskBulkPost(params) {
        return this._client._request('/Wl/Task/Manager/TaskBulk.json', params, 'POST');
    }
    /** Changes the tasks that the staff member selected. */
    taskBulkPut(params) {
        return this._client._request('/Wl/Task/Manager/TaskBulk.json', params, 'PUT');
    }
}
exports.WlTaskManagerNamespace = WlTaskManagerNamespace;
class WlTaskEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes task. */
    editDelete(params) {
        return this._client._request('/Wl/Task/Edit/Edit.json', params, 'DELETE');
    }
    /** Returns data for task edit form. */
    editGet(params) {
        return this._client._request('/Wl/Task/Edit/Edit.json', params, 'GET');
    }
    /** Adds or changes task. */
    editPost(params) {
        return this._client._request('/Wl/Task/Edit/Edit.json', params, 'POST');
    }
    /** Changes task status or assigns a client to the task. */
    editPut(params) {
        return this._client._request('/Wl/Task/Edit/Edit.json', params, 'PUT');
    }
}
exports.WlTaskEditNamespace = WlTaskEditNamespace;
class WlTaskRemindNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends the reminder of a task to its staff now. */
    taskRemind(params) {
        return this._client._request('/Wl/Task/Remind/TaskRemind.json', params, 'POST');
    }
}
exports.WlTaskRemindNamespace = WlTaskRemindNamespace;
class WlTaskStaffNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the staff roles and the staff members of the business, for the assignment of tasks. */
    taskStaffList(params) {
        return this._client._request('/Wl/Task/Staff/TaskStaffList.json', params, 'GET');
    }
}
exports.WlTaskStaffNamespace = WlTaskStaffNamespace;
class WlTaskNamespace {
    constructor(_client) {
        this._client = _client;
        this.manager = new WlTaskManagerNamespace(this._client);
        this.edit = new WlTaskEditNamespace(this._client);
        this.remind = new WlTaskRemindNamespace(this._client);
        this.staff = new WlTaskStaffNamespace(this._client);
    }
}
exports.WlTaskNamespace = WlTaskNamespace;
class WlMemberInfoNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns information about specified member. */
    info(params) {
        return this._client._request('/Wl/Member/Info/Info.json', params, 'GET');
    }
}
exports.WlMemberInfoNamespace = WlMemberInfoNamespace;
class WlMemberPurchaseNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns active clients holding at least one active Purchase Option from the specified list. */
    memberByPromotion(params) {
        return this._client._request('/Wl/Member/Purchase/MemberByPromotion.json', params, 'GET');
    }
}
exports.WlMemberPurchaseNamespace = WlMemberPurchaseNamespace;
class WlMemberProgressFieldEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns field data. */
    fieldGet(params) {
        return this._client._request('/Wl/Member/Progress/Field/Edit/Field.json', params, 'GET');
    }
    /** Saves field data. */
    fieldPost(params) {
        return this._client._request('/Wl/Member/Progress/Field/Edit/Field.json', params, 'POST');
    }
}
exports.WlMemberProgressFieldEditNamespace = WlMemberProgressFieldEditNamespace;
class WlMemberProgressFieldNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlMemberProgressFieldEditNamespace(this._client);
    }
    /** Returns the Progress Log measurements of the business. */
    fieldList(params) {
        return this._client._request('/Wl/Member/Progress/Field/FieldList.json', params, 'GET');
    }
    /** Changes states of field. */
    state(params) {
        return this._client._request('/Wl/Member/Progress/Field/State.json', params, 'PUT');
    }
}
exports.WlMemberProgressFieldNamespace = WlMemberProgressFieldNamespace;
class WlMemberProgressLogImageNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes progress image. */
    imageDelete(params) {
        return this._client._request('/Wl/Member/Progress/Log/Image/Image.json', params, 'DELETE');
    }
    /** Returns progress picture data. */
    imageGet(params) {
        return this._client._request('/Wl/Member/Progress/Log/Image/Image.json', params, 'GET');
    }
    /** Saves progress picture. */
    imagePost(params) {
        return this._client._request('/Wl/Member/Progress/Log/Image/Image.json', params, 'POST');
    }
}
exports.WlMemberProgressLogImageNamespace = WlMemberProgressLogImageNamespace;
class WlMemberProgressLogEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns progress log data. */
    logGet(params) {
        return this._client._request('/Wl/Member/Progress/Log/Edit/Log.json', params, 'GET');
    }
    /** Saves progress fields log. */
    logPost(params) {
        return this._client._request('/Wl/Member/Progress/Log/Edit/Log.json', params, 'POST');
    }
}
exports.WlMemberProgressLogEditNamespace = WlMemberProgressLogEditNamespace;
class WlMemberProgressLogCompareNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of dates where client logged his progress. */
    compare(params) {
        return this._client._request('/Wl/Member/Progress/Log/Compare/Compare.json', params, 'GET');
    }
}
exports.WlMemberProgressLogCompareNamespace = WlMemberProgressLogCompareNamespace;
class WlMemberProgressLogNamespace {
    constructor(_client) {
        this._client = _client;
        this.image = new WlMemberProgressLogImageNamespace(this._client);
        this.edit = new WlMemberProgressLogEditNamespace(this._client);
        this.compare = new WlMemberProgressLogCompareNamespace(this._client);
    }
    /** Verifies client's progress log data. */
    verify(params) {
        return this._client._request('/Wl/Member/Progress/Log/Verify.json', params, 'PUT');
    }
}
exports.WlMemberProgressLogNamespace = WlMemberProgressLogNamespace;
class WlMemberProgressConfigNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the Progress Log settings of a business. */
    configGet(params) {
        return this._client._request('/Wl/Member/Progress/Config/Config.json', params, 'GET');
    }
    /** Saves the Progress Log settings of a business. */
    configPost(params) {
        return this._client._request('/Wl/Member/Progress/Config/Config.json', params, 'POST');
    }
}
exports.WlMemberProgressConfigNamespace = WlMemberProgressConfigNamespace;
class WlMemberProgressGoalEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns progress goal log data. */
    goalGet(params) {
        return this._client._request('/Wl/Member/Progress/Goal/Edit/Goal.json', params, 'GET');
    }
    /** Saves progress goal fields log. */
    goalPost(params) {
        return this._client._request('/Wl/Member/Progress/Goal/Edit/Goal.json', params, 'POST');
    }
}
exports.WlMemberProgressGoalEditNamespace = WlMemberProgressGoalEditNamespace;
class WlMemberProgressGoalNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlMemberProgressGoalEditNamespace(this._client);
    }
}
exports.WlMemberProgressGoalNamespace = WlMemberProgressGoalNamespace;
class WlMemberProgressNamespace {
    constructor(_client) {
        this._client = _client;
        this.field = new WlMemberProgressFieldNamespace(this._client);
        this.log = new WlMemberProgressLogNamespace(this._client);
        this.config = new WlMemberProgressConfigNamespace(this._client);
        this.goal = new WlMemberProgressGoalNamespace(this._client);
    }
}
exports.WlMemberProgressNamespace = WlMemberProgressNamespace;
class WlMemberGroupEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns data for group edit form. */
    editGet(params) {
        return this._client._request('/Wl/Member/Group/Edit/Edit.json', params, 'GET');
    }
    /** Adds or changes a client group. */
    editPost(params) {
        return this._client._request('/Wl/Member/Group/Edit/Edit.json', params, 'POST');
    }
    /** Adds or edit client group Query. */
    editPut(params) {
        return this._client._request('/Wl/Member/Group/Edit/Edit.json', params, 'PUT');
    }
}
exports.WlMemberGroupEditNamespace = WlMemberGroupEditNamespace;
class WlMemberGroupUserNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes the user from the group. */
    userGroupDelete(params) {
        return this._client._request('/Wl/Member/Group/User/UserGroup.json', params, 'DELETE');
    }
    /** Gets information about all groups to which the specified user belongs. */
    userGroupGet(params) {
        return this._client._request('/Wl/Member/Group/User/UserGroup.json', params, 'GET');
    }
    /** Adds a user to a group. */
    userGroupPost(params) {
        return this._client._request('/Wl/Member/Group/User/UserGroup.json', params, 'POST');
    }
}
exports.WlMemberGroupUserNamespace = WlMemberGroupUserNamespace;
class WlMemberGroupGroupListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes groups. */
    listDelete(params) {
        return this._client._request('/Wl/Member/Group/GroupList/List.json', params, 'DELETE');
    }
    /** Returns all member groups list in the business if `$a_member_group_select` is empty, otherwise filters result according to `$a_member_group_select`. */
    listGet(params) {
        return this._client._request('/Wl/Member/Group/GroupList/List.json', params, 'GET');
    }
    /** Updates the order of groups in a list. */
    listPut(params) {
        return this._client._request('/Wl/Member/Group/GroupList/List.json', params, 'PUT');
    }
}
exports.WlMemberGroupGroupListNamespace = WlMemberGroupGroupListNamespace;
class WlMemberGroupNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlMemberGroupEditNamespace(this._client);
        this.user = new WlMemberGroupUserNamespace(this._client);
        this.groupList = new WlMemberGroupGroupListNamespace(this._client);
    }
}
exports.WlMemberGroupNamespace = WlMemberGroupNamespace;
class WlMemberNamespace {
    constructor(_client) {
        this._client = _client;
        this.info = new WlMemberInfoNamespace(this._client);
        this.purchase = new WlMemberPurchaseNamespace(this._client);
        this.progress = new WlMemberProgressNamespace(this._client);
        this.group = new WlMemberGroupNamespace(this._client);
    }
}
exports.WlMemberNamespace = WlMemberNamespace;
class WlCouponEditorNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the settings of a Gift Card. */
    couponEditorGet(params) {
        return this._client._request('/Wl/Coupon/Editor/CouponEditor.json', params, 'GET');
    }
    /** Creates or changes a Gift Card. */
    couponEditorPost(params) {
        return this._client._request('/Wl/Coupon/Editor/CouponEditor.json', params, 'POST');
    }
}
exports.WlCouponEditorNamespace = WlCouponEditorNamespace;
class WlCouponCouponListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets list of coupons. */
    list(params) {
        return this._client._request('/Wl/Coupon/CouponList/List.json', params, 'GET');
    }
}
exports.WlCouponCouponListNamespace = WlCouponCouponListNamespace;
class WlCouponNamespace {
    constructor(_client) {
        this._client = _client;
        this.editor = new WlCouponEditorNamespace(this._client);
        this.couponList = new WlCouponCouponListNamespace(this._client);
    }
}
exports.WlCouponNamespace = WlCouponNamespace;
class WlReceptionRosterDesignNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns configuration for the Attendance Kiosk. */
    receptionRosterDesign(params) {
        return this._client._request('/Wl/Reception/Roster/Design/ReceptionRosterDesign.json', params, 'GET');
    }
    /** Saves the settings of the Attendance Web App. */
    receptionRosterDesignEdit(params) {
        return this._client._request('/Wl/Reception/Roster/Design/ReceptionRosterDesignEdit.json', params, 'POST');
    }
}
exports.WlReceptionRosterDesignNamespace = WlReceptionRosterDesignNamespace;
class WlReceptionRosterNamespace {
    constructor(_client) {
        this._client = _client;
        this.design = new WlReceptionRosterDesignNamespace(this._client);
    }
    /** Marks the visit as not attended via the Attendance Kiosk. */
    attendanceListNotAttend(params) {
        return this._client._request('/Wl/Reception/Roster/AttendanceListNotAttend.json', params, 'POST');
    }
    /** Books a class for the client and marks the visit as attended via the Attendance Kiosk. */
    attendanceListAttend(params) {
        return this._client._request('/Wl/Reception/Roster/AttendanceListAttend.json', params, 'POST');
    }
    /** Books a class for the client via the Attendance Kiosk and returns whether the client was placed on the class list or waitlist. */
    attendanceListBook(params) {
        return this._client._request('/Wl/Reception/Roster/AttendanceListBook.json', params, 'POST');
    }
    /** Gets the secret string for Attendance Kiosk requests. */
    attendanceSecret(params) {
        return this._client._request('/Wl/Reception/Roster/AttendanceSecret.json', params, 'GET');
    }
}
exports.WlReceptionRosterNamespace = WlReceptionRosterNamespace;
class WlReceptionApplicationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the schedule and HTML for the Self Check-In Web App for the given user. */
    receptionScheduleGet(params) {
        return this._client._request('/Wl/Reception/Application/ReceptionSchedule.json', params, 'GET');
    }
    /** Performs check-in for the given user and returns the confirmation HTML and data. */
    receptionSchedulePost(params) {
        return this._client._request('/Wl/Reception/Application/ReceptionSchedule.json', params, 'POST');
    }
    /** Returns member information and notification items for the Self Check-In Web App. */
    memberInfo(params) {
        return this._client._request('/Wl/Reception/Application/MemberInfo.json', params, 'GET');
    }
    /** Performs authorization based on the given authorization value and business settings. */
    receptionAuthorize(params) {
        return this._client._request('/Wl/Reception/Application/ReceptionAuthorize.json', params, 'POST');
    }
}
exports.WlReceptionApplicationNamespace = WlReceptionApplicationNamespace;
class WlReceptionDesignEditorNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves the settings of the Self Check-In kiosk. */
    receptionDesignEditor(params) {
        return this._client._request('/Wl/Reception/Design/Editor/ReceptionDesignEditor.json', params, 'POST');
    }
}
exports.WlReceptionDesignEditorNamespace = WlReceptionDesignEditorNamespace;
class WlReceptionDesignNamespace {
    constructor(_client) {
        this._client = _client;
        this.editor = new WlReceptionDesignEditorNamespace(this._client);
    }
    /** Returns information about settings for Check In Web Application. */
    receptionDesign(params) {
        return this._client._request('/Wl/Reception/Design/ReceptionDesign.json', params, 'GET');
    }
}
exports.WlReceptionDesignNamespace = WlReceptionDesignNamespace;
class WlReceptionNamespace {
    constructor(_client) {
        this._client = _client;
        this.roster = new WlReceptionRosterNamespace(this._client);
        this.application = new WlReceptionApplicationNamespace(this._client);
        this.design = new WlReceptionDesignNamespace(this._client);
    }
}
exports.WlReceptionNamespace = WlReceptionNamespace;
class WlExplorerProgramNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets the settings and the sets of schedules of the programs of the locations. */
    programGroupList(params) {
        return this._client._request('/Wl/Explorer/Program/ProgramGroupList.json', params, 'GET');
    }
}
exports.WlExplorerProgramNamespace = WlExplorerProgramNamespace;
class WlExplorerCircleNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gives a `FitCircle` search of the signed-in member and its pod. */
    circleSearchGet(params) {
        return this._client._request('/Wl/Explorer/Circle/CircleSearch.json', params, 'GET');
    }
    /** Starts a `FitCircle` search of the signed-in member. */
    circleSearchPost(params) {
        return this._client._request('/Wl/Explorer/Circle/CircleSearch.json', params, 'POST');
    }
}
exports.WlExplorerCircleNamespace = WlExplorerCircleNamespace;
class WlExplorerReservationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves the reservations that the client made through Explorer. */
    reservationList(params) {
        return this._client._request('/Wl/Explorer/Reservation/ReservationList.json', params, 'GET');
    }
}
exports.WlExplorerReservationNamespace = WlExplorerReservationNamespace;
class WlExplorerNamespace {
    constructor(_client) {
        this._client = _client;
        this.program = new WlExplorerProgramNamespace(this._client);
        this.circle = new WlExplorerCircleNamespace(this._client);
        this.reservation = new WlExplorerReservationNamespace(this._client);
    }
}
exports.WlExplorerNamespace = WlExplorerNamespace;
class WlPassportLoginEnterNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends an OTP code to the user's email or phone number to initiate authorization. */
    passportOtpGet(params) {
        return this._client._request('/Wl/Passport/Login/Enter/PassportOtp.json', params, 'GET');
    }
    /** Verifies the submitted OTP code and establishes an authorized session for the user. */
    passportOtpPost(params) {
        return this._client._request('/Wl/Passport/Login/Enter/PassportOtp.json', params, 'POST');
    }
}
exports.WlPassportLoginEnterNamespace = WlPassportLoginEnterNamespace;
class WlPassportLoginRegisterNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends an OTP code to the user's email or phone number to initiate authorization. */
    registerOtpGet(params) {
        return this._client._request('/Wl/Passport/Login/Register/RegisterOtp.json', params, 'GET');
    }
    /** Verifies the submitted OTP code and establishes an authorized session for the user. */
    registerOtpPost(params) {
        return this._client._request('/Wl/Passport/Login/Register/RegisterOtp.json', params, 'POST');
    }
    /** Gets the public key material for OTP registration JWT verification. */
    registerOtpJwtPublicKey(params) {
        return this._client._request('/Wl/Passport/Login/Register/RegisterOtpJwtPublicKey.json', params, 'GET');
    }
}
exports.WlPassportLoginRegisterNamespace = WlPassportLoginRegisterNamespace;
class WlPassportLoginNamespace {
    constructor(_client) {
        this._client = _client;
        this.enter = new WlPassportLoginEnterNamespace(this._client);
        this.register = new WlPassportLoginRegisterNamespace(this._client);
    }
    /** Returns the current user's login information and password reset URL for the specified business. */
    info(params) {
        return this._client._request('/Wl/Passport/Login/Info.json', params, 'GET');
    }
}
exports.WlPassportLoginNamespace = WlPassportLoginNamespace;
class WlPassportNamespace {
    constructor(_client) {
        this._client = _client;
        this.login = new WlPassportLoginNamespace(this._client);
    }
}
exports.WlPassportNamespace = WlPassportNamespace;
class WlAiAgentLinkNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends an AI agent link action email (booking or purchase) to the specified user. */
    sendMail(params) {
        return this._client._request('/Wl/AiAgent/Link/SendMail.json', params, 'POST');
    }
}
exports.WlAiAgentLinkNamespace = WlAiAgentLinkNamespace;
class WlAiAgentPhoneNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Sends the "Phone Agent Call Received" staff notification to every active staff member of the business who has the {@link WlPrivilegePrivilegeSid} permission. */
    callReceived(params) {
        return this._client._request('/Wl/AiAgent/Phone/CallReceived.json', params, 'POST');
    }
}
exports.WlAiAgentPhoneNamespace = WlAiAgentPhoneNamespace;
class WlAiAgentAlertNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Fires an in-app alert for the specified event. */
    alert(params) {
        return this._client._request('/Wl/AiAgent/Alert/Alert.json', params, 'POST');
    }
}
exports.WlAiAgentAlertNamespace = WlAiAgentAlertNamespace;
class WlAiAgentNamespace {
    constructor(_client) {
        this._client = _client;
        this.link = new WlAiAgentLinkNamespace(this._client);
        this.phone = new WlAiAgentPhoneNamespace(this._client);
        this.alert = new WlAiAgentAlertNamespace(this._client);
    }
}
exports.WlAiAgentNamespace = WlAiAgentNamespace;
class WlBillingCodeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes a custom billing code from the central list of the business. */
    billingCodeDelete(params) {
        return this._client._request('/Wl/Billing/Code/BillingCode.json', params, 'DELETE');
    }
    /** Returns a single custom billing code of the business. */
    billingCodeGet(params) {
        return this._client._request('/Wl/Billing/Code/BillingCode.json', params, 'GET');
    }
    /** Edits the value and the description of a custom billing code of the business. */
    billingCodePost(params) {
        return this._client._request('/Wl/Billing/Code/BillingCode.json', params, 'POST');
    }
    /** Adds a custom billing code to the central list of the business. */
    billingCodePut(params) {
        return this._client._request('/Wl/Billing/Code/BillingCode.json', params, 'PUT');
    }
    /** Gets the billing code list of the business. */
    billingCodeList(params) {
        return this._client._request('/Wl/Billing/Code/BillingCodeList.json', params, 'GET');
    }
}
exports.WlBillingCodeNamespace = WlBillingCodeNamespace;
class WlBillingBulkNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Cancels a scheduled bulk billing so that it is never billed. */
    bulkBillingDelete(params) {
        return this._client._request('/Wl/Billing/Bulk/BulkBilling.json', params, 'DELETE');
    }
    /** Schedules the bulk billing. */
    bulkBillingPost(params) {
        return this._client._request('/Wl/Billing/Bulk/BulkBilling.json', params, 'POST');
    }
    /** Reschedules a previously scheduled bulk billing to a new date and time. */
    bulkBillingPut(params) {
        return this._client._request('/Wl/Billing/Bulk/BulkBilling.json', params, 'PUT');
    }
    /** Gets the list of promotions and products available at the location. */
    purchaseItemListGet(params) {
        return this._client._request('/Wl/Billing/Bulk/PurchaseItemList.json', params, 'GET');
    }
    /** Prepares the bulk billing review: the per-client totals and the list of clients that will be billed. */
    purchaseItemListPost(params) {
        return this._client._request('/Wl/Billing/Bulk/PurchaseItemList.json', params, 'POST');
    }
    /** Removes the client from the batch so that they are not billed. */
    bulkBillingUser(params) {
        return this._client._request('/Wl/Billing/Bulk/BulkBillingUser.json', params, 'DELETE');
    }
}
exports.WlBillingBulkNamespace = WlBillingBulkNamespace;
class WlBillingNamespace {
    constructor(_client) {
        this._client = _client;
        this.code = new WlBillingCodeNamespace(this._client);
        this.bulk = new WlBillingBulkNamespace(this._client);
    }
}
exports.WlBillingNamespace = WlBillingNamespace;
class WlDiscountCodeEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information about discount. */
    discountCodeEditGet(params) {
        return this._client._request('/Wl/Discount/Code/Edit/DiscountCodeEdit.json', params, 'GET');
    }
    /** Saves information about discount code or create new. */
    discountCodeEditPost(params) {
        return this._client._request('/Wl/Discount/Code/Edit/DiscountCodeEdit.json', params, 'POST');
    }
    /** Duplicates an existing discount code. */
    discountCodeEditPut(params) {
        return this._client._request('/Wl/Discount/Code/Edit/DiscountCodeEdit.json', params, 'PUT');
    }
}
exports.WlDiscountCodeEditNamespace = WlDiscountCodeEditNamespace;
class WlDiscountCodeNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlDiscountCodeEditNamespace(this._client);
    }
    /** Returns discount codes of the specified business. */
    discountCode(params) {
        return this._client._request('/Wl/Discount/Code/DiscountCode.json', params, 'GET');
    }
}
exports.WlDiscountCodeNamespace = WlDiscountCodeNamespace;
class WlDiscountNamespace {
    constructor(_client) {
        this._client = _client;
        this.code = new WlDiscountCodeNamespace(this._client);
    }
}
exports.WlDiscountNamespace = WlDiscountNamespace;
class WlFacebookLoginNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Performs Facebook authorization within the context of the specified business. */
    facebookLogin(params) {
        return this._client._request('/Wl/Facebook/Login/FacebookLogin.json', params, 'POST');
    }
}
exports.WlFacebookLoginNamespace = WlFacebookLoginNamespace;
class WlFacebookNamespace {
    constructor(_client) {
        this._client = _client;
        this.login = new WlFacebookLoginNamespace(this._client);
    }
}
exports.WlFacebookNamespace = WlFacebookNamespace;
class WlGymVisitNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Records a gym visit for the specified client at the given date and time. */
    visitAdd(params) {
        return this._client._request('/Wl/Gym/Visit/VisitAdd.json', params, 'POST');
    }
}
exports.WlGymVisitNamespace = WlGymVisitNamespace;
class WlGymNamespace {
    constructor(_client) {
        this._client = _client;
        this.visit = new WlGymVisitNamespace(this._client);
    }
}
exports.WlGymNamespace = WlGymNamespace;
class WlInsuranceCatalogNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns a list of active insurance programs for the specified promotion. */
    programList(params) {
        return this._client._request('/Wl/Insurance/Catalog/ProgramList.json', params, 'GET');
    }
}
exports.WlInsuranceCatalogNamespace = WlInsuranceCatalogNamespace;
class WlInsuranceEnrollmentFieldNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the list of required partner fields for the specified wellness program. */
    enrollmentFieldListGet(params) {
        return this._client._request('/Wl/Insurance/Enrollment/Field/EnrollmentFieldList.json', params, 'GET');
    }
    /** Validates the list of fields filled in by the user for enrollment. */
    enrollmentFieldListPost(params) {
        return this._client._request('/Wl/Insurance/Enrollment/Field/EnrollmentFieldList.json', params, 'POST');
    }
}
exports.WlInsuranceEnrollmentFieldNamespace = WlInsuranceEnrollmentFieldNamespace;
class WlInsuranceEnrollmentNamespace {
    constructor(_client) {
        this._client = _client;
        this.field = new WlInsuranceEnrollmentFieldNamespace(this._client);
    }
}
exports.WlInsuranceEnrollmentNamespace = WlInsuranceEnrollmentNamespace;
class WlInsuranceNamespace {
    constructor(_client) {
        this._client = _client;
        this.catalog = new WlInsuranceCatalogNamespace(this._client);
        this.enrollment = new WlInsuranceEnrollmentNamespace(this._client);
    }
}
exports.WlInsuranceNamespace = WlInsuranceNamespace;
class WlMicrosoftLoginNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes the association between a website client and a Microsoft account. */
    microsoftLoginDelete(params) {
        return this._client._request('/Wl/Microsoft/Login/MicrosoftLogin.json', params, 'DELETE');
    }
    /** Collects data for the Microsoft login button. */
    microsoftLoginGet(params) {
        return this._client._request('/Wl/Microsoft/Login/MicrosoftLogin.json', params, 'GET');
    }
    /** Authenticates a user via Microsoft OAuth for the specified business. */
    microsoftLoginPost(params) {
        return this._client._request('/Wl/Microsoft/Login/MicrosoftLogin.json', params, 'POST');
    }
}
exports.WlMicrosoftLoginNamespace = WlMicrosoftLoginNamespace;
class WlMicrosoftNamespace {
    constructor(_client) {
        this._client = _client;
        this.login = new WlMicrosoftLoginNamespace(this._client);
    }
}
exports.WlMicrosoftNamespace = WlMicrosoftNamespace;
class WlResourceEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Removes the asset. */
    resourceEditDelete(params) {
        return this._client._request('/Wl/Resource/Edit/ResourceEdit.json', params, 'DELETE');
    }
    /** Returns the settings of the asset. */
    resourceEditGet(params) {
        return this._client._request('/Wl/Resource/Edit/ResourceEdit.json', params, 'GET');
    }
    /** Creates or edits the asset. */
    resourceEditPost(params) {
        return this._client._request('/Wl/Resource/Edit/ResourceEdit.json', params, 'POST');
    }
}
exports.WlResourceEditNamespace = WlResourceEditNamespace;
class WlResourceChangeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Changes an asset occupied by specified visit. */
    change(params) {
        return this._client._request('/Wl/Resource/Change/Change.json', params, 'PUT');
    }
}
exports.WlResourceChangeNamespace = WlResourceChangeNamespace;
class WlResourceTypeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of resource types in the business. */
    resourceTypeList(params) {
        return this._client._request('/Wl/Resource/Type/ResourceTypeList.json', params, 'GET');
    }
}
exports.WlResourceTypeNamespace = WlResourceTypeNamespace;
class WlResourceLayoutShapeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes a custom shape. */
    layoutShapeDelete(params) {
        return this._client._request('/Wl/Resource/Layout/Shape/LayoutShape.json', params, 'DELETE');
    }
    /** Creates a custom shape. */
    layoutShapePost(params) {
        return this._client._request('/Wl/Resource/Layout/Shape/LayoutShape.json', params, 'POST');
    }
    /** Changes a custom shape. */
    layoutShapePut(params) {
        return this._client._request('/Wl/Resource/Layout/Shape/LayoutShape.json', params, 'PUT');
    }
}
exports.WlResourceLayoutShapeNamespace = WlResourceLayoutShapeNamespace;
class WlResourceLayoutNamespace {
    constructor(_client) {
        this._client = _client;
        this.shape = new WlResourceLayoutShapeNamespace(this._client);
    }
    /** Deletes an asset layout. */
    layoutDelete(params) {
        return this._client._request('/Wl/Resource/Layout/Layout.json', params, 'DELETE');
    }
    /** Returns information about the specified asset layout, including assets and custom shapes. */
    layoutGet(params) {
        return this._client._request('/Wl/Resource/Layout/Layout.json', params, 'GET');
    }
    /** Creates or changes an asset layout. */
    layoutPost(params) {
        return this._client._request('/Wl/Resource/Layout/Layout.json', params, 'POST');
    }
}
exports.WlResourceLayoutNamespace = WlResourceLayoutNamespace;
class WlResourceResourceListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns assets list in the business. */
    list(params) {
        return this._client._request('/Wl/Resource/ResourceList/List.json', params, 'GET');
    }
}
exports.WlResourceResourceListNamespace = WlResourceResourceListNamespace;
class WlResourceScheduleEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes the period of the asset. */
    editDelete(params) {
        return this._client._request('/Wl/Resource/Schedule/Edit/Edit.json', params, 'DELETE');
    }
    /** Edits the period of the asset. */
    editPut(params) {
        return this._client._request('/Wl/Resource/Schedule/Edit/Edit.json', params, 'PUT');
    }
}
exports.WlResourceScheduleEditNamespace = WlResourceScheduleEditNamespace;
class WlResourceScheduleAddNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves new time interval. */
    add(params) {
        return this._client._request('/Wl/Resource/Schedule/Add/Add.json', params, 'POST');
    }
}
exports.WlResourceScheduleAddNamespace = WlResourceScheduleAddNamespace;
class WlResourceScheduleNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlResourceScheduleEditNamespace(this._client);
        this.add = new WlResourceScheduleAddNamespace(this._client);
    }
}
exports.WlResourceScheduleNamespace = WlResourceScheduleNamespace;
class WlResourceNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new WlResourceEditNamespace(this._client);
        this.change = new WlResourceChangeNamespace(this._client);
        this.type = new WlResourceTypeNamespace(this._client);
        this.layout = new WlResourceLayoutNamespace(this._client);
        this.resourceList = new WlResourceResourceListNamespace(this._client);
        this.schedule = new WlResourceScheduleNamespace(this._client);
    }
}
exports.WlResourceNamespace = WlResourceNamespace;
class WlRewardPrizeNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes one prize, or turns off a type of the prizes. */
    prizeWriteDelete(params) {
        return this._client._request('/Wl/Reward/Prize/PrizeWrite.json', params, 'DELETE');
    }
    /** Lists the redeemable prizes of the business. */
    prizeWriteGet(params) {
        return this._client._request('/Wl/Reward/Prize/PrizeWrite.json', params, 'GET');
    }
    /** Adds a redeemable prize, or changes one. */
    prizeWritePost(params) {
        return this._client._request('/Wl/Reward/Prize/PrizeWrite.json', params, 'POST');
    }
    /** Retrieves information about redeemable prize item. */
    elementGet(params) {
        return this._client._request('/Wl/Reward/Prize/Element.json', params, 'GET');
    }
    /** Redeems selected prize. */
    elementPost(params) {
        return this._client._request('/Wl/Reward/Prize/Element.json', params, 'POST');
    }
    /** Retrieves a list of redeemable prizes. */
    prize(params) {
        return this._client._request('/Wl/Reward/Prize/Prize.json', params, 'GET');
    }
}
exports.WlRewardPrizeNamespace = WlRewardPrizeNamespace;
class WlRewardActionActionListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves the reward rules of the business with their settings. */
    actionList(params) {
        return this._client._request('/Wl/Reward/Action/ActionList/ActionList.json', params, 'GET');
    }
}
exports.WlRewardActionActionListNamespace = WlRewardActionActionListNamespace;
class WlRewardActionCategoryListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves all reward action categories for business specified in {@link WlRewardActionCategoryListNamespace#categoryList}. */
    categoryList(params) {
        return this._client._request('/Wl/Reward/Action/CategoryList/CategoryList.json', params, 'GET');
    }
}
exports.WlRewardActionCategoryListNamespace = WlRewardActionCategoryListNamespace;
class WlRewardActionNamespace {
    constructor(_client) {
        this._client = _client;
        this.actionList = new WlRewardActionActionListNamespace(this._client);
        this.categoryList = new WlRewardActionCategoryListNamespace(this._client);
    }
    /** Deletes one rule of the points, or turns off a type of the rules. */
    actionWriteDelete(params) {
        return this._client._request('/Wl/Reward/Action/ActionWrite.json', params, 'DELETE');
    }
    /** Updates configuration fields for the specified reward action. */
    actionWritePost(params) {
        return this._client._request('/Wl/Reward/Action/ActionWrite.json', params, 'POST');
    }
    /** Turns on a type of the rules of the points in the business. */
    actionWritePut(params) {
        return this._client._request('/Wl/Reward/Action/ActionWrite.json', params, 'PUT');
    }
    /** Retrieves a list of available reward actions. */
    action(params) {
        return this._client._request('/Wl/Reward/Action/Action.json', params, 'GET');
    }
    /** Retrieves information about reward actions. */
    actionType(params) {
        return this._client._request('/Wl/Reward/Action/ActionType.json', params, 'GET');
    }
    /** Retrieves information about reward action item. */
    elementGet(params) {
        return this._client._request('/Wl/Reward/Action/Element.json', params, 'GET');
    }
    /** Requests points earning. */
    elementPost(params) {
        return this._client._request('/Wl/Reward/Action/Element.json', params, 'POST');
    }
}
exports.WlRewardActionNamespace = WlRewardActionNamespace;
class WlRewardBoardBoardListNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves all reward boards for business specified in {@link WlRewardBoardBoardListNamespace#list}. */
    list(params) {
        return this._client._request('/Wl/Reward/Board/BoardList/List.json', params, 'GET');
    }
}
exports.WlRewardBoardBoardListNamespace = WlRewardBoardBoardListNamespace;
class WlRewardBoardNamespace {
    constructor(_client) {
        this._client = _client;
        this.boardList = new WlRewardBoardBoardListNamespace(this._client);
    }
    /** Removes a custom leaderboard. */
    boardWriteDelete(params) {
        return this._client._request('/Wl/Reward/Board/BoardWrite.json', params, 'DELETE');
    }
    /** Creates a custom leaderboard, or changes an existing one. */
    boardWritePost(params) {
        return this._client._request('/Wl/Reward/Board/BoardWrite.json', params, 'POST');
    }
    /** Retrieves information about reward board item. */
    element(params) {
        return this._client._request('/Wl/Reward/Board/Element.json', params, 'GET');
    }
    /** Retrieves a list of reward board items to show. */
    list(params) {
        return this._client._request('/Wl/Reward/Board/List.json', params, 'GET');
    }
}
exports.WlRewardBoardNamespace = WlRewardBoardNamespace;
class WlRewardScoreCurrentNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about current score in wellnessliving points. */
    current(params) {
        return this._client._request('/Wl/Reward/Score/Current/Current.json', params, 'GET');
    }
}
exports.WlRewardScoreCurrentNamespace = WlRewardScoreCurrentNamespace;
class WlRewardScoreNamespace {
    constructor(_client) {
        this._client = _client;
        this.current = new WlRewardScoreCurrentNamespace(this._client);
    }
    /** Returns the total reward points for the specified activity list or user. */
    scoreGet(params) {
        return this._client._request('/Wl/Reward/Score/Score.json', params, 'GET');
    }
    /** Gives user reward points for sharing of certain activity into Facebook. */
    scorePost(params) {
        return this._client._request('/Wl/Reward/Score/Score.json', params, 'POST');
    }
    /** Manually adjusts the reward points balance for the specified user. */
    scorePut(params) {
        return this._client._request('/Wl/Reward/Score/Score.json', params, 'PUT');
    }
}
exports.WlRewardScoreNamespace = WlRewardScoreNamespace;
class WlRewardNamespace {
    constructor(_client) {
        this._client = _client;
        this.prize = new WlRewardPrizeNamespace(this._client);
        this.action = new WlRewardActionNamespace(this._client);
        this.board = new WlRewardBoardNamespace(this._client);
        this.score = new WlRewardScoreNamespace(this._client);
    }
}
exports.WlRewardNamespace = WlRewardNamespace;
class WlSearchTagNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns list of search tags. This is public information and method does not require any level of privileges. */
    searchTagList(params) {
        return this._client._request('/Wl/Search/Tag/SearchTagList.json', params, 'GET');
    }
}
exports.WlSearchTagNamespace = WlSearchTagNamespace;
class WlSearchNamespace {
    constructor(_client) {
        this._client = _client;
        this.tag = new WlSearchTagNamespace(this._client);
    }
}
exports.WlSearchNamespace = WlSearchNamespace;
class WlSocialShareNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves the share post data and returns the secret key for the shared object. */
    socialShare(params) {
        return this._client._request('/Wl/Social/Share/SocialShare.json', params, 'POST');
    }
}
exports.WlSocialShareNamespace = WlSocialShareNamespace;
class WlSocialNamespace {
    constructor(_client) {
        this._client = _client;
        this.share = new WlSocialShareNamespace(this._client);
    }
}
exports.WlSocialNamespace = WlSocialNamespace;
class WlWidgetAnalyticsNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Accepts a Widget analytics event. */
    widgetAnalyticsEvent(params) {
        return this._client._request('/Wl/Widget/Analytics/WidgetAnalyticsEvent.json', params, 'POST');
    }
}
exports.WlWidgetAnalyticsNamespace = WlWidgetAnalyticsNamespace;
class WlWidgetNamespace {
    constructor(_client) {
        this._client = _client;
        this.analytics = new WlWidgetAnalyticsNamespace(this._client);
    }
}
exports.WlWidgetNamespace = WlWidgetNamespace;
class WlContactMemberHistoryNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Lists the messages that the business sent to the client in the period. */
    messageList(params) {
        return this._client._request('/Wl/Contact/Member/History/MessageList.json', params, 'GET');
    }
}
exports.WlContactMemberHistoryNamespace = WlContactMemberHistoryNamespace;
class WlContactMemberNamespace {
    constructor(_client) {
        this._client = _client;
        this.history = new WlContactMemberHistoryNamespace(this._client);
    }
}
exports.WlContactMemberNamespace = WlContactMemberNamespace;
class WlContactNamespace {
    constructor(_client) {
        this._client = _client;
        this.member = new WlContactMemberNamespace(this._client);
    }
}
exports.WlContactNamespace = WlContactNamespace;
class WlPageBackendFeatureNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Get all features with statuses enabled or disabled. */
    feature(params) {
        return this._client._request('/Wl/Page/Backend/Feature/Feature.json', params, 'GET');
    }
}
exports.WlPageBackendFeatureNamespace = WlPageBackendFeatureNamespace;
class WlPageBackendNamespace {
    constructor(_client) {
        this._client = _client;
        this.feature = new WlPageBackendFeatureNamespace(this._client);
    }
}
exports.WlPageBackendNamespace = WlPageBackendNamespace;
class WlPageNamespace {
    constructor(_client) {
        this._client = _client;
        this.backend = new WlPageBackendNamespace(this._client);
    }
}
exports.WlPageNamespace = WlPageNamespace;
class WlAchieveEligibilityApiNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Answers whether the offer may be shown. */
    eligibility(params) {
        return this._client._request('/Wl/Achieve/Eligibility/Api/Eligibility.json', params, 'GET');
    }
    /** Records the action. */
    exposure(params) {
        return this._client._request('/Wl/Achieve/Eligibility/Api/Exposure.json', params, 'POST');
    }
}
exports.WlAchieveEligibilityApiNamespace = WlAchieveEligibilityApiNamespace;
class WlAchieveEligibilityNamespace {
    constructor(_client) {
        this._client = _client;
        this.api = new WlAchieveEligibilityApiNamespace(this._client);
    }
}
exports.WlAchieveEligibilityNamespace = WlAchieveEligibilityNamespace;
class WlAchieveNamespace {
    constructor(_client) {
        this._client = _client;
        this.eligibility = new WlAchieveEligibilityNamespace(this._client);
    }
}
exports.WlAchieveNamespace = WlAchieveNamespace;
class WlDoorAccessBrivoInvitationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the redemption status of the Brivo mobile pass invitation. */
    brivoUserInvitationGet(params) {
        return this._client._request('/Wl/DoorAccess/Brivo/Invitation/BrivoUserInvitation.json', params, 'GET');
    }
    /** Sends a Brivo mobile pass invitation to a client. */
    brivoUserInvitationPost(params) {
        return this._client._request('/Wl/DoorAccess/Brivo/Invitation/BrivoUserInvitation.json', params, 'POST');
    }
}
exports.WlDoorAccessBrivoInvitationNamespace = WlDoorAccessBrivoInvitationNamespace;
class WlDoorAccessBrivoNamespace {
    constructor(_client) {
        this._client = _client;
        this.invitation = new WlDoorAccessBrivoInvitationNamespace(this._client);
    }
}
exports.WlDoorAccessBrivoNamespace = WlDoorAccessBrivoNamespace;
class WlDoorAccessNamespace {
    constructor(_client) {
        this._client = _client;
        this.brivo = new WlDoorAccessBrivoNamespace(this._client);
    }
}
exports.WlDoorAccessNamespace = WlDoorAccessNamespace;
class WlNamespace {
    constructor(_client) {
        this._client = _client;
        this.classes = new WlClassesNamespace(this._client);
        this.schedule = new WlScheduleNamespace(this._client);
        this.login = new WlLoginNamespace(this._client);
        this.ticket = new WlTicketNamespace(this._client);
        this.tuition = new WlTuitionNamespace(this._client);
        this.mail = new WlMailNamespace(this._client);
        this.promotion = new WlPromotionNamespace(this._client);
        this.sms = new WlSmsNamespace(this._client);
        this.profile = new WlProfileNamespace(this._client);
        this.report = new WlReportNamespace(this._client);
        this.business = new WlBusinessNamespace(this._client);
        this.visit = new WlVisitNamespace(this._client);
        this.video = new WlVideoNamespace(this._client);
        this.review = new WlReviewNamespace(this._client);
        this.staff = new WlStaffNamespace(this._client);
        this.virtual = new WlVirtualNamespace(this._client);
        this.holiday = new WlHolidayNamespace(this._client);
        this.session = new WlSessionNamespace(this._client);
        this.quiz = new WlQuizNamespace(this._client);
        this.alert = new WlAlertNamespace(this._client);
        this.announcement = new WlAnnouncementNamespace(this._client);
        this.skin = new WlSkinNamespace(this._client);
        this.collector = new WlCollectorNamespace(this._client);
        this.currency = new WlCurrencyNamespace(this._client);
        this.drive = new WlDriveNamespace(this._client);
        this.event = new WlEventNamespace(this._client);
        this.feedback = new WlFeedbackNamespace(this._client);
        this.fitbuilder = new WlFitbuilderNamespace(this._client);
        this.lead = new WlLeadNamespace(this._client);
        this.location = new WlLocationNamespace(this._client);
        this.rank = new WlRankNamespace(this._client);
        this.tag = new WlTagNamespace(this._client);
        this.tax = new WlTaxNamespace(this._client);
        this.zoom = new WlZoomNamespace(this._client);
        this.pay = new WlPayNamespace(this._client);
        this.hardware = new WlHardwareNamespace(this._client);
        this.book = new WlBookNamespace(this._client);
        this.service = new WlServiceNamespace(this._client);
        this.catalog = new WlCatalogNamespace(this._client);
        this.purchase = new WlPurchaseNamespace(this._client);
        this.notification = new WlNotificationNamespace(this._client);
        this.google = new WlGoogleNamespace(this._client);
        this.log = new WlLogNamespace(this._client);
        this.appointment = new WlAppointmentNamespace(this._client);
        this.user = new WlUserNamespace(this._client);
        this.calendar = new WlCalendarNamespace(this._client);
        this.shop = new WlShopNamespace(this._client);
        this.family = new WlFamilyNamespace(this._client);
        this.integration = new WlIntegrationNamespace(this._client);
        this.task = new WlTaskNamespace(this._client);
        this.member = new WlMemberNamespace(this._client);
        this.coupon = new WlCouponNamespace(this._client);
        this.reception = new WlReceptionNamespace(this._client);
        this.explorer = new WlExplorerNamespace(this._client);
        this.passport = new WlPassportNamespace(this._client);
        this.aiAgent = new WlAiAgentNamespace(this._client);
        this.billing = new WlBillingNamespace(this._client);
        this.discount = new WlDiscountNamespace(this._client);
        this.facebook = new WlFacebookNamespace(this._client);
        this.gym = new WlGymNamespace(this._client);
        this.insurance = new WlInsuranceNamespace(this._client);
        this.microsoft = new WlMicrosoftNamespace(this._client);
        this.resource = new WlResourceNamespace(this._client);
        this.reward = new WlRewardNamespace(this._client);
        this.search = new WlSearchNamespace(this._client);
        this.social = new WlSocialNamespace(this._client);
        this.widget = new WlWidgetNamespace(this._client);
        this.contact = new WlContactNamespace(this._client);
        this.page = new WlPageNamespace(this._client);
        this.achieve = new WlAchieveNamespace(this._client);
        this.doorAccess = new WlDoorAccessNamespace(this._client);
    }
}
exports.WlNamespace = WlNamespace;
class CorePushNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Adds new device ID for push notifications. */
    push(params) {
        return this._client._request('/Core/Push/Push.json', params, 'POST');
    }
}
exports.CorePushNamespace = CorePushNamespace;
class CoreRequestApiApplicationCredentialNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes the specified credential for the application. */
    credentialDelete(params) {
        return this._client._request('/Core/Request/Api/Application/Credential/Credential.json', params, 'DELETE');
    }
    /** Returns the credential data for the application. */
    credentialGet(params) {
        return this._client._request('/Core/Request/Api/Application/Credential/Credential.json', params, 'GET');
    }
    /** Saves the credential for the application. */
    credentialPut(params) {
        return this._client._request('/Core/Request/Api/Application/Credential/Credential.json', params, 'PUT');
    }
}
exports.CoreRequestApiApplicationCredentialNamespace = CoreRequestApiApplicationCredentialNamespace;
class CoreRequestApiApplicationNamespace {
    constructor(_client) {
        this._client = _client;
        this.credential = new CoreRequestApiApplicationCredentialNamespace(this._client);
    }
    /** Restricts access to API for all sites, which are given in the list. */
    originDelete(params) {
        return this._client._request('/Core/Request/Api/Application/Origin.json', params, 'DELETE');
    }
    /** Gets list of all sites, where usage of the API is allowed for the current application. */
    originGet(params) {
        return this._client._request('/Core/Request/Api/Application/Origin.json', params, 'GET');
    }
    /** Allows access to API for all sites, which are given in the list. */
    originPut(params) {
        return this._client._request('/Core/Request/Api/Application/Origin.json', params, 'PUT');
    }
}
exports.CoreRequestApiApplicationNamespace = CoreRequestApiApplicationNamespace;
class CoreRequestApiNamespace {
    constructor(_client) {
        this._client = _client;
        this.application = new CoreRequestApiApplicationNamespace(this._client);
    }
    /** Gets a secret key for signing. */
    keySecret(params) {
        return this._client._request('/Core/Request/Api/KeySecret.json', params, 'GET');
    }
}
exports.CoreRequestApiNamespace = CoreRequestApiNamespace;
class CoreRequestTokenNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets new pin code. */
    tokenPin(params) {
        return this._client._request('/Core/Request/Token/TokenPin.json', params, 'GET');
    }
}
exports.CoreRequestTokenNamespace = CoreRequestTokenNamespace;
class CoreRequestNamespace {
    constructor(_client) {
        this._client = _client;
        this.api = new CoreRequestApiNamespace(this._client);
        this.token = new CoreRequestTokenNamespace(this._client);
    }
    /** Returns the example result for debugging. */
    example(params) {
        return this._client._request('/Core/Request/Example.json', params, 'GET');
    }
}
exports.CoreRequestNamespace = CoreRequestNamespace;
class CoreDebugNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Logs new error occurred in browser. */
    error(params) {
        return this._client._request('/Core/Debug/Error.json', params, 'POST');
    }
}
exports.CoreDebugNamespace = CoreDebugNamespace;
class CoreSidNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the list of all items for the given Sid class. */
    coreSid(params) {
        return this._client._request('/Core/Sid/CoreSid.json', params, 'GET');
    }
}
exports.CoreSidNamespace = CoreSidNamespace;
class CoreGeoRegionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Retrieves information about countries and regions. */
    region(params) {
        return this._client._request('/Core/Geo/Region/Region.json', params, 'GET');
    }
}
exports.CoreGeoRegionNamespace = CoreGeoRegionNamespace;
class CoreGeoNamespace {
    constructor(_client) {
        this._client = _client;
        this.region = new CoreGeoRegionNamespace(this._client);
    }
    /** Returns a list of cities to show in combobox list. */
    combobox(params) {
        return this._client._request('/Core/Geo/Combobox.json', params, 'GET');
    }
}
exports.CoreGeoNamespace = CoreGeoNamespace;
class CoreGoogleCaptchaNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the overridden score for the reCAPTCHA v3. */
    captchaScoreGet(params) {
        return this._client._request('/Core/Google/Captcha/CaptchaScore.json', params, 'GET');
    }
    /** Validates the reCAPTCHA v3 token. */
    captchaScorePost(params) {
        return this._client._request('/Core/Google/Captcha/CaptchaScore.json', params, 'POST');
    }
    /** Overrides the score for the reCAPTCHA v3. */
    captchaScorePut(params) {
        return this._client._request('/Core/Google/Captcha/CaptchaScore.json', params, 'PUT');
    }
    /** Saves the user CAPTCHA token for the current session. */
    googleCaptcha(params) {
        return this._client._request('/Core/Google/Captcha/GoogleCaptcha.json', params, 'PUT');
    }
}
exports.CoreGoogleCaptchaNamespace = CoreGoogleCaptchaNamespace;
class CoreGoogleNamespace {
    constructor(_client) {
        this._client = _client;
        this.captcha = new CoreGoogleCaptchaNamespace(this._client);
    }
    /** Saves the user CAPTCHA token for the current session. */
    /** @deprecated */
    googleCaptcha(params) {
        return this._client._request('/Core/Google/GoogleCaptcha.json', params, 'PUT');
    }
}
exports.CoreGoogleNamespace = CoreGoogleNamespace;
class CoreWebSocketNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks whether a listener can subscribe to specified channel. Subscribes in a case of positive result. */
    subscribe(params) {
        return this._client._request('/Core/WebSocket/Subscribe.json', params, 'POST');
    }
}
exports.CoreWebSocketNamespace = CoreWebSocketNamespace;
class CoreCaptchaNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if a CAPTCHA is required for the given captcha type. */
    captchaRequire(params) {
        return this._client._request('/Core/Captcha/CaptchaRequire.json', params, 'GET');
    }
}
exports.CoreCaptchaNamespace = CoreCaptchaNamespace;
class CoreLocaleLanguageNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Switches the language. */
    languageSwitch(params) {
        return this._client._request('/Core/Locale/Language/LanguageSwitch.json', params, 'POST');
    }
}
exports.CoreLocaleLanguageNamespace = CoreLocaleLanguageNamespace;
class CoreLocaleNamespace {
    constructor(_client) {
        this._client = _client;
        this.language = new CoreLocaleLanguageNamespace(this._client);
    }
}
exports.CoreLocaleNamespace = CoreLocaleNamespace;
class CoreSpaApplicationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets information of application. */
    spaApplication(params) {
        return this._client._request('/Core/Spa/Application/SpaApplication.json', params, 'GET');
    }
}
exports.CoreSpaApplicationNamespace = CoreSpaApplicationNamespace;
class CoreSpaNamespace {
    constructor(_client) {
        this._client = _client;
        this.application = new CoreSpaApplicationNamespace(this._client);
    }
}
exports.CoreSpaNamespace = CoreSpaNamespace;
class CoreTestingAutomationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Flushes all application caches. */
    cacheFlush(params) {
        return this._client._request('/Core/Testing/Automation/CacheFlush.json', params, 'GET');
    }
}
exports.CoreTestingAutomationNamespace = CoreTestingAutomationNamespace;
class CoreTestingNamespace {
    constructor(_client) {
        this._client = _client;
        this.automation = new CoreTestingAutomationNamespace(this._client);
    }
}
exports.CoreTestingNamespace = CoreTestingNamespace;
class CorePassportPasskeyNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Revokes one of the signed-in user's passkey credentials. */
    passkeyCredentialDelete(params) {
        return this._client._request('/Core/Passport/Passkey/PasskeyCredential.json', params, 'DELETE');
    }
    /** Lists the user's registered passkey credentials. */
    passkeyCredentialGet(params) {
        return this._client._request('/Core/Passport/Passkey/PasskeyCredential.json', params, 'GET');
    }
    /** Renames one of the signed-in user's own passkey credentials. */
    passkeyCredentialPut(params) {
        return this._client._request('/Core/Passport/Passkey/PasskeyCredential.json', params, 'PUT');
    }
    /** Starts the registration ceremony. */
    passkeyRegisterGet(params) {
        return this._client._request('/Core/Passport/Passkey/PasskeyRegister.json', params, 'GET');
    }
    /** Finishes the registration ceremony. */
    passkeyRegisterPost(params) {
        return this._client._request('/Core/Passport/Passkey/PasskeyRegister.json', params, 'POST');
    }
    /** Starts the authentication ceremony. */
    passkeyEnterGet(params) {
        return this._client._request('/Core/Passport/Passkey/PasskeyEnter.json', params, 'GET');
    }
    /** Finishes the authentication ceremony. */
    passkeyEnterPost(params) {
        return this._client._request('/Core/Passport/Passkey/PasskeyEnter.json', params, 'POST');
    }
}
exports.CorePassportPasskeyNamespace = CorePassportPasskeyNamespace;
class CorePassportLoginEnterQuickNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Generates secret key to verify legitimacy of the request. */
    enterQuick(params) {
        return this._client._request('/Core/Passport/Login/Enter/Quick/EnterQuick.json', params, 'GET');
    }
}
exports.CorePassportLoginEnterQuickNamespace = CorePassportLoginEnterQuickNamespace;
class CorePassportLoginEnterNamespace {
    constructor(_client) {
        this._client = _client;
        this.quick = new CorePassportLoginEnterQuickNamespace(this._client);
    }
    /** Signs the user in using their login and hashed password. */
    enter(params) {
        return this._client._request('/Core/Passport/Login/Enter/Enter.json', params, 'POST');
    }
    /** Generates notepad for user sign in form. */
    notepad(params) {
        return this._client._request('/Core/Passport/Login/Enter/Notepad.json', params, 'GET');
    }
}
exports.CorePassportLoginEnterNamespace = CorePassportLoginEnterNamespace;
class CorePassportLoginSignOutNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Signs user out. */
    signOut(params) {
        return this._client._request('/Core/Passport/Login/SignOut/SignOut.json', params, 'POST');
    }
}
exports.CorePassportLoginSignOutNamespace = CorePassportLoginSignOutNamespace;
class CorePassportLoginRegisterNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Validates the new user's data and sends a confirmation email to complete registration. */
    register(params) {
        return this._client._request('/Core/Passport/Login/Register/Register.json', params, 'POST');
    }
    /** Confirms email of a new user and completes registration. */
    registerConfirm(params) {
        return this._client._request('/Core/Passport/Login/Register/RegisterConfirm.json', params, 'POST');
    }
}
exports.CorePassportLoginRegisterNamespace = CorePassportLoginRegisterNamespace;
class CorePassportLoginNamespace {
    constructor(_client) {
        this._client = _client;
        this.enter = new CorePassportLoginEnterNamespace(this._client);
        this.signOut = new CorePassportLoginSignOutNamespace(this._client);
        this.register = new CorePassportLoginRegisterNamespace(this._client);
    }
    /** Returns information about user that is currently signed in. */
    info(params) {
        return this._client._request('/Core/Passport/Login/Info.json', params, 'GET');
    }
}
exports.CorePassportLoginNamespace = CorePassportLoginNamespace;
class CorePassportChangePasswordNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Saves for user new password. */
    changePasswordApply(params) {
        return this._client._request('/Core/Passport/ChangePassword/ChangePasswordApply.json', params, 'POST');
    }
    /** Sends to user "password recovery" mail. */
    changePasswordBegin(params) {
        return this._client._request('/Core/Passport/ChangePassword/ChangePasswordBegin.json', params, 'POST');
    }
}
exports.CorePassportChangePasswordNamespace = CorePassportChangePasswordNamespace;
class CorePassportEnterJwtNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns a jwt token that can be used to log user. */
    jwtToken(params) {
        return this._client._request('/Core/Passport/Enter/Jwt/JwtToken.json', params, 'GET');
    }
}
exports.CorePassportEnterJwtNamespace = CorePassportEnterJwtNamespace;
class CorePassportEnterNamespace {
    constructor(_client) {
        this._client = _client;
        this.jwt = new CorePassportEnterJwtNamespace(this._client);
    }
}
exports.CorePassportEnterNamespace = CorePassportEnterNamespace;
class CorePassportUserEmailNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Checks if email address exists. */
    emailExist(params) {
        return this._client._request('/Core/Passport/User/Email/EmailExist.json', params, 'GET');
    }
}
exports.CorePassportUserEmailNamespace = CorePassportUserEmailNamespace;
class CorePassportUserNamespace {
    constructor(_client) {
        this._client = _client;
        this.email = new CorePassportUserEmailNamespace(this._client);
    }
}
exports.CorePassportUserNamespace = CorePassportUserNamespace;
class CorePassportNamespace {
    constructor(_client) {
        this._client = _client;
        this.passkey = new CorePassportPasskeyNamespace(this._client);
        this.login = new CorePassportLoginNamespace(this._client);
        this.changePassword = new CorePassportChangePasswordNamespace(this._client);
        this.enter = new CorePassportEnterNamespace(this._client);
        this.user = new CorePassportUserNamespace(this._client);
    }
}
exports.CorePassportNamespace = CorePassportNamespace;
class CoreAILogTriageNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Collects findings for the requested calendar date. */
    connectionCheck(params) {
        return this._client._request('/Core/AI/LogTriage/ConnectionCheck.json', params, 'GET');
    }
}
exports.CoreAILogTriageNamespace = CoreAILogTriageNamespace;
class CoreAINamespace {
    constructor(_client) {
        this._client = _client;
        this.logTriage = new CoreAILogTriageNamespace(this._client);
    }
}
exports.CoreAINamespace = CoreAINamespace;
class CoreDriveImageUploadNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns information about the image. */
    imageUploadGet(params) {
        return this._client._request('/Core/Drive/ImageUpload/ImageUpload.json', params, 'GET');
    }
    /** Loads image information for a list of IDs. The POST method is used instead of the GET method because the maximum permitted URI length is restricted. */
    imageUploadPost(params) {
        return this._client._request('/Core/Drive/ImageUpload/ImageUpload.json', params, 'POST');
    }
    /** Updates the image. */
    imageUploadPut(params) {
        return this._client._request('/Core/Drive/ImageUpload/ImageUpload.json', params, 'PUT');
    }
    /** Saves new uploaded image. */
    imageUploadTemporary(params) {
        return this._client._request('/Core/Drive/ImageUpload/ImageUploadTemporary.json', params, 'POST');
    }
}
exports.CoreDriveImageUploadNamespace = CoreDriveImageUploadNamespace;
class CoreDriveNamespace {
    constructor(_client) {
        this._client = _client;
        this.imageUpload = new CoreDriveImageUploadNamespace(this._client);
    }
}
exports.CoreDriveNamespace = CoreDriveNamespace;
class CoreNamespace {
    constructor(_client) {
        this._client = _client;
        this.push = new CorePushNamespace(this._client);
        this.request = new CoreRequestNamespace(this._client);
        this.debug = new CoreDebugNamespace(this._client);
        this.sid = new CoreSidNamespace(this._client);
        this.geo = new CoreGeoNamespace(this._client);
        this.google = new CoreGoogleNamespace(this._client);
        this.webSocket = new CoreWebSocketNamespace(this._client);
        this.captcha = new CoreCaptchaNamespace(this._client);
        this.locale = new CoreLocaleNamespace(this._client);
        this.spa = new CoreSpaNamespace(this._client);
        this.testing = new CoreTestingNamespace(this._client);
        this.passport = new CorePassportNamespace(this._client);
        this.aI = new CoreAINamespace(this._client);
        this.drive = new CoreDriveNamespace(this._client);
    }
}
exports.CoreNamespace = CoreNamespace;
class ThothLayoutBeFooterNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Loads the data required to render the site footer for the given business. */
    footer(params) {
        return this._client._request('/Thoth/LayoutBe/Footer/Footer.json', params, 'GET');
    }
}
exports.ThothLayoutBeFooterNamespace = ThothLayoutBeFooterNamespace;
class ThothLayoutBeNamespace {
    constructor(_client) {
        this._client = _client;
        this.footer = new ThothLayoutBeFooterNamespace(this._client);
    }
}
exports.ThothLayoutBeNamespace = ThothLayoutBeNamespace;
class ThothExplorerSearchClassSessionNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Gets list of class sessions based on search criteria. */
    classSessionSearch(params) {
        return this._client._request('/Thoth/ExplorerSearch/ClassSession/ClassSessionSearch.json', params, 'GET');
    }
}
exports.ThothExplorerSearchClassSessionNamespace = ThothExplorerSearchClassSessionNamespace;
class ThothExplorerSearchNamespace {
    constructor(_client) {
        this._client = _client;
        this.classSession = new ThothExplorerSearchClassSessionNamespace(this._client);
    }
}
exports.ThothExplorerSearchNamespace = ThothExplorerSearchNamespace;
class ThothPayProcessorNuveiTerminalOMNIChannelApiNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Starts a payment transaction on a `Nuvei` POS terminal. */
    nuveiTerminalTransactionStart(params) {
        return this._client._request('/Thoth/PayProcessor/Nuvei/Terminal/OMNIChannelApi/NuveiTerminalTransactionStart.json', params, 'POST');
    }
}
exports.ThothPayProcessorNuveiTerminalOMNIChannelApiNamespace = ThothPayProcessorNuveiTerminalOMNIChannelApiNamespace;
class ThothPayProcessorNuveiTerminalNamespace {
    constructor(_client) {
        this._client = _client;
        this.oMNIChannelApi = new ThothPayProcessorNuveiTerminalOMNIChannelApiNamespace(this._client);
    }
    /** Cancels a payment made through a `Nuvei` omnichannel terminal. */
    nuveiOmnichannelTerminalPaymentVoid(params) {
        return this._client._request('/Thoth/PayProcessor/Nuvei/Terminal/NuveiOmnichannelTerminalPaymentVoid.json', params, 'POST');
    }
}
exports.ThothPayProcessorNuveiTerminalNamespace = ThothPayProcessorNuveiTerminalNamespace;
class ThothPayProcessorNuveiNamespace {
    constructor(_client) {
        this._client = _client;
        this.terminal = new ThothPayProcessorNuveiTerminalNamespace(this._client);
    }
    /** Finalizes the `Nuvei` transaction after successful payer authentication. */
    nuveiTransactionOnAuthSuccess(params) {
        return this._client._request('/Thoth/PayProcessor/Nuvei/NuveiTransactionOnAuthSuccess.json', params, 'POST');
    }
    /** Opens a `Nuvei` order for the payment transaction. */
    nuveiOpenOrder(params) {
        return this._client._request('/Thoth/PayProcessor/Nuvei/NuveiOpenOrder.json', params, 'POST');
    }
    /** Cancels the `Nuvei` transaction. */
    nuveiTransactionCancel(params) {
        return this._client._request('/Thoth/PayProcessor/Nuvei/NuveiTransactionCancel.json', params, 'POST');
    }
    /** Updates the amount of a previously opened `Nuvei` order. */
    nuveiUpdateOrder(params) {
        return this._client._request('/Thoth/PayProcessor/Nuvei/NuveiUpdateOrder.json', params, 'POST');
    }
}
exports.ThothPayProcessorNuveiNamespace = ThothPayProcessorNuveiNamespace;
class ThothPayProcessorNamespace {
    constructor(_client) {
        this._client = _client;
        this.nuvei = new ThothPayProcessorNuveiNamespace(this._client);
    }
}
exports.ThothPayProcessorNamespace = ThothPayProcessorNamespace;
class ThothWlPayMethodEditNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Deletes a custom payment method of the business. */
    methodEditDelete(params) {
        return this._client._request('/Thoth/WlPay/Method/Edit/MethodEdit.json', params, 'DELETE');
    }
    /** Returns the custom payment methods of the business and the options of the payment from the account balance. */
    methodEditGet(params) {
        return this._client._request('/Thoth/WlPay/Method/Edit/MethodEdit.json', params, 'GET');
    }
    /** Adds a custom payment method, or changes one, or changes the options of the payment from the account balance. */
    methodEditPost(params) {
        return this._client._request('/Thoth/WlPay/Method/Edit/MethodEdit.json', params, 'POST');
    }
}
exports.ThothWlPayMethodEditNamespace = ThothWlPayMethodEditNamespace;
class ThothWlPayMethodNamespace {
    constructor(_client) {
        this._client = _client;
        this.edit = new ThothWlPayMethodEditNamespace(this._client);
    }
}
exports.ThothWlPayMethodNamespace = ThothWlPayMethodNamespace;
class ThothWlPayNamespace {
    constructor(_client) {
        this._client = _client;
        this.method = new ThothWlPayMethodNamespace(this._client);
    }
}
exports.ThothWlPayNamespace = ThothWlPayNamespace;
class ThothReportCoreQueryEngineReportCustomizationNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Loads customization data of the customization form that corresponds to specified report / report page. */
    reportQueryCustomizationFormGet(params) {
        return this._client._request('/Thoth/ReportCore/QueryEngine/Report/Customization/ReportQueryCustomizationForm.json', params, 'GET');
    }
    /** Saves given data of a customization form into database. */
    reportQueryCustomizationFormPost(params) {
        return this._client._request('/Thoth/ReportCore/QueryEngine/Report/Customization/ReportQueryCustomizationForm.json', params, 'POST');
    }
}
exports.ThothReportCoreQueryEngineReportCustomizationNamespace = ThothReportCoreQueryEngineReportCustomizationNamespace;
class ThothReportCoreQueryEngineReportNamespace {
    constructor(_client) {
        this._client = _client;
        this.customization = new ThothReportCoreQueryEngineReportCustomizationNamespace(this._client);
    }
}
exports.ThothReportCoreQueryEngineReportNamespace = ThothReportCoreQueryEngineReportNamespace;
class ThothReportCoreQueryEngineNamespace {
    constructor(_client) {
        this._client = _client;
        this.report = new ThothReportCoreQueryEngineReportNamespace(this._client);
    }
}
exports.ThothReportCoreQueryEngineNamespace = ThothReportCoreQueryEngineNamespace;
class ThothReportCoreNamespace {
    constructor(_client) {
        this._client = _client;
        this.queryEngine = new ThothReportCoreQueryEngineNamespace(this._client);
    }
}
exports.ThothReportCoreNamespace = ThothReportCoreNamespace;
class ThothReportSalesReportClientAccountReportNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the payer information of the client. */
    accountHistoryReportInfo(params) {
        return this._client._request('/Thoth/Report/SalesReport/Client/AccountReport/AccountHistoryReportInfo.json', params, 'GET');
    }
}
exports.ThothReportSalesReportClientAccountReportNamespace = ThothReportSalesReportClientAccountReportNamespace;
class ThothReportSalesReportClientClientStatementHistoryReportNamespace {
    constructor(_client) {
        this._client = _client;
    }
    /** Returns the PDF of an account statement. */
    clientStatementHistoryDownload(params) {
        return this._client._request('/Thoth/Report/SalesReport/Client/ClientStatementHistoryReport/ClientStatementHistoryDownload.json', params, 'GET');
    }
    /** Returns the HTML of an account statement. */
    clientStatementHistoryPreview(params) {
        return this._client._request('/Thoth/Report/SalesReport/Client/ClientStatementHistoryReport/ClientStatementHistoryPreview.json', params, 'GET');
    }
}
exports.ThothReportSalesReportClientClientStatementHistoryReportNamespace = ThothReportSalesReportClientClientStatementHistoryReportNamespace;
class ThothReportSalesReportClientNamespace {
    constructor(_client) {
        this._client = _client;
        this.accountReport = new ThothReportSalesReportClientAccountReportNamespace(this._client);
        this.clientStatementHistoryReport = new ThothReportSalesReportClientClientStatementHistoryReportNamespace(this._client);
    }
}
exports.ThothReportSalesReportClientNamespace = ThothReportSalesReportClientNamespace;
class ThothReportSalesReportNamespace {
    constructor(_client) {
        this._client = _client;
        this.client = new ThothReportSalesReportClientNamespace(this._client);
    }
}
exports.ThothReportSalesReportNamespace = ThothReportSalesReportNamespace;
class ThothReportNamespace {
    constructor(_client) {
        this._client = _client;
        this.salesReport = new ThothReportSalesReportNamespace(this._client);
    }
}
exports.ThothReportNamespace = ThothReportNamespace;
class ThothNamespace {
    constructor(_client) {
        this._client = _client;
        this.layoutBe = new ThothLayoutBeNamespace(this._client);
        this.explorerSearch = new ThothExplorerSearchNamespace(this._client);
        this.payProcessor = new ThothPayProcessorNamespace(this._client);
        this.wlPay = new ThothWlPayNamespace(this._client);
        this.reportCore = new ThothReportCoreNamespace(this._client);
        this.report = new ThothReportNamespace(this._client);
    }
}
exports.ThothNamespace = ThothNamespace;
// --- Client ---
/** WellnessLiving API client. */
class WlClient {
    constructor(options) {
        if (options == null || typeof options !== 'object') {
            throw new TypeError('WlSdk: options must be a plain object');
        }
        this._token = (options.token != null) ? options.token : null;
        const base = (options.baseUrl != null) ? options.baseUrl : 'https://staging.wellnessliving.com';
        this._baseUrl = (base.charAt(base.length - 1) === '/') ? base.slice(0, -1) : base;
        this._timeout = (options.timeout != null && options.timeout > 0) ? options.timeout : 30000;
        this.social = new SocialNamespace(this);
        this.wl = new WlNamespace(this);
        this.core = new CoreNamespace(this);
        this.thoth = new ThothNamespace(this);
    }
    _request(path, params, method) {
        const httpMethod = method.toUpperCase();
        let url = this._baseUrl + path;
        const headers = {};
        if (this._token != null)
            headers['Authorization'] = 'Bearer ' + this._token;
        const p = ((params != null && typeof params === 'object') ? params : {});
        const fetchOptions = { method: httpMethod, headers };
        if (httpMethod === 'GET' || httpMethod === 'HEAD') {
            const parts = [];
            Object.entries(p).forEach(([k, v]) => {
                if (Array.isArray(v)) {
                    v.forEach((item) => { if (item != null)
                        parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(item))); });
                }
                else if (v != null) {
                    parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v)));
                }
            });
            if (parts.length > 0)
                url += '?' + parts.join('&');
        }
        else {
            const form = new URLSearchParams();
            Object.entries(p).forEach(([k, v]) => {
                if (Array.isArray(v)) {
                    v.forEach((item) => { if (item != null)
                        form.append(k, String(item)); });
                }
                else if (v != null) {
                    form.append(k, String(v));
                }
            });
            fetchOptions.body = form;
        }
        const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        let timerId = null;
        if (controller != null) {
            fetchOptions.signal = controller.signal;
            timerId = setTimeout(() => { controller.abort(); }, this._timeout);
        }
        const cleanup = () => { if (timerId !== null) {
            clearTimeout(timerId);
            timerId = null;
        } };
        return fetch(url, fetchOptions).then((response) => {
            cleanup();
            return response.json().then((data) => {
                if (!response.ok)
                    throw new WlApiError(response.status, data);
                return data;
            });
        }, (err) => { cleanup(); throw err; });
    }
}
exports.WlClient = WlClient;
exports.default = WlClient;
