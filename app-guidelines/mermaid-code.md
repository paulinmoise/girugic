
graph TD

    Start([User Opens Girugi App]) --> CheckAuth{Authenticated?}

    CheckAuth -->|No| SignUpLogin[Sign Up / Login Screen]

    SignUpLogin --> AuthChoice{Choose Action}

    AuthChoice -->|Sign Up| SignUpFlow[Enter Email & Password]

    AuthChoice -->|Login| LoginFlow[Enter Credentials]

    AuthChoice -->|Forgot Password| PasswordReset[Request Password Reset]

    SignUpFlow --> ValidateSignUp{Valid Input?}

    ValidateSignUp -->|No| SignUpError[Show Error Message]

    SignUpError --> SignUpFlow

    ValidateSignUp -->|Yes| CreateAccount[Create Account]

    CreateAccount --> OnboardingStart

    LoginFlow --> ValidateLogin{Valid Credentials?}

    ValidateLogin -->|No| LoginError[Show Error & Rate Limit]

    LoginError --> LoginFlow

    ValidateLogin -->|Yes| CheckOnboarding{Onboarding Complete?}

    PasswordReset --> SendResetEmail[Send Reset Link]

    SendResetEmail --> ResetSuccess[Check Email]

    ResetSuccess --> LoginFlow

    CheckAuth -->|Yes| CheckOnboarding

    CheckOnboarding -->|No| OnboardingStart[Start Onboarding]

    OnboardingStart --> LangSelect[Select Language EN/KR]

    LangSelect --> VisaContext[Select Visa Context]

    VisaContext --> CityDistrict[Enter City/District]

    CityDistrict --> Interests[Select Interests]

    Interests --> FoodPrefs[Food Preferences Setup]

    FoodPrefs --> FoodDietary[Dietary Preferences]

    FoodDietary --> FoodAllergies[Allergies]

    FoodAllergies --> FoodDislikes[Dislikes]

    FoodDislikes --> FoodBudget[Budget & Distance]

    FoodBudget --> FoodConsent[Consent for Food Data]

    FoodConsent --> OnboardingComplete[Onboarding Complete]

    OnboardingComplete --> HomeDashboard

    CheckOnboarding -->|Yes| HomeDashboard[Home Dashboard]

    HomeDashboard --> DashboardActions{User Action}

    DashboardActions -->|Continue Guide| ContinueGuide[Resume Guide Progress]

    DashboardActions -->|What to Eat?| FoodSearchEntry

    DashboardActions -->|View Events| EventsList

    DashboardActions -->|Browse Forum| ForumHome

    DashboardActions -->|Global Search| GlobalSearch

    DashboardActions -->|View Profile| ProfileSettings

    ContinueGuide --> GuideDetail[Guide Detail View]

    GuideDetail --> GuideSteps[View Steps Checklist]

    GuideSteps --> CompleteStep{Complete Step?}

    CompleteStep -->|Yes| MarkComplete[Mark Step Complete]

    MarkComplete --> SaveProgress[Save Progress]

    SaveProgress --> CheckGuideComplete{All Steps Done?}

    CheckGuideComplete -->|No| GuideSteps

    CheckGuideComplete -->|Yes| GuideCompleted[Guide Completed]

    GuideCompleted --> SuggestNext[Suggest Next Guide]

    SuggestNext --> HomeDashboard

    CompleteStep -->|No| GuideActions{Guide Action}

    GuideActions -->|Save| SaveGuide[Save Guide]

    GuideActions -->|Share| ShareGuide[Share Guide]

    GuideActions -->|Back| HomeDashboard

    DashboardActions -->|Browse Guides| GuidesHub[Guides Hub]

    GuidesHub --> GuideCategory{Select Category}

    GuideCategory -->|Survival| SurvivalGuides[Survival Guides List]

    GuideCategory -->|Visa| VisaGuides[Visa Guides List]

    GuideCategory -->|Housing| HousingGuides[Housing Guides List]

    SurvivalGuides --> SelectGuide[Select Guide]

    VisaGuides --> SelectGuide

    HousingGuides --> SelectGuide

    SelectGuide --> GuideDetail

    GlobalSearch[Global Search v0] --> EnterQuery[Enter Search Query]

    EnterQuery --> DetectIntent{Detect Intent}

    DetectIntent -->|Guides| SearchGuides[Search Guides Results]

    DetectIntent -->|Food| FoodSearchEntry

    DetectIntent -->|Events| SearchEvents[Search Events Results]

    DetectIntent -->|Forum| SearchForum[Search Forum Results]

    SearchGuides --> SelectGuide

    SearchEvents --> EventsList

    SearchForum --> ForumHome

    FoodSearchEntry[Food Search Entry] --> CheckLocation{Location Permission?}

    CheckLocation -->|Granted| UseGPS[Use Current Location]

    CheckLocation -->|Denied| ManualLocation[Manual City/District Selection]

    CheckLocation -->|Not Asked| RequestLocation[Request Location Permission]

    RequestLocation --> CheckLocation

    UseGPS --> ApplyFilters[Apply Dietary Filters]

    ManualLocation --> ShowApproxBanner[Show &quot;Results Approximate&quot; Banner]

    ShowApproxBanner --> ApplyFilters

    ApplyFilters --> FilterDietary{Apply Dietary Prefs?}

    FilterDietary -->|Yes| FilterHalal{Halal Filter?}

    FilterDietary -->|No| QueryProvider

    FilterHalal -->|Yes & Supported| ExcludeNonHalal[Exclude Non-Halal]

    FilterHalal -->|Unknown Metadata| ShowUnknownBadge[Show Unknown Badge]

    FilterHalal -->|No| FilterAllergies

    ExcludeNonHalal --> FilterAllergies

    ShowUnknownBadge --> FilterAllergies

    FilterAllergies{Allergy Filters?} -->|Yes & Reliable Data| ExcludeAllergens[Exclude Allergen Restaurants]

    FilterAllergies -->|Unknown Metadata| ShowAllergyWarning[Show Allergy Warning]

    FilterAllergies -->|No| QueryProvider

    ExcludeAllergens --> QueryProvider

    ShowAllergyWarning --> QueryProvider

    QueryProvider[Query Restaurant Provider] --> CheckProviderResponse{Provider Response?}

    CheckProviderResponse -->|Success| RankResults[Rank Results]

    CheckProviderResponse -->|Failure| CheckCache{Cached Results?}

    CheckCache -->|Yes| ShowCached[Show Cached Results]

    CheckCache -->|No| ShowRetry[Show Retry Screen]

    ShowRetry --> FoodSearchEntry

    ShowCached --> DisplayResults

    RankResults --> CheckResultsEmpty{Results Empty?}

    CheckResultsEmpty -->|Yes| NoResults[Show No Results]

    NoResults --> ExpandOptions[Suggest Expand Radius/Relax Constraints]

    ExpandOptions --> FoodSearchEntry

    CheckResultsEmpty -->|No| DisplayResults[Display Restaurant List]

    DisplayResults --> RestaurantActions{User Action}

    RestaurantActions -->|Select Restaurant| RestaurantDetail[Restaurant Detail View]

    RestaurantActions -->|Change Filters| FilterDrawer[Open Filter Drawer]

    RestaurantActions -->|Back| HomeDashboard

    FilterDrawer --> AdjustFilters[Adjust Radius/Budget/Dietary]

    AdjustFilters --> ApplyFilters

    RestaurantDetail --> DetailActions{Detail Action}

    DetailActions -->|Directions| OpenMaps[Open Maps App]

    DetailActions -->|Call| MakeCall[Initiate Phone Call]

    DetailActions -->|Save| SaveRestaurant[Save to Favorites]

    DetailActions -->|Share| ShareRestaurant[Share Restaurant]

    DetailActions -->|Report| ReportRestaurant[Report Wrong Info]

    DetailActions -->|Back| DisplayResults

    OpenMaps --> RestaurantDetail

    MakeCall --> RestaurantDetail

    SaveRestaurant --> RestaurantDetail

    ShareRestaurant --> RestaurantDetail

    ReportRestaurant --> SubmitReport[Submit Report]

    SubmitReport --> RestaurantDetail

    EventsList[Events List] --> FilterEvents{Filter Events?}

    FilterEvents -->|Yes| EventFilters[Select Category/Location]

    FilterEvents -->|No| DisplayEvents[Display Events]

    EventFilters --> DisplayEvents

    DisplayEvents --> CheckEventsEmpty{Events Available?}

    CheckEventsEmpty -->|No| NoEvents[Show No Events]

    NoEvents --> SuggestEvent[Suggest an Event]

    SuggestEvent --> HomeDashboard

    CheckEventsEmpty -->|Yes| EventActions{Event Action}

    EventActions -->|Select Event| EventDetail[Event Detail View]

    EventActions -->|Back| HomeDashboard

    EventDetail --> EventDetailActions{Detail Action}

    EventDetailActions -->|RSVP| EventRSVP[Submit RSVP]

    EventDetailActions -->|Save| SaveEvent[Save Event]

    EventDetailActions -->|Share| ShareEvent[Share Event]

    EventDetailActions -->|Back| EventsList

    EventRSVP --> CheckRSVPSuccess{RSVP Success?}

    CheckRSVPSuccess -->|Yes| RSVPConfirm[Show Confirmation]

    CheckRSVPSuccess -->|No| RSVPError[Show Error & Retry]

    RSVPError --> EventDetail

    RSVPConfirm --> EventDetail

    SaveEvent --> EventDetail

    ShareEvent --> EventDetail

    ForumHome[Forum Home] --> ForumActions{Forum Action}

    ForumActions -->|Browse Categories| CategoryList[View Categories]

    ForumActions -->|Search Forum| ForumSearch[Search Posts]

    ForumActions -->|Create Post| CreatePost[Compose New Post]

    ForumActions -->|Back| HomeDashboard

    CategoryList --> SelectCategory[Select Category]

    SelectCategory --> PostsList[View Posts List]

    ForumSearch --> PostsList

    PostsList --> PostActions{Post Action}

    PostActions -->|Select Post| PostDetail[Post Detail View]

    PostActions -->|Back| ForumHome

    PostDetail --> PostDetailActions{Detail Action}

    PostDetailActions -->|Reply| WriteReply[Write Reply]

    PostDetailActions -->|Report| ReportPost[Report Post]

    PostDetailActions -->|Share| SharePost[Share Post]

    PostDetailActions -->|Back| PostsList

    WriteReply --> SubmitReply[Submit Reply]

    SubmitReply --> CheckReplySuccess{Submit Success?}

    CheckReplySuccess -->|Yes| ReplyPosted[Reply Posted]

    CheckReplySuccess -->|No| ReplyError[Show Error & Retry]

    ReplyError --> WriteReply

    ReplyPosted --> PostDetail

    ReportPost --> SelectReason[Select Report Reason]

    SelectReason --> ReportReasons{Reason Type}

    ReportReasons -->|Scam| ReportScam[Report as Scam]

    ReportReasons -->|Harassment| ReportHarassment[Report as Harassment]

    ReportReasons -->|Misinformation| ReportMisinfo[Report as Misinformation]

    ReportReasons -->|Other| ReportOther[Report Other]

    ReportScam --> SubmitForumReport[Submit Report]

    ReportHarassment --> SubmitForumReport

    ReportMisinfo --> SubmitForumReport

    ReportOther --> SubmitForumReport

    SubmitForumReport --> ReportConfirm[Show Confirmation & Safety Tips]

    ReportConfirm --> PostDetail

    CreatePost --> SelectPostCategory[Select Category]

    SelectPostCategory --> WritePost[Write Post Content]

    WritePost --> SubmitPost[Submit Post]

    SubmitPost --> CheckPostSuccess{Submit Success?}

    CheckPostSuccess -->|Yes| PostCreated[Post Created]

    CheckPostSuccess -->|No| PostError[Show Error & Save Draft]

    PostError --> CreatePost

    PostCreated --> ForumHome

    ProfileSettings[Profile & Settings] --> ProfileActions{Profile Action}

    ProfileActions -->|Edit Profile| EditProfile[Edit Profile Fields]

    ProfileActions -->|Edit Food Prefs| EditFoodPrefs[Edit Food Preferences]

    ProfileActions -->|Change Language| ChangeLanguage[Toggle EN/KR]

    ProfileActions -->|Notifications| NotificationSettings[Notification Preferences]

    ProfileActions -->|Privacy| PrivacySettings[Privacy Settings]

    ProfileActions -->|Account| AccountSettings[Account Settings]

    ProfileActions -->|Back| HomeDashboard

    EditProfile --> UpdateProfile[Update Display Name/City/Interests]

    UpdateProfile --> SaveProfileChanges[Save Changes]

    SaveProfileChanges --> CheckSaveSuccess{Save Success?}

    CheckSaveSuccess -->|Yes| ShowSuccessToast[Show Success Toast]

    CheckSaveSuccess -->|No| ShowSaveError[Show Error & Retry]

    ShowSaveError --> EditProfile

    ShowSuccessToast --> ProfileSettings

    EditFoodPrefs --> UpdateFoodPrefs[Update Dietary/Allergies/Budget]

    UpdateFoodPrefs --> SaveProfileChanges

    ChangeLanguage --> ApplyLanguage[Apply Language Change]

    ApplyLanguage --> ProfileSettings

    AccountSettings --> AccountActions{Account Action}

    AccountActions -->|Change Email| ChangeEmail[Request Email Change]

    AccountActions -->|Change Password| ChangePassword[Change Password]

    AccountActions -->|Deactivate| DeactivateAccount[Deactivate Account]

    AccountActions -->|Delete| DeleteAccount[Request Account Deletion]

    AccountActions -->|Logout| LogoutUser[Logout]

    AccountActions -->|Back| ProfileSettings

    DeactivateAccount --> ConfirmDeactivate{Confirm?}

    ConfirmDeactivate -->|Yes| DisableLogin[Disable Login Immediately]

    ConfirmDeactivate -->|No| AccountSettings

    DisableLogin --> LogoutUser

    DeleteAccount --> ConfirmDelete{Confirm Deletion?}

    ConfirmDelete -->|Yes| SoftDelete[Soft Delete & Schedule Purge]

    ConfirmDelete -->|No| AccountSettings

    SoftDelete --> LogoutUser

    LogoutUser --> Start

    DashboardActions -->|Legal Help| LegalHelp[Legal Help Hub]

    LegalHelp --> LegalDisclaimer[Show Disclaimer: Informational Only]

    LegalDisclaimer --> LegalActions{Legal Action}

    LegalActions -->|View Info| LegalInfo[View Legal Resources]

    LegalActions -->|Request Consultation| ConsultForm[Consultation Request Form]

    LegalActions -->|Back| HomeDashboard

    ConsultForm --> FillConsultForm[Fill Issue Category & Contact]

    FillConsultForm --> SubmitConsult[Submit Request]

    SubmitConsult --> CheckConsultSuccess{Submit Success?}

    CheckConsultSuccess -->|Yes| ConsultConfirm[Show Confirmation]

    CheckConsultSuccess -->|No| ConsultError[Show Error & Retry]

    ConsultError --> ConsultForm

    ConsultConfirm --> HomeDashboard

    LegalInfo --> HomeDashboard

    subgraph Admin/Moderator Flows

        AdminLogin[Admin/Moderator Login] --> AdminDashboard[Admin Dashboard]

        AdminDashboard --> AdminActions{Admin Action}

        AdminActions -->|Manage Guides| CMSGuides[CMS: Manage Guides]

        AdminActions -->|Manage Events| CMSEvents[CMS: Manage Events]

        AdminActions -->|Moderation Queue| ModQueue[View Reports Queue]

        AdminActions -->|Manage Experts| ExpertsList[Manage Expert List]

        AdminActions -->|Audit Logs| AuditLogs[View Audit Logs]

        CMSGuides --> GuideManagement{Guide Action}

        GuideManagement -->|Create| CreateGuide[Create New Guide]

        GuideManagement -->|Edit| EditGuide[Edit Existing Guide]

        GuideManagement -->|Publish/Unpublish| TogglePublish[Toggle Publish Status]

        CreateGuide --> SaveGuide

        EditGuide --> SaveGuide

        TogglePublish --> AdminDashboard

        CMSEvents --> EventManagement{Event Action}

        EventManagement -->|Create| CreateEvent[Create New Event]

        EventManagement -->|Edit| EditEvent[Edit Existing Event]

        EventManagement -->|Cancel| CancelEvent[Cancel Event]

        CreateEvent --> SaveEvent

        EditEvent --> SaveEvent

        CancelEvent --> NotifyRSVPs[Notify RSVPed Users]

        NotifyRSVPs --> AdminDashboard

        ModQueue --> ReviewReport[Review Report]

        ReviewReport --> ModAction{Moderation Action}

        ModAction -->|Remove Content| RemoveContent[Remove Post/Comment]

        ModAction -->|Mute User| MuteUser[Mute User]

        ModAction -->|Ban User| BanUser[Ban User]

        ModAction -->|Dismiss| DismissReport[Dismiss Report]

        RemoveContent --> LogModAction[Log Action to Audit]

        MuteUser --> LogModAction

        BanUser --> LogModAction

        DismissReport --> LogModAction

        LogModAction --> ModQueue

    end
