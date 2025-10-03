import {gql} from "@apollo/client";

export const OVERVIEW_ANALYTICS = gql `
    query DashboardStatistics {
        DashboardStatistics {
            message
            data {
                userRoles {
                    type
                    total
                }
                videosUpload {
                    type
                    total
                }
                housemate {
                    title
                    totalHousemate
                    statuses
                }
                payment {
                    usedFor
                    totalIncome
                    statuses
                }
                voteCasted {
                    date
                    totalVotes
                    seasons {
                        seasonId
                        totalVotes
                    }
                }
                loveAndHateCount {
                    seasonId
                    seasonTitle
                    totalLove
                    totalHate
                }
                loveAndHavePerEpisode {
                    episodeId
                    episodeTitle
                    totalLove
                    totalHate
                }
                totalCouples {
                    type
                    total
                }
                totalCouplesPerSeason {
                    type
                    seasonId
                    totalCouples
                    totalVotes
                }
            }

        }
    }
    
`

export const SEASON_OVERVIEW_ANALYTICS = gql`
    query Query($seasonId: ID!) {
        SeasonSpecificStatistics(seasonId: $seasonId)
    }
`

export const GET_PHOTO_FILES = gql`
    query GetSingleFile($fileId: ID!) {
        getSingleFile(fileId: $fileId) {
            _id
            type
            userId
            key
            uploaded
            uploadFor
            createdAt
            updatedAt
            fileUrl
        }
    }
`

export const GET_PROFILE = gql`
    query GetUserProfile {
        getUserProfile {
            _id
            lastName
            firstName
            role
            isActive
            phoneNumber
            username
        }
    }

`

export const GET_STAFFS = gql`
    query Query($role: IRoleEnum) {
        getAllStaff(role: $role)
    }
`

export const GET_STAFFS_BY_ID = gql`
    query Query($userId: ID!) {
        getUserById(userId: $userId)
    }
`



export const GET_INVITED_MEMBERS = gql`
    query Query {
        getAllInvitedMember
    }
`



export const GET_SEASONS = gql`
    query GetAllSeasons {
        getAllSeasons {
            _id
            description
            title
            subTitle
            slug
            isActive
            createdAt
            updatedAt
        }
    }
`

export const GET_SINGLE_SEASONS = gql`
    query GetSeasonById($seasonId: ID!) {
        getSeasonById(seasonId: $seasonId) {
            _id
            description
            title
            subTitle
            slug
            isActive
            createdAt
            updatedAt
        }
    }
`

export const GET_SEASON_HOUSEMATES = gql`
    query GetAllSeasonsHousemates($seasonId: ID!, $status: IHousemateStatusEnum) {
        getAllSeasonsHousemates(seasonId: $seasonId, status: $status) {
            _id
            firstName
            lastName
            phoneNumber
            email
            isActive
            pictures {
                type
                key
                url
            }
            description
            socials {
                type
                url
            }
            country
            city
            season {
                _id
                description
                title
                slug
                isActive
                createdAt
                updatedAt
            }
            status
            createdAt
            updatedAt
        }
    }

`

export const GET_SEASON_COUPLES = gql`
    query Query($seasonId: ID!) {
        getAllCouples(seasonId: $seasonId)
    }
`

export const GET_SINGLE_HOUSE_MATE_VOTE = gql`
    query GetSingleHousemateVotes($housemateId: ID!, $seasonId: ID!) {
        getSingleHousemateVotes(housemateId: $housemateId, seasonId: $seasonId) {
            firstName
            housemateId
            lastName
            totalVotes
        }
    }
`

export const GET_HOUSE_MATE_PICTURES = gql`
    query GetHousematePictures($housemateId: ID!) {
        getHousematePictures(housemateId: $housemateId) {
            key
            url
            type {
                key
                type
                url
            }
        }
    }
`

// query......


export const GET_SINGLE_HOUSE_MATE = gql`
    query GetHousemateById($housemateId: ID!) {
        getHousemateById(housemateId: $housemateId) {
            _id
            firstName
            lastName
            phoneNumber
            email
            isActive
            pictures {
                type
                key
                url
            }
            description
            socials {
                type
                url
            }
            country
            city
            season {
                _id
                description
                title
                slug
                isActive
                createdAt
                updatedAt
            }
            status
            createdAt
            updatedAt
        }
    }
`





// ADMIN ROLE

export const GET_SERVICE_PRICING =gql`
    query GetPricingBySeason($seasonId: ID!) {
        getPricingBySeason(seasonId: $seasonId) {
            _id
            seasonId
            amount
            discount
            unit
            duration
            disable
            createdAt
            updatedAt
        }
    }
`

export const GET_DEFAULT_PERMISSION = gql`
    query GetAllDefaultPermissions {
        getAllDefaultPermissions {
            _id
            description
            title
            disable
        }
    }
`

export const GET_CREATED_PERMISSION_GROUP = gql`
    query GetAllPermissionGroups {
        getAllPermissionGroups {
            _id
            title
            description
            disable
            permissions {
                _id
                description
                title
                disable
            }
        }
    }

`


export const GET_SUBSCRIPTION_HISTORY = gql`
    query Query($page: Int, $limit: Int, $seasonId: ID!) {
        getPricingChangeLogs(page: $page, limit: $limit, seasonId: $seasonId)
    }
`





