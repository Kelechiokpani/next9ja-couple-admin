/* eslint-disable */
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  AccountNumber: { input: any; output: any; }
  BigInt: { input: any; output: any; }
  Byte: { input: any; output: any; }
  CountryCode: { input: any; output: any; }
  Cuid: { input: any; output: any; }
  Currency: { input: any; output: any; }
  DID: { input: any; output: any; }
  Date: { input: any; output: any; }
  DateTime: { input: any; output: any; }
  DateTimeISO: { input: any; output: any; }
  DeweyDecimal: { input: any; output: any; }
  Duration: { input: any; output: any; }
  EmailAddress: { input: any; output: any; }
  GUID: { input: any; output: any; }
  HSL: { input: any; output: any; }
  HSLA: { input: any; output: any; }
  HexColorCode: { input: any; output: any; }
  Hexadecimal: { input: any; output: any; }
  IBAN: { input: any; output: any; }
  IP: { input: any; output: any; }
  IPCPatent: { input: any; output: any; }
  IPv4: { input: any; output: any; }
  IPv6: { input: any; output: any; }
  ISBN: { input: any; output: any; }
  ISO8601Duration: { input: any; output: any; }
  JSON: { input: any; output: any; }
  JSONObject: { input: any; output: any; }
  JWT: { input: any; output: any; }
  LCCSubclass: { input: any; output: any; }
  Latitude: { input: any; output: any; }
  LocalDate: { input: any; output: any; }
  LocalDateTime: { input: any; output: any; }
  LocalEndTime: { input: any; output: any; }
  LocalTime: { input: any; output: any; }
  Locale: { input: any; output: any; }
  Long: { input: any; output: any; }
  Longitude: { input: any; output: any; }
  MAC: { input: any; output: any; }
  NegativeFloat: { input: any; output: any; }
  NegativeInt: { input: any; output: any; }
  NonEmptyString: { input: any; output: any; }
  NonNegativeFloat: { input: any; output: any; }
  NonNegativeInt: { input: any; output: any; }
  NonPositiveFloat: { input: any; output: any; }
  NonPositiveInt: { input: any; output: any; }
  ObjectID: { input: any; output: any; }
  PhoneNumber: { input: any; output: any; }
  Port: { input: any; output: any; }
  PositiveFloat: { input: any; output: any; }
  PositiveInt: { input: any; output: any; }
  PostalCode: { input: any; output: any; }
  RGB: { input: any; output: any; }
  RGBA: { input: any; output: any; }
  RoutingNumber: { input: any; output: any; }
  SESSN: { input: any; output: any; }
  SafeInt: { input: any; output: any; }
  SemVer: { input: any; output: any; }
  Time: { input: any; output: any; }
  TimeZone: { input: any; output: any; }
  Timestamp: { input: any; output: any; }
  URL: { input: any; output: any; }
  USCurrency: { input: any; output: any; }
  UUID: { input: any; output: any; }
  UnsignedFloat: { input: any; output: any; }
  UnsignedInt: { input: any; output: any; }
  UtcOffset: { input: any; output: any; }
  Void: { input: any; output: any; }
};

export type Comment = {
  __typename?: 'Comment';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['DateTime']['output'];
  message: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  user: IComUser;
};

export type CommentResponse = {
  __typename?: 'CommentResponse';
  _id?: Maybe<Scalars['ID']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  likes?: Maybe<Scalars['Int']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  unlikes?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  userId?: Maybe<Scalars['ID']['output']>;
  username?: Maybe<Scalars['String']['output']>;
  videoId?: Maybe<Scalars['ID']['output']>;
};

export type CoupleResponse = {
  __typename?: 'CoupleResponse';
  coupledAt?: Maybe<Scalars['DateTime']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  housemate1?: Maybe<Scalars['ID']['output']>;
  housemate1Details?: Maybe<IHousemateResponse>;
  housemate2?: Maybe<Scalars['ID']['output']>;
  housemate2Details?: Maybe<IHousemateResponse>;
  status?: Maybe<Scalars['String']['output']>;
  uncoupledAt?: Maybe<Scalars['DateTime']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  vote?: Maybe<Scalars['Int']['output']>;
};

export type GameResultResponse = {
  __typename?: 'GameResultResponse';
  data?: Maybe<GameWinner>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
};

export type GameWinner = {
  __typename?: 'GameWinner';
  answer?: Maybe<Scalars['String']['output']>;
  datePlayed?: Maybe<Scalars['String']['output']>;
  questionId?: Maybe<Scalars['ID']['output']>;
  seasonId?: Maybe<Scalars['ID']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['ID']['output']>;
};

export type Housemate = {
  __typename?: 'Housemate';
  statuses?: Maybe<Scalars['JSON']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  totalHousemate?: Maybe<Scalars['Int']['output']>;
};

export type HousemateStatus = {
  __typename?: 'HousemateStatus';
  count?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type IAppVersionInput = {
  forceUpdate?: InputMaybe<Scalars['Boolean']['input']>;
  minimumVersion?: InputMaybe<Scalars['String']['input']>;
  platform?: InputMaybe<PlatformEnum>;
  version?: InputMaybe<Scalars['String']['input']>;
};

export type IComUser = {
  __typename?: 'IComUser';
  phoneNumber: Scalars['String']['output'];
  role: Scalars['String']['output'];
  userId: Scalars['ID']['output'];
  username: Scalars['String']['output'];
};

export type ICommentResponse = {
  __typename?: 'ICommentResponse';
  _id: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type ICompleteInvite = {
  firstName: Scalars['String']['input'];
  inviteId: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  otp: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type IFileResponse = {
  __typename?: 'IFileResponse';
  key?: Maybe<Scalars['String']['output']>;
  type?: Maybe<IPictureType>;
  url?: Maybe<Scalars['String']['output']>;
};

export enum IGender {
  Female = 'female',
  Male = 'male'
}

export type IHousemateResponse = {
  __typename?: 'IHousemateResponse';
  _id: Scalars['ID']['output'];
  city: Scalars['String']['output'];
  country?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  pictures?: Maybe<Array<Maybe<IPictureType>>>;
  season: ISeasonResponse;
  socials?: Maybe<Array<Maybe<ISocials>>>;
  status?: Maybe<IHousemateStatusEnum>;
  updatedAt: Scalars['DateTime']['output'];
};

export enum IHousemateStatusEnum {
  Evicted = 'evicted',
  InHousemate = 'in_housemate',
  UpForEviction = 'up_for_eviction',
  Winner = 'winner'
}

export type IHousemateTwoResponse = {
  __typename?: 'IHousemateTwoResponse';
  _id: Scalars['ID']['output'];
  city: Scalars['String']['output'];
  country?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  pictures?: Maybe<Array<Maybe<IPictureType>>>;
  season: Array<Maybe<ISeasonResponse>>;
  socials?: Maybe<Array<Maybe<ISocials>>>;
  status?: Maybe<IHousemateStatusEnum>;
  updatedAt: Scalars['DateTime']['output'];
};

export type ILiveCommentInput = {
  message: Scalars['String']['input'];
};

export type ILiveDocsResponse = {
  __typename?: 'ILiveDocsResponse';
  _id?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  isLive?: Maybe<Scalars['Boolean']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type ILiveStreamResponse = {
  __typename?: 'ILiveStreamResponse';
  docs?: Maybe<Array<Maybe<ILiveDocsResponse>>>;
  pageInfo?: Maybe<PageInfo>;
};

export type ILogin = {
  password: Scalars['String']['input'];
  usernameOrPhoneNumber: Scalars['String']['input'];
};

export type ILoginRes = {
  __typename?: 'ILoginRes';
  error: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  userId?: Maybe<Scalars['ID']['output']>;
};

export enum IMediaType {
  High = 'high',
  Low = 'low',
  Medium = 'medium'
}

export type IMobileResponse = {
  __typename?: 'IMobileResponse';
  accessToken?: Maybe<Scalars['String']['output']>;
  error: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  stage?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type IPaymentResponse = {
  __typename?: 'IPaymentResponse';
  publicKey?: Maybe<Scalars['String']['output']>;
  ref?: Maybe<Scalars['String']['output']>;
};

export type IPermission = {
  __typename?: 'IPermission';
  _id: Scalars['ID']['output'];
  description?: Maybe<Scalars['String']['output']>;
  disable?: Maybe<Scalars['Boolean']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type IPictureType = {
  __typename?: 'IPictureType';
  key?: Maybe<Scalars['String']['output']>;
  type?: Maybe<IPictureTypeEnum>;
  url?: Maybe<Scalars['String']['output']>;
};

export enum IPictureTypeEnum {
  Landscape = 'landscape',
  Portrait = 'portrait'
}

export type IPictureTypeInput = {
  key?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<IPictureTypeEnum>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export type IPicturesInput = {
  key?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<IPictureTypeEnum>;
};

export type IPricingInput = {
  amount: Scalars['Float']['input'];
  discount: Scalars['Float']['input'];
  duration: Scalars['Int']['input'];
  seasonId: Scalars['ID']['input'];
  unit: UnitEnum;
};

export type IPricingResponse = {
  __typename?: 'IPricingResponse';
  _id: Scalars['ID']['output'];
  amount?: Maybe<Scalars['Float']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  disable?: Maybe<Scalars['Boolean']['output']>;
  discount?: Maybe<Scalars['Float']['output']>;
  duration?: Maybe<Scalars['Int']['output']>;
  seasonId?: Maybe<Scalars['ID']['output']>;
  unit?: Maybe<UnitEnum>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type IPublishQuestionResponse = {
  __typename?: 'IPublishQuestionResponse';
  _id: Scalars['ID']['output'];
  amount?: Maybe<Scalars['Float']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  options?: Maybe<Array<Scalars['String']['output']>>;
  published?: Maybe<Scalars['Boolean']['output']>;
  question: Scalars['String']['output'];
  startDate?: Maybe<Scalars['DateTime']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type IQuestionResponse = {
  __typename?: 'IQuestionResponse';
  _id: Scalars['ID']['output'];
  amount?: Maybe<Scalars['Float']['output']>;
  answer: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  disabled: Scalars['Boolean']['output'];
  options: Array<Maybe<Scalars['String']['output']>>;
  published: Scalars['Boolean']['output'];
  question: Scalars['String']['output'];
  seasonId: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export enum IReaction {
  Dislike = 'dislike',
  Like = 'like',
  Neutral = 'neutral',
  Undislike = 'undislike',
  Unlike = 'unlike'
}

export enum IReactionEnum {
  Dislike = 'dislike',
  Hate = 'hate',
  Like = 'like',
  Neutral = 'neutral',
  Undislike = 'undislike',
  Unlike = 'unlike'
}

export type IReactionRes = {
  __typename?: 'IReactionRes';
  reaction?: Maybe<IReaction>;
  username?: Maybe<Scalars['String']['output']>;
};

export type IReactionType = {
  __typename?: 'IReactionType';
  reactionType?: Maybe<IReactionEnum>;
  user?: Maybe<Scalars['String']['output']>;
};

export type IReplyInput = {
  commentId?: InputMaybe<Scalars['ID']['input']>;
  message: Scalars['String']['input'];
  replyId?: InputMaybe<Scalars['ID']['input']>;
};

export type IResponse = {
  __typename?: 'IResponse';
  accessToken?: Maybe<Scalars['String']['output']>;
  error: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  stage?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export enum IRole {
  Admin = 'admin',
  Housemate = 'housemate',
  Staff = 'staff',
  User = 'user'
}

export enum IRole2 {
  Admin = 'admin',
  Staff = 'staff'
}

export enum IRoleEnum {
  Admin = 'admin',
  Staff = 'staff',
  User = 'user'
}

export enum IRoleType {
  Admin = 'admin',
  Staff = 'staff'
}

export type ISeasonResponse = {
  __typename?: 'ISeasonResponse';
  _id: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  subTitle?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type ISeasonVideoResponse = {
  __typename?: 'ISeasonVideoResponse';
  UpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  _id?: Maybe<Scalars['ID']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  dateProcessed?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  likes?: Maybe<Scalars['Int']['output']>;
  mediaProcessingStatus?: Maybe<ProcessingMediaStatus>;
  rawVideoKey?: Maybe<Scalars['String']['output']>;
  reaction?: Maybe<IReactionType>;
  seasonId?: Maybe<Scalars['ID']['output']>;
  signedUrl?: Maybe<Scalars['String']['output']>;
  thumbnailUrl?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  type?: Maybe<IVideoType>;
  unlikes?: Maybe<Scalars['Int']['output']>;
};

export type ISocial = {
  type?: InputMaybe<ISocialsEnum>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export type ISocials = {
  __typename?: 'ISocials';
  type?: Maybe<ISocialsEnum>;
  url?: Maybe<Scalars['String']['output']>;
};

export enum ISocialsEnum {
  Instagram = 'instagram',
  Tiktok = 'tiktok',
  Twitter = 'twitter'
}

export type IStaffResponse = {
  __typename?: 'IStaffResponse';
  _id: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  lastLogin?: Maybe<Scalars['DateTime']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  phoneVerified?: Maybe<Scalars['Boolean']['output']>;
  role?: Maybe<IRoleEnum>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type IStreamInput = {
  description: Scalars['String']['input'];
  seasonId: Scalars['ID']['input'];
  title: Scalars['String']['input'];
};

export type ISub = {
  __typename?: 'ISub';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  seasonId?: Maybe<Scalars['ID']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  userId?: Maybe<Scalars['ID']['output']>;
};

export type ISubResponse = {
  __typename?: 'ISubResponse';
  _id?: Maybe<Scalars['ID']['output']>;
  amount?: Maybe<Scalars['String']['output']>;
  duration?: Maybe<Scalars['Int']['output']>;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  seasonId?: Maybe<Scalars['ID']['output']>;
  startDate?: Maybe<Scalars['DateTime']['output']>;
  type?: Maybe<ISubTypeEnum>;
  unit?: Maybe<UnitEnum>;
  userId?: Maybe<Scalars['ID']['output']>;
};

export type ISubResponseFull = {
  __typename?: 'ISubResponseFull';
  _id?: Maybe<Scalars['ID']['output']>;
  amount?: Maybe<Scalars['String']['output']>;
  duration?: Maybe<Scalars['Int']['output']>;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  paymentDetails?: Maybe<Scalars['JSON']['output']>;
  seasonDetails?: Maybe<Scalars['JSON']['output']>;
  startDate?: Maybe<Scalars['DateTime']['output']>;
  type?: Maybe<ISubTypeEnum>;
  unit?: Maybe<UnitEnum>;
  userId?: Maybe<Scalars['ID']['output']>;
};

export enum ISubTypeEnum {
  Freemium = 'freemium',
  Premium = 'premium'
}

export type IUpdatePricingInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  discount?: InputMaybe<Scalars['Float']['input']>;
  duration?: InputMaybe<Scalars['Int']['input']>;
  pricingId: Scalars['ID']['input'];
  unit?: InputMaybe<UnitEnum>;
};

export enum IUploadFor {
  FeatureVideo = 'feature_video',
  HousematePix = 'housemate_pix',
  ProfilePix = 'profile_pix'
}

export type IUser = {
  __typename?: 'IUser';
  _id: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  lastLogin?: Maybe<Scalars['DateTime']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  phoneNumber: Scalars['String']['output'];
  phoneVerified: Scalars['Boolean']['output'];
  profilePix?: Maybe<Scalars['String']['output']>;
  role?: Maybe<IRole>;
  sub?: Maybe<ISub>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  username: Scalars['String']['output'];
};

export type IVersionResponse = {
  __typename?: 'IVersionResponse';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  forceUpdate?: Maybe<Scalars['Boolean']['output']>;
  minimumVersion?: Maybe<Scalars['String']['output']>;
  platform?: Maybe<PlatformEnum>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};

export enum IVideoType {
  Freemium = 'freemium',
  Premium = 'premium'
}

export type IVideoUpload = {
  description?: InputMaybe<Scalars['String']['input']>;
  rawVideoKey?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  seasonId?: InputMaybe<Scalars['ID']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<IVideoType>;
};

export enum IWinner {
  Participant = 'participant',
  Winner = 'winner'
}

export type InviteInput = {
  email: Scalars['String']['input'];
  permissionGroups?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  role: IRoleType;
};

export type InvitedUser = {
  __typename?: 'InvitedUser';
  _id?: Maybe<Scalars['ID']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  disable?: Maybe<Scalars['Boolean']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  invitedBy?: Maybe<Scalars['ID']['output']>;
  permission?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  role?: Maybe<IRole2>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type LiveCommentResponse = {
  __typename?: 'LiveCommentResponse';
  _id?: Maybe<Scalars['ID']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  streamId?: Maybe<Scalars['ID']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type LoveHate = {
  __typename?: 'LoveHate';
  seasonId?: Maybe<Scalars['ID']['output']>;
  seasonTitle?: Maybe<Scalars['String']['output']>;
  totalHate?: Maybe<Scalars['Int']['output']>;
  totalLove?: Maybe<Scalars['Int']['output']>;
};

export type LoveHateEpisode = {
  __typename?: 'LoveHateEpisode';
  episodeId?: Maybe<Scalars['ID']['output']>;
  episodeTitle?: Maybe<Scalars['String']['output']>;
  totalHate?: Maybe<Scalars['Int']['output']>;
  totalLove?: Maybe<Scalars['Int']['output']>;
};

export type MediaStatus = {
  __typename?: 'MediaStatus';
  name?: Maybe<Scalars['String']['output']>;
  progress?: Maybe<Scalars['Int']['output']>;
  quality?: Maybe<Scalars['String']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  CheckPassword2FA?: Maybe<Scalars['Boolean']['output']>;
  EvictHousemate: Scalars['String']['output'];
  InitializePayment?: Maybe<IPaymentResponse>;
  SuperAdminConfiguration?: Maybe<Scalars['String']['output']>;
  UnpublishQuestion?: Maybe<Scalars['String']['output']>;
  _?: Maybe<Scalars['Boolean']['output']>;
  addComment: CommentResponse;
  addHousemate: Scalars['String']['output'];
  addLiveComment: CommentResponse;
  addPricing: Scalars['String']['output'];
  addQuestion: Scalars['String']['output'];
  addReply: ReplyResponse;
  addSeason: Scalars['String']['output'];
  addSubscription: Scalars['String']['output'];
  assignPermissionGroupToUser: Scalars['String']['output'];
  completeInvite: Scalars['String']['output'];
  completeResetPassword: Scalars['String']['output'];
  coupleHousemates: Scalars['String']['output'];
  createLiveStream: Scalars['ID']['output'];
  createOrUpdateAppVersion?: Maybe<IVersionResponse>;
  createPermissionGroup: Scalars['String']['output'];
  deleteUser?: Maybe<Scalars['String']['output']>;
  disableOrEnableHousemate?: Maybe<Scalars['String']['output']>;
  disableOrEnableSeason?: Maybe<Scalars['String']['output']>;
  disableOrEnableUser?: Maybe<Scalars['String']['output']>;
  dislikeComment: CommentResponse;
  dislikeReply: ReplyResponse;
  dislikeVideo: ISeasonVideoResponse;
  enableOrDisableQuestion?: Maybe<Scalars['String']['output']>;
  likeComment: CommentResponse;
  likeReply: ReplyResponse;
  likeVideo: ISeasonVideoResponse;
  logOut: Scalars['String']['output'];
  mobileLogin: IMobileResponse;
  mobilePasswordLogin?: Maybe<IMobileResponse>;
  playGame: Scalars['String']['output'];
  processUploadVideo: Scalars['String']['output'];
  publishOrUnpublishQuestion?: Maybe<Scalars['String']['output']>;
  requestFileUploadMobile: Scalars['ID']['output'];
  resendInvite: Scalars['String']['output'];
  resendOtp: OtpResTime;
  resetPassword: ILoginRes;
  retryVideoProcessing: Scalars['String']['output'];
  sendInvite: Scalars['String']['output'];
  startLiveStream?: Maybe<Scalars['String']['output']>;
  stopLiveStream?: Maybe<Scalars['String']['output']>;
  unCoupleHousemates: Scalars['String']['output'];
  unDislikeComment: CommentResponse;
  unDislikeReply: ReplyResponse;
  unDislikeVideo: ISeasonVideoResponse;
  unlikeComment: CommentResponse;
  unlikeReply: ReplyResponse;
  unlikeVideo: ISeasonVideoResponse;
  updateHousemate: Scalars['String']['output'];
  updateHousemateEvictionStatus: Scalars['String']['output'];
  updatePermissionGroup: Scalars['String']['output'];
  updatePricing: Scalars['String']['output'];
  updateQuestion: Scalars['String']['output'];
  updateSeason: Scalars['String']['output'];
  updateUser: Scalars['String']['output'];
  updateUserRoleAndPermission: Scalars['String']['output'];
  userLogin: IResponse;
  userRegistration: ILoginRes;
  verifyLoginOtp?: Maybe<IResponse>;
  voteHousemate: Scalars['String']['output'];
};


export type MutationCheckPassword2FaArgs = {
  password: Scalars['String']['input'];
};


export type MutationEvictHousemateArgs = {
  housemateId: Scalars['ID']['input'];
};


export type MutationInitializePaymentArgs = {
  pricingId: Scalars['ID']['input'];
  seasonId: Scalars['ID']['input'];
};


export type MutationSuperAdminConfigurationArgs = {
  inputUrl: Scalars['String']['input'];
};


export type MutationUnpublishQuestionArgs = {
  questionId?: InputMaybe<Scalars['ID']['input']>;
};


export type MutationAddCommentArgs = {
  data: CreateCommentInput;
};


export type MutationAddHousemateArgs = {
  data: CreateHousemateInput;
};


export type MutationAddLiveCommentArgs = {
  data: ILiveCommentInput;
};


export type MutationAddPricingArgs = {
  data: IPricingInput;
};


export type MutationAddQuestionArgs = {
  data: CreateQuestionInput;
};


export type MutationAddReplyArgs = {
  data?: InputMaybe<IReplyInput>;
};


export type MutationAddSeasonArgs = {
  data: CreateSeasonInput;
};


export type MutationAddSubscriptionArgs = {
  data: Scalars['JSON']['input'];
};


export type MutationAssignPermissionGroupToUserArgs = {
  permissionGroupId: Scalars['ID']['input'];
  userId: Scalars['ID']['input'];
};


export type MutationCompleteInviteArgs = {
  data: ICompleteInvite;
};


export type MutationCompleteResetPasswordArgs = {
  otp: Scalars['String']['input'];
  password: Scalars['String']['input'];
  userId: Scalars['ID']['input'];
};


export type MutationCoupleHousematesArgs = {
  housemateId1: Scalars['ID']['input'];
  housemateId2: Scalars['ID']['input'];
  seasonId: Scalars['ID']['input'];
};


export type MutationCreateLiveStreamArgs = {
  data: IStreamInput;
};


export type MutationCreateOrUpdateAppVersionArgs = {
  data?: InputMaybe<IAppVersionInput>;
};


export type MutationCreatePermissionGroupArgs = {
  description: Scalars['String']['input'];
  permissions?: InputMaybe<Array<Scalars['ID']['input']>>;
  title: Scalars['String']['input'];
};


export type MutationDisableOrEnableHousemateArgs = {
  housemateId: Scalars['ID']['input'];
  isActive: Scalars['Boolean']['input'];
};


export type MutationDisableOrEnableSeasonArgs = {
  isActive: Scalars['Boolean']['input'];
  seasonId: Scalars['ID']['input'];
};


export type MutationDisableOrEnableUserArgs = {
  isActive: Scalars['Boolean']['input'];
  userId: Scalars['ID']['input'];
};


export type MutationDislikeCommentArgs = {
  commentId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationDislikeReplyArgs = {
  replyId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationDislikeVideoArgs = {
  videoId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationEnableOrDisableQuestionArgs = {
  disabled?: InputMaybe<Scalars['Boolean']['input']>;
  questionId: Scalars['ID']['input'];
};


export type MutationLikeCommentArgs = {
  commentId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationLikeReplyArgs = {
  replyId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationLikeVideoArgs = {
  videoId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationMobileLoginArgs = {
  otp: Scalars['String']['input'];
  userId: Scalars['ID']['input'];
};


export type MutationMobilePasswordLoginArgs = {
  password: Scalars['String']['input'];
  usernameOrPhoneNumber: Scalars['String']['input'];
};


export type MutationPlayGameArgs = {
  answer: Scalars['String']['input'];
  questionId: Scalars['ID']['input'];
};


export type MutationProcessUploadVideoArgs = {
  data?: InputMaybe<IVideoUpload>;
};


export type MutationPublishOrUnpublishQuestionArgs = {
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  publish?: InputMaybe<Scalars['Boolean']['input']>;
  questionId?: InputMaybe<Scalars['ID']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
};


export type MutationRequestFileUploadMobileArgs = {
  fileType?: InputMaybe<FileEnumImages>;
};


export type MutationResendInviteArgs = {
  inviteId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationResendOtpArgs = {
  userId: Scalars['String']['input'];
};


export type MutationResetPasswordArgs = {
  channel: OtpChannel;
  emailOrPhone: Scalars['String']['input'];
};


export type MutationRetryVideoProcessingArgs = {
  videoId: Scalars['String']['input'];
};


export type MutationSendInviteArgs = {
  data: InviteInput;
};


export type MutationStartLiveStreamArgs = {
  streamId: Scalars['ID']['input'];
};


export type MutationStopLiveStreamArgs = {
  streamId: Scalars['ID']['input'];
};


export type MutationUnCoupleHousematesArgs = {
  coupleId: Scalars['ID']['input'];
};


export type MutationUnDislikeCommentArgs = {
  commentId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUnDislikeReplyArgs = {
  replyId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUnDislikeVideoArgs = {
  videoId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUnlikeCommentArgs = {
  commentId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUnlikeReplyArgs = {
  replyId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUnlikeVideoArgs = {
  videoId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpdateHousemateArgs = {
  data?: InputMaybe<UpdateHousemateInput>;
};


export type MutationUpdateHousemateEvictionStatusArgs = {
  housemateId: Scalars['ID']['input'];
  status?: InputMaybe<IHousemateStatusEnum>;
};


export type MutationUpdatePermissionGroupArgs = {
  descriptions?: InputMaybe<Scalars['String']['input']>;
  permissionGroupId: Scalars['ID']['input'];
  permissions?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  title?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpdatePricingArgs = {
  data?: InputMaybe<IUpdatePricingInput>;
};


export type MutationUpdateQuestionArgs = {
  data?: InputMaybe<UpdateQuestionInput>;
};


export type MutationUpdateSeasonArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  seasonId: Scalars['ID']['input'];
  subTitle?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpdateUserArgs = {
  data?: InputMaybe<UpdateUserInput>;
};


export type MutationUpdateUserRoleAndPermissionArgs = {
  permissions: Array<InputMaybe<Scalars['String']['input']>>;
  role?: InputMaybe<Scalars['String']['input']>;
  userId: Scalars['ID']['input'];
};


export type MutationUserLoginArgs = {
  data: ILogin;
};


export type MutationUserRegistrationArgs = {
  data: CreateUserInput;
};


export type MutationVerifyLoginOtpArgs = {
  otp: Scalars['String']['input'];
  userId: Scalars['ID']['input'];
};


export type MutationVoteHousemateArgs = {
  housemateId?: InputMaybe<Scalars['String']['input']>;
  seasonId?: InputMaybe<Scalars['String']['input']>;
};

export type MyWinningResponse = {
  __typename?: 'MyWinningResponse';
  answer?: Maybe<Scalars['String']['output']>;
  questionId?: Maybe<Scalars['ID']['output']>;
  seasonId?: Maybe<Scalars['ID']['output']>;
  userId?: Maybe<Scalars['ID']['output']>;
  winner?: Maybe<IWinner>;
};

export enum OtpChannel {
  Email = 'email',
  Phone = 'phone'
}

export type OtpResTime = {
  __typename?: 'OtpResTime';
  error?: Maybe<Scalars['Boolean']['output']>;
  message: Scalars['String']['output'];
  time?: Maybe<Scalars['Int']['output']>;
};

export type PageInfo = {
  __typename?: 'PageInfo';
  hasNextPage?: Maybe<Scalars['Boolean']['output']>;
  hasPrevPage?: Maybe<Scalars['Boolean']['output']>;
  nextPage?: Maybe<Scalars['Int']['output']>;
  prevPage?: Maybe<Scalars['Int']['output']>;
  totalDocs?: Maybe<Scalars['Int']['output']>;
  totalPages?: Maybe<Scalars['Int']['output']>;
};

export type PaginatedComments = {
  __typename?: 'PaginatedComments';
  docs?: Maybe<Array<Maybe<CommentResponse>>>;
  pageInfo?: Maybe<PageInfo>;
};

export type PaginatedReplies = {
  __typename?: 'PaginatedReplies';
  docs?: Maybe<Array<Maybe<ReplyResponse>>>;
  pageInfo?: Maybe<PageInfo>;
};

export type PaginatedVideosResult = {
  __typename?: 'PaginatedVideosResult';
  docs?: Maybe<Array<Maybe<ISeasonVideoResponse>>>;
  pageInfo?: Maybe<PageInfo>;
};

export type Payment = {
  __typename?: 'Payment';
  statuses?: Maybe<Scalars['JSON']['output']>;
  totalIncome?: Maybe<Scalars['JSON']['output']>;
  usedFor?: Maybe<Scalars['String']['output']>;
};

export type PaymentStatus = {
  __typename?: 'PaymentStatus';
  count?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  totalAmount?: Maybe<Scalars['JSON']['output']>;
};

export type PermissionGroup = {
  __typename?: 'PermissionGroup';
  _id: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  disable: Scalars['Boolean']['output'];
  permissions: Array<IPermission>;
  title: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export enum PlatformEnum {
  Android = 'android',
  Ios = 'ios'
}

export enum ProcessingMediaStatus {
  Canceled = 'canceled',
  Failed = 'failed',
  Pending = 'pending',
  Processed = 'processed',
  Processing = 'processing',
  Queued = 'queued'
}

export type Query = {
  __typename?: 'Query';
  DashboardStatistics?: Maybe<StatisticsResult>;
  GetMediaLiveURL: Scalars['String']['output'];
  GetMediaStatus?: Maybe<MediaStatus>;
  RetrieveCurrentLiveStream?: Maybe<Scalars['String']['output']>;
  RetrieveCurrentLiveStreamMobile?: Maybe<Scalars['String']['output']>;
  SeasonSpecificStatistics?: Maybe<Scalars['JSON']['output']>;
  _?: Maybe<Scalars['Boolean']['output']>;
  getAllComments?: Maybe<PaginatedComments>;
  getAllCouples?: Maybe<Scalars['JSON']['output']>;
  getAllDefaultPermissions?: Maybe<Array<Maybe<IPermission>>>;
  getAllFreemiumSeasonsVideo?: Maybe<PaginatedVideosResult>;
  getAllHousemates: Array<Maybe<IHousemateTwoResponse>>;
  getAllInvitedMember?: Maybe<Scalars['JSON']['output']>;
  getAllLiveComments?: Maybe<Array<Maybe<LiveCommentResponse>>>;
  getAllLiveStreams?: Maybe<ILiveStreamResponse>;
  getAllPermissionGroups?: Maybe<Array<Maybe<PermissionGroup>>>;
  getAllPremiumSeasonsVideo?: Maybe<PaginatedVideosResult>;
  getAllQuestions?: Maybe<Array<Maybe<IQuestionResponse>>>;
  getAllReplies?: Maybe<PaginatedReplies>;
  getAllSeasons: Array<Maybe<ISeasonResponse>>;
  getAllSeasonsHousemates?: Maybe<Array<Maybe<IHousemateResponse>>>;
  getAllSeasonsVideo?: Maybe<PaginatedVideosResult>;
  getAllSeasonsVotes?: Maybe<Array<Maybe<VoteResponse>>>;
  getAllStaff?: Maybe<Scalars['JSON']['output']>;
  getAllSubscriptions?: Maybe<Array<Maybe<ISubResponse>>>;
  getAllVersion?: Maybe<Array<Maybe<IVersionResponse>>>;
  getCommentById?: Maybe<Comment>;
  getCoupleById?: Maybe<Scalars['JSON']['output']>;
  getCurrentAppVersion?: Maybe<IVersionResponse>;
  getCurrentSeasonHousemate?: Maybe<Array<Maybe<IHousemateResponse>>>;
  getGameWinner?: Maybe<GameResultResponse>;
  getHousemateById?: Maybe<IHousemateResponse>;
  getHousematePictures?: Maybe<Array<Maybe<IFileResponse>>>;
  getMySeasonSubscription?: Maybe<Array<Maybe<ISubResponse>>>;
  getPermissionGroupById?: Maybe<PermissionGroup>;
  getPricingById?: Maybe<IPricingResponse>;
  getPricingBySeason?: Maybe<Array<Maybe<IPricingResponse>>>;
  getPricingChangeLogs?: Maybe<Scalars['JSON']['output']>;
  getPublishedQuestions?: Maybe<IPublishQuestionResponse>;
  getPublishedQuestionsDashboard?: Maybe<Array<Maybe<IPublishQuestionResponse>>>;
  getQuestionById?: Maybe<IQuestionResponse>;
  getReactionForComment?: Maybe<IReactionRes>;
  getReactionForReply?: Maybe<IReactionRes>;
  getReactionForVideo?: Maybe<IReactionRes>;
  getSeasonById?: Maybe<ISeasonResponse>;
  getSingleFile?: Maybe<MyFiles>;
  getSingleHousemateVotes?: Maybe<VoteResponse>;
  getSubscriptionById?: Maybe<ISubResponse>;
  getUserById?: Maybe<Scalars['JSON']['output']>;
  getUserProfile: IUser;
  getVideoById?: Maybe<ISeasonVideoResponse>;
  getVideoByIdDashboard?: Maybe<ISeasonVideoResponse>;
  gettingAllMySubHistory?: Maybe<Array<Maybe<ISubResponseFull>>>;
  myWinnings?: Maybe<MyWinningResponse>;
  requestFileUpload: Scalars['ID']['output'];
  verifyTransaction: Scalars['String']['output'];
};


export type QueryGetMediaStatusArgs = {
  mediaId: Scalars['ID']['input'];
  type: IMediaType;
};


export type QuerySeasonSpecificStatisticsArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QueryGetAllCommentsArgs = {
  Limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  videoId: Scalars['ID']['input'];
};


export type QueryGetAllCouplesArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QueryGetAllFreemiumSeasonsVideoArgs = {
  Limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  seasonId: Scalars['ID']['input'];
};


export type QueryGetAllLiveStreamsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetAllPremiumSeasonsVideoArgs = {
  Limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  seasonId: Scalars['ID']['input'];
};


export type QueryGetAllQuestionsArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QueryGetAllRepliesArgs = {
  commentId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetAllSeasonsHousematesArgs = {
  seasonId: Scalars['ID']['input'];
  status?: InputMaybe<IHousemateStatusEnum>;
};


export type QueryGetAllSeasonsVideoArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  seasonId: Scalars['ID']['input'];
  status?: InputMaybe<ProcessingMediaStatus>;
};


export type QueryGetAllSeasonsVotesArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QueryGetAllStaffArgs = {
  role?: InputMaybe<IRoleEnum>;
};


export type QueryGetAllSubscriptionsArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QueryGetCommentByIdArgs = {
  commentId: Scalars['ID']['input'];
};


export type QueryGetCoupleByIdArgs = {
  coupleId: Scalars['ID']['input'];
};


export type QueryGetCurrentAppVersionArgs = {
  platform?: InputMaybe<PlatformEnum>;
};


export type QueryGetGameWinnerArgs = {
  questionId?: InputMaybe<Scalars['ID']['input']>;
  seasonId: Scalars['ID']['input'];
};


export type QueryGetHousemateByIdArgs = {
  housemateId: Scalars['ID']['input'];
};


export type QueryGetHousematePicturesArgs = {
  housemateId: Scalars['ID']['input'];
};


export type QueryGetMySeasonSubscriptionArgs = {
  seasonId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryGetPermissionGroupByIdArgs = {
  permissionGroupId: Scalars['ID']['input'];
};


export type QueryGetPricingByIdArgs = {
  pricingId: Scalars['ID']['input'];
};


export type QueryGetPricingBySeasonArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QueryGetPricingChangeLogsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  seasonId: Scalars['ID']['input'];
};


export type QueryGetPublishedQuestionsDashboardArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QueryGetQuestionByIdArgs = {
  questionId: Scalars['ID']['input'];
};


export type QueryGetReactionForCommentArgs = {
  commentId: Scalars['ID']['input'];
};


export type QueryGetReactionForReplyArgs = {
  replyId: Scalars['ID']['input'];
};


export type QueryGetReactionForVideoArgs = {
  videoId: Scalars['ID']['input'];
};


export type QueryGetSeasonByIdArgs = {
  seasonId: Scalars['ID']['input'];
};


export type QueryGetSingleFileArgs = {
  fileId: Scalars['ID']['input'];
};


export type QueryGetSingleHousemateVotesArgs = {
  housemateId: Scalars['ID']['input'];
  seasonId: Scalars['ID']['input'];
};


export type QueryGetSubscriptionByIdArgs = {
  subId: Scalars['ID']['input'];
};


export type QueryGetUserByIdArgs = {
  userId: Scalars['ID']['input'];
};


export type QueryGetVideoByIdArgs = {
  videoId: Scalars['ID']['input'];
};


export type QueryGetVideoByIdDashboardArgs = {
  videoId: Scalars['ID']['input'];
};


export type QueryRequestFileUploadArgs = {
  fileType?: InputMaybe<FileEnum>;
  uploadFor?: InputMaybe<IUploadFor>;
  userId: Scalars['ID']['input'];
};


export type QueryVerifyTransactionArgs = {
  paymentRef: Scalars['ID']['input'];
};

export type ReplyResponse = {
  __typename?: 'ReplyResponse';
  _id?: Maybe<Scalars['ID']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  likes?: Maybe<Scalars['Int']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  reaction?: Maybe<IReaction>;
  replyToUsername?: Maybe<Scalars['String']['output']>;
  unlikes?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  userId?: Maybe<Scalars['ID']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type StatisticsData = {
  __typename?: 'StatisticsData';
  housemate?: Maybe<Array<Maybe<Housemate>>>;
  loveAndHateCount?: Maybe<Array<Maybe<LoveHate>>>;
  loveAndHavePerEpisode?: Maybe<Array<Maybe<LoveHateEpisode>>>;
  payment?: Maybe<Array<Maybe<Payment>>>;
  totalCouples?: Maybe<TotalCouples>;
  totalCouplesPerSeason?: Maybe<Array<Maybe<TotalCouplesPerSeason>>>;
  userRoles?: Maybe<Array<Maybe<UserRole>>>;
  videosUpload?: Maybe<Array<Maybe<VideoUpload>>>;
  voteCasted?: Maybe<Array<Maybe<Vote>>>;
};

export type StatisticsResult = {
  __typename?: 'StatisticsResult';
  data?: Maybe<StatisticsData>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  _?: Maybe<Scalars['Boolean']['output']>;
};

export type TotalCouples = {
  __typename?: 'TotalCouples';
  total?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type TotalCouplesPerSeason = {
  __typename?: 'TotalCouplesPerSeason';
  seasonId?: Maybe<Scalars['ID']['output']>;
  totalCouples?: Maybe<Scalars['Int']['output']>;
  totalVotes?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export enum UnitEnum {
  Day = 'day',
  Hour = 'hour',
  Min = 'min',
  Month = 'month',
  Week = 'week',
  Year = 'year'
}

export type User = {
  __typename?: 'User';
  _id?: Maybe<Scalars['ID']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  lastLogin?: Maybe<Scalars['DateTime']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  permissionGroups?: Maybe<Array<Maybe<PermissionGroup>>>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  profilePix?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type UserRole = {
  __typename?: 'UserRole';
  total?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type VideoUpload = {
  __typename?: 'VideoUpload';
  total?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type Vote = {
  __typename?: 'Vote';
  date?: Maybe<Scalars['String']['output']>;
  seasons?: Maybe<Array<Maybe<VoteSeason>>>;
  totalVotes?: Maybe<Scalars['Int']['output']>;
};

export type VoteResponse = {
  __typename?: 'VoteResponse';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  housemateId?: Maybe<Scalars['ID']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  totalVotes?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type VoteSeason = {
  __typename?: 'VoteSeason';
  seasonId?: Maybe<Scalars['ID']['output']>;
  totalVotes?: Maybe<Scalars['Int']['output']>;
};

export type CreateCommentInput = {
  message: Scalars['String']['input'];
  videoId: Scalars['ID']['input'];
};

export type CreateHousemateInput = {
  city: Scalars['String']['input'];
  country: Scalars['String']['input'];
  description: Scalars['String']['input'];
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  pictures?: InputMaybe<Array<InputMaybe<IPictureTypeInput>>>;
  seasonId: Scalars['ID']['input'];
  socials?: InputMaybe<Array<InputMaybe<ISocial>>>;
};

export type CreateQuestionInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  answer: Scalars['String']['input'];
  options: Array<InputMaybe<Scalars['String']['input']>>;
  question: Scalars['String']['input'];
  seasonId: Scalars['ID']['input'];
};

export type CreateSeasonInput = {
  description: Scalars['String']['input'];
  subTitle?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type CreateUserInput = {
  countryCode: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export enum FileEnum {
  Gif = 'gif',
  Jpeg = 'jpeg',
  Jpg = 'jpg',
  Mov = 'mov',
  Mp3 = 'mp3',
  Mp4 = 'mp4',
  Pdf = 'pdf',
  Png = 'png',
  Vmv = 'vmv',
  Xls = 'xls',
  Xlsx = 'xlsx'
}

export enum FileEnumImages {
  Jpeg = 'jpeg',
  Jpg = 'jpg',
  Png = 'png'
}

export enum Gender {
  Female = 'female',
  Male = 'male'
}

export type MyFiles = {
  __typename?: 'myFiles';
  _id?: Maybe<Scalars['ID']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  fileUrl?: Maybe<Scalars['String']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  uploadFor?: Maybe<IUploadFor>;
  uploaded?: Maybe<Scalars['Boolean']['output']>;
  userId?: Maybe<Scalars['ID']['output']>;
};

export type RequestFileUpload = {
  __typename?: 'requestFileUpload';
  _id: Scalars['ID']['output'];
  fields: RequestFileUploadFields;
  url: Scalars['String']['output'];
};

export type RequestFileUploadFields = {
  __typename?: 'requestFileUploadFields';
  Policy: Scalars['String']['output'];
  XAmzAlgorithm: Scalars['String']['output'];
  XAmzCredential: Scalars['String']['output'];
  XAmzDate: Scalars['String']['output'];
  XAmzSignature: Scalars['String']['output'];
  acl: Scalars['String']['output'];
  bucket: Scalars['String']['output'];
  key: Scalars['String']['output'];
};

export type UpdateHousemateInput = {
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  housemateId: Scalars['ID']['input'];
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  pictures?: InputMaybe<Array<InputMaybe<IPictureTypeInput>>>;
  seasonId: Scalars['ID']['input'];
  socials?: InputMaybe<Array<InputMaybe<ISocial>>>;
};

export type UpdateQuestionInput = {
  amount?: InputMaybe<Scalars['Float']['input']>;
  answer?: InputMaybe<Scalars['String']['input']>;
  options?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  question?: InputMaybe<Scalars['String']['input']>;
  questionId: Scalars['ID']['input'];
  seasonId: Scalars['ID']['input'];
};

export type UpdateSeasonInput = {
  description: Scalars['String']['input'];
  seasonId: Scalars['ID']['input'];
  title: Scalars['String']['input'];
};

export type UpdateUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  profilePix?: InputMaybe<Scalars['String']['input']>;
  userId: Scalars['ID']['input'];
  username?: InputMaybe<Scalars['String']['input']>;
};
