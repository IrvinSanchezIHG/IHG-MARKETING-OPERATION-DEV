Select
Day_1, Day_2, Day_3, Day_4, Day_5, Day_6, Day_7, Day_8, Day_9, Day_10, Day_11, Day_12, Day_13, Day_14, Day_15, Day_16, Day_17, Day_18, Day_19, Day_20, Day_21, Day_22, no_sends, more_sends, low_sends, message_type, message_name, journey_name, Change_14to7, Change_13to6, Change_12to5, Change_11to4, Change_10to3, Change_9to2, Change_8to1,journey_status,
'1' as Flag
from 
(Select
Day_1, Day_2, Day_3, Day_4, Day_5, Day_6, Day_7, Day_8, Day_9, Day_10, Day_11, Day_12, Day_13, Day_14, Day_15, Day_16, Day_17, Day_18, Day_19, Day_20, Day_21, Day_22, no_sends, more_sends, low_sends, flag, message_type, message_name, journey_name, Change_14to7, Change_13to6, Change_12to5, Change_11to4, Change_10to3, Change_9to2, Change_8to1, 
b.JourneyStatus as journey_status,
ROW_NUMBER() over (partition by journey_name, message_name order by b.VersionNumber DESC) as version_number
from 
LFC_AllComms_Journey_Report a
left join
_Journey b
on a.Journey_Name = b.JourneyName
where
(b.JourneyStatus in ('Running','Stopped','Finishing')
and  journeyid <> '236C42EC-2501-45E0-B8A8-56E925FF1485')
or b.JourneyStatus is null
order by a.Journey_Name
offset 0 rows
) x
where x.version_number = 1
and message_name <> 'GLO_LFC_Evergreen_OfferCompletion_12740000_T1_20240508' /* Accounting for Email Name Change */
and message_name <> 'GLO_LFC_Lifecycle-Birthday_Offer_Registration_2025_' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-BirthdayOfferCompletion' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Birthday_Offer_Booking_Reminder' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_PRE_PreStay_SX_Translations_110123_LIVE' /*New emails are published so old one is being removed*/
and message_name <> 'PreStay-DynamicContent-20260115' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_Pre_PreStay_745750_20240208_LIVE' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_POST_PostStayMember_LIVE' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_POST_SXPostStay_Translated_LIVE' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_PRE_PreStay_GE_LIVE' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_PRE_PreStay_MAIN_LIVE' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_PRE_PreStay_SX_LIVE' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_10YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_15YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_1YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_20YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_25YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_2YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_3YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_4YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Registration_5YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_10YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_15YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_1YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_20YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_25YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_2YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_3YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_4YR' /*New emails are published so old one is being removed*/
and message_name <> 'GLO_LFC_Lifecycle-Anniversary_Offer_Booking_Reminder_5YR' /*New emails are published so old one is being removed*/